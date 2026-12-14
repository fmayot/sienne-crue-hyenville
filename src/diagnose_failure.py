"""
Automated failure diagnostic tool for the Sienne flood forecast routine.
Invoked automatically by GitHub Actions when both primary and fresh-IP retry builds fail.

Probes all 4 external dependencies (Hub'Eau, Open-Meteo Forecast, Open-Meteo Ensemble,
Cloudflare Push Worker), analyzes the failure log, classifies the root cause, and writes
a structured Markdown report for automatic GitHub Issue creation/updating.
"""
from __future__ import annotations

import argparse
import os
import re
import time
from datetime import datetime, timezone
from pathlib import Path

import requests


def probe(name: str, url: str, params: dict | None = None, headers: dict | None = None) -> dict:
    t0 = time.monotonic()
    try:
        r = requests.get(url, params=params, headers=headers, timeout=20)
        ms = int((time.monotonic() - t0) * 1000)
        ok = r.status_code in (200, 206)
        snippet = "" if ok else r.text[:160].replace("\n", " ")
        return {"name": name, "ok": ok, "status": r.status_code, "ms": ms, "detail": snippet}
    except Exception as exc:
        ms = int((time.monotonic() - t0) * 1000)
        return {"name": name, "ok": False, "status": "ERR", "ms": ms, "detail": f"{type(exc).__name__}: {exc}"}


def classify_error(log_text: str, probes: list[dict]) -> tuple[str, str, str]:
    """Return (code, French summary, recommended action)."""
    low = log_text.lower()
    if "429" in log_text and "open-meteo" in low:
        return (
            "OPEN_METEO_RATE_LIMIT",
            "Saturation temporaire (HTTP 429) sur l'API Open-Meteo depuis l'IP partagée GitHub Actions.",
            "En général résolu au prochain créneau (4 h). Si cela se répète, augmenter la pause entre modèles ou ajouter une clé Open-Meteo dédiée.",
        )
    if "hubeau.eaufrance.fr" in low or any(not p["ok"] and "Hub'Eau" in p["name"] for p in probes):
        return (
            "HUBEAU_OUTAGE",
            "Indisponibilité ou erreur serveur (HTTP 5xx / timeout) de l'API publique Hub'Eau (Eaufrance).",
            "Panne côté serveur public Eaufrance. Le job se rétablira automatiquement dès le retour d'Hub'Eau.",
        )
    if "workers.dev" in low or "webpush" in low or any(not p["ok"] and "Cloudflare" in p["name"] for p in probes):
        return (
            "CLOUDFLARE_PUSH_ERROR",
            "Erreur lors de la communication avec le Cloudflare Worker ou de l'envoi Web Push.",
            "Vérifier les logs du Worker `sienne-crue-push` sur Cloudflare et les secrets GitHub (`PUSH_API_SECRET`, `VAPID_PRIVATE_KEY`).",
        )
    if "traceback" in low or "attributeerror" in low or "keyerror" in low or "valueerror" in low:
        return (
            "PYTHON_CODE_OR_SCHEMA_ERROR",
            "Exception Python dans `src/predict.py` (changement de schéma API ou incompatibilité de bibliothèque).",
            "Ouvrir la trace ci-dessous dans Antigravity et demander un correctif sur `src/predict.py`.",
        )
    return (
        "UNKNOWN_FAILURE",
        "Échec non classifié après 2 tentatives (IP initiale + runner de secours).",
        "Consulter le lien du run GitHub Actions ci-dessous pour inspecter les logs complets.",
    )


def extract_error_excerpt(log_text: str, max_lines: int = 35) -> str:
    if not log_text.strip():
        return "(Aucun log récupéré)"
    lines = log_text.splitlines()
    # Prefer section around Traceback or RuntimeError or ##[error]
    for idx, line in enumerate(lines):
        if "Traceback (most recent call last):" in line:
            return "\n".join(lines[max(0, idx - 3) : min(len(lines), idx + max_lines)])
    err_lines = [l for l in lines if re.search(r"error|exception|http [45]\d\d|failed|timeout", l, re.I)]
    if err_lines:
        return "\n".join(err_lines[-max_lines:])
    return "\n".join(lines[-max_lines:])


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate automated diagnostic report on workflow failure.")
    parser.add_argument("--log-file", type=str, default="", help="Path to captured failure log text.")
    parser.add_argument("--run-url", type=str, default="", help="GitHub Actions run URL.")
    parser.add_argument("--out", type=str, default="reports/diagnostic_report.md", help="Output Markdown path.")
    args = parser.parse_args()

    log_text = ""
    if args.log_file and Path(args.log_file).exists():
        log_text = Path(args.log_file).read_text(encoding="utf-8", errors="replace")

    worker_url = os.environ.get("PUSH_WORKER_URL", "https://sienne-crue-push.fmayot.workers.dev").rstrip("/")
    probes = [
        probe(
            "Hub'Eau Cérences (TR)",
            "https://hubeau.eaufrance.fr/api/v2/hydrometrie/observations_tr",
            params={"code_entite": "I711101001", "grandeur_hydro": "H", "size": 1},
        ),
        probe(
            "Open-Meteo Forecast",
            "https://api.open-meteo.com/v1/forecast",
            params={"latitude": 48.86, "longitude": -1.28, "daily": "precipitation_sum", "forecast_days": 2},
        ),
        probe(
            "Open-Meteo ECMWF Ensemble",
            "https://ensemble-api.open-meteo.com/v1/ensemble",
            params={"latitude": 48.85, "longitude": -1.25, "daily": "precipitation_sum", "models": "ecmwf_ifs025", "forecast_days": 2},
        ),
        probe("Cloudflare Worker (/health)", f"{worker_url}/health"),
    ]

    code, summary, action = classify_error(log_text, probes)
    excerpt = extract_error_excerpt(log_text)
    now_utc = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    table_rows = "\n".join(
        f"| {p['name']} | {'✅ OK' if p['ok'] else '❌ KO'} | `{p['status']}` | {p['ms']} ms | {p['detail'] or '—'} |"
        for p in probes
    )

    md = f"""## Diagnostic automatique — `{code}`

* **Date :** {now_utc}
* **Run en échec :** {args.run_url or 'N/A'}
* **Cause probable :** {summary}
* **Action recommandée :** {action}

### État en direct des services externes

| Service | État | Statut | Latence | Détail |
|---|---|---|---|---|
{table_rows}

### Extrait des logs d'erreur

```text
{excerpt}
```

> *Cette issue est gérée automatiquement : elle se fermera toute seule dès que le prochain run réussira.*
"""

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(md, encoding="utf-8")
    # Also write code to sibling file for workflow title
    out_path.with_suffix(".code").write_text(code, encoding="utf-8")
    print(f"Diagnostic complete: {code} -> {out_path}")


if __name__ == "__main__":
    main()
