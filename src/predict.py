"""
Live operational 7-day flood forecasting engine for La Sienne à Cérences (I711101001)
and Hyenville (500m from Pont d'Hyenville, with Havre de la Sienne tidal/surge context).

Two-tier recall-first architecture (zero false negatives priority):
  - Tier 1 (J+1..J+4): High-precision multi-model forecast (Météo-France, ECMWF, GFS)
                       + 51-member ECMWF IFS Ensemble
  - Tier 2 (J+5..J+7): Early-warning outlook driven by 51-member ECMWF IFS Ensemble
                       + ECMWF & GFS deterministic models

Outputs:
  - web/data/forecast.json        (for PWA hosted on GitHub Pages / Cloudflare Pages)
  - web/data/forecast_bundle.js   (for direct local double-click on web/index.html)
  - reports/latest_forecast.json
  - reports/figures/latest_forecast.png
  - Optional push alerts via ntfy.sh and/or Telegram (--notify)

Usage:
  .venv/bin/python3 src/predict.py
  .venv/bin/python3 src/predict.py --notify
  .venv/bin/python3 src/predict.py --json
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import time
import warnings
from datetime import date, datetime, timedelta
from pathlib import Path

os.environ.setdefault("MPLCONFIGDIR", "/tmp/matplotlib")
warnings.filterwarnings("ignore")

import joblib
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import requests
from scipy.interpolate import interp1d
from scipy.stats import t as student_t

from features import build_base_dataframe, build_features_for_horizon
from fetch_data import HUBEAU_BASE, OPEN_METEO_FORECAST, STATIONS, WEATHER_POINTS, get_with_retry
from tides import estimate_tide_features

ROOT = Path(__file__).resolve().parent.parent
MODELS_PATH = ROOT / "models" / "sienne_models.joblib"
REPORTS_DIR = ROOT / "reports"
FIG_DIR = REPORTS_DIR / "figures"
WEB_DATA_DIR = ROOT / "web" / "data"
FIG_DIR.mkdir(parents=True, exist_ok=True)
WEB_DATA_DIR.mkdir(parents=True, exist_ok=True)

OPEN_METEO_ENSEMBLE = "https://ensemble-api.open-meteo.com/v1/ensemble"

WX_MODELS = {
    "meteofrance": {"api_model": "meteofrance_seamless", "label": "Météo-France (AROME/ARPEGE)", "max_h": 4},
    "ecmwf": {"api_model": "ecmwf_ifs025", "label": "ECMWF IFS", "max_h": 7},
    "gfs": {"api_model": "gfs_seamless", "label": "NOAA GFS", "max_h": 7},
}

HORIZONS = [1, 2, 3, 4, 5, 6, 7]
LEVEL_RANK = {"GREEN": 0, "YELLOW": 1, "ORANGE": 2, "RED": 3}


def q_to_h(q_vals: np.ndarray, rc: dict) -> np.ndarray:
    q_arr = np.clip(np.asarray(q_vals, dtype=float), 0.1, 300.0)
    f_interp = interp1d(rc["q_grid"], rc["h_grid"], bounds_error=False, fill_value=(rc["h_grid"][0], rc["h_grid"][-1]))
    h_out = f_interp(q_arr)
    above = q_arr > rc["q_max_fit"]
    if np.any(above):
        h_out[above] = rc["h_at_q_max"] + rc["extrap_slope"] * np.log(q_arr[above] / rc["q_max_fit"])
    return h_out


def exceedance_prob(y_pred: float, threshold: float, scale_params: dict, extra_sigma: float = 0.0) -> float:
    excess = max(float(y_pred) - 0.5, 0.0)
    sigma = float(np.sqrt(scale_params["a"] ** 2 + (scale_params["b"] * excess) ** 2 + extra_sigma ** 2))
    return float(student_t.sf(threshold, df=scale_params["df_t"], loc=y_pred, scale=sigma))


def predict_ridge_safe(ridge_pipeline, X: pd.DataFrame) -> np.ndarray:
    """
    Version-independent NumPy inference for sklearn Pipeline(SimpleImputer -> StandardScaler -> Ridge),
    avoiding cross-version sklearn SimpleImputer pickle attribute mismatches (e.g. _fill_dtype).
    """
    X_arr = X.to_numpy(dtype=float, copy=True)
    medians = np.asarray(ridge_pipeline.named_steps["imp"].statistics_, dtype=float)
    nan_mask = np.isnan(X_arr)
    if np.any(nan_mask):
        X_arr[nan_mask] = np.take(medians, np.where(nan_mask)[1])
    scaler = ridge_pipeline.named_steps["scaler"]
    scale = np.where(scaler.scale_ == 0.0, 1.0, scaler.scale_)
    X_std = (X_arr - scaler.mean_) / scale
    rg = ridge_pipeline.named_steps["ridge"]
    return X_std @ rg.coef_ + float(rg.intercept_)


def predict_ensemble_vectorized(h_art: dict, X: pd.DataFrame, h0_vals: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Run the 3-model ensemble + P10/P90 quantiles on a DataFrame X (1 or 51 rows)."""
    bundle = h_art["bundle"]
    w = h_art["weights"]
    pred_a = np.clip(h0_vals + bundle["lgb_h"].predict(X), 0.15, 5.0)
    pred_q = np.expm1(np.clip(bundle["lgb_q"].predict(X), 0.0, 6.0))
    pred_b = np.clip(q_to_h(pred_q, bundle["rc"]), 0.15, 5.0)
    pred_c = np.clip(h0_vals + predict_ridge_safe(bundle["ridge"], X), 0.15, 5.0)
    pred = w[0] * pred_a + w[1] * pred_b + w[2] * pred_c
    p10 = np.clip(h0_vals + bundle["q10"].predict(X), 0.15, 5.0)
    p90 = np.clip(h0_vals + bundle["q90"].predict(X), 0.15, 5.0)
    return pred, np.minimum(p10, pred), np.maximum(p90, pred)


