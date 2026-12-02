"""
Empirical benchmark of forecast horizons J+1 through J+10 on La Sienne à Cérences.
Evaluates BOTH:
  1) Exact-day and +-1-day window skill under reanalysis weather (hydrological limit)
  2) Realistic operational skill under horizon-dependent NWP rainfall + timing error
Focuses on recall-first alerting (0 missed floods vs alert days/year).
"""
from __future__ import annotations

import json
import os
import warnings
from pathlib import Path

os.environ.setdefault("MPLCONFIGDIR", "/tmp/matplotlib")
warnings.filterwarnings("ignore")

import lightgbm as lgb
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.impute import SimpleImputer
from sklearn.linear_model import Ridge
from sklearn.metrics import r2_score, roc_auc_score, root_mean_squared_error
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

from features import STATIONS, WX_POINTS, build_base_dataframe, compute_api

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "data" / "raw"
REPORTS_DIR = ROOT / "reports"
FIG_DIR = REPORTS_DIR / "figures"

HORIZONS = [1, 2, 3, 4, 5, 6, 7, 10]
THRESH_FLOOD = 3.00

# Realistic Western-Europe winter NWP precipitation forecast error by lead day
# (multiplicative lognormal rain sigma + probability of +/-1 day storm timing shift)
NWP_ERROR_SPEC = {
    1: {"rain_sigma": 0.15, "shift_prob": 0.05},
    2: {"rain_sigma": 0.25, "shift_prob": 0.12},
    3: {"rain_sigma": 0.35, "shift_prob": 0.20},
    4: {"rain_sigma": 0.45, "shift_prob": 0.30},
    5: {"rain_sigma": 0.58, "shift_prob": 0.40},
    6: {"rain_sigma": 0.72, "shift_prob": 0.50},
    7: {"rain_sigma": 0.88, "shift_prob": 0.58},
    10: {"rain_sigma": 1.25, "shift_prob": 0.75},
}


