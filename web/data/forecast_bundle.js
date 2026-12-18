window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-18 14:11:24",
  "issue_date": "2026-12-18",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.745,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-18 14:30",
        "value": 0.719
      },
      "Q": {
        "time_local": "2026-12-18 14:30",
        "value": 7.8
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-18 15:00",
        "value": 0.633
      },
      "Q": {
        "time_local": "2026-12-18 15:00",
        "value": 1.62
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-18 14:50",
        "value": 0.46
      },
      "Q": {
        "time_local": "2026-12-18 14:50",
        "value": 1.73
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-18 14:20",
        "value": 0.435
      },
      "Q": {
        "time_local": "2026-12-18 14:20",
        "value": 2.39
      }
    },
    "rain_past_7d_mm": 26.7,
    "soil_moisture_7_28": 0.346
  },
  "recent_history": [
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
      "h_max_m": 0.779
    },
    {
      "date": "2026-12-18",
      "h_max_m": 0.745
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-19",
      "pred_consensus_m": 0.948,
      "pred_p10_m": 0.733,
      "pred_p90_m": 1.056,
      "nwp_spread_m": 0.064,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 10.6,
      "fcst_rain_cum_mm": 10.6,
      "tide_coeff_est": 51.4,
      "granville_hw_m": 10.33,
      "pressure_min_hpa": 977.2,
      "wind_max_kmh": 44.4,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.998,
          "p10_m": 0.766,
          "p90_m": 1.056,
          "rain_day_mm": 13.0,
          "rain_cum_mm": 13.0,
          "p_min_hpa": 977.2,
          "wind_max_kmh": 44.4,
          "wind_dir_deg": 187.0
        },
        "ecmwf": {
          "pred_m": 0.839,
          "p10_m": 0.733,
          "p90_m": 0.863,
          "rain_day_mm": 8.2,
          "rain_cum_mm": 8.2,
          "p_min_hpa": 977.2,
          "wind_max_kmh": 38.4,
          "wind_dir_deg": 191.0
        },
        "gfs": {
          "pred_m": 0.987,
          "p10_m": 0.744,
          "p90_m": 1.049,
          "rain_day_mm": 10.7,
          "rain_cum_mm": 10.7,
          "p_min_hpa": 977.2,
          "wind_max_kmh": 58.0,
          "wind_dir_deg": 197.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.953,
        "p10_m": 0.859,
        "p50_m": 0.967,
        "p90_m": 1.049,
        "max_m": 1.118,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 35.8,
        "estuary_notes": [
          "Dépression creuse (977 hPa, surcote ~+36 cm)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-20",
      "pred_consensus_m": 1.06,
      "pred_p10_m": 0.758,
      "pred_p90_m": 1.25,
      "nwp_spread_m": 0.059,
      "prob_watch_2_5m": 0.0003,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 2.5,
      "fcst_rain_cum_mm": 13.2,
      "tide_coeff_est": 58.5,
      "granville_hw_m": 10.73,
      "pressure_min_hpa": 979.7,
      "wind_max_kmh": 34.5,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.112,
          "p10_m": 0.807,
          "p90_m": 1.181,
          "rain_day_mm": 2.8,
          "rain_cum_mm": 15.8,
          "p_min_hpa": 979.7,
          "wind_max_kmh": 34.5,
          "wind_dir_deg": 329.0
        },
        "ecmwf": {
          "pred_m": 0.961,
          "p10_m": 0.758,
          "p90_m": 0.961,
          "rain_day_mm": 2.2,
          "rain_cum_mm": 10.4,
          "p_min_hpa": 979.7,
          "wind_max_kmh": 34.7,
          "wind_dir_deg": 313.0
        },
        "gfs": {
          "pred_m": 1.096,
          "p10_m": 0.764,
          "p90_m": 1.132,
          "rain_day_mm": 2.6,
          "rain_cum_mm": 13.3,
          "p_min_hpa": 979.7,
          "wind_max_kmh": 47.9,
          "wind_dir_deg": 325.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.109,
        "p10_m": 0.977,
        "p50_m": 1.07,
        "p90_m": 1.25,
        "max_m": 1.385,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 33.3,
        "estuary_notes": [
          "Dépression creuse (980 hPa, surcote ~+33 cm)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-21",
      "pred_consensus_m": 1.241,
      "pred_p10_m": 0.766,
      "pred_p90_m": 1.752,
      "nwp_spread_m": 0.115,
      "prob_watch_2_5m": 0.0041,
      "prob_high_2_8m": 0.0015,
      "prob_flood_3_0m": 0.0008,
      "fcst_rain_day_mm": 10.7,
      "fcst_rain_cum_mm": 23.9,
      "tide_coeff_est": 68.0,
      "granville_hw_m": 11.26,
      "pressure_min_hpa": 1003.0,
      "wind_max_kmh": 39.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.357,
          "p10_m": 0.877,
          "p90_m": 1.752,
          "rain_day_mm": 14.9,
          "rain_cum_mm": 30.7,
          "p_min_hpa": 1003.0,
          "wind_max_kmh": 39.1,
          "wind_dir_deg": 246.0
        },
        "ecmwf": {
          "pred_m": 1.05,
          "p10_m": 0.766,
          "p90_m": 1.166,
          "rain_day_mm": 5.9,
          "rain_cum_mm": 16.3,
          "p_min_hpa": 1003.0,
          "wind_max_kmh": 29.0,
          "wind_dir_deg": 275.0
        },
        "gfs": {
          "pred_m": 1.284,
          "p10_m": 0.822,
          "p90_m": 1.436,
          "rain_day_mm": 11.3,
          "rain_cum_mm": 24.6,
          "p_min_hpa": 1003.0,
          "wind_max_kmh": 43.3,
          "wind_dir_deg": 283.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.261,
        "p10_m": 1.097,
        "p50_m": 1.273,
        "p90_m": 1.416,
        "max_m": 1.585,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 10.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-22",
      "pred_consensus_m": 1.245,
      "pred_p10_m": 0.777,
      "pred_p90_m": 1.499,
      "nwp_spread_m": 0.119,
      "prob_watch_2_5m": 0.0129,
      "prob_high_2_8m": 0.0054,
      "prob_flood_3_0m": 0.0031,
      "fcst_rain_day_mm": 2.5,
      "fcst_rain_cum_mm": 23.0,
      "tide_coeff_est": 78.3,
      "granville_hw_m": 11.83,
      "pressure_min_hpa": 1003.7,
      "wind_max_kmh": 23.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.096,
          "p10_m": 0.777,
          "p90_m": 1.194,
          "rain_day_mm": 4.4,
          "rain_cum_mm": 20.8,
          "p_min_hpa": 1003.7,
          "wind_max_kmh": 23.1,
          "wind_dir_deg": 320.0
        },
        "gfs": {
          "pred_m": 1.387,
          "p10_m": 0.832,
          "p90_m": 1.491,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 25.2,
          "p_min_hpa": 1003.7,
          "wind_max_kmh": 41.3,
          "wind_dir_deg": 333.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.296,
        "p10_m": 1.168,
        "p50_m": 1.252,
        "p90_m": 1.499,
        "max_m": 1.625,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 9.3,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.09,
      "pred_p10_m": 0.752,
      "pred_p90_m": 1.452,
      "nwp_spread_m": 0.11,
      "prob_watch_2_5m": 0.0128,
      "prob_high_2_8m": 0.0058,
      "prob_flood_3_0m": 0.0036,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 23.0,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1018.2,
      "wind_max_kmh": 13.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.942,
          "p10_m": 0.752,
          "p90_m": 1.135,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 20.8,
          "p_min_hpa": 1018.2,
          "wind_max_kmh": 13.4,
          "wind_dir_deg": 297.0
        },
        "gfs": {
          "pred_m": 1.121,
          "p10_m": 0.787,
          "p90_m": 1.376,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 25.2,
          "p_min_hpa": 1018.2,
          "wind_max_kmh": 20.0,
          "wind_dir_deg": 184.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.223,
        "p10_m": 1.027,
        "p50_m": 1.206,
        "p90_m": 1.452,
        "max_m": 1.832,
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
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-24",
      "pred_consensus_m": 1.026,
      "pred_p10_m": 0.713,
      "pred_p90_m": 1.328,
      "nwp_spread_m": 0.107,
      "prob_watch_2_5m": 0.0199,
      "prob_high_2_8m": 0.0099,
      "prob_flood_3_0m": 0.0064,
      "fcst_rain_day_mm": 0.2,
      "fcst_rain_cum_mm": 23.2,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1024.5,
      "wind_max_kmh": 22.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.898,
          "p10_m": 0.713,
          "p90_m": 0.991,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 20.9,
          "p_min_hpa": 1024.5,
          "wind_max_kmh": 22.0,
          "wind_dir_deg": 254.0
        },
        "gfs": {
          "pred_m": 1.02,
          "p10_m": 0.733,
          "p90_m": 1.143,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 25.5,
          "p_min_hpa": 1024.5,
          "wind_max_kmh": 23.9,
          "wind_dir_deg": 206.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.135,
        "p10_m": 0.974,
        "p50_m": 1.16,
        "p90_m": 1.328,
        "max_m": 1.692,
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
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2026-12-25",
      "pred_consensus_m": 0.946,
      "pred_p10_m": 0.716,
      "pred_p90_m": 1.195,
      "nwp_spread_m": 0.104,
      "prob_watch_2_5m": 0.029,
      "prob_high_2_8m": 0.0158,
      "prob_flood_3_0m": 0.0107,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 23.2,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1027.1,
      "wind_max_kmh": 9.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.824,
          "p10_m": 0.716,
          "p90_m": 0.966,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 20.9,
          "p_min_hpa": 1027.1,
          "wind_max_kmh": 9.4,
          "wind_dir_deg": 49.0
        },
        "gfs": {
          "pred_m": 0.937,
          "p10_m": 0.744,
          "p90_m": 1.079,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 25.5,
          "p_min_hpa": 1027.1,
          "wind_max_kmh": 11.0,
          "wind_dir_deg": 202.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.063,
        "p10_m": 0.913,
        "p50_m": 1.078,
        "p90_m": 1.195,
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
          "Grande marée (coeff ~100)"
        ]
      }
    }
  ]
};