def fetch_live_hydro(lookback_days: int = 75) -> tuple[pd.DataFrame, dict]:
    """Fetch recent daily hydrometry + latest real-time readings from Hub'Eau."""
    start_str = (date.today() - timedelta(days=lookback_days)).isoformat()
    tr_start_iso = (date.today() - timedelta(days=10)).isoformat() + "T00:00:00Z"

    merged = None
    latest_rt = {}

    for key, meta in STATIONS.items():
        code = meta["code"]
        dfs = []
        for g, col_suffix in [("HIXnJ", "h_max_mm"), ("QmnJ", "q_mean_ls"), ("QIXnJ", "q_max_ls")]:
            rows = []
            try:
                r = get_with_retry(
                    f"{HUBEAU_BASE}/obs_elab",
                    params={
                        "code_entite": code,
                        "grandeur_hydro_elab": g,
                        "date_debut_obs_elab": start_str,
                        "fields": "date_obs_elab,resultat_obs_elab",
                        "size": 1000,
                    },
                    timeout=45,
                )
                rows = r.json().get("data", [])
            except Exception as exc:
                print(f"Warning: Hub'Eau obs_elab failed for {key}/{g}: {exc}", file=sys.stderr)
            if rows:
                d = pd.DataFrame(rows)
                d["date"] = pd.to_datetime(d["date_obs_elab"]).dt.normalize()
                d[f"{key}_{col_suffix}"] = pd.to_numeric(d["resultat_obs_elab"], errors="coerce")
                dfs.append(d[["date", f"{key}_{col_suffix}"]].drop_duplicates("date", keep="last"))
            else:
                dfs.append(pd.DataFrame(columns=["date", f"{key}_{col_suffix}"]))

        st = dfs[0]
        for nxt in dfs[1:]:
            st = st.merge(nxt, on="date", how="outer")

        for g_tr in ("H", "Q"):
            try:
                r_tr = get_with_retry(
                    f"{HUBEAU_BASE}/observations_tr",
                    params={
                        "code_entite": code,
                        "grandeur_hydro": g_tr,
                        "date_debut_obs": tr_start_iso,
                        "fields": "date_obs,resultat_obs",
                        "size": 5000,
                    },
                    timeout=45,
                )
                rows_tr = r_tr.json().get("data", [])
            except Exception:
                rows_tr = []
            if rows_tr:
                tr_df = pd.DataFrame(rows_tr)
                tr_df["dt"] = pd.to_datetime(tr_df["date_obs"], utc=True).dt.tz_convert("Europe/Paris")
                tr_df["val"] = pd.to_numeric(tr_df["resultat_obs"], errors="coerce")
                tr_df = tr_df.dropna(subset=["val"]).sort_values("dt")
                if not tr_df.empty:
                    last_row = tr_df.iloc[-1]
                    latest_rt.setdefault(key, {})[g_tr] = {
                        "time_local": last_row["dt"].strftime("%Y-%m-%d %H:%M"),
                        "value": round(float(last_row["val"]) / 1000.0, 3),
                    }
                    tr_df["date"] = tr_df["dt"].dt.tz_localize(None).dt.normalize()
                    agg = tr_df.groupby("date")["val"].agg(tr_max="max", tr_mean="mean").reset_index()
                    st = st.merge(agg, on="date", how="outer")
                    today_ts = pd.Timestamp(date.today())
                    if g_tr == "H":
                        st[f"{key}_h_max_mm"] = st[f"{key}_h_max_mm"].fillna(st["tr_max"])
                        mask_today = (st["date"] == today_ts) & st["tr_max"].notna()
                        st.loc[mask_today, f"{key}_h_max_mm"] = st.loc[mask_today, "tr_max"]
                    else:
                        st[f"{key}_q_mean_ls"] = st[f"{key}_q_mean_ls"].fillna(st["tr_mean"])
                        st[f"{key}_q_max_ls"] = st[f"{key}_q_max_ls"].fillna(st["tr_max"])
                        mask_today = (st["date"] == today_ts) & st["tr_max"].notna()
                        st.loc[mask_today, f"{key}_q_mean_ls"] = st.loc[mask_today, "tr_mean"]
                        st.loc[mask_today, f"{key}_q_max_ls"] = st.loc[mask_today, "tr_max"]
                    st = st.drop(columns=["tr_max", "tr_mean"])

        st[f"{key}_h_max_m"] = st[f"{key}_h_max_mm"] / 1000.0
        st[f"{key}_q_mean_m3s"] = st[f"{key}_q_mean_ls"] / 1000.0
        st[f"{key}_q_max_m3s"] = st[f"{key}_q_max_ls"] / 1000.0
        st = st.drop(columns=[f"{key}_h_max_mm", f"{key}_q_mean_ls", f"{key}_q_max_ls"])

        merged = st if merged is None else merged.merge(st, on="date", how="outer")

    return merged.sort_values("date").reset_index(drop=True), latest_rt


def fetch_soil_and_pressure(past_days: int = 5, forecast_days: int = 9) -> pd.DataFrame:
    """
    Fetch shared soil moisture + sea-level pressure at basin center once.
    Uses past_days=5 (features only use t0, diff3, and future MSLP), cutting Open-Meteo
    hourly API weight by ~6x, with graceful fallback to last cached soil moisture if 429 occurs.
    """
    params_sp = {
        "latitude": 48.86,
        "longitude": -1.28,
        "past_days": past_days,
        "forecast_days": forecast_days,
        "hourly": "pressure_msl,soil_moisture_3_to_9cm,soil_moisture_9_to_27cm,soil_moisture_27_to_81cm",
        "timezone": "Europe/Paris",
    }
    try:
        r_sp = get_with_retry(OPEN_METEO_FORECAST, params=params_sp, timeout=45)
        h = pd.DataFrame(r_sp.json()["hourly"])
        h["date"] = pd.to_datetime(h["time"]).dt.normalize()
        return h.groupby("date").agg(
            soil_m_0_7=("soil_moisture_3_to_9cm", "mean"),
            soil_m_7_28=("soil_moisture_9_to_27cm", "mean"),
            soil_m_28_100=("soil_moisture_27_to_81cm", "mean"),
            pressure_msl_mean=("pressure_msl", "mean"),
            pressure_msl_min=("pressure_msl", "min"),
        ).reset_index()
    except Exception as exc:
        print(f"Warning: soil/pressure fetch failed ({exc}); using cached/fallback values.", file=sys.stderr)
        last_sm = 0.37
        prev_json = REPORTS_DIR / "latest_forecast.json"
        if prev_json.exists():
            try:
                prev = json.loads(prev_json.read_text(encoding="utf-8"))
                sm = prev.get("current_state", {}).get("soil_moisture_7_28")
                if sm is not None and np.isfinite(float(sm)):
                    last_sm = float(sm)
            except Exception:
                pass
        dates = pd.date_range(date.today() - timedelta(days=past_days), date.today() + timedelta(days=forecast_days), freq="D")
        return pd.DataFrame({
            "date": dates,
            "soil_m_0_7": last_sm,
            "soil_m_7_28": last_sm,
            "soil_m_28_100": last_sm,
            "pressure_msl_mean": 1013.0,
            "pressure_msl_min": 1013.0,
        })


