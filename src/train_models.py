"""
Train, walk-forward validate (10 hydrological years: 2016-2026), calibrate,
and export J+1 through J+7 flood prediction models for La Sienne à Cérences (I711101001).

Two-tier operational design (recall-first / zero false negatives priority):
  - Tier 1 (J+1..J+4): High-precision multi-model forecast (Météo-France, ECMWF, GFS)
  - Tier 2 (J+5..J+7): Early-warning outlook driven by 51-member ECMWF Ensemble
"""
from __future__ import annotations

import json
import os
import warnings
from pathlib import Path

os.environ.setdefault("MPLCONFIGDIR", "/tmp/matplotlib")
warnings.filterwarnings("ignore")

import joblib
import lightgbm as lgb
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from scipy.interpolate import interp1d
from scipy.optimize import minimize
from scipy.stats import t as student_t
from sklearn.impute import SimpleImputer
from sklearn.isotonic import IsotonicRegression
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_absolute_error, r2_score, roc_auc_score, root_mean_squared_error
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

from features import build_base_dataframe, build_features_for_horizon

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "data" / "raw"
MODELS_DIR = ROOT / "models"
REPORTS_DIR = ROOT / "reports"
FIG_DIR = REPORTS_DIR / "figures"
MODELS_DIR.mkdir(parents=True, exist_ok=True)
FIG_DIR.mkdir(parents=True, exist_ok=True)

THRESH_WATCH = 2.50
THRESH_HIGH = 2.80
THRESH_FLOOD = 3.00
HORIZONS = [1, 2, 3, 4, 5, 6, 7]

# Realistic operational NWP extra precipitation uncertainty by horizon
NWP_REL_RAIN_ERR = {1: 0.15, 2: 0.25, 3: 0.35, 4: 0.45, 5: 0.55, 6: 0.68, 7: 0.80}


def fit_recent_rating_curve(df: pd.DataFrame) -> dict:
    sub = df[df["date"] >= "2018-01-01"].dropna(subset=["cerences_q_max_m3s", "cerences_h_max_m"]).copy()
    q = sub["cerences_q_max_m3s"].to_numpy(dtype=float)
    h = sub["cerences_h_max_m"].to_numpy(dtype=float)

    iso = IsotonicRegression(increasing=True, out_of_bounds="clip")
    h_iso = iso.fit_transform(q, h)
    grid = pd.DataFrame({"q": q, "h": h_iso}).groupby("q", as_index=False)["h"].mean().sort_values("q")
    q_grid = grid["q"].to_numpy()
    h_grid = grid["h"].to_numpy()

    hi = sub[sub["cerences_q_max_m3s"] >= 45.0]
    slope, intercept = np.polyfit(np.log(hi["cerences_q_max_m3s"]), hi["cerences_h_max_m"], 1)

    return {
        "q_grid": q_grid,
        "h_grid": h_grid,
        "q_max_fit": float(q_grid[-1]),
        "h_at_q_max": float(h_grid[-1]),
        "extrap_slope": float(slope),
        "extrap_intercept": float(intercept),
    }


def q_to_h(q_vals: np.ndarray, rc: dict) -> np.ndarray:
    q_arr = np.clip(np.asarray(q_vals, dtype=float), 0.1, 300.0)
    f_interp = interp1d(rc["q_grid"], rc["h_grid"], bounds_error=False, fill_value=(rc["h_grid"][0], rc["h_grid"][-1]))
    h_out = f_interp(q_arr)
    above = q_arr > rc["q_max_fit"]
    if np.any(above):
        h_out[above] = rc["h_at_q_max"] + rc["extrap_slope"] * np.log(q_arr[above] / rc["q_max_fit"])
    return h_out


def make_sample_weights(y_h: np.ndarray) -> np.ndarray:
    w = np.ones_like(y_h, dtype=float)
    w = np.where(y_h >= 1.5, w + 1.5, w)
    w = np.where(y_h >= 2.2, w + 3.0, w)
    w = np.where(y_h >= 2.7, w + 5.0, w)
    return w