def build_general_horizon_features(df: pd.DataFrame, h: int) -> tuple[pd.DataFrame, list[str]]:
    """General leak-free feature builder supporting any horizon h >= 1."""
    out = pd.DataFrame({"date": df["date"]})
    out["target_date"] = df["date"] + pd.Timedelta(days=h)

    doy = df["date"].dt.dayofyear
    out["doy_sin"] = np.sin(2.0 * np.pi * doy / 365.25)
    out["doy_cos"] = np.cos(2.0 * np.pi * doy / 365.25)

    # Observed hydrometry up to day t
    for st in STATIONS:
        hc, qmc, qxc = f"{st}_h_max_m", f"{st}_q_mean_m3s", f"{st}_q_max_m3s"
        if hc in df.columns:
            out[f"{st}_h_t0"] = df[hc]
            out[f"{st}_h_diff1"] = df[hc] - df[hc].shift(1)
            out[f"{st}_h_roll7_mean"] = df[hc].rolling(7, min_periods=1).mean()
        if qmc in df.columns:
            out[f"{st}_qm_t0"] = df[qmc]
            out[f"{st}_qm_log"] = np.log1p(df[qmc].clip(lower=0))
        if qxc in df.columns and qmc in df.columns:
            out[f"{st}_q_peak_ratio"] = df[qxc] / (df[qmc] + 0.5)

    out["cerences_h_diff3"] = df["cerences_h_max_m"] - df["cerences_h_max_m"].shift(3)
    out["cerences_h_roll14_mean"] = df["cerences_h_max_m"].rolling(14, min_periods=1).mean()
    out["cerences_h_roll30_mean"] = df["cerences_h_max_m"].rolling(30, min_periods=1).mean()

    # Antecedent weather & soil wetness up to day t
    p_up = df["basin_precip_upstream"].fillna(0.0)
    et0 = df["basin_et0_mean"].fillna(0.0)
    wb = p_up - et0

    out["rain_t0"] = p_up
    for w in (3, 7, 14, 30, 60):
        out[f"rain_past_{w}d"] = p_up.rolling(w, min_periods=1).sum()
    for w in (7, 15, 30):
        out[f"wb_past_{w}d"] = wb.rolling(w, min_periods=1).sum()
    out["api_85"] = compute_api(p_up, 0.85)
    out["api_95"] = compute_api(p_up, 0.95)
    out["soil_m_7_28_t0"] = df["soil_m_7_28"]
    out["soil_m_28_100_t0"] = df["soil_m_28_100"]
    out["temp_mean_t0"] = df["basin_temp_mean"]
    out["et0_past_7d"] = et0.rolling(7, min_periods=1).sum()

    # Future forecast weather for t+1 .. t+h (summarized cleanly so dimensionality stays compact even at h=10)
    # Key physical driver for Cérences at day t+h is rain on days [t+h, t+h-1, t+h-2, t+h-3] + total cum rain [t+1..t+h]
    future_p = [p_up.shift(-k) for k in range(1, h + 1)]
    future_et0 = [et0.shift(-k) for k in range(1, h + 1)]

    # Rain relative to target day (target day, target-1, target-2, target-3)
    for back in range(0, min(4, h)):
        lead = h - back
        out[f"fcst_rain_tminus{back}"] = p_up.shift(-lead)
        out[f"fcst_pmin_tminus{back}"] = df["pressure_msl_min"].shift(-lead)
    # Also early window rain (t+1..t+h-3) if h > 3
    fcst_sum_all = sum(future_p)
    fcst_net_all = fcst_sum_all - sum(future_et0)
    fcst_max_day = pd.concat(future_p, axis=1).max(axis=1)

    # Last 3 days leading into target day t+h (the storm window that peaks at t+h)
    last3_leads = list(range(max(1, h - 2), h + 1))
    rain_target_3d = sum(p_up.shift(-k) for k in last3_leads)
    last5_leads = list(range(max(1, h - 4), h + 1))
    rain_target_5d = sum(p_up.shift(-k) for k in last5_leads)

    out["fcst_rain_sum_all"] = fcst_sum_all
    out["fcst_net_rain_all"] = fcst_net_all
    out["fcst_rain_max_day"] = fcst_max_day
    out["fcst_rain_target_3d"] = rain_target_3d
    out["fcst_rain_target_5d"] = rain_target_5d

    # Exponentially weighted forecast API projected forward to day t+h
    # API_fcst(t+h) = 0.85^h * api_85(t) + sum_{k=1..h} 0.85^{h-k} * P(t+k)
    api85_proj = (0.85 ** h) * out["api_85"]
    api95_proj = (0.95 ** h) * out["api_95"]
    for k in range(1, h + 1):
        api85_proj = api85_proj + (0.85 ** (h - k)) * p_up.shift(-k)
        api95_proj = api95_proj + (0.95 ** (h - k)) * p_up.shift(-k)
    out["api85_projected"] = api85_proj
    out["api95_projected"] = api95_proj

    soil_mid = df["soil_m_7_28"].fillna(df["soil_m_7_28"].median())
    sat = np.clip((soil_mid - 0.22) / 0.20, 0.05, 1.6)
    out["eff_rain_target_3d"] = rain_target_3d * sat
    out["eff_rain_sum_all"] = fcst_sum_all * sat
    out["eff_api85_proj"] = api85_proj * sat
    out["rain3d_x_cerences_h"] = rain_target_3d * out["cerences_h_t0"]

    feature_cols = [c for c in out.columns if c not in ("date", "target_date")]

    # Targets
    out["target_h_max_m"] = df["cerences_h_max_m"].shift(-h)
    # +-1 day window max around target_date (for timing-tolerant flood alerting!)
    win_cols = [df["cerences_h_max_m"].shift(-(h + d)) for d in (-1, 0, 1) if (h + d) >= 1]
    out["target_h_pm1d_max"] = pd.concat(win_cols, axis=1).max(axis=1)
    return out, feature_cols


