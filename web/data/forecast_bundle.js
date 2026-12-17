window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-17 10:09:07",
  "issue_date": "2026-12-17",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.778,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-17 08:30",
        "value": 0.778
      },
      "Q": {
        "time_local": "2026-12-17 08:30",
        "value": 8.92
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-17 10:30",
        "value": 0.661
      },
      "Q": {
        "time_local": "2026-12-17 10:30",
        "value": 1.77
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-17 08:50",
        "value": 0.497
      },
      "Q": {
        "time_local": "2026-12-17 08:50",
        "value": 2.0
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-17 08:40",
        "value": 0.44
      },
      "Q": {
        "time_local": "2026-12-17 08:40",
        "value": 2.49
      }
    },
    "rain_past_7d_mm": 22.1,
    "soil_moisture_7_28": 0.34
  },
  "recent_history": [
    {
      "date": "2026-12-06",
      "h_max_m": 0.758
    },
    {
      "date": "2026-12-07",
      "h_max_m": 0.715
    },
    {
      "date": "2026-12-08",
      "h_max_m": 0.673
    },
    {
      "date": "2026-12-09",
      "h_max_m": 0.643
    },
    {
      "date": "2026-12-10",
      "h_max_m": 0.756
    },
    {
      "date": "2026-12-11",
      "h_max_m": 0.82
    },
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
      "h_max_m": 0.778
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-18",
      "pred_consensus_m": 0.863,
      "pred_p10_m": 0.736,
      "pred_p90_m": 1.134,
      "nwp_spread_m": 0.087,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 5.8,
      "fcst_rain_cum_mm": 5.8,
      "tide_coeff_est": 48.2,
      "granville_hw_m": 10.15,
      "pressure_min_hpa": 990.4,
      "wind_max_kmh": 37.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.812,
          "p10_m": 0.736,
          "p90_m": 0.84,
          "rain_day_mm": 3.9,
          "rain_cum_mm": 3.9,
          "p_min_hpa": 990.4,
          "wind_max_kmh": 37.7,
          "wind_dir_deg": 193.0
        },
        "ecmwf": {
          "pred_m": 0.798,
          "p10_m": 0.749,
          "p90_m": 0.847,
          "rain_day_mm": 2.2,
          "rain_cum_mm": 2.2,
          "p_min_hpa": 990.4,
          "wind_max_kmh": 34.3,
          "wind_dir_deg": 193.0
        },
        "gfs": {
          "pred_m": 1.013,
          "p10_m": 0.775,
          "p90_m": 1.134,
          "rain_day_mm": 11.2,
          "rain_cum_mm": 11.2,
          "p_min_hpa": 990.4,
          "wind_max_kmh": 47.1,
          "wind_dir_deg": 195.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.835,
        "p10_m": 0.803,
        "p50_m": 0.827,
        "p90_m": 0.873,
        "max_m": 0.959,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 22.6,
        "estuary_notes": [
          "Dépression creuse (990 hPa, surcote ~+23 cm)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-19",
      "pred_consensus_m": 1.155,
      "pred_p10_m": 0.774,
      "pred_p90_m": 1.618,
      "nwp_spread_m": 0.152,
      "prob_watch_2_5m": 0.0006,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 13.5,
      "fcst_rain_cum_mm": 19.3,
      "tide_coeff_est": 51.4,
      "granville_hw_m": 10.33,
      "pressure_min_hpa": 978.5,
      "wind_max_kmh": 47.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.129,
          "p10_m": 0.827,
          "p90_m": 1.294,
          "rain_day_mm": 14.3,
          "rain_cum_mm": 18.2,
          "p_min_hpa": 978.5,
          "wind_max_kmh": 47.0,
          "wind_dir_deg": 184.0
        },
        "ecmwf": {
          "pred_m": 0.988,
          "p10_m": 0.774,
          "p90_m": 1.003,
          "rain_day_mm": 10.0,
          "rain_cum_mm": 12.2,
          "p_min_hpa": 978.5,
          "wind_max_kmh": 40.1,
          "wind_dir_deg": 193.0
        },
        "gfs": {
          "pred_m": 1.402,
          "p10_m": 0.891,
          "p90_m": 1.618,
          "rain_day_mm": 16.2,
          "rain_cum_mm": 27.5,
          "p_min_hpa": 978.5,
          "wind_max_kmh": 57.3,
          "wind_dir_deg": 198.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.1,
        "p10_m": 1.01,
        "p50_m": 1.101,
        "p90_m": 1.18,
        "max_m": 1.404,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 34.5,
        "estuary_notes": [
          "Dépression creuse (978 hPa, surcote ~+34 cm)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-20",
      "pred_consensus_m": 1.282,
      "pred_p10_m": 0.815,
      "pred_p90_m": 1.632,
      "nwp_spread_m": 0.134,
      "prob_watch_2_5m": 0.0054,
      "prob_high_2_8m": 0.002,
      "prob_flood_3_0m": 0.0011,
      "fcst_rain_day_mm": 2.6,
      "fcst_rain_cum_mm": 21.9,
      "tide_coeff_est": 58.5,
      "granville_hw_m": 10.73,
      "pressure_min_hpa": 982.3,
      "wind_max_kmh": 34.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.29,
          "p10_m": 0.883,
          "p90_m": 1.329,
          "rain_day_mm": 2.8,
          "rain_cum_mm": 20.9,
          "p_min_hpa": 982.3,
          "wind_max_kmh": 34.0,
          "wind_dir_deg": 303.0
        },
        "ecmwf": {
          "pred_m": 1.097,
          "p10_m": 0.815,
          "p90_m": 1.143,
          "rain_day_mm": 3.7,
          "rain_cum_mm": 15.9,
          "p_min_hpa": 982.3,
          "wind_max_kmh": 36.3,
          "wind_dir_deg": 304.0
        },
        "gfs": {
          "pred_m": 1.474,
          "p10_m": 0.909,
          "p90_m": 1.632,
          "rain_day_mm": 1.3,
          "rain_cum_mm": 28.8,
          "p_min_hpa": 982.3,
          "wind_max_kmh": 37.2,
          "wind_dir_deg": 315.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.263,
        "p10_m": 1.151,
        "p50_m": 1.268,
        "p90_m": 1.382,
        "max_m": 1.537,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 30.7,
        "estuary_notes": [
          "Dépression creuse (982 hPa, surcote ~+31 cm)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-21",
      "pred_consensus_m": 1.298,
      "pred_p10_m": 0.789,
      "pred_p90_m": 1.63,
      "nwp_spread_m": 0.159,
      "prob_watch_2_5m": 0.0166,
      "prob_high_2_8m": 0.0069,
      "prob_flood_3_0m": 0.004,
      "fcst_rain_day_mm": 4.7,
      "fcst_rain_cum_mm": 27.0,
      "tide_coeff_est": 68.0,
      "granville_hw_m": 11.26,
      "pressure_min_hpa": 1005.8,
      "wind_max_kmh": 29.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.107,
          "p10_m": 0.789,
          "p90_m": 1.213,
          "rain_day_mm": 1.8,
          "rain_cum_mm": 17.7,
          "p_min_hpa": 1005.8,
          "wind_max_kmh": 29.9,
          "wind_dir_deg": 289.0
        },
        "gfs": {
          "pred_m": 1.496,
          "p10_m": 0.878,
          "p90_m": 1.63,
          "rain_day_mm": 7.5,
          "rain_cum_mm": 36.3,
          "p_min_hpa": 1005.8,
          "wind_max_kmh": 34.7,
          "wind_dir_deg": 257.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.352,
        "p10_m": 1.174,
        "p50_m": 1.29,
        "p90_m": 1.542,
        "max_m": 1.909,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 7.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-22",
      "pred_consensus_m": 1.291,
      "pred_p10_m": 0.795,
      "pred_p90_m": 1.756,
      "nwp_spread_m": 0.15,
      "prob_watch_2_5m": 0.0284,
      "prob_high_2_8m": 0.013,
      "prob_flood_3_0m": 0.0079,
      "fcst_rain_day_mm": 4.7,
      "fcst_rain_cum_mm": 31.6,
      "tide_coeff_est": 78.3,
      "granville_hw_m": 11.83,
      "pressure_min_hpa": 1006.5,
      "wind_max_kmh": 27.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.08,
          "p10_m": 0.795,
          "p90_m": 1.286,
          "rain_day_mm": 5.2,
          "rain_cum_mm": 22.9,
          "p_min_hpa": 1006.5,
          "wind_max_kmh": 27.2,
          "wind_dir_deg": 321.0
        },
        "gfs": {
          "pred_m": 1.42,
          "p10_m": 0.89,
          "p90_m": 1.756,
          "rain_day_mm": 4.1,
          "rain_cum_mm": 40.4,
          "p_min_hpa": 1006.5,
          "wind_max_kmh": 32.4,
          "wind_dir_deg": 334.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.409,
        "p10_m": 1.143,
        "p50_m": 1.372,
        "p90_m": 1.666,
        "max_m": 1.971,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 6.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.247,
      "pred_p10_m": 0.774,
      "pred_p90_m": 1.64,
      "nwp_spread_m": 0.143,
      "prob_watch_2_5m": 0.0402,
      "prob_high_2_8m": 0.0202,
      "prob_flood_3_0m": 0.013,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 31.6,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1022.5,
      "wind_max_kmh": 15.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.046,
          "p10_m": 0.774,
          "p90_m": 1.102,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 22.9,
          "p_min_hpa": 1022.5,
          "wind_max_kmh": 15.1,
          "wind_dir_deg": 337.0
        },
        "gfs": {
          "pred_m": 1.356,
          "p10_m": 0.854,
          "p90_m": 1.64,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 40.4,
          "p_min_hpa": 1022.5,
          "wind_max_kmh": 24.3,
          "wind_dir_deg": 360.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.329,
        "p10_m": 1.133,
        "p50_m": 1.34,
        "p90_m": 1.495,
        "max_m": 1.696,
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
          "Marée de vives-eaux (coeff ~88)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2026-12-24",
      "pred_consensus_m": 1.094,
      "pred_p10_m": 0.76,
      "pred_p90_m": 1.364,
      "nwp_spread_m": 0.14,
      "prob_watch_2_5m": 0.0422,
      "prob_high_2_8m": 0.0231,
      "prob_flood_3_0m": 0.0156,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 31.6,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1029.1,
      "wind_max_kmh": 20.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.896,
          "p10_m": 0.76,
          "p90_m": 1.027,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 22.9,
          "p_min_hpa": 1029.1,
          "wind_max_kmh": 20.1,
          "wind_dir_deg": 240.0
        },
        "gfs": {
          "pred_m": 1.193,
          "p10_m": 0.822,
          "p90_m": 1.276,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 40.4,
          "p_min_hpa": 1029.1,
          "wind_max_kmh": 13.3,
          "wind_dir_deg": 8.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.2,
        "p10_m": 1.021,
        "p50_m": 1.194,
        "p90_m": 1.364,
        "max_m": 1.521,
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
    }
  ]
};