def fetch_live_weather_for_model(api_model: str, sp_df: pd.DataFrame, past_days: int = 65, forecast_days: int = 9) -> pd.DataFrame:
    """
    Fetch past + forecast daily weather for ALL 4 watershed points in a SINGLE batched
    multi-coordinate Open-Meteo request (4x fewer HTTP calls -> avoids shared-IP 429).
    """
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
    keys = list(WEATHER_POINTS.keys())
    params = {
        "latitude": ",".join(str(WEATHER_POINTS[k]["lat"]) for k in keys),
        "longitude": ",".join(str(WEATHER_POINTS[k]["lon"]) for k in keys),
        "past_days": past_days,
        "forecast_days": forecast_days,
        "daily": ",".join(daily_vars),
        "models": api_model,
        "timezone": "Europe/Paris",
    }
    r = get_with_retry(OPEN_METEO_FORECAST, params=params, timeout=45)
    payload = r.json()
    items = payload if isinstance(payload, list) else [payload]

    merged = None
    for key, item in zip(keys, items):
        d = pd.DataFrame(item["daily"])
        d["date"] = pd.to_datetime(d["time"]).dt.normalize()
        d = d.drop(columns=["time"])
        d = d.rename(columns={c: f"wx_{key}_{c}" for c in d.columns if c != "date"})
        merged = d if merged is None else merged.merge(d, on="date", how="outer")

    merged = merged.merge(sp_df, on="date", how="left")
    precip_cols = [f"wx_{k}_precipitation_sum" for k in WEATHER_POINTS]
    up_cols = [f"wx_{k}_precipitation_sum" for k in ("amont_est", "amont_centre", "amont_airou")]
    et0_cols = [f"wx_{k}_et0_fao_evapotranspiration" for k in WEATHER_POINTS]
    temp_cols = [f"wx_{k}_temperature_2m_mean" for k in WEATHER_POINTS]
    hrs_cols = [f"wx_{k}_precipitation_hours" for k in WEATHER_POINTS]

    merged["basin_precip_mean"] = merged[precip_cols].mean(axis=1)
    merged["basin_precip_upstream"] = merged[up_cols].mean(axis=1)
    merged["basin_precip_max"] = merged[precip_cols].max(axis=1)
    merged["basin_et0_mean"] = merged[et0_cols].mean(axis=1)
    merged["basin_temp_mean"] = merged[temp_cols].mean(axis=1)
    merged["basin_precip_hours"] = merged[hrs_cols].mean(axis=1)
    return merged.sort_values("date").reset_index(drop=True)


def fetch_ecmwf_ensemble_precip(forecast_days: int = 9) -> pd.DataFrame:
    """
    Fetch all 51 daily precipitation trajectories (control + 50 perturbed members)
    from Open-Meteo ECMWF IFS Ensemble API at the Sienne upstream watershed center.
    """
    params = {
        "latitude": 48.85,
        "longitude": -1.25,
        "daily": "precipitation_sum",
        "models": "ecmwf_ifs025",
        "forecast_days": forecast_days,
        "timezone": "Europe/Paris",
    }
    r = get_with_retry(OPEN_METEO_ENSEMBLE, params=params, timeout=45)
    d = r.json().get("daily", {})
    df = pd.DataFrame(d)
    df["date"] = pd.to_datetime(df["time"]).dt.normalize()
    df = df.drop(columns=["time"])
    return df.sort_values("date").reset_index(drop=True)