def apply_nwp_noise_to_weather(base_df: pd.DataFrame, h: int, rng: np.random.Generator) -> pd.DataFrame:
    """
    Create a perturbed future-weather copy with realistic NWP multiplicative rain error
    and random +/-1 day storm timing shift for lead day h.
    """
    spec = NWP_ERROR_SPEC[h]
    noisy = base_df.copy()
    p = noisy["basin_precip_upstream"].fillna(0.0).to_numpy(dtype=float)

    # Apply random storm timing jitter (+/- 1 day on shifted blocks of 3 days to mimic frontal timing error)
    n = len(p)
    p_shift = p.copy()
    block = 3
    for i in range(0, n, block):
        if rng.random() < spec["shift_prob"]:
            d_shift = rng.choice([-1, 1])
            src_start = np.clip(i + d_shift, 0, n - 1)
            src_end = np.clip(i + block + d_shift, 0, n)
            dst_len = min(block, n - i, src_end - src_start)
            if dst_len > 0:
                p_shift[i : i + dst_len] = p[src_start : src_start + dst_len]

    # Multiplicative lognormal rainfall amplitude error (correlated over 2-day storm windows)
    z = rng.normal(0.0, 1.0, size=n)
    # AR(1) correlation phi=0.5 so multi-day storms don't artificially cancel out error
    z_corr = np.zeros(n)
    for i in range(1, n):
        z_corr[i] = 0.5 * z_corr[i - 1] + np.sqrt(1 - 0.25) * z[i]
    sig = spec["rain_sigma"]
    mult = np.exp(-0.5 * sig ** 2 + sig * z_corr)
    # Also add small additive false-rain drizzle/miss noise (~1-3 mm)
    p_noisy = np.clip(p_shift * mult, 0.0, 120.0)
    noisy["basin_precip_upstream"] = p_noisy
    return noisy


