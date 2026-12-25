window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-25 06:13:30",
  "issue_date": "2026-12-25",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 1.121,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-25 06:30",
        "value": 1.083
      },
      "Q": {
        "time_local": "2026-12-25 06:30",
        "value": 14.7
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-25 07:00",
        "value": 0.707
      },
      "Q": {
        "time_local": "2026-12-25 07:00",
        "value": 2.01
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-25 06:40",
        "value": 0.626
      },
      "Q": {
        "time_local": "2026-12-25 06:40",
        "value": 2.95
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-25 06:40",
        "value": 0.535
      },
      "Q": {
        "time_local": "2026-12-25 06:40",
        "value": 4.57
      }
    },
    "rain_past_7d_mm": 36.0,
    "soil_moisture_7_28": 0.341
  },
  "recent_history": [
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
      "h_max_m": 1.301
    },
    {
      "date": "2026-12-25",
      "h_max_m": 1.121
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-26",
      "pred_consensus_m": 1.081,
      "pred_p10_m": 1.053,
      "pred_p90_m": 1.121,
      "nwp_spread_m": 0.018,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 2.8,
      "fcst_rain_cum_mm": 2.8,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1020.3,
      "wind_max_kmh": 35.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.081,
          "p10_m": 1.053,
          "p90_m": 1.103,
          "rain_day_mm": 2.9,
          "rain_cum_mm": 2.9,
          "p_min_hpa": 1020.3,
          "wind_max_kmh": 35.7,
          "wind_dir_deg": 219.0
        },
        "ecmwf": {
          "pred_m": 1.065,
          "p10_m": 1.054,
          "p90_m": 1.084,
          "rain_day_mm": 1.4,
          "rain_cum_mm": 1.4,
          "p_min_hpa": 1020.3,
          "wind_max_kmh": 40.9,
          "wind_dir_deg": 213.0
        },
        "gfs": {
          "pred_m": 1.109,
          "p10_m": 1.06,
          "p90_m": 1.121,
          "rain_day_mm": 4.1,
          "rain_cum_mm": 4.1,
          "p_min_hpa": 1020.3,
          "wind_max_kmh": 48.6,
          "wind_dir_deg": 215.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.068,
        "p10_m": 1.054,
        "p50_m": 1.067,
        "p90_m": 1.083,
        "max_m": 1.101,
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
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-27",
      "pred_consensus_m": 1.112,
      "pred_p10_m": 0.978,
      "pred_p90_m": 1.241,
      "nwp_spread_m": 0.036,
      "prob_watch_2_5m": 0.0005,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 5.7,
      "fcst_rain_cum_mm": 8.5,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1023.4,
      "wind_max_kmh": 34.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.17,
          "p10_m": 1.0,
          "p90_m": 1.241,
          "rain_day_mm": 7.7,
          "rain_cum_mm": 10.6,
          "p_min_hpa": 1023.4,
          "wind_max_kmh": 34.0,
          "wind_dir_deg": 269.0
        },
        "ecmwf": {
          "pred_m": 1.082,
          "p10_m": 0.987,
          "p90_m": 1.196,
          "rain_day_mm": 6.1,
          "rain_cum_mm": 7.5,
          "p_min_hpa": 1023.4,
          "wind_max_kmh": 27.3,
          "wind_dir_deg": 291.0
        },
        "gfs": {
          "pred_m": 1.112,
          "p10_m": 0.978,
          "p90_m": 1.201,
          "rain_day_mm": 3.3,
          "rain_cum_mm": 7.4,
          "p_min_hpa": 1023.4,
          "wind_max_kmh": 36.1,
          "wind_dir_deg": 282.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.09,
        "p10_m": 1.051,
        "p50_m": 1.083,
        "p90_m": 1.154,
        "max_m": 1.187,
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
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-28",
      "pred_consensus_m": 1.087,
      "pred_p10_m": 0.925,
      "pred_p90_m": 1.214,
      "nwp_spread_m": 0.045,
      "prob_watch_2_5m": 0.0014,
      "prob_high_2_8m": 0.0005,
      "prob_flood_3_0m": 0.0003,
      "fcst_rain_day_mm": 0.5,
      "fcst_rain_cum_mm": 9.0,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1025.1,
      "wind_max_kmh": 26.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.165,
          "p10_m": 0.973,
          "p90_m": 1.214,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 10.8,
          "p_min_hpa": 1025.1,
          "wind_max_kmh": 26.1,
          "wind_dir_deg": 282.0
        },
        "ecmwf": {
          "pred_m": 1.067,
          "p10_m": 0.961,
          "p90_m": 1.121,
          "rain_day_mm": 0.8,
          "rain_cum_mm": 8.3,
          "p_min_hpa": 1025.1,
          "wind_max_kmh": 22.5,
          "wind_dir_deg": 281.0
        },
        "gfs": {
          "pred_m": 1.061,
          "p10_m": 0.925,
          "p90_m": 1.113,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 7.8,
          "p_min_hpa": 1025.1,
          "wind_max_kmh": 25.4,
          "wind_dir_deg": 291.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.075,
        "p10_m": 1.004,
        "p50_m": 1.054,
        "p90_m": 1.193,
        "max_m": 1.234,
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
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-29",
      "pred_consensus_m": 0.963,
      "pred_p10_m": 0.846,
      "pred_p90_m": 1.099,
      "nwp_spread_m": 0.007,
      "prob_watch_2_5m": 0.0033,
      "prob_high_2_8m": 0.0014,
      "prob_flood_3_0m": 0.0008,
      "fcst_rain_day_mm": 0.9,
      "fcst_rain_cum_mm": 8.9,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1009.1,
      "wind_max_kmh": 26.5,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.953,
          "p10_m": 0.889,
          "p90_m": 1.077,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 9.8,
          "p_min_hpa": 1009.1,
          "wind_max_kmh": 26.5,
          "wind_dir_deg": 239.0
        },
        "gfs": {
          "pred_m": 0.971,
          "p10_m": 0.846,
          "p90_m": 1.037,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 8.1,
          "p_min_hpa": 1009.1,
          "wind_max_kmh": 29.1,
          "wind_dir_deg": 245.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.0,
        "p10_m": 0.925,
        "p50_m": 0.965,
        "p90_m": 1.099,
        "max_m": 1.226,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 3.9,
        "estuary_notes": [
          "Marée de vives-eaux (coeff ~84)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-30",
      "pred_consensus_m": 1.264,
      "pred_p10_m": 0.994,
      "pred_p90_m": 1.603,
      "nwp_spread_m": 0.053,
      "prob_watch_2_5m": 0.0256,
      "prob_high_2_8m": 0.0117,
      "prob_flood_3_0m": 0.0071,
      "fcst_rain_day_mm": 17.4,
      "fcst_rain_cum_mm": 26.4,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1003.4,
      "wind_max_kmh": 33.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.251,
          "p10_m": 1.012,
          "p90_m": 1.519,
          "rain_day_mm": 13.2,
          "rain_cum_mm": 23.0,
          "p_min_hpa": 1003.4,
          "wind_max_kmh": 33.0,
          "wind_dir_deg": 236.0
        },
        "gfs": {
          "pred_m": 1.335,
          "p10_m": 1.073,
          "p90_m": 1.603,
          "rain_day_mm": 21.7,
          "rain_cum_mm": 29.7,
          "p_min_hpa": 1003.4,
          "wind_max_kmh": 38.2,
          "wind_dir_deg": 254.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.203,
        "p10_m": 0.994,
        "p50_m": 1.206,
        "p90_m": 1.389,
        "max_m": 1.491,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 9.6,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.427,
      "pred_p10_m": 1.015,
      "pred_p90_m": 2.047,
      "nwp_spread_m": 0.142,
      "prob_watch_2_5m": 0.0695,
      "prob_high_2_8m": 0.036,
      "prob_flood_3_0m": 0.0233,
      "fcst_rain_day_mm": 6.6,
      "fcst_rain_cum_mm": 33.0,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1005.5,
      "wind_max_kmh": 24.3,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.336,
          "p10_m": 1.015,
          "p90_m": 1.577,
          "rain_day_mm": 3.7,
          "rain_cum_mm": 26.7,
          "p_min_hpa": 1005.5,
          "wind_max_kmh": 24.3,
          "wind_dir_deg": 259.0
        },
        "gfs": {
          "pred_m": 1.627,
          "p10_m": 1.153,
          "p90_m": 2.047,
          "rain_day_mm": 9.4,
          "rain_cum_mm": 39.2,
          "p_min_hpa": 1005.5,
          "wind_max_kmh": 47.1,
          "wind_dir_deg": 318.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.359,
        "p10_m": 1.144,
        "p50_m": 1.317,
        "p90_m": 1.611,
        "max_m": 1.863,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 7.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-01",
      "pred_consensus_m": 1.566,
      "pred_p10_m": 1.056,
      "pred_p90_m": 2.598,
      "nwp_spread_m": 0.295,
      "prob_watch_2_5m": 0.1318,
      "prob_high_2_8m": 0.0772,
      "prob_flood_3_0m": 0.0536,
      "fcst_rain_day_mm": 15.3,
      "fcst_rain_cum_mm": 48.2,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 985.9,
      "wind_max_kmh": 38.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.386,
          "p10_m": 1.056,
          "p90_m": 1.853,
          "rain_day_mm": 9.8,
          "rain_cum_mm": 36.5,
          "p_min_hpa": 985.9,
          "wind_max_kmh": 38.0,
          "wind_dir_deg": 233.0
        },
        "gfs": {
          "pred_m": 1.982,
          "p10_m": 1.387,
          "p90_m": 2.598,
          "rain_day_mm": 20.9,
          "rain_cum_mm": 60.0,
          "p_min_hpa": 985.9,
          "wind_max_kmh": 49.2,
          "wind_dir_deg": 262.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.376,
        "p10_m": 1.084,
        "p50_m": 1.331,
        "p90_m": 1.627,
        "max_m": 2.116,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 27.1,
        "estuary_notes": [
          "Dépression creuse (986 hPa, surcote ~+27 cm)"
        ]
      }
    }
  ]
};
