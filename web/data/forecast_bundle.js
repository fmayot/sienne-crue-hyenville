window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-24 10:12:09",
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
        "time_local": "2026-12-24 10:30",
        "value": 1.216
      },
      "Q": {
        "time_local": "2026-12-24 10:30",
        "value": 17.2
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-24 11:00",
        "value": 0.74
      },
      "Q": {
        "time_local": "2026-12-24 11:00",
        "value": 2.18
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-24 10:20",
        "value": 0.693
      },
      "Q": {
        "time_local": "2026-12-24 10:20",
        "value": 3.46
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-24 10:40",
        "value": 0.558
      },
      "Q": {
        "time_local": "2026-12-24 10:40",
        "value": 5.1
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
      "pred_consensus_m": 1.204,
      "pred_p10_m": 1.187,
      "pred_p90_m": 1.247,
      "nwp_spread_m": 0.002,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 0.2,
      "fcst_rain_cum_mm": 0.2,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1028.6,
      "wind_max_kmh": 22.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.201,
          "p10_m": 1.19,
          "p90_m": 1.246,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 0.1,
          "p_min_hpa": 1028.6,
          "wind_max_kmh": 22.2,
          "wind_dir_deg": 210.0
        },
        "ecmwf": {
          "pred_m": 1.203,
          "p10_m": 1.192,
          "p90_m": 1.247,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 0.4,
          "p_min_hpa": 1028.6,
          "wind_max_kmh": 21.7,
          "wind_dir_deg": 218.0
        },
        "gfs": {
          "pred_m": 1.207,
          "p10_m": 1.187,
          "p90_m": 1.242,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.6,
          "wind_max_kmh": 19.2,
          "wind_dir_deg": 220.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.204,
        "p10_m": 1.202,
        "p50_m": 1.203,
        "p90_m": 1.205,
        "max_m": 1.206,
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
      "pred_consensus_m": 1.164,
      "pred_p10_m": 1.078,
      "pred_p90_m": 1.198,
      "nwp_spread_m": 0.007,
      "prob_watch_2_5m": 0.0007,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 0.6,
      "fcst_rain_cum_mm": 0.8,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1018.1,
      "wind_max_kmh": 34.3,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.158,
          "p10_m": 1.078,
          "p90_m": 1.189,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 0.8,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 34.3,
          "wind_dir_deg": 212.0
        },
        "ecmwf": {
          "pred_m": 1.16,
          "p10_m": 1.087,
          "p90_m": 1.198,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 0.5,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 30.6,
          "wind_dir_deg": 191.0
        },
        "gfs": {
          "pred_m": 1.176,
          "p10_m": 1.083,
          "p90_m": 1.192,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 1.0,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 39.8,
          "wind_dir_deg": 216.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.169,
        "p10_m": 1.159,
        "p50_m": 1.163,
        "p90_m": 1.184,
        "max_m": 1.259,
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
      "pred_consensus_m": 1.128,
      "pred_p10_m": 0.966,
      "pred_p90_m": 1.264,
      "nwp_spread_m": 0.025,
      "prob_watch_2_5m": 0.0019,
      "prob_high_2_8m": 0.0007,
      "prob_flood_3_0m": 0.0004,
      "fcst_rain_day_mm": 3.8,
      "fcst_rain_cum_mm": 4.6,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1022.9,
      "wind_max_kmh": 44.6,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.114,
          "p10_m": 0.966,
          "p90_m": 1.169,
          "rain_day_mm": 3.2,
          "rain_cum_mm": 4.0,
          "p_min_hpa": 1022.9,
          "wind_max_kmh": 44.6,
          "wind_dir_deg": 265.0
        },
        "ecmwf": {
          "pred_m": 1.168,
          "p10_m": 1.036,
          "p90_m": 1.238,
          "rain_day_mm": 7.0,
          "rain_cum_mm": 7.5,
          "p_min_hpa": 1022.9,
          "wind_max_kmh": 23.7,
          "wind_dir_deg": 325.0
        },
        "gfs": {
          "pred_m": 1.103,
          "p10_m": 0.978,
          "p90_m": 1.147,
          "rain_day_mm": 1.2,
          "rain_cum_mm": 2.2,
          "p_min_hpa": 1022.9,
          "wind_max_kmh": 35.8,
          "wind_dir_deg": 297.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.148,
        "p10_m": 1.073,
        "p50_m": 1.128,
        "p90_m": 1.264,
        "max_m": 1.369,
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
      "pred_consensus_m": 1.068,
      "pred_p10_m": 0.944,
      "pred_p90_m": 1.28,
      "nwp_spread_m": 0.041,
      "prob_watch_2_5m": 0.0055,
      "prob_high_2_8m": 0.0023,
      "prob_flood_3_0m": 0.0014,
      "fcst_rain_day_mm": 0.5,
      "fcst_rain_cum_mm": 5.3,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1028.2,
      "wind_max_kmh": 18.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.123,
          "p10_m": 1.016,
          "p90_m": 1.28,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 8.1,
          "p_min_hpa": 1028.2,
          "wind_max_kmh": 18.4,
          "wind_dir_deg": 244.0
        },
        "gfs": {
          "pred_m": 1.024,
          "p10_m": 0.944,
          "p90_m": 1.101,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 2.6,
          "p_min_hpa": 1028.2,
          "wind_max_kmh": 19.2,
          "wind_dir_deg": 272.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.092,
        "p10_m": 1.013,
        "p50_m": 1.058,
        "p90_m": 1.231,
        "max_m": 1.349,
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
      "pred_consensus_m": 1.0,
      "pred_p10_m": 0.873,
      "pred_p90_m": 1.221,
      "nwp_spread_m": 0.031,
      "prob_watch_2_5m": 0.009,
      "prob_high_2_8m": 0.0041,
      "prob_flood_3_0m": 0.0025,
      "fcst_rain_day_mm": 2.2,
      "fcst_rain_cum_mm": 7.5,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1009.7,
      "wind_max_kmh": 26.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.041,
          "p10_m": 1.013,
          "p90_m": 1.221,
          "rain_day_mm": 3.4,
          "rain_cum_mm": 11.5,
          "p_min_hpa": 1009.7,
          "wind_max_kmh": 26.1,
          "wind_dir_deg": 232.0
        },
        "gfs": {
          "pred_m": 0.965,
          "p10_m": 0.873,
          "p90_m": 1.096,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 3.6,
          "p_min_hpa": 1009.7,
          "wind_max_kmh": 31.9,
          "wind_dir_deg": 254.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.01,
        "p10_m": 0.935,
        "p50_m": 0.994,
        "p90_m": 1.086,
        "max_m": 1.397,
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
      "pred_consensus_m": 1.185,
      "pred_p10_m": 0.978,
      "pred_p90_m": 1.583,
      "nwp_spread_m": 0.091,
      "prob_watch_2_5m": 0.033,
      "prob_high_2_8m": 0.0165,
      "prob_flood_3_0m": 0.0106,
      "fcst_rain_day_mm": 9.6,
      "fcst_rain_cum_mm": 17.1,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1005.7,
      "wind_max_kmh": 22.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.077,
          "p10_m": 1.032,
          "p90_m": 1.266,
          "rain_day_mm": 2.0,
          "rain_cum_mm": 13.5,
          "p_min_hpa": 1005.7,
          "wind_max_kmh": 22.7,
          "wind_dir_deg": 242.0
        },
        "gfs": {
          "pred_m": 1.3,
          "p10_m": 1.103,
          "p90_m": 1.583,
          "rain_day_mm": 17.1,
          "rain_cum_mm": 20.7,
          "p_min_hpa": 1005.7,
          "wind_max_kmh": 54.1,
          "wind_dir_deg": 261.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.173,
        "p10_m": 0.978,
        "p50_m": 1.179,
        "p90_m": 1.358,
        "max_m": 1.672,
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
      "pred_consensus_m": 1.327,
      "pred_p10_m": 0.994,
      "pred_p90_m": 1.818,
      "nwp_spread_m": 0.208,
      "prob_watch_2_5m": 0.0757,
      "prob_high_2_8m": 0.0423,
      "prob_flood_3_0m": 0.0288,
      "fcst_rain_day_mm": 4.8,
      "fcst_rain_cum_mm": 21.9,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 999.8,
      "wind_max_kmh": 34.5,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.046,
          "p10_m": 0.994,
          "p90_m": 1.254,
          "rain_day_mm": 1.6,
          "rain_cum_mm": 15.1,
          "p_min_hpa": 999.8,
          "wind_max_kmh": 34.5,
          "wind_dir_deg": 253.0
        },
        "gfs": {
          "pred_m": 1.545,
          "p10_m": 1.187,
          "p90_m": 1.818,
          "rain_day_mm": 7.9,
          "rain_cum_mm": 28.6,
          "p_min_hpa": 999.8,
          "wind_max_kmh": 44.3,
          "wind_dir_deg": 322.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.403,
        "p10_m": 1.138,
        "p50_m": 1.389,
        "p90_m": 1.625,
        "max_m": 2.106,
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
