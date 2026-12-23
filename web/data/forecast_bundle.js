window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-23 18:01:28",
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
        "time_local": "2026-12-23 17:00",
        "value": 1.378
      },
      "Q": {
        "time_local": "2026-12-23 17:00",
        "value": 19.6
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-23 18:30",
        "value": 0.758
      },
      "Q": {
        "time_local": "2026-12-23 18:30",
        "value": 2.28
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-23 17:00",
        "value": 0.79
      },
      "Q": {
        "time_local": "2026-12-23 17:00",
        "value": 4.25
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-23 16:30",
        "value": 0.575
      },
      "Q": {
        "time_local": "2026-12-23 16:30",
        "value": 5.52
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
      "pred_consensus_m": 1.401,
      "pred_p10_m": 1.378,
      "pred_p90_m": 1.467,
      "nwp_spread_m": 0.006,
      "prob_watch_2_5m": 0.0003,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 0.0,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1028.4,
      "wind_max_kmh": 24.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.411,
          "p10_m": 1.385,
          "p90_m": 1.467,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.4,
          "wind_max_kmh": 24.7,
          "wind_dir_deg": 209.0
        },
        "ecmwf": {
          "pred_m": 1.396,
          "p10_m": 1.378,
          "p90_m": 1.459,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 0.1,
          "p_min_hpa": 1028.4,
          "wind_max_kmh": 23.2,
          "wind_dir_deg": 230.0
        },
        "gfs": {
          "pred_m": 1.403,
          "p10_m": 1.383,
          "p90_m": 1.458,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.4,
          "wind_max_kmh": 22.4,
          "wind_dir_deg": 219.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.397,
        "p10_m": 1.395,
        "p50_m": 1.395,
        "p90_m": 1.402,
        "max_m": 1.406,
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
      "pred_consensus_m": 1.306,
      "pred_p10_m": 1.216,
      "pred_p90_m": 1.425,
      "nwp_spread_m": 0.008,
      "prob_watch_2_5m": 0.0021,
      "prob_high_2_8m": 0.0007,
      "prob_flood_3_0m": 0.0004,
      "fcst_rain_day_mm": 0.2,
      "fcst_rain_cum_mm": 0.2,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1028.9,
      "wind_max_kmh": 21.8,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.306,
          "p10_m": 1.216,
          "p90_m": 1.41,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.9,
          "wind_max_kmh": 21.8,
          "wind_dir_deg": 206.0
        },
        "ecmwf": {
          "pred_m": 1.299,
          "p10_m": 1.224,
          "p90_m": 1.425,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 0.5,
          "p_min_hpa": 1028.9,
          "wind_max_kmh": 22.9,
          "wind_dir_deg": 221.0
        },
        "gfs": {
          "pred_m": 1.318,
          "p10_m": 1.224,
          "p90_m": 1.42,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.9,
          "wind_max_kmh": 18.0,
          "wind_dir_deg": 206.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.302,
        "p10_m": 1.295,
        "p50_m": 1.3,
        "p90_m": 1.312,
        "max_m": 1.325,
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
      "pred_consensus_m": 1.219,
      "pred_p10_m": 1.062,
      "pred_p90_m": 1.406,
      "nwp_spread_m": 0.008,
      "prob_watch_2_5m": 0.0035,
      "prob_high_2_8m": 0.0013,
      "prob_flood_3_0m": 0.0007,
      "fcst_rain_day_mm": 1.2,
      "fcst_rain_cum_mm": 1.4,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1019.5,
      "wind_max_kmh": 32.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.205,
          "p10_m": 1.066,
          "p90_m": 1.384,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 1.5,
          "p_min_hpa": 1019.5,
          "wind_max_kmh": 32.2,
          "wind_dir_deg": 217.0
        },
        "ecmwf": {
          "pred_m": 1.227,
          "p10_m": 1.074,
          "p90_m": 1.406,
          "rain_day_mm": 1.8,
          "rain_cum_mm": 2.3,
          "p_min_hpa": 1019.5,
          "wind_max_kmh": 33.7,
          "wind_dir_deg": 207.0
        },
        "gfs": {
          "pred_m": 1.221,
          "p10_m": 1.062,
          "p90_m": 1.379,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 0.3,
          "p_min_hpa": 1019.5,
          "wind_max_kmh": 29.3,
          "wind_dir_deg": 217.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.231,
        "p10_m": 1.201,
        "p50_m": 1.222,
        "p90_m": 1.28,
        "max_m": 1.318,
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
      "pred_consensus_m": 1.184,
      "pred_p10_m": 1.017,
      "pred_p90_m": 1.414,
      "nwp_spread_m": 0.018,
      "prob_watch_2_5m": 0.0096,
      "prob_high_2_8m": 0.004,
      "prob_flood_3_0m": 0.0023,
      "fcst_rain_day_mm": 3.6,
      "fcst_rain_cum_mm": 4.9,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1023.8,
      "wind_max_kmh": 21.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.199,
          "p10_m": 1.028,
          "p90_m": 1.414,
          "rain_day_mm": 4.5,
          "rain_cum_mm": 6.8,
          "p_min_hpa": 1023.8,
          "wind_max_kmh": 21.7,
          "wind_dir_deg": 290.0
        },
        "gfs": {
          "pred_m": 1.159,
          "p10_m": 1.017,
          "p90_m": 1.358,
          "rain_day_mm": 2.7,
          "rain_cum_mm": 3.0,
          "p_min_hpa": 1023.8,
          "wind_max_kmh": 37.4,
          "wind_dir_deg": 287.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.219,
        "p10_m": 1.146,
        "p50_m": 1.195,
        "p90_m": 1.316,
        "max_m": 1.408,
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
      "pred_consensus_m": 1.156,
      "pred_p10_m": 0.995,
      "pred_p90_m": 1.402,
      "nwp_spread_m": 0.021,
      "prob_watch_2_5m": 0.0167,
      "prob_high_2_8m": 0.0076,
      "prob_flood_3_0m": 0.0046,
      "fcst_rain_day_mm": 0.4,
      "fcst_rain_cum_mm": 5.3,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1026.3,
      "wind_max_kmh": 19.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.167,
          "p10_m": 1.01,
          "p90_m": 1.402,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 7.4,
          "p_min_hpa": 1026.3,
          "wind_max_kmh": 19.9,
          "wind_dir_deg": 269.0
        },
        "gfs": {
          "pred_m": 1.126,
          "p10_m": 0.995,
          "p90_m": 1.351,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 3.3,
          "p_min_hpa": 1026.3,
          "wind_max_kmh": 21.7,
          "wind_dir_deg": 299.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.177,
        "p10_m": 1.078,
        "p50_m": 1.174,
        "p90_m": 1.268,
        "max_m": 1.378,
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
      "pred_consensus_m": 1.082,
      "pred_p10_m": 0.994,
      "pred_p90_m": 1.344,
      "nwp_spread_m": 0.024,
      "prob_watch_2_5m": 0.0238,
      "prob_high_2_8m": 0.0119,
      "prob_flood_3_0m": 0.0076,
      "fcst_rain_day_mm": 1.0,
      "fcst_rain_cum_mm": 6.3,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1008.2,
      "wind_max_kmh": 32.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.086,
          "p10_m": 1.069,
          "p90_m": 1.344,
          "rain_day_mm": 0.8,
          "rain_cum_mm": 8.2,
          "p_min_hpa": 1008.2,
          "wind_max_kmh": 32.9,
          "wind_dir_deg": 231.0
        },
        "gfs": {
          "pred_m": 1.051,
          "p10_m": 0.994,
          "p90_m": 1.284,
          "rain_day_mm": 1.1,
          "rain_cum_mm": 4.4,
          "p_min_hpa": 1008.2,
          "wind_max_kmh": 34.2,
          "wind_dir_deg": 234.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.142,
        "p10_m": 1.027,
        "p50_m": 1.11,
        "p90_m": 1.289,
        "max_m": 1.54,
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
      "pred_consensus_m": 1.272,
      "pred_p10_m": 1.083,
      "pred_p90_m": 1.675,
      "nwp_spread_m": 0.094,
      "prob_watch_2_5m": 0.0661,
      "prob_high_2_8m": 0.0367,
      "prob_flood_3_0m": 0.0249,
      "fcst_rain_day_mm": 14.0,
      "fcst_rain_cum_mm": 20.3,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1004.8,
      "wind_max_kmh": 34.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.166,
          "p10_m": 1.137,
          "p90_m": 1.462,
          "rain_day_mm": 8.0,
          "rain_cum_mm": 16.2,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 34.8,
          "wind_dir_deg": 269.0
        },
        "gfs": {
          "pred_m": 1.394,
          "p10_m": 1.262,
          "p90_m": 1.675,
          "rain_day_mm": 20.0,
          "rain_cum_mm": 24.4,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 41.6,
          "wind_dir_deg": 252.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.284,
        "p10_m": 1.083,
        "p50_m": 1.255,
        "p90_m": 1.483,
        "max_m": 1.84,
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