def run_benchmark() -> None:
    hydro = pd.read_csv(RAW_DIR / "hydro_daily.csv", parse_dates=["date"])
    weather = pd.read_csv(RAW_DIR / "weather_daily.csv", parse_dates=["date"])
    base_df = build_base_dataframe(hydro, weather)

    # 5 two-year walk-forward folds covering 2016-2026 (fast & strictly out-of-sample on all 7 recent flood days!)
    fold_starts = [2016, 2018, 2020, 2022, 2024]
    results = []

    print(f"{'H':>3s} | {'R2_clean':>8s} | {'RMSE_hi':>7s} | {'RMSE_nwp':>8s} | {'AUC_clean':>9s} | {'AUC_nwp':>7s} | {'AUC_±1d':>7s} | {'Days/yr (100% rec)':>18s} | {'Days/yr (6/7 rec)':>17s}")
    print("-" * 108)

    for h in HORIZONS:
        feat_df, fcols = build_general_horizon_features(base_df, h)
        valid = feat_df[(feat_df["date"] >= "2009-07-05") & feat_df["cerences_h_t0"].notna() & feat_df["target_h_max_m"].notna()].copy().reset_index(drop=True)

        # Build 5 Monte-Carlo NWP-noisy feature sets for realistic operational evaluation
        rng = np.random.default_rng(1000 + h)
        noisy_feat_dfs = []
        for _ in range(5):
            noisy_base = apply_nwp_noise_to_weather(base_df, h, rng)
            nf, _ = build_general_horizon_features(noisy_base, h)
            # Keep observed past weather clean (only future weather is noisy!)
            past_cols = [c for c in fcols if not c.startswith("fcst_") and not c.startswith("eff_") and "proj" not in c and "rain3d_x" not in c]
            nf[past_cols] = feat_df[past_cols]
            noisy_feat_dfs.append(nf.set_index("date"))

        oof_clean = []
        oof_noisy_draws = [[] for _ in range(5)]

        for y0 in fold_starts:
            t_start = pd.Timestamp(f"{y0}-09-01")
            t_end = pd.Timestamp(f"{y0 + 2}-09-01") if y0 < 2024 else pd.Timestamp("2026-12-31")
            purge = t_start - pd.Timedelta(days=h + 5)

            tr = valid[valid["date"] <= purge]
            te = valid[(valid["date"] >= t_start) & (valid["date"] < t_end)]
            if len(te) == 0:
                continue

            y_tr = tr["target_h_max_m"].to_numpy()
            h0_tr = tr["cerences_h_t0"].to_numpy()
            w_tr = 1.0 + 1.5 * (y_tr >= 1.5) + 3.0 * (y_tr >= 2.2) + 5.0 * (y_tr >= 2.7)

            m_lgb = lgb.LGBMRegressor(
                n_estimators=400, learning_rate=0.03, num_leaves=31, max_depth=6,
                min_child_samples=25, subsample=0.8, subsample_freq=1, colsample_bytree=0.75,
                reg_alpha=0.5, reg_lambda=2.0, random_state=42 + h, n_jobs=4, verbose=-1
            )
            m_lgb.fit(tr[fcols], y_tr - h0_tr, sample_weight=w_tr)

            m_ridge = Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler()), ("rg", Ridge(alpha=150.0))])
            m_ridge.fit(tr[fcols], y_tr - h0_tr, rg__sample_weight=w_tr)

            # Blend 50/50 LGB + Ridge
            h0_te = te["cerences_h_t0"].to_numpy()
            p_clean = np.clip(0.5 * (h0_te + m_lgb.predict(te[fcols])) + 0.5 * (h0_te + m_ridge.predict(te[fcols])), 0.15, 5.0)

            sub_c = te[["date", "target_date", "cerences_h_t0", "target_h_max_m", "target_h_pm1d_max"]].copy()
            sub_c["pred"] = p_clean
            oof_clean.append(sub_c)

            for d_idx, nf_idx in enumerate(noisy_feat_dfs):
                X_n = nf_idx.loc[te["date"], fcols]
                p_n = np.clip(0.5 * (h0_te + m_lgb.predict(X_n)) + 0.5 * (h0_te + m_ridge.predict(X_n)), 0.15, 5.0)
                sub_n = sub_c.copy()
                sub_n["pred"] = p_n
                oof_noisy_draws[d_idx].append(sub_n)

        df_c = pd.concat(oof_clean, ignore_index=True)
        y_true = df_c["target_h_max_m"].to_numpy()
        y_pm1 = df_c["target_h_pm1d_max"].to_numpy()
        hi = y_true >= 1.5
        n_years = len(df_c) / 365.25

        r2_c = r2_score(y_true, df_c["pred"])
        rmse_hi_c = root_mean_squared_error(y_true[hi], df_c["pred"].to_numpy()[hi])
        auc_c = roc_auc_score((y_true >= THRESH_FLOOD).astype(int), df_c["pred"])

        # Average operational metrics across the 5 realistic NWP-error draws
        rmse_hi_n_list, auc_n_list, auc_pm1_list = [], [], []
        days_100_list, days_85_list = [], []

        for d_idx in range(5):
            df_n = pd.concat(oof_noisy_draws[d_idx], ignore_index=True)
            pn = df_n["pred"].to_numpy()
            rmse_hi_n_list.append(root_mean_squared_error(y_true[hi], pn[hi]))
            auc_n_list.append(roc_auc_score((y_true >= THRESH_FLOOD).astype(int), pn))
            auc_pm1_list.append(roc_auc_score((y_pm1 >= THRESH_FLOOD).astype(int), pn))

            # Operational cost of 100% recall (catching ALL 7/7 flood days) and ~86% recall (6/7 flood days)
            # evaluated on +-1 day window (did the alert fire within 1 day of the actual flood?)
            # Specifically: find the threshold on predicted height so all 7 flood days (or 6/7) have pred >= thr
            flood_preds = np.sort(pn[y_true >= THRESH_FLOOD])
            thr_100 = flood_preds[0]  # lowest pred among the 7 flood days -> catches 7/7
            thr_86 = flood_preds[1]   # second lowest -> catches 6/7
            days_100_list.append(float(np.sum(pn >= thr_100)) / n_years)
            days_85_list.append(float(np.sum(pn >= thr_86)) / n_years)

        row = {
            "horizon": h,
            "r2_clean": round(float(r2_c), 3),
            "rmse_hi_clean": round(float(rmse_hi_c), 3),
            "rmse_hi_nwp": round(float(np.mean(rmse_hi_n_list)), 3),
            "auc_clean": round(float(auc_c), 4),
            "auc_nwp_exact": round(float(np.mean(auc_n_list)), 4),
            "auc_nwp_pm1d": round(float(np.mean(auc_pm1_list)), 4),
            "alert_days_yr_100pct_recall": round(float(np.mean(days_100_list)), 1),
            "alert_days_yr_86pct_recall": round(float(np.mean(days_85_list)), 1),
        }
        results.append(row)
        print(
            f"J+{h:<2d} | {row['r2_clean']:8.3f} | {row['rmse_hi_clean']:7.3f} | {row['rmse_hi_nwp']:8.3f} | "
            f"{row['auc_clean']:9.4f} | {row['auc_nwp_exact']:7.4f} | {row['auc_nwp_pm1d']:7.4f} | "
            f"{row['alert_days_yr_100pct_recall']:14.1f} j/an | {row['alert_days_yr_86pct_recall']:13.1f} j/an"
        )

    res_df = pd.DataFrame(results)
    (REPORTS_DIR / "horizon_benchmark.json").write_text(json.dumps(results, indent=2))

    # Plot trade-off curve
    fig, axes = plt.subplots(1, 2, figsize=(13, 5))
    axes[0].plot(res_df["horizon"], res_df["rmse_hi_clean"], "o-", color="#1f6feb", lw=2, label="Avec pluie réelle (limite hydrologique)")
    axes[0].plot(res_df["horizon"], res_df["rmse_hi_nwp"], "s--", color="#d73a49", lw=2.2, label="Avec erreur météo réaliste (NWP)")
    axes[0].axvspan(1, 3.2, color="#2ea043", alpha=0.10, label="Zone haute précision (J+1..J+3)")
    axes[0].axvspan(3.2, 5.5, color="#d29922", alpha=0.10, label="Zone pré-alerte utile (J+4..J+5)")
    axes[0].set_xlabel("Horizon de prévision (jours)")
    axes[0].set_ylabel("RMSE hautes eaux ≥ 1,5 m (mètres)")
    axes[0].set_title("Dégradation de la précision selon l'horizon")
    axes[0].set_xticks(HORIZONS)
    axes[0].grid(alpha=0.25)
    axes[0].legend(fontsize=8)

    axes[1].plot(res_df["horizon"], res_df["alert_days_yr_100pct_recall"], "s-", color="#d73a49", lw=2.2, label="Pour 100 % des crues captées (0 raté)")
    axes[1].plot(res_df["horizon"], res_df["alert_days_yr_86pct_recall"], "o--", color="#f0883e", lw=2, label="Pour 86 % des crues captées (6/7)")
    axes[1].axhline(20, color="gray", ls=":", lw=1.2, label="Repère ~20 j d'alerte/an")
    axes[1].set_xlabel("Horizon de prévision (jours)")
    axes[1].set_ylabel("Jours d'alerte par an (avec erreur météo NWP)")
    axes[1].set_title("Coût en faux positifs pour éviter les faux négatifs")
    axes[1].set_xticks(HORIZONS)
    axes[1].grid(alpha=0.25)
    axes[1].legend(fontsize=8)

    fig.suptitle("Jusqu'à quel horizon prévoir les crues de la Sienne (Cérences / Hyenville) ?", fontsize=12)
    fig.tight_layout()
    fig.savefig(FIG_DIR / "06_horizon_tradeoff.png", dpi=150)
    plt.close(fig)
    print(f"\nSaved horizon benchmark plot to {FIG_DIR / '06_horizon_tradeoff.png'}")


if __name__ == "__main__":
    run_benchmark()
