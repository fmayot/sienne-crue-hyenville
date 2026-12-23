window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-23 14:20:06",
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
        "time_local": "2026-12-23 14:40",
        "value": 1.401
      },
      "Q": {
        "time_local": "2026-12-23 14:40",
        "value": 19.9
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-23 15:00",
        "value": 0.775
      },
      "Q": {
        "time_local": "2026-12-23 15:00",
        "value": 2.37
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-23 14:50",
        "value": 0.8
      },
      "Q": {
        "time_local": "2026-12-23 14:50",
        "value": 4.33
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-23 14:30",
        "value": 0.577
      },
      "Q": {
        "time_local": "2026-12-23 14:30",
        "value": 5.57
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
      "pred_consensus_m": 1.405,
      "pred_p10_m": 1.382,
      "pred_p90_m": 1.467,
      "nwp_spread_m": 0.007,
      "prob_watch_2_5m": 0.0003,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 0.0,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1028.2,
      "wind_max_kmh": 26.8,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.415,
          "p10_m": 1.389,
          "p90_m": 1.467,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.2,
          "wind_max_kmh": 26.8,
          "wind_dir_deg": 209.0
        },
        "ecmwf": {
          "pred_m": 1.399,
          "p10_m": 1.382,
          "p90_m": 1.459,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 0.1,
          "p_min_hpa": 1028.2,
          "wind_max_kmh": 23.2,
          "wind_dir_deg": 230.0
        },
        "gfs": {
          "pred_m": 1.405,
          "p10_m": 1.387,
          "p90_m": 1.458,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.2,
          "wind_max_kmh": 23.4,
          "wind_dir_deg": 216.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.4,
        "p10_m": 1.399,
        "p50_m": 1.399,
        "p90_m": 1.403,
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
          "Grande marée (coeff ~95)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-25",
      "pred_consensus_m": 1.307,
      "pred_p10_m": 1.228,
      "pred_p90_m": 1.426,
      "nwp_spread_m": 0.007,
      "prob_watch_2_5m": 0.0022,
      "prob_high_2_8m": 0.0007,
      "prob_flood_3_0m": 0.0004,
      "fcst_rain_day_mm": 0.2,
      "fcst_rain_cum_mm": 0.2,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1028.9,
      "wind_max_kmh": 23.8,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.309,
          "p10_m": 1.228,
          "p90_m": 1.414,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 0.2,
          "p_min_hpa": 1028.9,
          "wind_max_kmh": 23.8,
          "wind_dir_deg": 204.0
        },
        "ecmwf": {
          "pred_m": 1.301,
          "p10_m": 1.236,
          "p90_m": 1.426,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 0.5,
          "p_min_hpa": 1028.9,
          "wind_max_kmh": 22.9,
          "wind_dir_deg": 221.0
        },
        "gfs": {
          "pred_m": 1.318,
          "p10_m": 1.235,
          "p90_m": 1.421,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.9,
          "wind_max_kmh": 15.5,
          "wind_dir_deg": 200.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.302,
        "p10_m": 1.296,
        "p50_m": 1.301,
        "p90_m": 1.309,
        "max_m": 1.334,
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
      "pred_consensus_m": 1.224,
      "pred_p10_m": 1.06,
      "pred_p90_m": 1.408,
      "nwp_spread_m": 0.015,
      "prob_watch_2_5m": 0.0036,
      "prob_high_2_8m": 0.0013,
      "prob_flood_3_0m": 0.0007,
      "fcst_rain_day_mm": 1.0,
      "fcst_rain_cum_mm": 1.2,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1019.6,
      "wind_max_kmh": 33.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.203,
          "p10_m": 1.067,
          "p90_m": 1.382,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 1.2,
          "p_min_hpa": 1019.6,
          "wind_max_kmh": 33.1,
          "wind_dir_deg": 214.0
        },
        "ecmwf": {
          "pred_m": 1.23,
          "p10_m": 1.074,
          "p90_m": 1.408,
          "rain_day_mm": 1.8,
          "rain_cum_mm": 2.3,
          "p_min_hpa": 1019.6,
          "wind_max_kmh": 33.7,
          "wind_dir_deg": 207.0
        },
        "gfs": {
          "pred_m": 1.221,
          "p10_m": 1.06,
          "p90_m": 1.379,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 0.2,
          "p_min_hpa": 1019.6,
          "wind_max_kmh": 33.0,
          "wind_dir_deg": 213.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.255,
        "p10_m": 1.21,
        "p50_m": 1.244,
        "p90_m": 1.312,
        "max_m": 1.368,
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
      "pred_consensus_m": 1.189,
      "pred_p10_m": 1.013,
      "pred_p90_m": 1.416,
      "nwp_spread_m": 0.029,
      "prob_watch_2_5m": 0.0099,
      "prob_high_2_8m": 0.0041,
      "prob_flood_3_0m": 0.0024,
      "fcst_rain_day_mm": 3.1,
      "fcst_rain_cum_mm": 4.3,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1024.4,
      "wind_max_kmh": 21.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.2,
          "p10_m": 1.03,
          "p90_m": 1.416,
          "rain_day_mm": 4.5,
          "rain_cum_mm": 6.8,
          "p_min_hpa": 1024.4,
          "wind_max_kmh": 21.7,
          "wind_dir_deg": 290.0
        },
        "gfs": {
          "pred_m": 1.15,
          "p10_m": 1.013,
          "p90_m": 1.337,
          "rain_day_mm": 1.8,
          "rain_cum_mm": 1.9,
          "p_min_hpa": 1024.4,
          "wind_max_kmh": 43.4,
          "wind_dir_deg": 297.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.241,
        "p10_m": 1.163,
        "p50_m": 1.218,
        "p90_m": 1.37,
        "max_m": 1.589,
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
      "pred_consensus_m": 1.148,
      "pred_p10_m": 0.987,
      "pred_p90_m": 1.403,
      "nwp_spread_m": 0.022,
      "prob_watch_2_5m": 0.0162,
      "prob_high_2_8m": 0.0074,
      "prob_flood_3_0m": 0.0045,
      "fcst_rain_day_mm": 0.4,
      "fcst_rain_cum_mm": 4.8,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1026.3,
      "wind_max_kmh": 19.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.169,
          "p10_m": 1.008,
          "p90_m": 1.403,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 7.4,
          "p_min_hpa": 1026.3,
          "wind_max_kmh": 19.9,
          "wind_dir_deg": 269.0
        },
        "gfs": {
          "pred_m": 1.117,
          "p10_m": 0.987,
          "p90_m": 1.333,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 2.2,
          "p_min_hpa": 1026.3,
          "wind_max_kmh": 19.5,
          "wind_dir_deg": 283.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.179,
        "p10_m": 1.091,
        "p50_m": 1.158,
        "p90_m": 1.275,
        "max_m": 1.588,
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
      "pred_consensus_m": 1.079,
      "pred_p10_m": 0.993,
      "pred_p90_m": 1.353,
      "nwp_spread_m": 0.031,
      "prob_watch_2_5m": 0.0235,
      "prob_high_2_8m": 0.0117,
      "prob_flood_3_0m": 0.0075,
      "fcst_rain_day_mm": 0.7,
      "fcst_rain_cum_mm": 5.5,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1008.2,
      "wind_max_kmh": 32.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.091,
          "p10_m": 1.091,
          "p90_m": 1.353,
          "rain_day_mm": 0.8,
          "rain_cum_mm": 8.2,
          "p_min_hpa": 1008.2,
          "wind_max_kmh": 32.9,
          "wind_dir_deg": 231.0
        },
        "gfs": {
          "pred_m": 1.036,
          "p10_m": 0.993,
          "p90_m": 1.295,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 2.8,
          "p_min_hpa": 1008.2,
          "wind_max_kmh": 35.8,
          "wind_dir_deg": 234.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.147,
        "p10_m": 1.039,
        "p50_m": 1.11,
        "p90_m": 1.321,
        "max_m": 1.604,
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
      "pred_consensus_m": 1.263,
      "pred_p10_m": 1.07,
      "pred_p90_m": 1.667,
      "nwp_spread_m": 0.082,
      "prob_watch_2_5m": 0.0647,
      "prob_high_2_8m": 0.0359,
      "prob_flood_3_0m": 0.0243,
      "fcst_rain_day_mm": 13.4,
      "fcst_rain_cum_mm": 18.9,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1004.8,
      "wind_max_kmh": 34.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.166,
          "p10_m": 1.139,
          "p90_m": 1.457,
          "rain_day_mm": 8.0,
          "rain_cum_mm": 16.2,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 34.8,
          "wind_dir_deg": 269.0
        },
        "gfs": {
          "pred_m": 1.366,
          "p10_m": 1.246,
          "p90_m": 1.667,
          "rain_day_mm": 18.8,
          "rain_cum_mm": 21.5,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 54.8,
          "wind_dir_deg": 245.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.279,
        "p10_m": 1.07,
        "p50_m": 1.258,
        "p90_m": 1.553,
        "max_m": 1.936,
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
