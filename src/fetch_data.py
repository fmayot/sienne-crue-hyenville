"""
Fetch historical hydrometric data (Hub'Eau API v2) and watershed weather reanalysis
(Open-Meteo Archive + recent Forecast past_days) for the Sienne basin.
Includes per-station/per-point caching and retry/backoff for reliability.
"""
from __future__ import annotations

import json
import time
from datetime import date, timedelta
from pathlib import Path

import pandas as pd
import requests

DATA_DIR = Path(__file__).resolve().parent.parent / "data"
RAW_DIR = DATA_DIR / "raw"
CACHE_DIR = RAW_DIR / "cache"
CACHE_DIR.mkdir(parents=True, exist_ok=True)

HUBEAU_BASE = "https://hubeau.eaufrance.fr/api/v2/hydrometrie"
OPEN_METEO_ARCHIVE = "https://archive-api.open-meteo.com/v1/archive"
OPEN_METEO_FORECAST = "https://api.open-meteo.com/v1/forecast"

SESSION = requests.Session()
SESSION.headers.update({"User-Agent": "SienneFloodModel/1.0"})

# Active stations in the Sienne & adjacent Soulles watershed
STATIONS = {
    "cerences": {
        "code": "I711101001",
        "name": "La Sienne à Cérences",
        "lat": 48.9210,
        "lon": -1.4265,
        "role": "target",
    },
    "sainte_cecile": {
        "code": "I702102001",
        "name": "La Sienne à Sainte-Cécile",
        "lat": 48.8370,
        "lon": -1.2017,
        "role": "upstream_sienne",
    },
    "saint_sever": {
        "code": "I700104001",
        "name": "La Sienne à Saint-Sever-Calvados",
        "lat": 48.8075,
        "lon": -1.0481,
        "role": "headwaters_sienne",
    },
    "airou": {
        "code": "I710202001",
        "name": "L'Airou au Mesnil-Rogues",
        "lat": 48.8671,
        "lon": -1.3652,
        "role": "tributary_airou",
    },
    "soulles": {
        "code": "I722202001",
        "name": "La Soulles à Coutances",
        "lat": 49.0364,
        "lon": -1.4443,
        "role": "estuary_confluence",
    },
}

# Representative weather points across the Sienne watershed + estuary (Hyenville)
WEATHER_POINTS = {
    "amont_est": {"name": "Saint-Sever / Le Gast", "lat": 48.81, "lon": -1.05},
    "amont_centre": {"name": "Villedieu / Sainte-Cécile", "lat": 48.84, "lon": -1.21},
    "amont_airou": {"name": "Airou / Gavray", "lat": 48.88, "lon": -1.36},
    "aval_hyenville": {"name": "Cérences / Hyenville", "lat": 48.98, "lon": -1.47},
}

START_DATE = "2009-01-01"


def get_with_retry(url: str, params: dict | None = None, timeout: int = 90, retries: int = 4) -> requests.Response:
    """HTTP GET with exponential backoff on timeouts / 5xx / 429."""
    last_err = None
    for attempt in range(retries):
        try:
            r = SESSION.get(url, params=params, timeout=timeout)
            if r.status_code in (200, 206):
                return r
            if r.status_code == 429:
                wait = 62
                print(f"   HTTP 429 (rate limit), sleeping {wait}s...", flush=True)
                time.sleep(wait)
                continue
            if r.status_code in (500, 502, 503, 504):
                wait = 2 ** (attempt + 1)
                print(f"   HTTP {r.status_code}, retrying in {wait}s...", flush=True)
                time.sleep(wait)
                continue
            r.raise_for_status()
        except requests.RequestException as exc:
            last_err = exc
            wait = 2 ** (attempt + 1)
            print(f"   Request error ({type(exc).__name__}), retrying in {wait}s...", flush=True)
            time.sleep(wait)
    raise RuntimeError(f"Failed GET {url} after {retries} attempts: {last_err}")


def fetch_hubeau_obs_elab(code_station: str, grandeur: str, start_date: str) -> pd.DataFrame:
    """Download elaborated daily observations via Hub'Eau API v2 with pagination & minimal fields."""
    url = f"{HUBEAU_BASE}/obs_elab"
    params = {
        "code_entite": code_station,
        "grandeur_hydro_elab": grandeur,
        "date_debut_obs_elab": start_date,
        "fields": "date_obs_elab,resultat_obs_elab,code_qualification",
        "size": 5000,
    }
    rows = []
    while url:
        r = get_with_retry(url, params=params, timeout=90)
        payload = r.json()
        rows.extend(payload.get("data", []))
        url = payload.get("next")
        params = None
        if url:
            time.sleep(0.1)
    if not rows:
        return pd.DataFrame(columns=["date", "value"])
    df = pd.DataFrame(rows)
    df = df[["date_obs_elab", "resultat_obs_elab"]].copy()
    df.columns = ["date", "value"]
    df["date"] = pd.to_datetime(df["date"]).dt.normalize()
    df["value"] = pd.to_numeric(df["value"], errors="coerce")
    return df.sort_values("date").drop_duplicates("date", keep="last")