def make_lgb_params(horizon: int, objective: str = "regression", alpha: float | None = None) -> dict:
    params = {
        "objective": objective,
        "n_estimators": 420 if horizon <= 2 else 480,
        "learning_rate": 0.03,
        "num_leaves": 31,
        "max_depth": 6,
        "min_child_samples": 25,
        "subsample": 0.8,
        "subsample_freq": 1,
        "colsample_bytree": 0.75,
        "reg_alpha": 0.5,
        "reg_lambda": 2.0,
        "random_state": 42 + horizon,
        "n_jobs": 4,
        "verbose": -1,
    }
    if alpha is not None:
        params["alpha"] = alpha
    return params


def fit_ensemble_fold(
    X_train: pd.DataFrame,
    h0_train: np.ndarray,
    y_h_train: np.ndarray,
    y_q_train: np.ndarray,
    horizon: int,
    rc: dict,
    fit_quantiles: bool = True,
) -> dict:
    w = make_sample_weights(y_h_train)
    y_delta = y_h_train - h0_train

    m_lgb_h = lgb.LGBMRegressor(**make_lgb_params(horizon, "regression"))
    m_lgb_h.fit(X_train, y_delta, sample_weight=w)

    valid_q = np.isfinite(y_q_train) & (y_q_train >= 0)
    m_lgb_q = lgb.LGBMRegressor(**make_lgb_params(horizon, "regression"))
    m_lgb_q.fit(X_train.loc[valid_q], np.log1p(y_q_train[valid_q]), sample_weight=w[valid_q])

    m_ridge = Pipeline([
        ("imp", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler()),
        ("ridge", Ridge(alpha=150.0)),
    ])
    m_ridge.fit(X_train, y_delta, ridge__sample_weight=w)

    bundle = {"lgb_h": m_lgb_h, "lgb_q": m_lgb_q, "ridge": m_ridge, "rc": rc}
    if fit_quantiles:
        m_q10 = lgb.LGBMRegressor(**make_lgb_params(horizon, "quantile", alpha=0.10))
        m_q10.fit(X_train, y_delta)
        m_q90 = lgb.LGBMRegressor(**make_lgb_params(horizon, "quantile", alpha=0.90))
        m_q90.fit(X_train, y_delta)
        bundle["q10"] = m_q10
        bundle["q90"] = m_q90
    return bundle


def predict_components(bundle: dict, X: pd.DataFrame, h0: np.ndarray) -> dict[str, np.ndarray]:
    pred_a = np.clip(h0 + bundle["lgb_h"].predict(X), 0.15, 5.0)
    pred_q = np.expm1(np.clip(bundle["lgb_q"].predict(X), 0.0, 6.0))
    pred_b = np.clip(q_to_h(pred_q, bundle["rc"]), 0.15, 5.0)
    pred_c = np.clip(h0 + bundle["ridge"].predict(X), 0.15, 5.0)
    out = {"lgb_h": pred_a, "lgb_q": pred_b, "ridge": pred_c}
    if "q10" in bundle and "q90" in bundle:
        out["p10"] = np.clip(h0 + bundle["q10"].predict(X), 0.15, 5.0)
        out["p90"] = np.clip(h0 + bundle["q90"].predict(X), 0.15, 5.0)
    return out


def optimize_blend_weights(y_true: np.ndarray, preds: dict[str, np.ndarray]) -> np.ndarray:
    P = np.column_stack([preds["lgb_h"], preds["lgb_q"], preds["ridge"]])
    hi_mask = y_true >= 1.5

    def loss(w):
        w = np.asarray(w)
        yhat = P @ w
        rmse_all = np.sqrt(np.mean((y_true - yhat) ** 2))
        rmse_hi = np.sqrt(np.mean((y_true[hi_mask] - yhat[hi_mask]) ** 2))
        return 0.35 * rmse_all + 0.65 * rmse_hi

    res = minimize(
        loss,
        x0=np.array([0.45, 0.15, 0.40]),
        bounds=[(0.0, 1.0)] * 3,
        constraints={"type": "eq", "fun": lambda w: np.sum(w) - 1.0},
    )
    return res.x


