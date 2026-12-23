window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-23 10:12:24",
  "issue_date": "2026-12-23",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 1.539,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-23 10:50",
        "value": 1.429
      },
      "Q": {
        "time_local": "2026-12-23 10:50",
        "value": 20.3
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-23 11:00",
        "value": 0.778
      },
      "Q": {
        "time_local": "2026-12-23 11:00",
        "value": 2.38
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-23 10:40",
        "value": 0.822
      },
      "Q": {
        "time_local": "2026-12-23 10:40",
        "value": 4.51
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-23 10:30",
        "value": 0.579
      },
      "Q": {
        "time_local": "2026-12-23 10:30",
        "value": 5.62
      }
    },
    "rain_past_7d_mm": 44.1,
    "soil_moisture_7_28": 0.344
  },
  "recent_history": [
    {
      "date": "2026-12-12",
      "h_max_m": 0.729
    },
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
      "h_max_m": 1.539
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-24",
      "pred_consensus_m": 1.411,
      "pred_p10_m": 1.389,
      "pred_p90_m": 1.468,
      "nwp_spread_m": 0.006,
      "prob_watch_2_5m": 0.0003,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 0.0,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1028.4,
      "wind_max_kmh": 24.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.42,
          "p10_m": 1.392,
          "p90_m": 1.468,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.4,
          "wind_max_kmh": 24.0,
          "wind_dir_deg": 211.0
        },
        "ecmwf": {
          "pred_m": 1.405,
          "p10_m": 1.389,
          "p90_m": 1.46,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.4,
          "wind_max_kmh": 22.4,
          "wind_dir_deg": 232.0
        },
        "gfs": {
          "pred_m": 1.413,
          "p10_m": 1.39,
          "p90_m": 1.459,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.4,
          "wind_max_kmh": 22.4,
          "wind_dir_deg": 214.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.406,
        "p10_m": 1.405,
        "p50_m": 1.405,
        "p90_m": 1.409,
        "max_m": 1.411,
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
          "Grande marée (coeff ~95)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-25",
      "pred_consensus_m": 1.319,
      "pred_p10_m": 1.247,
      "pred_p90_m": 1.427,
      "nwp_spread_m": 0.008,
      "prob_watch_2_5m": 0.0024,
      "prob_high_2_8m": 0.0008,
      "prob_flood_3_0m": 0.0004,
      "fcst_rain_day_mm": 0.1,
      "fcst_rain_cum_mm": 0.1,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1028.9,
      "wind_max_kmh": 21.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.319,
          "p10_m": 1.247,
          "p90_m": 1.417,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.9,
          "wind_max_kmh": 21.0,
          "wind_dir_deg": 189.0
        },
        "ecmwf": {
          "pred_m": 1.311,
          "p10_m": 1.254,
          "p90_m": 1.423,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 0.4,
          "p_min_hpa": 1028.9,
          "wind_max_kmh": 21.1,
          "wind_dir_deg": 219.0
        },
        "gfs": {
          "pred_m": 1.331,
          "p10_m": 1.255,
          "p90_m": 1.427,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.9,
          "wind_max_kmh": 15.3,
          "wind_dir_deg": 197.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.315,
        "p10_m": 1.31,
        "p50_m": 1.314,
        "p90_m": 1.323,
        "max_m": 1.332,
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
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-26",
      "pred_consensus_m": 1.253,
      "pred_p10_m": 1.066,
      "pred_p90_m": 1.5,
      "nwp_spread_m": 0.037,
      "prob_watch_2_5m": 0.0044,
      "prob_high_2_8m": 0.0016,
      "prob_flood_3_0m": 0.0009,
      "fcst_rain_day_mm": 2.7,
      "fcst_rain_cum_mm": 2.8,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1019.6,
      "wind_max_kmh": 29.4,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.215,
          "p10_m": 1.071,
          "p90_m": 1.387,
          "rain_day_mm": 1.7,
          "rain_cum_mm": 1.7,
          "p_min_hpa": 1019.6,
          "wind_max_kmh": 29.4,
          "wind_dir_deg": 216.0
        },
        "ecmwf": {
          "pred_m": 1.311,
          "p10_m": 1.134,
          "p90_m": 1.5,
          "rain_day_mm": 5.9,
          "rain_cum_mm": 6.3,
          "p_min_hpa": 1019.6,
          "wind_max_kmh": 32.5,
          "wind_dir_deg": 210.0
        },
        "gfs": {
          "pred_m": 1.226,
          "p10_m": 1.066,
          "p90_m": 1.389,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 0.4,
          "p_min_hpa": 1019.6,
          "wind_max_kmh": 28.4,
          "wind_dir_deg": 220.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.274,
        "p10_m": 1.219,
        "p50_m": 1.262,
        "p90_m": 1.334,
        "max_m": 1.48,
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
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-27",
      "pred_consensus_m": 1.228,
      "pred_p10_m": 1.016,
      "pred_p90_m": 1.48,
      "nwp_spread_m": 0.047,
      "prob_watch_2_5m": 0.0119,
      "prob_high_2_8m": 0.005,
      "prob_flood_3_0m": 0.0029,
      "fcst_rain_day_mm": 1.9,
      "fcst_rain_cum_mm": 5.2,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1024.4,
      "wind_max_kmh": 23.3,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.27,
          "p10_m": 1.085,
          "p90_m": 1.48,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 7.8,
          "p_min_hpa": 1024.4,
          "wind_max_kmh": 23.3,
          "wind_dir_deg": 293.0
        },
        "gfs": {
          "pred_m": 1.162,
          "p10_m": 1.016,
          "p90_m": 1.37,
          "rain_day_mm": 2.2,
          "rain_cum_mm": 2.6,
          "p_min_hpa": 1024.4,
          "wind_max_kmh": 35.9,
          "wind_dir_deg": 291.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.301,
        "p10_m": 1.164,
        "p50_m": 1.252,
        "p90_m": 1.466,
        "max_m": 1.647,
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
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-28",
      "pred_consensus_m": 1.163,
      "pred_p10_m": 0.982,
      "pred_p90_m": 1.416,
      "nwp_spread_m": 0.025,
      "prob_watch_2_5m": 0.0172,
      "prob_high_2_8m": 0.0078,
      "prob_flood_3_0m": 0.0048,
      "fcst_rain_day_mm": 0.3,
      "fcst_rain_cum_mm": 5.5,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1026.3,
      "wind_max_kmh": 23.3,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.164,
          "p10_m": 1.053,
          "p90_m": 1.416,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 8.3,
          "p_min_hpa": 1026.3,
          "wind_max_kmh": 23.3,
          "wind_dir_deg": 280.0
        },
        "gfs": {
          "pred_m": 1.132,
          "p10_m": 0.982,
          "p90_m": 1.346,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 2.6,
          "p_min_hpa": 1026.3,
          "wind_max_kmh": 19.7,
          "wind_dir_deg": 293.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.228,
        "p10_m": 1.1,
        "p50_m": 1.194,
        "p90_m": 1.41,
        "max_m": 1.597,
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
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-29",
      "pred_consensus_m": 1.094,
      "pred_p10_m": 0.996,
      "pred_p90_m": 1.386,
      "nwp_spread_m": 0.043,
      "prob_watch_2_5m": 0.0247,
      "prob_high_2_8m": 0.0123,
      "prob_flood_3_0m": 0.0079,
      "fcst_rain_day_mm": 0.8,
      "fcst_rain_cum_mm": 6.2,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1008.2,
      "wind_max_kmh": 32.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.091,
          "p10_m": 1.091,
          "p90_m": 1.349,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 8.9,
          "p_min_hpa": 1008.2,
          "wind_max_kmh": 32.9,
          "wind_dir_deg": 230.0
        },
        "gfs": {
          "pred_m": 1.043,
          "p10_m": 0.996,
          "p90_m": 1.285,
          "rain_day_mm": 0.9,
          "rain_cum_mm": 3.4,
          "p_min_hpa": 1008.2,
          "wind_max_kmh": 36.8,
          "wind_dir_deg": 221.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.189,
        "p10_m": 1.05,
        "p50_m": 1.148,
        "p90_m": 1.386,
        "max_m": 1.607,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 4.8,
        "estuary_notes": [
          "Marée de vives-eaux (coeff ~84)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2026-12-30",
      "pred_consensus_m": 1.268,
      "pred_p10_m": 1.07,
      "pred_p90_m": 1.65,
      "nwp_spread_m": 0.082,
      "prob_watch_2_5m": 0.0655,
      "prob_high_2_8m": 0.0363,
      "prob_flood_3_0m": 0.0246,
      "fcst_rain_day_mm": 12.6,
      "fcst_rain_cum_mm": 18.8,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1004.8,
      "wind_max_kmh": 34.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.158,
          "p10_m": 1.152,
          "p90_m": 1.439,
          "rain_day_mm": 8.0,
          "rain_cum_mm": 16.9,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 34.8,
          "wind_dir_deg": 269.0
        },
        "gfs": {
          "pred_m": 1.354,
          "p10_m": 1.23,
          "p90_m": 1.65,
          "rain_day_mm": 17.2,
          "rain_cum_mm": 20.7,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 43.2,
          "wind_dir_deg": 253.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.303,
        "p10_m": 1.07,
        "p50_m": 1.293,
        "p90_m": 1.531,
        "max_m": 1.999,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 8.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