def fetch_hubeau_tr_daily(code_station: str, grandeur: str, days: int = 15) -> pd.DataFrame:
    """Download recent real-time observations (H or Q) and aggregate to daily max/mean."""
    start_iso = (date.today() - timedelta(days=days)).isoformat() + "T00:00:00Z"
    url = f"{HUBEAU_BASE}/observations_tr"
    params = {
        "code_entite": code_station,
        "grandeur_hydro": grandeur,
        "date_debut_obs": start_iso,
        "fields": "date_obs,resultat_obs",
        "size": 5000,
    }
    rows = []
    while url:
        try:
            r = get_with_retry(url, params=params, timeout=60, retries=3)
        except Exception:
            break
        payload = r.json()
        rows.extend(payload.get("data", []))
        url = payload.get("next")
        params = None
        if len(rows) > 50000:
            break
    if not rows:
        return pd.DataFrame(columns=["date", "tr_max", "tr_mean", "n_obs"])
    df = pd.DataFrame(rows)
    df["dt"] = pd.to_datetime(df["date_obs"], utc=True).dt.tz_convert("Europe/Paris")
    df["date"] = df["dt"].dt.tz_localize(None).dt.normalize()
    df["val"] = pd.to_numeric(df["resultat_obs"], errors="coerce")
    return df.groupby("date")["val"].agg(tr_max="max", tr_mean="mean", n_obs="count").reset_index()


def download_all_hydro(use_cache: bool = True) -> pd.DataFrame:
    """Download all stations from Hub'Eau (cached per station) and merge into one daily DataFrame."""
    merged = None
    for key, meta in STATIONS.items():
        cache_file = CACHE_DIR / f"hydro_{key}.csv"
        if use_cache and cache_file.exists():
            print(f"[Hub'Eau] Loading cached {key} from {cache_file.name}", flush=True)
            st = pd.read_csv(cache_file, parse_dates=["date"])
        else:
            code = meta["code"]
            print(f"[Hub'Eau] Downloading {key} ({code} - {meta['name']})...", flush=True)
            station_dfs = []
            for g, col_suffix in [("HIXnJ", "h_max_mm"), ("QmnJ", "q_mean_ls"), ("QIXnJ", "q_max_ls")]:
                df_g = fetch_hubeau_obs_elab(code, g, START_DATE)
                col_name = f"{key}_{col_suffix}"
                df_g = df_g[["date", "value"]].rename(columns={"value": col_name})
                station_dfs.append(df_g)
                dmin = df_g["date"].min().date() if len(df_g) else None
                dmax = df_g["date"].max().date() if len(df_g) else None
                print(f"   {g:6s}: {len(df_g):5d} days ({dmin} -> {dmax})", flush=True)

            st = station_dfs[0]
            for nxt in station_dfs[1:]:
                st = st.merge(nxt, on="date", how="outer")

            tr_h = fetch_hubeau_tr_daily(code, "H", days=15)
            tr_q = fetch_hubeau_tr_daily(code, "Q", days=15)
            if not tr_h.empty:
                st = st.merge(tr_h[["date", "tr_max"]].rename(columns={"tr_max": "_tr_hmax"}), on="date", how="outer")
                st[f"{key}_h_max_mm"] = st[f"{key}_h_max_mm"].fillna(st["_tr_hmax"])
                st = st.drop(columns=["_tr_hmax"])
            if not tr_q.empty:
                st = st.merge(
                    tr_q[["date", "tr_mean", "tr_max"]].rename(columns={"tr_mean": "_tr_qmean", "tr_max": "_tr_qmax"}),
                    on="date",
                    how="outer",
                )
                st[f"{key}_q_mean_ls"] = st[f"{key}_q_mean_ls"].fillna(st["_tr_qmean"])
                st[f"{key}_q_max_ls"] = st[f"{key}_q_max_ls"].fillna(st["_tr_qmax"])
                st = st.drop(columns=["_tr_qmean", "_tr_qmax"])

            st[f"{key}_h_max_m"] = st[f"{key}_h_max_mm"] / 1000.0
            st[f"{key}_q_mean_m3s"] = st[f"{key}_q_mean_ls"] / 1000.0
            st[f"{key}_q_max_m3s"] = st[f"{key}_q_max_ls"] / 1000.0
            st = st.drop(columns=[f"{key}_h_max_mm", f"{key}_q_mean_ls", f"{key}_q_max_ls"])
            st = st.sort_values("date").reset_index(drop=True)
            st.to_csv(cache_file, index=False)

        merged = st if merged is None else merged.merge(st, on="date", how="outer")

    merged = merged.sort_values("date").reset_index(drop=True)
    out_path = RAW_DIR / "hydro_daily.csv"
    merged.to_csv(out_path, index=False)
    print(f"[Hub'Eau] Saved {len(merged)} rows to {out_path}", flush=True)
    return merged