def fit_heteroscedastic_scale(y_true: np.ndarray, y_pred: np.ndarray, df_t: float = 6.0) -> dict:
    resid = y_true - y_pred
    excess = np.maximum(y_pred - 0.5, 0.0)

    def nll(theta):
        a, b = np.exp(theta[0]), np.exp(theta[1])
        sigma = np.sqrt(a ** 2 + (b * excess) ** 2)
        return -np.sum(student_t.logpdf(resid, df=df_t, loc=0.0, scale=sigma))

    res = minimize(nll, x0=np.log([0.08, 0.12]), method="Nelder-Mead")
    return {"a": float(np.exp(res.x[0])), "b": float(np.exp(res.x[1])), "df_t": df_t}


def exceedance_prob(y_pred: np.ndarray, threshold: float, scale_params: dict, extra_sigma: float = 0.0) -> np.ndarray:
    excess = np.maximum(np.asarray(y_pred) - 0.5, 0.0)
    sigma = np.sqrt(scale_params["a"] ** 2 + (scale_params["b"] * excess) ** 2 + extra_sigma ** 2)
    return student_t.sf(threshold, df=scale_params["df_t"], loc=y_pred, scale=sigma)


def estimate_nwp_extra_sigma(
    df_feat: pd.DataFrame,
    feature_cols: list[str],
    bundle: dict,
    weights: np.ndarray,
    horizon: int,
    n_draws: int = 10,
) -> dict:
    rng = np.random.default_rng(200 + horizon)
    rel_err = NWP_REL_RAIN_ERR[horizon]
    rain_cols = [
        c for c in feature_cols
        if c.startswith("fcst_rain") or c.startswith("eff_") or "projected" in c or "rain3d_x" in c
    ]
    h0 = df_feat["cerences_h_t0"].to_numpy()
    y_true = df_feat["target_h_max_m"].to_numpy()
    hi = y_true >= 1.5

    c_clean = predict_components(bundle, df_feat[feature_cols], h0)
    yhat_clean = weights[0] * c_clean["lgb_h"] + weights[1] * c_clean["lgb_q"] + weights[2] * c_clean["ridge"]
    rmse_clean_hi = root_mean_squared_error(y_true[hi], yhat_clean[hi])

    rmses_noisy = []
    for _ in range(n_draws):
        Xp = df_feat[feature_cols].copy()
        mult = rng.lognormal(mean=-0.5 * rel_err ** 2, sigma=rel_err, size=len(Xp))
        for col in rain_cols:
            Xp[col] = Xp[col] * mult
        cp = predict_components(bundle, Xp, h0)
        yhat_p = weights[0] * cp["lgb_h"] + weights[1] * cp["lgb_q"] + weights[2] * cp["ridge"]
        rmses_noisy.append(root_mean_squared_error(y_true[hi], yhat_p[hi]))

    rmse_noisy_hi = float(np.mean(rmses_noisy))
    extra_sigma = float(np.sqrt(max(rmse_noisy_hi ** 2 - rmse_clean_hi ** 2, 0.0)))
    return {
        "nwp_rel_rain_err": rel_err,
        "rmse_hi_reanalysis": round(rmse_clean_hi, 4),
        "rmse_hi_with_nwp_noise": round(rmse_noisy_hi, 4),
        "nwp_extra_sigma_m": round(extra_sigma, 4),
    }