def evaluate_ecmwf_51_members(
    artifacts: dict,
    base_template_df: pd.DataFrame,
    ens_precip_df: pd.DataFrame,
    issue_date: pd.Timestamp,
    h0: float,
    horizon: int,
) -> dict:
    """
    Substitute each of the 51 ECMWF Ensemble daily rainfall trajectories into the
    future days [issue_date+1 .. issue_date+horizon], build exact feature vectors,
    and run our trained hydrological ensemble across all 51 scenarios!
    """
    member_cols = [c for c in ens_precip_df.columns if c.startswith("precipitation_sum")]
    if not member_cols:
        return {"n_members": 0}

    h_art = artifacts["horizons"][horizon]
    feature_cols = h_art["feature_cols"]

    # Build baseline feature row at issue_date once, then update only future-rain-dependent features per member
    feat_base, _ = build_features_for_horizon(base_template_df, horizon=horizon)
    row_base = feat_base[feat_base["date"] == issue_date]
    if row_base.empty:
        return {"n_members": 0}

    # Pre-read static values at issue_date
    r0 = row_base.iloc[0]
    api80_0 = float(r0["api_80"])
    api85_0 = float(r0["api_85"])
    api95_0 = float(r0["api_95"])
    rain_past_2d = float(r0["rain_past_2d"])
    rain_past_5d = float(r0["rain_past_5d"])
    soil_mid = float(r0["soil_m_7_28_t0"]) if pd.notna(r0["soil_m_7_28_t0"]) else 0.37
    soil_deep = float(r0["soil_m_28_100_t0"]) if pd.notna(r0["soil_m_28_100_t0"]) else 0.36
    sat_factor = float(np.clip((soil_mid - 0.22) / 0.20, 0.05, 1.6))
    fcst_et0_sum = float(r0["fcst_rain_sum"] - r0["fcst_net_rain_sum"]) if pd.notna(r0["fcst_net_rain_sum"]) else 0.0

    # Align ensemble rainfall for future days t+1 .. t+horizon
    future_dates = [issue_date + pd.Timedelta(days=k) for k in range(1, horizon + 1)]
    ens_idx = ens_precip_df.set_index("date")
    if not all(fd in ens_idx.index for fd in future_dates):
        return {"n_members": 0}

    # Build 51-row feature matrix quickly
    rows = []
    for mc in member_cols:
        p_seq = [float(ens_idx.loc[fd, mc]) if pd.notna(ens_idx.loc[fd, mc]) else 0.0 for fd in future_dates]
        row_d = r0[feature_cols].copy()

        for back in range(0, min(4, horizon)):
            row_d[f"fcst_rain_tminus{back}"] = p_seq[horizon - 1 - back]

        p_sum = float(sum(p_seq))
        p_max = float(max(p_seq))
        p_2d = float(sum(p_seq[-min(2, horizon):]))
        p_3d = float(sum(p_seq[-min(3, horizon):]))
        p_5d = float(sum(p_seq[-min(5, horizon):]))

        api80_p = (0.80 ** horizon) * api80_0 + sum((0.80 ** (horizon - k)) * p_seq[k - 1] for k in range(1, horizon + 1))
        api85_p = (0.85 ** horizon) * api85_0 + sum((0.85 ** (horizon - k)) * p_seq[k - 1] for k in range(1, horizon + 1))
        api95_p = (0.95 ** horizon) * api95_0 + sum((0.95 ** (horizon - k)) * p_seq[k - 1] for k in range(1, horizon + 1))

        row_d["fcst_rain_sum"] = p_sum
        row_d["fcst_net_rain_sum"] = p_sum - fcst_et0_sum
        row_d["fcst_rain_max_day"] = p_max
        row_d["fcst_rain_target_2d"] = p_2d
        row_d["fcst_rain_target_3d"] = p_3d
        row_d["fcst_rain_target_5d"] = p_5d
        row_d["api80_projected"] = api80_p
        row_d["api85_projected"] = api85_p
        row_d["api95_projected"] = api95_p
        row_d["storm_rain_past2_plus_fcst"] = rain_past_2d + p_sum
        row_d["storm_rain_past5_plus_fcst"] = rain_past_5d + p_sum
        row_d["eff_fcst_rain"] = p_sum * sat_factor
        row_d["eff_rain_target_3d"] = p_3d * sat_factor
        row_d["eff_api85_proj"] = api85_p * sat_factor
        row_d["fcst_rain_x_soil_mid"] = p_sum * soil_mid
        row_d["fcst_rain_x_soil_deep"] = p_sum * soil_deep
        row_d["rain3d_x_cerences_h"] = p_3d * h0
        row_d["storm_x_soil_mid"] = (rain_past_2d + p_sum) * soil_mid
        rows.append(row_d)

    X_ens = pd.DataFrame(rows, columns=feature_cols)
    preds, _, _ = predict_ensemble_vectorized(h_art, X_ens, np.full(len(X_ens), h0))

    return {
        "n_members": int(len(preds)),
        "mean_m": round(float(np.mean(preds)), 3),
        "p10_m": round(float(np.percentile(preds, 10)), 3),
        "p50_m": round(float(np.percentile(preds, 50)), 3),
        "p90_m": round(float(np.percentile(preds, 90)), 3),
        "max_m": round(float(np.max(preds)), 3),
        "n_ge_2_5m": int(np.sum(preds >= 2.50)),
        "n_ge_2_8m": int(np.sum(preds >= 2.80)),
        "n_ge_3_0m": int(np.sum(preds >= 3.00)),
        "pct_ge_3_0m": round(float(np.mean(preds >= 3.00)), 4),
    }


def compute_hyenville_estuary_risk(
    horizon: int,
    pred_h_m: float,
    p90_h_m: float,
    prob_flood: float,
    prob_watch: float,
    ens_stats: dict,
    tide_coeff: float,
    p_min_hpa: float,
    wind_kmh: float,
    wind_dir_deg: float,
    soulles_h_m: float,
) -> dict:
    """
    Recall-first (zero false negative priority) alerting rule for Hyenville:
      - Combines fluvial prediction, calibrated probability, 51-member ECMWF ensemble tail,
        and Havre de la Sienne tidal/surge braking.
    """
    baro_surge_cm = max(0.0, (1013.0 - p_min_hpa)) if np.isfinite(p_min_hpa) else 0.0
    is_onshore = np.isfinite(wind_dir_deg) and (200.0 <= wind_dir_deg <= 325.0)
    wind_surge_flag = is_onshore and np.isfinite(wind_kmh) and (wind_kmh >= 50.0)

    braking_notes = []
    braking_score = 0
    if tide_coeff >= 95:
        braking_score += 2
        braking_notes.append(f"Grande marée (coeff ~{tide_coeff:.0f})")
    elif tide_coeff >= 82:
        braking_score += 1
        braking_notes.append(f"Marée de vives-eaux (coeff ~{tide_coeff:.0f})")
    if baro_surge_cm >= 18:
        braking_score += 1
        braking_notes.append(f"Dépression creuse ({p_min_hpa:.0f} hPa, surcote ~+{baro_surge_cm:.0f} cm)")
    if wind_surge_flag:
        braking_score += 1
        braking_notes.append(f"Vent d'ouest/SO soutenu ({wind_kmh:.0f} km/h)")
    if np.isfinite(soulles_h_m) and soulles_h_m >= 1.4:
        braking_score += 1
        braking_notes.append(f"Soulles haute ({soulles_h_m:.2f} m à Coutances)")

    ens_n = ens_stats.get("n_members", 0)
    ens_frac_3m = (ens_stats.get("n_ge_3_0m", 0) / ens_n) if ens_n > 0 else 0.0
    ens_frac_25m = (ens_stats.get("n_ge_2_5m", 0) / ens_n) if ens_n > 0 else 0.0

    # Recall-first alert thresholds (deliberately conservative so real floods are never missed!)
    if (
        pred_h_m >= 2.95
        or prob_flood >= 0.25
        or ens_frac_3m >= 0.25
        or (pred_h_m >= 2.75 and braking_score >= 2)
    ):
        code, label = "RED", "ROUGE — RISQUE ÉLEVÉ D'INONDATION"
    elif (
        pred_h_m >= 2.65
        or prob_flood >= 0.08
        or ens_frac_3m >= 0.10
        or (p90_h_m >= 2.95 and pred_h_m >= 2.35)
        or (pred_h_m >= 2.45 and braking_score >= 2)
    ):
        code, label = "ORANGE", "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)"
    elif (
        pred_h_m >= 2.25
        or prob_watch >= 0.18
        or ens_frac_25m >= 0.18
        or (pred_h_m >= 2.05 and braking_score >= 2)
    ):
        code, label = "YELLOW", "JAUNE — VIGILANCE CRUE (à surveiller)"
    else:
        code, label = "GREEN", "VERT — SITUATION NORMALE"

    return {
        "alert_code": code,
        "alert_label": label,
        "estuary_braking_score": braking_score,
        "baro_surge_cm": round(baro_surge_cm, 1),
        "estuary_notes": braking_notes if braking_notes else ["Écoulement estuarien libre (pas de bouchon marée/surcote)"],
    }