def fetch_open_meteo_daily(lat: float, lon: float, start_date: str, end_date: str) -> pd.DataFrame:
    """Fetch daily meteorological variables from Open-Meteo Archive API (ERA5)."""
    daily_vars = [
        "precipitation_sum",
        "rain_sum",
        "snowfall_sum",
        "precipitation_hours",
        "temperature_2m_mean",
        "temperature_2m_min",
        "temperature_2m_max",
        "et0_fao_evapotranspiration",
        "wind_speed_10m_max",
        "wind_direction_10m_dominant",
    ]
    params = {
        "latitude": lat,
        "longitude": lon,
        "start_date": start_date,
        "end_date": end_date,
        "daily": ",".join(daily_vars),
        "timezone": "Europe/Paris",
    }
    r = get_with_retry(OPEN_METEO_ARCHIVE, params=params, timeout=90)
    df = pd.DataFrame(r.json()["daily"])
    df["date"] = pd.to_datetime(df["time"])
    return df.drop(columns=["time"])


def fetch_open_meteo_soil_pressure_yearly(lat: float, lon: float, start_year: int, end_date: str) -> pd.DataFrame:
    """Fetch hourly soil moisture and MSLP in 4-year chunks and aggregate daily."""
    end_dt = date.fromisoformat(end_date)
    chunks = []
    cur_year = start_year
    while cur_year <= end_dt.year:
        s_dt = f"{cur_year}-01-01"
        e_year = min(cur_year + 8, end_dt.year)
        e_dt = end_date if e_year == end_dt.year else f"{e_year}-12-31"
        params = {
            "latitude": lat,
            "longitude": lon,
            "start_date": s_dt,
            "end_date": e_dt,
            "hourly": "soil_moisture_0_to_7cm,soil_moisture_7_to_28cm,soil_moisture_28_to_100cm,pressure_msl",
            "timezone": "Europe/Paris",
        }
        r = get_with_retry(OPEN_METEO_ARCHIVE, params=params, timeout=120)
        h = pd.DataFrame(r.json()["hourly"])
        h["date"] = pd.to_datetime(h["time"]).dt.normalize()
        daily = h.groupby("date").agg(
            soil_m_0_7=("soil_moisture_0_to_7cm", "mean"),
            soil_m_7_28=("soil_moisture_7_to_28cm", "mean"),
            soil_m_28_100=("soil_moisture_28_to_100cm", "mean"),
            pressure_msl_mean=("pressure_msl", "mean"),
            pressure_msl_min=("pressure_msl", "min"),
        ).reset_index()
        chunks.append(daily)
        print(f"   Soil/pressure chunk {s_dt} -> {e_dt}: {len(daily)} days", flush=True)
        cur_year = e_year + 1
        time.sleep(0.25)
    return pd.concat(chunks, ignore_index=True).drop_duplicates("date").sort_values("date")


def fetch_recent_weather_patch(lat: float, lon: float) -> tuple[pd.DataFrame, pd.DataFrame]:
    """Patch the last ~14 days (where ERA5 lags) using Open-Meteo Forecast API past_days."""
    daily_vars = [
        "precipitation_sum",
        "rain_sum",
        "snowfall_sum",
        "precipitation_hours",
        "temperature_2m_mean",
        "temperature_2m_min",
        "temperature_2m_max",
        "et0_fao_evapotranspiration",
        "wind_speed_10m_max",
        "wind_direction_10m_dominant",
    ]
    params = {
        "latitude": lat,
        "longitude": lon,
        "past_days": 14,
        "forecast_days": 1,
        "daily": ",".join(daily_vars),
        "hourly": "pressure_msl,soil_moisture_3_to_9cm,soil_moisture_9_to_27cm,soil_moisture_27_to_81cm",
        "timezone": "Europe/Paris",
    }
    r = get_with_retry(OPEN_METEO_FORECAST, params=params, timeout=60)
    j = r.json()
    d = pd.DataFrame(j["daily"])
    d["date"] = pd.to_datetime(d["time"])
    d = d.drop(columns=["time"])

    h = pd.DataFrame(j["hourly"])
    h["date"] = pd.to_datetime(h["time"]).dt.normalize()
    sp = h.groupby("date").agg(
        soil_m_0_7=("soil_moisture_3_to_9cm", "mean"),
        soil_m_7_28=("soil_moisture_9_to_27cm", "mean"),
        soil_m_28_100=("soil_moisture_27_to_81cm", "mean"),
        pressure_msl_mean=("pressure_msl", "mean"),
        pressure_msl_min=("pressure_msl", "min"),
    ).reset_index()
    return d, sp


