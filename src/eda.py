"""
Exploratory Data Analysis & data quality audit for La Sienne à Cérences (I711101001).
Checks missingness, rating curve stability across years (datum shift check),
historical flood episodes (>= 2.5m), rainfall-runoff lags, and tidal/pressure coincidence.
"""
from __future__ import annotations

import json
import os
from pathlib import Path

os.environ.setdefault("MPLCONFIGDIR", "/tmp/matplotlib")

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

from tides import estimate_tide_features

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "data" / "raw"
FIG_DIR = ROOT / "reports" / "figures"
FIG_DIR.mkdir(parents=True, exist_ok=True)

THRESHOLD_WATCH_M = 2.50
THRESHOLD_M = 3.00


def run_eda() -> None:
    hydro = pd.read_csv(RAW_DIR / "hydro_daily.csv", parse_dates=["date"])
    weather = pd.read_csv(RAW_DIR / "weather_daily.csv", parse_dates=["date"])
    df = hydro.merge(weather, on="date", how="outer").sort_values("date").reset_index(drop=True)
    tides = estimate_tide_features(df["date"])
    df = df.merge(tides, on="date", how="left")

    # Restrict to Cérences active period
    df = df[df["date"] >= "2009-06-03"].copy().reset_index(drop=True)
    print(f"Dataset span: {df['date'].min().date()} -> {df['date'].max().date()} ({len(df)} days)")

    print("\n--- Missingness (%) by key column ---")
    key_cols = [
        "cerences_h_max_m", "cerences_q_mean_m3s", "cerences_q_max_m3s",
        "sainte_cecile_h_max_m", "sainte_cecile_q_mean_m3s",
        "saint_sever_h_max_m", "airou_h_max_m", "soulles_h_max_m",
        "basin_precip_mean", "soil_m_7_28", "soil_m_28_100", "pressure_msl_min",
    ]
    for c in key_cols:
        if c in df.columns:
            miss = df[c].isna().mean() * 100
            print(f"  {c:26s}: {miss:5.2f}% missing | min={df[c].min():.3f} med={df[c].median():.3f} max={df[c].max():.3f}")

    h = df["cerences_h_max_m"]
    print("\n--- Cérences daily max height (m) quantiles ---")
    for q in [0.5, 0.75, 0.9, 0.95, 0.98, 0.99, 0.995, 1.0]:
        print(f"  p{int(q*1000)/10:5.1f}: {h.quantile(q):.3f} m")

    print("\n--- Threshold exceedance counts (days) ---")
    for thr in [1.5, 2.0, 2.2, 2.5, 2.8, 3.0, 3.2, 3.5]:
        cnt = int((h >= thr).sum())
        print(f"  H >= {thr:.1f} m : {cnt:4d} days ({cnt / h.notna().sum() * 100:.2f}%)")

    # Check rating curve stability by period (datum shift check)
    print("\n--- Rating curve check (median H at Q in [18, 25] m3/s and [35, 55] m3/s by 3-year block) ---")
    df["year"] = df["date"].dt.year
    df["block"] = ((df["year"] - 2009) // 3) * 3 + 2009
    for b, grp in df.groupby("block"):
        g1 = grp[(grp["cerences_q_max_m3s"] >= 18) & (grp["cerences_q_max_m3s"] <= 25)]
        g2 = grp[(grp["cerences_q_max_m3s"] >= 35) & (grp["cerences_q_max_m3s"] <= 55)]
        h1 = f"{g1['cerences_h_max_m'].median():.3f}m (n={len(g1)})" if len(g1) else "n=0"
        h2 = f"{g2['cerences_h_max_m'].median():.3f}m (n={len(g2)})" if len(g2) else "n=0"
        print(f"  {b}-{b+2}: Q∈[18,25] -> H_med={h1:18s} | Q∈[35,55] -> H_med={h2}")

    # Rolling rainfall sums
    df["rain_3d"] = df["basin_precip_upstream"].rolling(3).sum()
    df["rain_7d"] = df["basin_precip_upstream"].rolling(7).sum()
    df["rain_15d"] = df["basin_precip_upstream"].rolling(15).sum()

    # Extract independent flood episodes (H >= 2.5m separated by >= 5 days)
    exceed = df[df["cerences_h_max_m"] >= THRESHOLD_M].copy()
    episodes = []
    if not exceed.empty:
        exceed["gap"] = exceed["date"].diff().dt.days.fillna(999)
        exceed["ep_id"] = (exceed["gap"] > 5).cumsum()
        for ep_id, grp in exceed.groupby("ep_id"):
            pk = grp.loc[grp["cerences_h_max_m"].idxmax()]
            episodes.append({
                "ep": int(ep_id),
                "start": str(grp["date"].min().date()),
                "peak_date": str(pk["date"].date()),
                "days_ge_3_0m": int(len(grp)),
                "peak_h_m": round(float(pk["cerences_h_max_m"]), 3),
                "peak_q_m3s": round(float(pk["cerences_q_max_m3s"]), 1) if pd.notna(pk["cerences_q_max_m3s"]) else None,
                "rain_3d_mm": round(float(pk["rain_3d"]), 1) if pd.notna(pk["rain_3d"]) else None,
                "rain_7d_mm": round(float(pk["rain_7d"]), 1) if pd.notna(pk["rain_7d"]) else None,
                "soil_7_28": round(float(pk["soil_m_7_28"]), 3) if pd.notna(pk["soil_m_7_28"]) else None,
                "tide_coeff": round(float(pk["tide_coeff_est"]), 1),
                "p_min_hpa": round(float(pk["pressure_msl_min"]), 1) if pd.notna(pk["pressure_msl_min"]) else None,
            })

    ep_df = pd.DataFrame(episodes)
    print(f"\n--- Independent Flood Episodes (H >= {THRESHOLD_M}m): {len(ep_df)} episodes ---")
    if not ep_df.empty:
        print(ep_df.to_string(index=False))
        ep_df.to_csv(ROOT / "reports" / "historical_flood_episodes.csv", index=False)

    # Monthly distribution of floods
    print(f"\n--- Flood days (H >= {THRESHOLD_M:.1f}m) by calendar month ---")
    df["month"] = df["date"].dt.month
    m_cnt = df[df["cerences_h_max_m"] >= THRESHOLD_M].groupby("month").size()
    for m in range(1, 13):
        if m in m_cnt.index:
            print(f"  Month {m:02d}: {m_cnt[m]} days")

    # Correlations with Cérences H_max(t)
    print("\n--- Lag correlations with Cérences H_max(t) ---")
    for lag in [0, 1, 2, 3]:
        c_rain = df["cerences_h_max_m"].corr(df["basin_precip_upstream"].shift(lag))
        c_sc = df["cerences_h_max_m"].corr(df["sainte_cecile_h_max_m"].shift(lag))
        c_ai = df["cerences_h_max_m"].corr(df["airou_h_max_m"].shift(lag))
        c_so = df["cerences_h_max_m"].corr(df["soulles_h_max_m"].shift(lag))
        c_h = df["cerences_h_max_m"].corr(df["cerences_h_max_m"].shift(lag))
        print(f"  lag={lag}d | H_self={c_h:.3f} | SteCécile={c_sc:.3f} | Airou={c_ai:.3f} | Soulles={c_so:.3f} | Rain={c_rain:.3f}")

    # Plot 1: Full hydrograph + 2.5m threshold
    fig, axes = plt.subplots(2, 1, figsize=(14, 7), sharex=True, gridspec_kw={"height_ratios": [2.2, 1]})
    axes[0].plot(df["date"], df["cerences_h_max_m"], lw=0.7, color="#1f6feb", label="Hauteur max journalière (Cérences)")
    axes[0].axhline(THRESHOLD_WATCH_M, color="#d29922", ls=":", lw=1.2, label=f"Seuil vigilance ({THRESHOLD_WATCH_M:.1f} m)")
    axes[0].axhline(THRESHOLD_M, color="#d73a49", ls="--", lw=1.5, label=f"Seuil inondation ({THRESHOLD_M:.1f} m)")
    if not exceed.empty:
        axes[0].scatter(exceed["date"], exceed["cerences_h_max_m"], color="#d73a49", s=16, zorder=5)
    axes[0].set_ylabel("Hauteur max (m)")
    axes[0].set_title("La Sienne à Cérences (I711101001) — Historique 2009–2026")
    axes[0].legend(loc="upper left")
    axes[0].grid(alpha=0.25)

    axes[1].bar(df["date"], df["basin_precip_upstream"], width=2, color="#2ea043", alpha=0.7, label="Pluie bassin amont (mm/j)")
    axes[1].set_ylabel("Pluie (mm/j)")
    axes[1].legend(loc="upper left")
    axes[1].grid(alpha=0.25)
    fig.tight_layout()
    fig.savefig(FIG_DIR / "01_hydrograph_2009_2026.png", dpi=150)
    plt.close(fig)

    # Plot 2: Rating curve H vs Q colored by year (datum shift audit)
    fig, ax = plt.subplots(figsize=(8, 6))
    valid = df.dropna(subset=["cerences_h_max_m", "cerences_q_max_m3s"])
    sc = ax.scatter(
        valid["cerences_q_max_m3s"],
        valid["cerences_h_max_m"],
        c=valid["year"],
        cmap="viridis",
        s=6,
        alpha=0.5,
    )
    ax.axhline(THRESHOLD_WATCH_M, color="#d29922", ls=":", lw=1.1, label="Vigilance 2.5 m")
    ax.axhline(THRESHOLD_M, color="#d73a49", ls="--", lw=1.4, label="Inondation 3.0 m")
    plt.colorbar(sc, ax=ax, label="Année")
    ax.set_xlabel("Débit max journalier QIXnJ (m³/s)")
    ax.set_ylabel("Hauteur max journalière HIXnJ (m)")
    ax.set_title("Courbe de tarage (H vs Q) à Cérences — Contrôle de stabilité 2009–2026")
    ax.legend()
    ax.grid(alpha=0.25)
    fig.tight_layout()
    fig.savefig(FIG_DIR / "02_rating_curve_stability.png", dpi=150)
    plt.close(fig)

    print(f"\nSaved EDA figures to {FIG_DIR}")


if __name__ == "__main__":
    run_eda()