ALERT_STATE_PATH = WEB_DATA_DIR / "last_alert_state.json"


def send_notifications(report: dict, force: bool = False) -> None:
    """
    Send smart anti-spam push alerts via ntfy.sh (iPhone/Android) and/or Telegram:
      - Immediate alert if risk level increases (e.g. GREEN -> YELLOW/ORANGE/RED)
      - Daily reminder (once per calendar day) if risk remains ORANGE or RED
      - All-clear notice if returning to GREEN after an ORANGE/RED episode
      - Or always if --force-notify is passed (for testing)
    """
    fcs = report["forecasts"]
    worst = max(fcs, key=lambda f: LEVEL_RANK[f["hyenville_risk"]["alert_code"]])
    max_code = worst["hyenville_risk"]["alert_code"]
    today_str = str(date.today())

    prev_state = {"last_code": "GREEN", "last_notified_date": ""}
    if ALERT_STATE_PATH.exists():
        try:
            prev_state = json.loads(ALERT_STATE_PATH.read_text(encoding="utf-8"))
        except Exception:
            pass

    prev_code = prev_state.get("last_code", "GREEN")
    prev_date = prev_state.get("last_notified_date", "")

    should_send = force
    is_all_clear = False
    if not should_send:
        if LEVEL_RANK[max_code] > LEVEL_RANK.get(prev_code, 0):
            should_send = True  # Escalation!
        elif max_code in ("ORANGE", "RED") and prev_date != today_str:
            should_send = True  # Once-per-day reminder during active flood alert
        elif max_code == "GREEN" and prev_code in ("ORANGE", "RED"):
            should_send = True  # All-clear after serious alert
            is_all_clear = True

    # Always persist state file so git add succeeds cleanly
    new_state = {
        "last_code": max_code,
        "last_notified_date": today_str if should_send else prev_date,
        "updated_at": report["generated_at"],
    }
    ALERT_STATE_PATH.write_text(json.dumps(new_state, indent=2), encoding="utf-8")

    if not should_send:
        return

    emoji = {"GREEN": "🟢", "YELLOW": "🟡", "ORANGE": "🟠", "RED": "🔴"}[max_code]
    cur_h = report["current_state"]["cerences_h_day_max_m"]
    peak = max(fcs, key=lambda f: f["pred_consensus_m"])
    if is_all_clear:
        title = "🟢 La Sienne (Hyenville) — Retour à la normale"
        lines = [
            f"Fin d'alerte : Cérences est à {cur_h:.2f} m.",
            f"Pic max prévu sur 7 jours : {peak['pred_consensus_m']:.2f} m ({peak['target_date']}).",
        ]
    else:
        title = f"{emoji} La Sienne (Hyenville) — {worst['hyenville_risk']['alert_label'].split('—')[0].strip()}"
        lines = [
            f"Niveau actuel à Cérences : {cur_h:.2f} m",
            f"Pic prévu : {peak['pred_consensus_m']:.2f} m le {peak['target_date']} (J+{peak['horizon_days']})",
            f"Risque max : {worst['hyenville_risk']['alert_label']} (J+{worst['horizon_days']} — {worst['target_date']})",
            f"Marée : coeff ~{worst['tide_coeff_est']:.0f} ({'; '.join(worst['hyenville_risk']['estuary_notes'])})",
        ]
    dash_url = os.environ.get("DASHBOARD_URL", "").strip()
    if dash_url:
        lines.append(f"Tableau de bord : {dash_url}")
    body = "\n".join(lines)

    # 1. Native Web Push (iPhone iOS 16.4+ PWA, Android, Desktop) via Cloudflare Worker + pywebpush
    push_worker = os.environ.get("PUSH_WORKER_URL", "").strip().rstrip("/")
    push_secret = os.environ.get("PUSH_API_SECRET", "").strip()
    vapid_priv = os.environ.get("VAPID_PRIVATE_KEY", "").strip()
    vapid_subj = os.environ.get("VAPID_SUBJECT", "mailto:fmayot@users.noreply.github.com").strip()
    if push_worker and push_secret and vapid_priv:
        try:
            from py_vapid import Vapid
            from pywebpush import WebPushException, webpush

            vapid_key = (
                Vapid.from_pem(vapid_priv.encode("utf-8"))
                if "BEGIN" in vapid_priv
                else vapid_priv
            )

            auth_headers = {"Authorization": f"Bearer {push_secret}"}
            r_subs = requests.get(f"{push_worker}/subscriptions", headers=auth_headers, timeout=15)
            r_subs.raise_for_status()
            items = r_subs.json().get("items", [])
            payload_json = json.dumps(
                {
                    "title": title,
                    "body": body,
                    "url": dash_url or "./index.html",
                    "tag": f"sienne-{max_code.lower()}",
                },
                ensure_ascii=False,
            )
            sent_ok, pruned = 0, 0
            for item in items:
                sub = item.get("subscription")
                sub_id = item.get("id")
                if not sub:
                    continue
                try:
                    webpush(
                        subscription_info=sub,
                        data=payload_json,
                        vapid_private_key=vapid_key,
                        vapid_claims={"sub": vapid_subj},
                        ttl=14400,
                    )
                    sent_ok += 1
                except WebPushException as exc:
                    status = exc.response.status_code if exc.response is not None else None
                    if status in (404, 410) and sub_id:
                        requests.delete(f"{push_worker}/subscriptions/{sub_id}", headers=auth_headers, timeout=10)
                        pruned += 1
                    else:
                        print(f"[WebPush] Error for {sub_id}: {exc}", file=sys.stderr)
            print(f"[WebPush] Delivered to {sent_ok}/{len(items)} subscribed device(s) (pruned {pruned} expired)")
        except Exception as exc:
            print(f"[WebPush] Failed: {exc}", file=sys.stderr)

    # 2. Optional fallback: ntfy.sh
    ntfy_topic = os.environ.get("NTFY_TOPIC", "").strip()
    if ntfy_topic:
        prio = {"GREEN": "default", "YELLOW": "default", "ORANGE": "high", "RED": "urgent"}[max_code]
        headers = {"Title": title.encode("utf-8"), "Priority": prio, "Tags": "ocean,warning"}
        if dash_url:
            headers["Click"] = dash_url
        try:
            requests.post(f"https://ntfy.sh/{ntfy_topic}", data=body.encode("utf-8"), headers=headers, timeout=15)
            print(f"[Notify] Sent ntfy push to topic '{ntfy_topic}' (level={max_code})")
        except Exception as exc:
            print(f"[Notify] ntfy failed: {exc}", file=sys.stderr)

    tg_token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    tg_chat = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if tg_token and tg_chat:
        try:
            requests.post(
                f"https://api.telegram.org/bot{tg_token}/sendMessage",
                json={"chat_id": tg_chat, "text": f"{title}\n\n{body}"},
                timeout=15,
            )
            print(f"[Notify] Sent Telegram message (level={max_code})")
        except Exception as exc:
            print(f"[Notify] Telegram failed: {exc}", file=sys.stderr)


