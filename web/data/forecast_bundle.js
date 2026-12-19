window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-19 05:56:05",
  "issue_date": "2026-12-19",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.814,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-19 05:00",
        "value": 0.814
      },
      "Q": {
        "time_local": "2026-12-19 05:00",
        "value": 9.6
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-19 06:30",
        "value": 1.087
      },
      "Q": {
        "time_local": "2026-12-19 06:30",
        "value": 4.06
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-19 05:00",
        "value": 0.619
      },
      "Q": {
        "time_local": "2026-12-19 05:00",
        "value": 2.89
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-19 04:40",
        "value": 0.444
      },
      "Q": {
        "time_local": "2026-12-19 04:40",
        "value": 2.57
      }
    },
    "rain_past_7d_mm": 38.8,
    "soil_moisture_7_28": 0.348
  },
  "recent_history": [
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
      "h_max_m": 0.779
    },
    {
      "date": "2026-12-18",
      "h_max_m": 0.766
    },
    {
      "date": "2026-12-19",
      "h_max_m": 0.814
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-20",
      "pred_consensus_m": 0.996,
      "pred_p10_m": 0.794,
      "pred_p90_m": 1.117,
      "nwp_spread_m": 0.02,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 1.2,
      "fcst_rain_cum_mm": 1.2,
      "tide_coeff_est": 58.5,
      "granville_hw_m": 10.73,
      "pressure_min_hpa": 980.8,
      "wind_max_kmh": 35.5,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.984,
          "p10_m": 0.794,
          "p90_m": 1.016,
          "rain_day_mm": 1.2,
          "rain_cum_mm": 1.2,
          "p_min_hpa": 980.8,
          "wind_max_kmh": 35.5,
          "wind_dir_deg": 327.0
        },
        "ecmwf": {
          "pred_m": 0.97,
          "p10_m": 0.797,
          "p90_m": 0.989,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 0.6,
          "p_min_hpa": 980.8,
          "wind_max_kmh": 33.9,
          "wind_dir_deg": 311.0
        },
        "gfs": {
          "pred_m": 1.006,
          "p10_m": 0.796,
          "p90_m": 1.006,
          "rain_day_mm": 1.9,
          "rain_cum_mm": 1.9,
          "p_min_hpa": 980.8,
          "wind_max_kmh": 49.7,
          "wind_dir_deg": 324.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.035,
        "p10_m": 0.975,
        "p50_m": 1.023,
        "p90_m": 1.117,
        "max_m": 1.236,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 32.2,
        "estuary_notes": [
          "Dépression creuse (981 hPa, surcote ~+32 cm)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-21",
      "pred_consensus_m": 1.139,
      "pred_p10_m": 0.753,
      "pred_p90_m": 1.413,
      "nwp_spread_m": 0.09,
      "prob_watch_2_5m": 0.0006,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 8.6,
      "fcst_rain_cum_mm": 9.8,
      "tide_coeff_est": 68.0,
      "granville_hw_m": 11.26,
      "pressure_min_hpa": 1000.8,
      "wind_max_kmh": 34.4,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.232,
          "p10_m": 0.806,
          "p90_m": 1.368,
          "rain_day_mm": 12.0,
          "rain_cum_mm": 13.2,
          "p_min_hpa": 1000.8,
          "wind_max_kmh": 34.4,
          "wind_dir_deg": 258.0
        },
        "ecmwf": {
          "pred_m": 0.997,
          "p10_m": 0.753,
          "p90_m": 1.011,
          "rain_day_mm": 5.8,
          "rain_cum_mm": 6.5,
          "p_min_hpa": 1000.8,
          "wind_max_kmh": 32.5,
          "wind_dir_deg": 281.0
        },
        "gfs": {
          "pred_m": 1.129,
          "p10_m": 0.779,
          "p90_m": 1.129,
          "rain_day_mm": 7.9,
          "rain_cum_mm": 9.8,
          "p_min_hpa": 1000.8,
          "wind_max_kmh": 38.8,
          "wind_dir_deg": 277.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.216,
        "p10_m": 1.027,
        "p50_m": 1.199,
        "p90_m": 1.413,
        "max_m": 1.481,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 12.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-22",
      "pred_consensus_m": 1.204,
      "pred_p10_m": 0.749,
      "pred_p90_m": 1.553,
      "nwp_spread_m": 0.129,
      "prob_watch_2_5m": 0.0032,
      "prob_high_2_8m": 0.0012,
      "prob_flood_3_0m": 0.0006,
      "fcst_rain_day_mm": 1.1,
      "fcst_rain_cum_mm": 10.9,
      "tide_coeff_est": 78.3,
      "granville_hw_m": 11.83,
      "pressure_min_hpa": 1001.9,
      "wind_max_kmh": 28.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.258,
          "p10_m": 0.847,
          "p90_m": 1.395,
          "rain_day_mm": 1.1,
          "rain_cum_mm": 14.3,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 28.1,
          "wind_dir_deg": 320.0
        },
        "ecmwf": {
          "pred_m": 1.015,
          "p10_m": 0.749,
          "p90_m": 1.14,
          "rain_day_mm": 1.4,
          "rain_cum_mm": 7.9,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 23.4,
          "wind_dir_deg": 318.0
        },
        "gfs": {
          "pred_m": 1.176,
          "p10_m": 0.8,
          "p90_m": 1.22,
          "rain_day_mm": 0.8,
          "rain_cum_mm": 10.6,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 36.6,
          "wind_dir_deg": 337.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.324,
        "p10_m": 1.064,
        "p50_m": 1.368,
        "p90_m": 1.553,
        "max_m": 1.653,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 11.1,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.083,
      "pred_p10_m": 0.729,
      "pred_p90_m": 1.459,
      "nwp_spread_m": 0.123,
      "prob_watch_2_5m": 0.0059,
      "prob_high_2_8m": 0.0025,
      "prob_flood_3_0m": 0.0015,
      "fcst_rain_day_mm": 0.7,
      "fcst_rain_cum_mm": 9.9,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1019.4,
      "wind_max_kmh": 28.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.968,
          "p10_m": 0.729,
          "p90_m": 1.005,
          "rain_day_mm": 1.4,
          "rain_cum_mm": 9.3,
          "p_min_hpa": 1019.4,
          "wind_max_kmh": 28.2,
          "wind_dir_deg": 249.0
        },
        "gfs": {
          "pred_m": 1.028,
          "p10_m": 0.753,
          "p90_m": 1.099,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 10.6,
          "p_min_hpa": 1019.4,
          "wind_max_kmh": 15.7,
          "wind_dir_deg": 227.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.242,
        "p10_m": 1.009,
        "p50_m": 1.254,
        "p90_m": 1.459,
        "max_m": 1.566,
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
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-24",
      "pred_consensus_m": 0.963,
      "pred_p10_m": 0.726,
      "pred_p90_m": 1.245,
      "nwp_spread_m": 0.09,
      "prob_watch_2_5m": 0.0078,
      "prob_high_2_8m": 0.0036,
      "prob_flood_3_0m": 0.0022,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 9.9,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1029.0,
      "wind_max_kmh": 26.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.874,
          "p10_m": 0.726,
          "p90_m": 0.9,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 9.3,
          "p_min_hpa": 1029.0,
          "wind_max_kmh": 26.2,
          "wind_dir_deg": 256.0
        },
        "gfs": {
          "pred_m": 0.928,
          "p10_m": 0.733,
          "p90_m": 0.964,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 10.6,
          "p_min_hpa": 1029.0,
          "wind_max_kmh": 23.5,
          "wind_dir_deg": 171.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.08,
        "p10_m": 0.899,
        "p50_m": 1.087,
        "p90_m": 1.245,
        "max_m": 1.412,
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
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-25",
      "pred_consensus_m": 0.881,
      "pred_p10_m": 0.672,
      "pred_p90_m": 1.074,
      "nwp_spread_m": 0.072,
      "prob_watch_2_5m": 0.0127,
      "prob_high_2_8m": 0.0064,
      "prob_flood_3_0m": 0.0041,
      "fcst_rain_day_mm": 0.1,
      "fcst_rain_cum_mm": 10.1,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1031.5,
      "wind_max_kmh": 14.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.802,
          "p10_m": 0.672,
          "p90_m": 0.843,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 9.5,
          "p_min_hpa": 1031.5,
          "wind_max_kmh": 14.2,
          "wind_dir_deg": 222.0
        },
        "gfs": {
          "pred_m": 0.866,
          "p10_m": 0.678,
          "p90_m": 0.882,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 10.6,
          "p_min_hpa": 1031.5,
          "wind_max_kmh": 19.1,
          "wind_dir_deg": 171.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.969,
        "p10_m": 0.824,
        "p50_m": 0.976,
        "p90_m": 1.074,
        "max_m": 1.204,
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
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2026-12-26",
      "pred_consensus_m": 0.865,
      "pred_p10_m": 0.672,
      "pred_p90_m": 1.081,
      "nwp_spread_m": 0.044,
      "prob_watch_2_5m": 0.0237,
      "prob_high_2_8m": 0.0129,
      "prob_flood_3_0m": 0.0088,
      "fcst_rain_day_mm": 1.6,
      "fcst_rain_cum_mm": 11.7,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1026.7,
      "wind_max_kmh": 23.5,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.839,
          "p10_m": 0.678,
          "p90_m": 0.845,
          "rain_day_mm": 3.3,
          "rain_cum_mm": 12.8,
          "p_min_hpa": 1026.7,
          "wind_max_kmh": 23.5,
          "wind_dir_deg": 232.0
        },
        "gfs": {
          "pred_m": 0.83,
          "p10_m": 0.672,
          "p90_m": 0.83,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 10.6,
          "p_min_hpa": 1026.7,
          "wind_max_kmh": 19.1,
          "wind_dir_deg": 175.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.94,
        "p10_m": 0.844,
        "p50_m": 0.927,
        "p90_m": 1.081,
        "max_m": 1.21,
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
    }
  ]
};
