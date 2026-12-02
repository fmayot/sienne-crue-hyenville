"""
Leak-free hydrological feature engineering for J+1 through J+7 flood prediction
at La Sienne à Cérences (I711101001), with estuary/tide context for Hyenville.

Uses a clean, compact future-weather representation so both multi-point deterministic
NWP models (Météo-France, ECMWF, GFS) and 51-member probabilistic ensembles
(ECMWF IFS Ensemble) can be evaluated vectorially in milliseconds.
"""
from __future__ import annotations

import numpy as np
import pandas as pd

from tides import estimate_tide_features

STATIONS = ["cerences", "sainte_cecile", "saint_sever", "airou", "soulles"]
WX_POINTS = ["amont_est", "amont_centre", "amont_airou", "aval_hyenville"]


def compute_api(precip: pd.Series, decay: float) -> pd.Series:
    """Antecedent Precipitation Index: API(t) = decay * API(t-1) + P(t)."""
    vals = precip.fillna(0.0).to_numpy(dtype=float)
    out = np.zeros_like(vals)
    acc = 0.0
    for i, p in enumerate(vals):
        acc = decay * acc + p
        out[i] = acc
    return pd.Series(out, index=precip.index)


def build_base_dataframe(hydro_df: pd.DataFrame, weather_df: pd.DataFrame) -> pd.DataFrame:
    """
    Merge daily hydrometry, watershed weather, and astronomical tides onto a continuous
    daily calendar grid (no skipped dates so shifts/rolling windows are exact calendar days).
    """
    hydro = hydro_df.copy()
    weather = weather_df.copy()
    hydro["date"] = pd.to_datetime(hydro["date"]).dt.normalize()
    weather["date"] = pd.to_datetime(weather["date"]).dt.normalize()

    start = min(hydro["date"].min(), weather["date"].min())
    end = max(hydro["date"].max(), weather["date"].max())
    cal = pd.DataFrame({"date": pd.date_range(start, end, freq="D")})

    df = cal.merge(hydro, on="date", how="left").merge(weather, on="date", how="left")
    tides = estimate_tide_features(df["date"])
    df = df.merge(tides, on="date", how="left")
    df = df.sort_values("date").reset_index(drop=True)
    return df