def make_forecast_plot(hydro_df: pd.DataFrame, results: list[dict], issue_date: pd.Timestamp) -> None:
    recent = hydro_df[hydro_df["date"] >= issue_date - pd.Timedelta(days=12)].dropna(subset=["cerences_h_max_m"])
    fig, axes = plt.subplots(2, 1, figsize=(12, 6.8), sharex=True, gridspec_kw={"height_ratios": [2.4, 1]})

    axes[0].plot(recent["date"], recent["cerences_h_max_m"], "o-", color="#1f6feb", lw=2.2, ms=5, label="Observé Cérences")

    f_dates = [pd.Timestamp(r["target_date"]) for r in results]
    f_med = [r["pred_consensus_m"] for r in results]
    f_p10 = [r["pred_p10_m"] for r in results]
    f_p90 = [r["pred_p90_m"] for r in results]

    last_obs_date = recent["date"].iloc[-1]
    last_obs_h = recent["cerences_h_max_m"].iloc[-1]
    axes[0].plot([last_obs_date] + f_dates[:4], [last_obs_h] + f_med[:4], "s--", color="#d73a49", lw=2.2, ms=6, label="Prévision précise J+1..J+4")
    axes[0].plot(f_dates[3:], f_med[3:], "o:", color="#6e40c9", lw=2.2, ms=6, label="Tendance 51 scénarios J+5..J+7")
    axes[0].fill_between(f_dates, f_p10, f_p90, color="#0369a1", alpha=0.15, label="Fourchette P10–P90")

    axes[0].axhline(2.50, color="#d29922", ls=":", lw=1.4, label="Seuil vigilance (2,50 m)")
    axes[0].axhline(3.00, color="#d73a49", ls="--", lw=1.7, label="Seuil inondation Hyenville (3,00 m)")
    axes[0].set_ylabel("Hauteur max Cérences (m)")
    axes[0].set_ylim(0.2, max(3.3, max(f_p90) + 0.35))
    axes[0].set_title(f"Prévision Crue La Sienne à 7 jours — Cérences / Hyenville (émise le {issue_date.strftime('%d/%m/%Y')})")
    axes[0].legend(loc="upper left", fontsize=8, ncol=2)
    axes[0].grid(alpha=0.25)

    rains = [r["fcst_rain_day_mm"] for r in results]
    coeffs = [r["tide_coeff_est"] for r in results]
    axes[1].bar(f_dates, rains, width=0.55, color="#2ea043", alpha=0.75, label="Pluie prévue bassin amont (mm/j)")
    axes[1].set_ylabel("Pluie (mm/j)", color="#2ea043")
    axes[1].set_ylim(0, max(25.0, max(rains) * 1.4 + 5))
    axes[1].grid(alpha=0.25)

    ax2 = axes[1].twinx()
    ax2.plot(f_dates, coeffs, "o-", color="#6e40c9", lw=1.8, label="Coeff. marée estimé")
    ax2.axhline(85, color="#6e40c9", ls=":", lw=1, alpha=0.6)
    ax2.set_ylabel("Coeff. marée", color="#6e40c9")
    ax2.set_ylim(20, 120)
    axes[1].tick_params(axis="x", rotation=20)

    fig.tight_layout()
    fig.savefig(FIG_DIR / "latest_forecast.png", dpi=150)
    plt.close(fig)