def download_all_weather(use_cache: bool = True) -> pd.DataFrame:
    """Download multi-point daily weather + basin soil moisture & estuary pressure."""
    archive_end = (date.today() - timedelta(days=5)).isoformat()
    merged = None
    for key, meta in WEATHER_POINTS.items():
        cache_file = CACHE_DIR / f"wx_{key}.csv"
        if use_cache and cache_file.exists():
            print(f"[Open-Meteo] Loading cached {key}", flush=True)
            df_pt = pd.read_csv(cache_file, parse_dates=["date"])
        else:
            print(f"[Open-Meteo] Downloading daily archive for {key} ({meta['name']})...", flush=True)
            df_pt = fetch_open_meteo_daily(meta["lat"], meta["lon"], START_DATE, archive_end)
            patch_d, _ = fetch_recent_weather_patch(meta["lat"], meta["lon"])
            df_pt = pd.concat([df_pt, patch_d], ignore_index=True).drop_duplicates("date", keep="first")
            df_pt = df_pt.sort_values("date")
            rename_map = {c: f"wx_{key}_{c}" for c in df_pt.columns if c != "date"}
            df_pt = df_pt.rename(columns=rename_map)
            df_pt.to_csv(cache_file, index=False)
            time.sleep(0.25)

        merged = df_pt if merged is None else merged.merge(df_pt, on="date", how="outer")

    sp_cache = CACHE_DIR / "wx_soil_pressure.csv"
    if use_cache and sp_cache.exists():
        print("[Open-Meteo] Loading cached soil moisture & MSLP", flush=True)
        sp = pd.read_csv(sp_cache, parse_dates=["date"])
    else:
        print("[Open-Meteo] Downloading soil moisture & MSLP (basin center)...", flush=True)
        sp_archive = fetch_open_meteo_soil_pressure_yearly(48.86, -1.28, 2009, archive_end)
        _, sp_patch = fetch_recent_weather_patch(48.86, -1.28)
        sp = pd.concat([sp_archive, sp_patch], ignore_index=True).drop_duplicates("date", keep="first")
        sp = sp.sort_values("date")
        sp.to_csv(sp_cache, index=False)

    merged = merged.merge(sp, on="date", how="left")

    precip_cols = [f"wx_{k}_precipitation_sum" for k in WEATHER_POINTS]
    upstream_precip_cols = [f"wx_{k}_precipitation_sum" for k in ("amont_est", "amont_centre", "amont_airou")]
    et0_cols = [f"wx_{k}_et0_fao_evapotranspiration" for k in WEATHER_POINTS]
    temp_cols = [f"wx_{k}_temperature_2m_mean" for k in WEATHER_POINTS]
    phours_cols = [f"wx_{k}_precipitation_hours" for k in WEATHER_POINTS]

    merged["basin_precip_mean"] = merged[precip_cols].mean(axis=1)
    merged["basin_precip_upstream"] = merged[upstream_precip_cols].mean(axis=1)
    merged["basin_precip_max"] = merged[precip_cols].max(axis=1)
    merged["basin_et0_mean"] = merged[et0_cols].mean(axis=1)
    merged["basin_temp_mean"] = merged[temp_cols].mean(axis=1)
    merged["basin_precip_hours"] = merged[phours_cols].mean(axis=1)

    out_path = RAW_DIR / "weather_daily.csv"
    merged.to_csv(out_path, index=False)
    print(f"[Open-Meteo] Saved {len(merged)} rows to {out_path}", flush=True)
    return merged


if __name__ == "__main__":
    hydro = download_all_hydro(use_cache=True)
    weather = download_all_weather(use_cache=True)
    summary = {
        "hydro_rows": len(hydro),
        "hydro_start": str(hydro["date"].min().date()),
        "hydro_end": str(hydro["date"].max().date()),
        "weather_rows": len(weather),
        "weather_start": str(weather["date"].min().date()),
        "weather_end": str(weather["date"].max().date()),
    }
    (RAW_DIR / "fetch_summary.json").write_text(json.dumps(summary, indent=2))
    print("\nFetch complete:", json.dumps(summary, indent=2), flush=True)