def build_features_for_horizon(df: pd.DataFrame, horizon: int) -> tuple[pd.DataFrame, list[str]]:
    """
    Build leak-free feature matrix for forecasting day `t + horizon` (horizon in 1..7)
    using:
      - Hydrometric observations up to and including day `t`
      - Observed weather & catchment soil wetness up to day `t`
      - Forecast basin precipitation, ET0, temperature & MSLP for `t+1 .. t+horizon`
      - Deterministic astronomical tide features for `t+horizon`
    """
    if not (1 <= horizon <= 7):
        raise ValueError("horizon must be between 1 and 7")

    out = pd.DataFrame({"date": df["date"]})
    out["target_date"] = df["date"] + pd.Timedelta(days=horizon)

    # --- 1. Calendar / Seasonality ---
    doy = df["date"].dt.dayofyear
    out["doy_sin"] = np.sin(2.0 * np.pi * doy / 365.25)
    out["doy_cos"] = np.cos(2.0 * np.pi * doy / 365.25)

    # --- 2. Hydrometry observed up to day t ---
    for st in STATIONS:
        h_col = f"{st}_h_max_m"
        qm_col = f"{st}_q_mean_m3s"
        qx_col = f"{st}_q_max_m3s"
        if h_col in df.columns:
            out[f"{st}_h_t0"] = df[h_col]
            out[f"{st}_h_lag1"] = df[h_col].shift(1)
            out[f"{st}_h_diff1"] = df[h_col] - df[h_col].shift(1)
            out[f"{st}_h_diff2"] = df[h_col] - df[h_col].shift(2)
            out[f"{st}_h_roll3_max"] = df[h_col].rolling(3, min_periods=1).max()
            out[f"{st}_h_roll7_mean"] = df[h_col].rolling(7, min_periods=1).mean()
        if qm_col in df.columns:
            out[f"{st}_qm_t0"] = df[qm_col]
            out[f"{st}_qm_log"] = np.log1p(df[qm_col].clip(lower=0))
            out[f"{st}_qm_roll7_mean"] = df[qm_col].rolling(7, min_periods=1).mean()
            out[f"{st}_qm_roll14_min"] = df[qm_col].rolling(14, min_periods=1).min()
        if qx_col in df.columns:
            out[f"{st}_qx_t0"] = df[qx_col]
            out[f"{st}_qx_diff1"] = df[qx_col] - df[qx_col].shift(1)
            if qm_col in df.columns:
                out[f"{st}_q_peak_ratio"] = df[qx_col] / (df[qm_col] + 0.5)

    out["cerences_h_lag2"] = df["cerences_h_max_m"].shift(2)
    out["cerences_h_lag3"] = df["cerences_h_max_m"].shift(3)
    out["cerences_h_diff3"] = df["cerences_h_max_m"] - df["cerences_h_max_m"].shift(3)
    out["cerences_h_accel"] = out["cerences_h_diff1"] - (
        df["cerences_h_max_m"].shift(1) - df["cerences_h_max_m"].shift(2)
    )
    out["cerences_h_roll14_mean"] = df["cerences_h_max_m"].rolling(14, min_periods=1).mean()
    out["cerences_h_roll30_mean"] = df["cerences_h_max_m"].rolling(30, min_periods=1).mean()

    out["ratio_ste_cecile_cerences_q"] = df["sainte_cecile_q_max_m3s"] / (df["cerences_q_max_m3s"] + 0.5)
    out["ratio_airou_cerences_q"] = df["airou_q_max_m3s"] / (df["cerences_q_max_m3s"] + 0.5)
    out["upstream_q_sum_t0"] = (
        df["sainte_cecile_q_max_m3s"].fillna(0) + df["airou_q_max_m3s"].fillna(0)
    )
    out["upstream_q_sum_diff1"] = out["upstream_q_sum_t0"] - out["upstream_q_sum_t0"].shift(1)

    # --- 3. Antecedent weather & catchment wetness up to day t ---
    p_up = df["basin_precip_upstream"].fillna(0.0)
    et0 = df["basin_et0_mean"].fillna(0.0)
    wb = p_up - et0

    out["rain_t0"] = p_up
    out["rain_lag1"] = p_up.shift(1)
    out["rain_lag2"] = p_up.shift(2)
    for w in (2, 3, 5, 7, 14, 30, 60):
        out[f"rain_past_{w}d"] = p_up.rolling(w, min_periods=1).sum()
    for w in (7, 15, 30):
        out[f"water_balance_past_{w}d"] = wb.rolling(w, min_periods=1).sum()

    out["api_80"] = compute_api(p_up, 0.80)
    out["api_85"] = compute_api(p_up, 0.85)
    out["api_90"] = compute_api(p_up, 0.90)
    out["api_95"] = compute_api(p_up, 0.95)

    for sc in ["soil_m_0_7", "soil_m_7_28", "soil_m_28_100"]:
        if sc in df.columns:
            out[f"{sc}_t0"] = df[sc]
            out[f"{sc}_diff3"] = df[sc] - df[sc].shift(3)
    out["temp_mean_t0"] = df["basin_temp_mean"]
    out["temp_mean_past_5d"] = df["basin_temp_mean"].rolling(5, min_periods=1).mean()
    out["et0_past_7d"] = et0.rolling(7, min_periods=1).sum()
    out["pressure_min_t0"] = df["pressure_msl_min"]

    # --- 4. Future (forecast) weather for days t+1 .. t+horizon ---
    # Compact, ensemble-compatible representation centered on target day t+h
    future_p = [p_up.shift(-k) for k in range(1, horizon + 1)]
    future_et0 = [et0.shift(-k) for k in range(1, horizon + 1)]

    # Daily rainfall relative to target day: target day (t+h), t+h-1, t+h-2, t+h-3
    for back in range(0, min(4, horizon)):
        lead = horizon - back
        out[f"fcst_rain_tminus{back}"] = p_up.shift(-lead)
        out[f"fcst_temp_tminus{back}"] = df["basin_temp_mean"].shift(-lead)
        out[f"fcst_pmin_tminus{back}"] = df["pressure_msl_min"].shift(-lead)

    fcst_rain_sum = sum(future_p)
    fcst_et0_sum = sum(future_et0)
    fcst_rain_max_day = pd.concat(future_p, axis=1).max(axis=1)

    last2_leads = list(range(max(1, horizon - 1), horizon + 1))
    last3_leads = list(range(max(1, horizon - 2), horizon + 1))
    last5_leads = list(range(max(1, horizon - 4), horizon + 1))

    rain_target_2d = sum(p_up.shift(-k) for k in last2_leads)
    rain_target_3d = sum(p_up.shift(-k) for k in last3_leads)
    rain_target_5d = sum(p_up.shift(-k) for k in last5_leads)

    out["fcst_rain_sum"] = fcst_rain_sum
    out["fcst_net_rain_sum"] = fcst_rain_sum - fcst_et0_sum
    out["fcst_rain_max_day"] = fcst_rain_max_day
    out["fcst_rain_target_2d"] = rain_target_2d
    out["fcst_rain_target_3d"] = rain_target_3d
    out["fcst_rain_target_5d"] = rain_target_5d

    # Forward-projected Antecedent Precipitation Index at target day t+h
    api80_proj = (0.80 ** horizon) * out["api_80"]
    api85_proj = (0.85 ** horizon) * out["api_85"]
    api95_proj = (0.95 ** horizon) * out["api_95"]
    for k in range(1, horizon + 1):
        pk = p_up.shift(-k)
        api80_proj = api80_proj + (0.80 ** (horizon - k)) * pk
        api85_proj = api85_proj + (0.85 ** (horizon - k)) * pk
        api95_proj = api95_proj + (0.95 ** (horizon - k)) * pk
    out["api80_projected"] = api80_proj
    out["api85_projected"] = api85_proj
    out["api95_projected"] = api95_proj

    # Multi-day storm total straddling t0 + forecast
    out["storm_rain_past2_plus_fcst"] = out["rain_past_2d"] + fcst_rain_sum
    out["storm_rain_past5_plus_fcst"] = out["rain_past_5d"] + fcst_rain_sum

    # --- 5. Nonlinear hydrological physics interactions ---
    soil_mid = df["soil_m_7_28"].fillna(df["soil_m_7_28"].median())
    soil_deep = df["soil_m_28_100"].fillna(df["soil_m_28_100"].median())
    sat_factor = np.clip((soil_mid - 0.22) / 0.20, 0.05, 1.6)

    out["eff_fcst_rain"] = fcst_rain_sum * sat_factor
    out["eff_rain_target_3d"] = rain_target_3d * sat_factor
    out["eff_api85_proj"] = api85_proj * sat_factor
    out["fcst_rain_x_soil_mid"] = fcst_rain_sum * soil_mid
    out["fcst_rain_x_soil_deep"] = fcst_rain_sum * soil_deep
    out["rain3d_x_cerences_h"] = rain_target_3d * out["cerences_h_t0"]
    out["storm_x_soil_mid"] = out["storm_rain_past2_plus_fcst"] * soil_mid

    # --- 6. Deterministic astronomical tide at target day ---
    out["tide_coeff_target"] = df["tide_coeff_est"].shift(-horizon)
    out["tide_spring_cos_target"] = df["tide_spring_neap_cos"].shift(-horizon)

    feature_cols = [c for c in out.columns if c not in ("date", "target_date")]

    # --- 7. Targets ---
    out["target_h_max_m"] = df["cerences_h_max_m"].shift(-horizon)
    out["target_delta_h"] = out["target_h_max_m"] - df["cerences_h_max_m"]
    future_hs = pd.concat([df["cerences_h_max_m"].shift(-k) for k in range(1, horizon + 1)], axis=1)
    out["target_max_window_h"] = future_hs.max(axis=1)

    return out, feature_cols