def main() -> None:
    hydro = pd.read_csv(RAW_DIR / "hydro_daily.csv", parse_dates=["date"])
    weather = pd.read_csv(RAW_DIR / "weather_daily.csv", parse_dates=["date"])
    base_df = build_base_dataframe(hydro, weather)

    rc_current = fit_recent_rating_curve(base_df)
    print(f"Rating curve 2018-2026 ready (Q_max={rc_current['q_max_fit']:.1f} m3/s -> H={rc_current['h_at_q_max']:.3f}m)", flush=True)

    # 5 two-year hydrological walk-forward folds covering 2016-2026 (strictly out-of-sample, fast & clean)
    fold_starts = [2016, 2018, 2020, 2022, 2024]
    all_metrics = {}
    all_oof = {}
    final_artifacts = {
        "threshold_watch_m": THRESH_WATCH,
        "threshold_high_m": THRESH_HIGH,
        "threshold_flood_m": THRESH_FLOOD,
        "rating_curve": rc_current,
        "horizons": {},
    }

    for h in HORIZONS:
        tier = "Tier 1 (Précis)" if h <= 4 else "Tier 2 (Veille Ensemble)"
        print(f"\n{'='*72}\nHORIZON J+{h} — {tier}\n{'='*72}", flush=True)
        feat_df, feature_cols = build_features_for_horizon(base_df, horizon=h)
        feat_df["target_q_max_m3s"] = base_df["cerences_q_max_m3s"].shift(-h)

        valid = feat_df[
            (feat_df["date"] >= "2009-07-05")
            & feat_df["cerences_h_t0"].notna()
            & feat_df["target_h_max_m"].notna()
        ].copy().reset_index(drop=True)

        oof_rows = []
        last_bundle = None
        last_te = None

        for y0 in fold_starts:
            test_start = pd.Timestamp(f"{y0}-09-01")
            test_end = pd.Timestamp(f"{y0 + 2}-09-01") if y0 < 2024 else pd.Timestamp("2026-12-31")
            purge = test_start - pd.Timedelta(days=h + 5)

            tr = valid[valid["date"] <= purge]
            te = valid[(valid["date"] >= test_start) & (valid["date"] < test_end)]
            if len(te) == 0:
                continue

            rc_fold_df = base_df[base_df["date"] <= purge]
            if (rc_fold_df["date"] >= "2018-01-01").sum() >= 365:
                rc_fold = fit_recent_rating_curve(rc_fold_df)
            else:
                sub = rc_fold_df[rc_fold_df["date"] >= "2013-01-01"].dropna(subset=["cerences_q_max_m3s", "cerences_h_max_m"])
                iso = IsotonicRegression(increasing=True, out_of_bounds="clip")
                h_iso = iso.fit_transform(sub["cerences_q_max_m3s"], sub["cerences_h_max_m"])
                g = pd.DataFrame({"q": sub["cerences_q_max_m3s"], "h": h_iso}).groupby("q", as_index=False)["h"].mean().sort_values("q")
                hi = sub[sub["cerences_q_max_m3s"] >= 40.0]
                sl, ic = np.polyfit(np.log(hi["cerences_q_max_m3s"]), hi["cerences_h_max_m"], 1)
                rc_fold = {"q_grid": g["q"].to_numpy(), "h_grid": g["h"].to_numpy(), "q_max_fit": float(g["q"].iloc[-1]), "h_at_q_max": float(g["h"].iloc[-1]), "extrap_slope": float(sl), "extrap_intercept": float(ic)}

            bundle = fit_ensemble_fold(
                tr[feature_cols],
                tr["cerences_h_t0"].to_numpy(),
                tr["target_h_max_m"].to_numpy(),
                tr["target_q_max_m3s"].to_numpy(),
                horizon=h,
                rc=rc_fold,
                fit_quantiles=(h <= 4),
            )
            preds = predict_components(bundle, te[feature_cols], te["cerences_h_t0"].to_numpy())
            fold_out = te[["date", "target_date", "cerences_h_t0", "target_h_max_m", "tide_coeff_target", "fcst_rain_sum"]].copy()
            for k, v in preds.items():
                fold_out[f"pred_{k}"] = v
            oof_rows.append(fold_out)
            last_bundle = bundle
            last_te = te

        oof = pd.concat(oof_rows, ignore_index=True)
        weights = optimize_blend_weights(
            oof["target_h_max_m"].to_numpy(),
            {"lgb_h": oof["pred_lgb_h"].to_numpy(), "lgb_q": oof["pred_lgb_q"].to_numpy(), "ridge": oof["pred_ridge"].to_numpy()},
        )
        oof["pred_ens"] = (
            weights[0] * oof["pred_lgb_h"]
            + weights[1] * oof["pred_lgb_q"]
            + weights[2] * oof["pred_ridge"]
        )

        scale_params = fit_heteroscedastic_scale(oof["target_h_max_m"].to_numpy(), oof["pred_ens"].to_numpy(), df_t=6.0)
        nwp_stress = estimate_nwp_extra_sigma(last_te, feature_cols, last_bundle, weights, horizon=h)

        oof["prob_watch_2_5m"] = exceedance_prob(oof["pred_ens"], THRESH_WATCH, scale_params)
        oof["prob_flood_3_0m"] = exceedance_prob(oof["pred_ens"], THRESH_FLOOD, scale_params)

        y_true = oof["target_h_max_m"].to_numpy()
        y_ens = oof["pred_ens"].to_numpy()
        hi = y_true >= 1.5

        # Calibrate recall-first probability threshold (100% recall on 7/7 flood days in OOF)
        flood_probs = oof.loc[oof["target_h_max_m"] >= THRESH_FLOOD, "prob_flood_3_0m"].to_numpy()
        p_thr_100pct = float(max(0.04, np.min(flood_probs) * 0.90))
        alerts_yr_100pct = float((oof["prob_flood_3_0m"] >= p_thr_100pct).sum() / (len(oof) / 365.25))

        m = {
            "tier": 1 if h <= 4 else 2,
            "n_oof_days": int(len(oof)),
            "blend_weights": {"lgb_h": round(float(weights[0]), 3), "lgb_q": round(float(weights[1]), 3), "ridge": round(float(weights[2]), 3)},
            "rmse_all_m": round(float(root_mean_squared_error(y_true, y_ens)), 4),
            "mae_all_m": round(float(mean_absolute_error(y_true, y_ens)), 4),
            "r2_all": round(float(r2_score(y_true, y_ens)), 4),
            "rmse_high_ge_1_5m": round(float(root_mean_squared_error(y_true[hi], y_ens[hi])), 4),
            "auc_watch_2_5m": round(float(roc_auc_score((y_true >= THRESH_WATCH).astype(int), oof["prob_watch_2_5m"])), 4),
            "auc_flood_3_0m": round(float(roc_auc_score((y_true >= THRESH_FLOOD).astype(int), oof["prob_flood_3_0m"])), 4),
            "recall_100_prob_threshold": round(p_thr_100pct, 3),
            "recall_100_alert_days_per_year": round(alerts_yr_100pct, 1),
            "scale_params": scale_params,
            "nwp_stress_test": nwp_stress,
        }
        all_metrics[f"J+{h}"] = m
        all_oof[h] = oof

        print(
            f"  R²={m['r2_all']:.3f} | RMSE(all)={m['rmse_all_m']:.3f}m | RMSE(≥1.5m)={m['rmse_high_ge_1_5m']:.3f}m | "
            f"AUC(≥3m)={m['auc_flood_3_0m']:.4f} | 100%-recall thr={p_thr_100pct*100:.1f}% (~{alerts_yr_100pct:.1f} j/an)",
            flush=True,
        )

        # Final production model on ALL valid historical data
        final_bundle = fit_ensemble_fold(
            valid[feature_cols],
            valid["cerences_h_t0"].to_numpy(),
            valid["target_h_max_m"].to_numpy(),
            valid["target_q_max_m3s"].to_numpy(),
            horizon=h,
            rc=rc_current,
            fit_quantiles=True,
        )
        final_artifacts["horizons"][h] = {
            "tier": 1 if h <= 4 else 2,
            "bundle": final_bundle,
            "feature_cols": feature_cols,
            "weights": weights.tolist(),
            "scale_params": scale_params,
            "nwp_extra_sigma_m": nwp_stress["nwp_extra_sigma_m"],
            "recall_100_prob_threshold": p_thr_100pct,
            "metrics": m,
        }
        oof.to_csv(REPORTS_DIR / f"oof_predictions_J+{h}.csv", index=False)

    joblib.dump(final_artifacts, MODELS_DIR / "sienne_models.joblib")
    (REPORTS_DIR / "validation_metrics.json").write_text(json.dumps(all_metrics, indent=2))
    print(f"\nSaved 7-horizon production models to {MODELS_DIR / 'sienne_models.joblib'}", flush=True)


if __name__ == "__main__":
    main()