def run_forecast(as_json: bool = False, notify: bool = False, force_notify: bool = False) -> dict:
    if not MODELS_PATH.exists():
        raise FileNotFoundError(f"Trained model file not found: {MODELS_PATH}. Run src/train_models.py first.")

    artifacts = joblib.load(MODELS_PATH)
    hydro_df, latest_rt = fetch_live_hydro(lookback_days=75)

    valid_cer = hydro_df.dropna(subset=["cerences_h_max_m"])
    issue_date = valid_cer["date"].max()
    current_row = valid_cer[valid_cer["date"] == issue_date].iloc[-1]
    h0 = float(current_row["cerences_h_max_m"])
    soulles_h0 = float(current_row["soulles_h_max_m"]) if pd.notna(current_row.get("soulles_h_max_m")) else np.nan

    # Fetch shared soil/MSLP once (past_days=5 only!), then 3 batched deterministic models + ECMWF Ensemble
    sp_df = fetch_soil_and_pressure(past_days=5, forecast_days=9)
    wx_by_model = {}
    for idx_m, (m_key, m_info) in enumerate(WX_MODELS.items()):
        if idx_m > 0:
            time.sleep(1.5)
        try:
            wx_by_model[m_key] = fetch_live_weather_for_model(m_info["api_model"], sp_df, past_days=65, forecast_days=9)
        except Exception as exc:
            print(f"Warning: failed to fetch {m_key}: {exc}", file=sys.stderr)

    if not wx_by_model:
        raise RuntimeError("Could not fetch forecast weather from any Open-Meteo NWP model.")

    try:
        ens_precip_df = fetch_ecmwf_ensemble_precip(forecast_days=9)
    except Exception as exc:
        print(f"Warning: failed to fetch ECMWF 51-member ensemble: {exc}", file=sys.stderr)
        ens_precip_df = pd.DataFrame()

    # Build base template for 51-member ensemble using ECMWF deterministic (or first available)
    ens_wx_template = wx_by_model["ecmwf"] if "ecmwf" in wx_by_model else next(iter(wx_by_model.values()))
    ens_base_df = build_base_dataframe(hydro_df, ens_wx_template)

    horizon_results = []
    for h in HORIZONS:
        h_art = artifacts["horizons"][h]
        feature_cols = h_art["feature_cols"]
        scale_params = h_art["scale_params"]
        nwp_extra_sigma = h_art["nwp_extra_sigma_m"]

        target_date = issue_date + pd.Timedelta(days=h)
        per_wx = {}

        for m_key, wx_df in wx_by_model.items():
            if h > WX_MODELS[m_key]["max_h"]:
                continue
            base = build_base_dataframe(hydro_df, wx_df)
            feat_df, _ = build_features_for_horizon(base, horizon=h)
            row = feat_df[feat_df["date"] == issue_date]
            if row.empty:
                continue
            X = row[feature_cols]
            if X[f"fcst_rain_tminus0"].isna().any():
                continue

            pred_arr, p10_arr, p90_arr = predict_ensemble_vectorized(h_art, X, np.array([h0]))
            pred_ens, p10, p90 = float(pred_arr[0]), float(p10_arr[0]), float(p90_arr[0])

            wx_target = wx_df[wx_df["date"] == target_date]
            rain_day_raw = float(wx_target["basin_precip_upstream"].iloc[0]) if not wx_target.empty else np.nan
            rain_cum_raw = float(row["fcst_rain_sum"].iloc[0]) if pd.notna(row["fcst_rain_sum"].iloc[0]) else np.nan
            if not np.isfinite(rain_day_raw):
                continue
            rain_day = rain_day_raw
            rain_cum = rain_cum_raw if np.isfinite(rain_cum_raw) else 0.0
            p_min = float(wx_target["pressure_msl_min"].iloc[0]) if (not wx_target.empty and "pressure_msl_min" in wx_target) else np.nan
            wind_max = float(wx_target["wx_aval_hyenville_wind_speed_10m_max"].iloc[0]) if (not wx_target.empty and "wx_aval_hyenville_wind_speed_10m_max" in wx_target) else np.nan
            wind_dir = float(wx_target["wx_aval_hyenville_wind_direction_10m_dominant"].iloc[0]) if (not wx_target.empty and "wx_aval_hyenville_wind_direction_10m_dominant" in wx_target) else np.nan

            per_wx[m_key] = {
                "pred_m": round(pred_ens, 3),
                "p10_m": round(p10, 3),
                "p90_m": round(p90, 3),
                "rain_day_mm": round(rain_day, 1),
                "rain_cum_mm": round(rain_cum, 1),
                "p_min_hpa": round(p_min, 1) if np.isfinite(p_min) else None,
                "wind_max_kmh": round(wind_max, 1) if np.isfinite(wind_max) else None,
                "wind_dir_deg": round(wind_dir, 0) if np.isfinite(wind_dir) else None,
            }

        # Run 51-member ECMWF Ensemble for this horizon
        ens_stats = (
            evaluate_ecmwf_51_members(artifacts, ens_base_df, ens_precip_df, issue_date, h0, horizon=h)
            if not ens_precip_df.empty
            else {"n_members": 0}
        )

        # Combine deterministic models + ECMWF 51-member ensemble
        preds_list = [v["pred_m"] for v in per_wx.values()]
        if ens_stats.get("n_members", 0) > 0:
            preds_list.append(ens_stats["p50_m"])
        model_spread = float(np.std(preds_list)) if len(preds_list) > 1 else 0.0
        consensus = float(np.mean(preds_list))

        p10_candidates = [v["p10_m"] for v in per_wx.values()]
        p90_candidates = [v["p90_m"] for v in per_wx.values()]
        if ens_stats.get("n_members", 0) > 0:
            p10_candidates.append(ens_stats["p10_m"])
            p90_candidates.append(ens_stats["p90_m"])
        p10_cons = float(min(p10_candidates))
        p90_cons = float(max(p90_candidates))

        eff_extra_sigma = max(nwp_extra_sigma, model_spread)
        prob_watch_t = exceedance_prob(consensus, artifacts["threshold_watch_m"], scale_params, extra_sigma=eff_extra_sigma)
        prob_high_t = exceedance_prob(consensus, artifacts["threshold_high_m"], scale_params, extra_sigma=eff_extra_sigma)
        prob_flood_t = exceedance_prob(consensus, artifacts["threshold_flood_m"], scale_params, extra_sigma=eff_extra_sigma)

        # Recall-first probability: take max of calibrated parametric probability and 51-member empirical frequency
        if ens_stats.get("n_members", 0) > 0:
            n_m = ens_stats["n_members"]
            prob_watch = max(prob_watch_t, ens_stats["n_ge_2_5m"] / n_m)
            prob_high = max(prob_high_t, ens_stats["n_ge_2_8m"] / n_m)
            prob_flood = max(prob_flood_t, ens_stats["n_ge_3_0m"] / n_m)
        else:
            prob_watch, prob_high, prob_flood = prob_watch_t, prob_high_t, prob_flood_t

        tide_row = estimate_tide_features(pd.DatetimeIndex([target_date])).iloc[0]
        tide_coeff = float(tide_row["tide_coeff_est"])
        granville_hw = float(tide_row["tide_granville_hw_m"])

        ref_wx = per_wx.get("meteofrance") or per_wx.get("ecmwf") or next(iter(per_wx.values()))
        rain_day_mean = float(np.nanmean([v["rain_day_mm"] for v in per_wx.values()]))
        rain_cum_mean = float(np.nanmean([v["rain_cum_mm"] for v in per_wx.values()]))
        p_min_hpa = ref_wx["p_min_hpa"] if ref_wx["p_min_hpa"] is not None else np.nan
        wind_kmh = ref_wx["wind_max_kmh"] if ref_wx["wind_max_kmh"] is not None else np.nan
        wind_dir = ref_wx["wind_dir_deg"] if ref_wx["wind_dir_deg"] is not None else np.nan

        estuary = compute_hyenville_estuary_risk(
            horizon=h,
            pred_h_m=consensus,
            p90_h_m=p90_cons,
            prob_flood=prob_flood,
            prob_watch=prob_watch,
            ens_stats=ens_stats,
            tide_coeff=tide_coeff,
            p_min_hpa=p_min_hpa,
            wind_kmh=wind_kmh,
            wind_dir_deg=wind_dir,
            soulles_h_m=soulles_h0,
        )

        horizon_results.append({
            "horizon_days": h,
            "tier": 1 if h <= 4 else 2,
            "target_date": str(target_date.date()),
            "pred_consensus_m": round(consensus, 3),
            "pred_p10_m": round(p10_cons, 3),
            "pred_p90_m": round(p90_cons, 3),
            "nwp_spread_m": round(model_spread, 3),
            "prob_watch_2_5m": round(prob_watch, 4),
            "prob_high_2_8m": round(prob_high, 4),
            "prob_flood_3_0m": round(prob_flood, 4),
            "fcst_rain_day_mm": round(rain_day_mean, 1),
            "fcst_rain_cum_mm": round(rain_cum_mean, 1),
            "tide_coeff_est": round(tide_coeff, 1),
            "granville_hw_m": round(granville_hw, 2),
            "pressure_min_hpa": round(p_min_hpa, 1) if np.isfinite(p_min_hpa) else None,
            "wind_max_kmh": round(wind_kmh, 1) if np.isfinite(wind_kmh) else None,
            "by_weather_model": per_wx,
            "ecmwf_ensemble": ens_stats,
            "hyenville_risk": estuary,
        })

    # Recent 12-day observed history for the web chart
    recent_obs = valid_cer[valid_cer["date"] >= issue_date - pd.Timedelta(days=11)][["date", "cerences_h_max_m"]].copy()
    recent_history = [
        {"date": str(r["date"].date()), "h_max_m": round(float(r["cerences_h_max_m"]), 3)}
        for _, r in recent_obs.iterrows()
    ]

    primary_wx = wx_by_model["meteofrance"] if "meteofrance" in wx_by_model else next(iter(wx_by_model.values()))
    wx_today = primary_wx[primary_wx["date"] == issue_date]
    soil_mid = float(wx_today["soil_m_7_28"].iloc[0]) if (not wx_today.empty and pd.notna(wx_today["soil_m_7_28"].iloc[0])) else None
    rain_past_7d = float(primary_wx[(primary_wx["date"] <= issue_date) & (primary_wx["date"] > issue_date - pd.Timedelta(days=7))]["basin_precip_upstream"].sum())

    report = {
        "generated_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "issue_date": str(issue_date.date()),
        "site": "La Sienne à Cérences (I711101001) -> Hyenville",
        "thresholds_m": {"watch": 2.50, "high": 2.80, "flood": 3.00},
        "current_state": {
            "cerences_h_day_max_m": round(h0, 3),
            "cerences_latest_rt": latest_rt.get("cerences", {}),
            "sainte_cecile_latest_rt": latest_rt.get("sainte_cecile", {}),
            "airou_latest_rt": latest_rt.get("airou", {}),
            "soulles_latest_rt": latest_rt.get("soulles", {}),
            "rain_past_7d_mm": round(rain_past_7d, 1),
            "soil_moisture_7_28": round(soil_mid, 3) if soil_mid is not None else None,
        },
        "recent_history": recent_history,
        "forecasts": horizon_results,
    }

    # Save strict RFC-compliant JSON (allow_nan=False) for web PWA, local file:// JS bundle, and reports
    json_text = json.dumps(report, indent=2, ensure_ascii=False, allow_nan=False)
    (REPORTS_DIR / "latest_forecast.json").write_text(json_text, encoding="utf-8")
    (WEB_DATA_DIR / "forecast.json").write_text(json_text, encoding="utf-8")
    (WEB_DATA_DIR / "forecast_bundle.js").write_text(
        "window.EMBEDDED_FORECAST = " + json_text + ";\n", encoding="utf-8"
    )
    make_forecast_plot(hydro_df, horizon_results, issue_date)

    if notify or force_notify:
        send_notifications(report, force=force_notify)

    if as_json:
        print(json_text)
    else:
        print("=" * 82)
        print("  PRÉVISION CRUE LA SIENNE À 7 JOURS — CÉRENCES (I711101001) & HYENVILLE")
        print(f"  Bulletin émis le {report['generated_at']} (observations au {report['issue_date']})")
        print("=" * 82)
        cs = report["current_state"]
        rt_c = cs["cerences_latest_rt"].get("H", {})
        rt_q = cs["cerences_latest_rt"].get("Q", {})
        print(f"  ÉTAT ACTUEL : Cérences {rt_c.get('value', h0):.2f} m ({rt_c.get('time_local', 'N/A')}) | Débit {rt_q.get('value', 0):.1f} m³/s | Pluie 7j : {cs['rain_past_7d_mm']:.1f} mm | Sols : {cs['soil_moisture_7_28']}")
        print("-" * 82)
        for r in horizon_results:
            hr = r["hyenville_risk"]
            tier_lbl = "PRÉCIS" if r["tier"] == 1 else "VEILLE 51 SCÉN."
            ens = r["ecmwf_ensemble"]
            ens_str = f" | ECMWF 51: {ens['n_ge_3_0m']}/51 ≥3m (P90 {ens['p90_m']:.2f}m)" if ens.get("n_members") else ""
            print(
                f"  ▶ J+{r['horizon_days']} ({r['target_date']}) [{tier_lbl:15s}] {hr['alert_code']:6s} | "
                f"{r['pred_consensus_m']:.2f} m [{r['pred_p10_m']:.2f}–{r['pred_p90_m']:.2f}] | "
                f"P(≥3m)={r['prob_flood_3_0m']*100:4.1f}% | Pluie {r['fcst_rain_day_mm']:4.1f}mm | Marée ~{r['tide_coeff_est']:.0f}{ens_str}"
            )
        print("-" * 82)
        print(f"  Dashboard interactif : {ROOT / 'web' / 'index.html'}")

    return report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Live 7-day flood forecast for La Sienne à Cérences & Hyenville.")
    parser.add_argument("--json", action="store_true", help="Output raw JSON.")
    parser.add_argument("--notify", action="store_true", help="Send ntfy/Telegram alerts if risk >= YELLOW.")
    parser.add_argument("--force-notify", action="store_true", help="Send a test alert even if GREEN.")
    args = parser.parse_args()
    run_forecast(as_json=args.json, notify=args.notify, force_notify=args.force_notify)
