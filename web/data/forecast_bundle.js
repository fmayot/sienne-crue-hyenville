window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-24 18:01:17",
  "issue_date": "2026-12-24",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 1.308,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-24 16:50",
        "value": 1.17
      },
      "Q": {
        "time_local": "2026-12-24 16:50",
        "value": 16.4
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-24 18:30",
        "value": 0.73
      },
      "Q": {
        "time_local": "2026-12-24 18:30",
        "value": 2.13
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-24 16:50",
        "value": 0.674
      },
      "Q": {
        "time_local": "2026-12-24 16:50",
        "value": 3.3
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-24 16:40",
        "value": 0.55
      },
      "Q": {
        "time_local": "2026-12-24 16:40",
        "value": 4.9
      }
    },
    "rain_past_7d_mm": 42.8,
    "soil_moisture_7_28": 0.34
  },
  "recent_history": [
    {
      "date": "2026-12-13",
      "h_max_m": 0.82
    },
    {
      "date": "2026-12-14",
      "h_max_m": 0.795
    },
    {
      "date": "2026-12-15",
      "h_max_m": 0.764
    },
    {
      "date": "2026-12-16",
      "h_max_m": 0.754
    },
    {
      "date": "2026-12-17",
      "h_max_m": 0.779
    },
    {
      "date": "2026-12-18",
      "h_max_m": 0.766
    },
    {
      "date": "2026-12-19",
      "h_max_m": 1.254
    },
    {
      "date": "2026-12-20",
      "h_max_m": 1.355
    },
    {
      "date": "2026-12-21",
      "h_max_m": 1.573
    },
    {
      "date": "2026-12-22",
      "h_max_m": 1.774
    },
    {
      "date": "2026-12-23",
      "h_max_m": 1.529
    },
    {
      "date": "2026-12-24",
      "h_max_m": 1.308
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-25",
      "pred_consensus_m": 1.196,
      "pred_p10_m": 1.168,
      "pred_p90_m": 1.245,
      "nwp_spread_m": 0.002,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 0.2,
      "fcst_rain_cum_mm": 0.2,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1028.2,
      "wind_max_kmh": 23.8,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.193,
          "p10_m": 1.17,
          "p90_m": 1.241,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.2,
          "wind_max_kmh": 23.8,
          "wind_dir_deg": 211.0
        },
        "ecmwf": {
          "pred_m": 1.195,
          "p10_m": 1.175,
          "p90_m": 1.245,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 0.5,
          "p_min_hpa": 1028.2,
          "wind_max_kmh": 20.2,
          "wind_dir_deg": 220.0
        },
        "gfs": {
          "pred_m": 1.199,
          "p10_m": 1.168,
          "p90_m": 1.24,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.2,
          "wind_max_kmh": 20.0,
          "wind_dir_deg": 218.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.195,
        "p10_m": 1.194,
        "p50_m": 1.195,
        "p90_m": 1.196,
        "max_m": 1.197,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 2,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Grande marée (coeff ~100)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-26",
      "pred_consensus_m": 1.168,
      "pred_p10_m": 1.061,
      "pred_p90_m": 1.364,
      "nwp_spread_m": 0.037,
      "prob_watch_2_5m": 0.0007,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 2.5,
      "fcst_rain_cum_mm": 2.7,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1020.1,
      "wind_max_kmh": 34.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.144,
          "p10_m": 1.061,
          "p90_m": 1.188,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 0.6,
          "p_min_hpa": 1020.1,
          "wind_max_kmh": 34.1,
          "wind_dir_deg": 215.0
        },
        "ecmwf": {
          "pred_m": 1.148,
          "p10_m": 1.07,
          "p90_m": 1.192,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 0.6,
          "p_min_hpa": 1020.1,
          "wind_max_kmh": 33.5,
          "wind_dir_deg": 194.0
        },
        "gfs": {
          "pred_m": 1.233,
          "p10_m": 1.102,
          "p90_m": 1.364,
          "rain_day_mm": 6.8,
          "rain_cum_mm": 6.8,
          "p_min_hpa": 1020.1,
          "wind_max_kmh": 45.4,
          "wind_dir_deg": 211.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.154,
        "p10_m": 1.142,
        "p50_m": 1.148,
        "p90_m": 1.176,
        "max_m": 1.212,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 2,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Grande marée (coeff ~101)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-27",
      "pred_consensus_m": 1.199,
      "pred_p10_m": 0.956,
      "pred_p90_m": 1.343,
      "nwp_spread_m": 0.095,
      "prob_watch_2_5m": 0.0031,
      "prob_high_2_8m": 0.0011,
      "prob_flood_3_0m": 0.0006,
      "fcst_rain_day_mm": 5.3,
      "fcst_rain_cum_mm": 7.9,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1024.0,
      "wind_max_kmh": 36.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.083,
          "p10_m": 0.956,
          "p90_m": 1.152,
          "rain_day_mm": 2.9,
          "rain_cum_mm": 3.5,
          "p_min_hpa": 1024.0,
          "wind_max_kmh": 36.2,
          "wind_dir_deg": 259.0
        },
        "ecmwf": {
          "pred_m": 1.27,
          "p10_m": 1.078,
          "p90_m": 1.343,
          "rain_day_mm": 9.9,
          "rain_cum_mm": 10.5,
          "p_min_hpa": 1024.0,
          "wind_max_kmh": 24.1,
          "wind_dir_deg": 299.0
        },
        "gfs": {
          "pred_m": 1.312,
          "p10_m": 1.075,
          "p90_m": 1.312,
          "rain_day_mm": 3.1,
          "rain_cum_mm": 9.8,
          "p_min_hpa": 1024.0,
          "wind_max_kmh": 36.0,
          "wind_dir_deg": 294.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.163,
        "p10_m": 1.056,
        "p50_m": 1.13,
        "p90_m": 1.327,
        "max_m": 1.492,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 2,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Grande marée (coeff ~98)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-28",
      "pred_consensus_m": 1.179,
      "pred_p10_m": 0.993,
      "pred_p90_m": 1.437,
      "nwp_spread_m": 0.075,
      "prob_watch_2_5m": 0.0094,
      "prob_high_2_8m": 0.0039,
      "prob_flood_3_0m": 0.0023,
      "fcst_rain_day_mm": 0.7,
      "fcst_rain_cum_mm": 10.9,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1025.5,
      "wind_max_kmh": 21.6,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.283,
          "p10_m": 1.076,
          "p90_m": 1.437,
          "rain_day_mm": 0.9,
          "rain_cum_mm": 11.5,
          "p_min_hpa": 1025.5,
          "wind_max_kmh": 21.6,
          "wind_dir_deg": 271.0
        },
        "gfs": {
          "pred_m": 1.145,
          "p10_m": 1.008,
          "p90_m": 1.269,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 10.4,
          "p_min_hpa": 1025.5,
          "wind_max_kmh": 27.1,
          "wind_dir_deg": 281.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.12,
        "p10_m": 0.993,
        "p50_m": 1.11,
        "p90_m": 1.29,
        "max_m": 1.521,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Marée de vives-eaux (coeff ~92)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-29",
      "pred_consensus_m": 1.084,
      "pred_p10_m": 0.945,
      "pred_p90_m": 1.305,
      "nwp_spread_m": 0.047,
      "prob_watch_2_5m": 0.0125,
      "prob_high_2_8m": 0.0057,
      "prob_flood_3_0m": 0.0035,
      "fcst_rain_day_mm": 2.3,
      "fcst_rain_cum_mm": 13.2,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1009.7,
      "wind_max_kmh": 27.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.148,
          "p10_m": 1.097,
          "p90_m": 1.305,
          "rain_day_mm": 2.3,
          "rain_cum_mm": 13.8,
          "p_min_hpa": 1009.7,
          "wind_max_kmh": 27.9,
          "wind_dir_deg": 238.0
        },
        "gfs": {
          "pred_m": 1.069,
          "p10_m": 1.026,
          "p90_m": 1.215,
          "rain_day_mm": 2.3,
          "rain_cum_mm": 12.6,
          "p_min_hpa": 1009.7,
          "wind_max_kmh": 35.8,
          "wind_dir_deg": 261.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.065,
        "p10_m": 0.945,
        "p50_m": 1.035,
        "p90_m": 1.218,
        "max_m": 1.308,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 3.3,
        "estuary_notes": [
          "Marée de vives-eaux (coeff ~84)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-30",
      "pred_consensus_m": 1.234,
      "pred_p10_m": 0.989,
      "pred_p90_m": 1.598,
      "nwp_spread_m": 0.051,
      "prob_watch_2_5m": 0.0385,
      "prob_high_2_8m": 0.0194,
      "prob_flood_3_0m": 0.0124,
      "fcst_rain_day_mm": 6.7,
      "fcst_rain_cum_mm": 19.9,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1005.7,
      "wind_max_kmh": 31.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.226,
          "p10_m": 1.06,
          "p90_m": 1.44,
          "rain_day_mm": 3.6,
          "rain_cum_mm": 17.4,
          "p_min_hpa": 1005.7,
          "wind_max_kmh": 31.9,
          "wind_dir_deg": 247.0
        },
        "gfs": {
          "pred_m": 1.3,
          "p10_m": 1.114,
          "p90_m": 1.598,
          "rain_day_mm": 9.8,
          "rain_cum_mm": 22.4,
          "p_min_hpa": 1005.7,
          "wind_max_kmh": 41.4,
          "wind_dir_deg": 264.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.154,
        "p10_m": 0.989,
        "p50_m": 1.176,
        "p90_m": 1.314,
        "max_m": 1.442,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 7.3,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.32,
      "pred_p10_m": 0.971,
      "pred_p90_m": 1.686,
      "nwp_spread_m": 0.174,
      "prob_watch_2_5m": 0.0745,
      "prob_high_2_8m": 0.0416,
      "prob_flood_3_0m": 0.0283,
      "fcst_rain_day_mm": 6.1,
      "fcst_rain_cum_mm": 26.1,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 999.8,
      "wind_max_kmh": 34.5,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.166,
          "p10_m": 1.054,
          "p90_m": 1.353,
          "rain_day_mm": 1.6,
          "rain_cum_mm": 19.0,
          "p_min_hpa": 999.8,
          "wind_max_kmh": 34.5,
          "wind_dir_deg": 253.0
        },
        "gfs": {
          "pred_m": 1.564,
          "p10_m": 1.178,
          "p90_m": 1.686,
          "rain_day_mm": 10.7,
          "rain_cum_mm": 33.1,
          "p_min_hpa": 999.8,
          "wind_max_kmh": 29.6,
          "wind_dir_deg": 336.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.256,
        "p10_m": 0.971,
        "p50_m": 1.231,
        "p90_m": 1.598,
        "max_m": 1.769,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 13.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
