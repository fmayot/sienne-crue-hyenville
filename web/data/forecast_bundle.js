window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-22 06:09:07",
  "issue_date": "2026-12-22",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 1.728,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-22 04:50",
        "value": 1.728
      },
      "Q": {
        "time_local": "2026-12-22 04:50",
        "value": 25.3
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-22 06:30",
        "value": 1.023
      },
      "Q": {
        "time_local": "2026-12-22 06:30",
        "value": 3.7
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-22 04:50",
        "value": 1.067
      },
      "Q": {
        "time_local": "2026-12-22 04:50",
        "value": 6.51
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-22 04:40",
        "value": 0.616
      },
      "Q": {
        "time_local": "2026-12-22 04:40",
        "value": 6.54
      }
    },
    "rain_past_7d_mm": 51.4,
    "soil_moisture_7_28": 0.345
  },
  "recent_history": [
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
      "h_max_m": 1.728
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.602,
      "pred_p10_m": 1.515,
      "pred_p90_m": 1.698,
      "nwp_spread_m": 0.005,
      "prob_watch_2_5m": 0.0019,
      "prob_high_2_8m": 0.0005,
      "prob_flood_3_0m": 0.0002,
      "fcst_rain_day_mm": 0.5,
      "fcst_rain_cum_mm": 0.5,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1021.8,
      "wind_max_kmh": 23.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.601,
          "p10_m": 1.521,
          "p90_m": 1.698,
          "rain_day_mm": 1.2,
          "rain_cum_mm": 1.2,
          "p_min_hpa": 1021.8,
          "wind_max_kmh": 23.0,
          "wind_dir_deg": 238.0
        },
        "ecmwf": {
          "pred_m": 1.606,
          "p10_m": 1.529,
          "p90_m": 1.69,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 0.3,
          "p_min_hpa": 1021.8,
          "wind_max_kmh": 20.9,
          "wind_dir_deg": 258.0
        },
        "gfs": {
          "pred_m": 1.595,
          "p10_m": 1.515,
          "p90_m": 1.679,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1021.8,
          "wind_max_kmh": 21.0,
          "wind_dir_deg": 242.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.606,
        "p10_m": 1.605,
        "p50_m": 1.606,
        "p90_m": 1.608,
        "max_m": 1.608,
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
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-24",
      "pred_consensus_m": 1.546,
      "pred_p10_m": 1.371,
      "pred_p90_m": 1.667,
      "nwp_spread_m": 0.02,
      "prob_watch_2_5m": 0.0124,
      "prob_high_2_8m": 0.004,
      "prob_flood_3_0m": 0.002,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 0.5,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1028.0,
      "wind_max_kmh": 25.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.579,
          "p10_m": 1.402,
          "p90_m": 1.667,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 1.2,
          "p_min_hpa": 1028.0,
          "wind_max_kmh": 25.2,
          "wind_dir_deg": 196.0
        },
        "ecmwf": {
          "pred_m": 1.531,
          "p10_m": 1.379,
          "p90_m": 1.594,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.3,
          "p_min_hpa": 1028.0,
          "wind_max_kmh": 21.8,
          "wind_dir_deg": 217.0
        },
        "gfs": {
          "pred_m": 1.545,
          "p10_m": 1.371,
          "p90_m": 1.583,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.0,
          "wind_max_kmh": 22.9,
          "wind_dir_deg": 192.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.538,
        "p10_m": 1.528,
        "p50_m": 1.531,
        "p90_m": 1.546,
        "max_m": 1.67,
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
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-25",
      "pred_consensus_m": 1.348,
      "pred_p10_m": 1.202,
      "pred_p90_m": 1.588,
      "nwp_spread_m": 0.006,
      "prob_watch_2_5m": 0.0082,
      "prob_high_2_8m": 0.003,
      "prob_flood_3_0m": 0.0016,
      "fcst_rain_day_mm": 0.1,
      "fcst_rain_cum_mm": 0.6,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1028.3,
      "wind_max_kmh": 21.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.352,
          "p10_m": 1.202,
          "p90_m": 1.588,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 1.2,
          "p_min_hpa": 1028.3,
          "wind_max_kmh": 21.2,
          "wind_dir_deg": 189.0
        },
        "ecmwf": {
          "pred_m": 1.341,
          "p10_m": 1.215,
          "p90_m": 1.57,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 0.5,
          "p_min_hpa": 1028.3,
          "wind_max_kmh": 22.2,
          "wind_dir_deg": 211.0
        },
        "gfs": {
          "pred_m": 1.354,
          "p10_m": 1.205,
          "p90_m": 1.58,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.3,
          "wind_max_kmh": 22.3,
          "wind_dir_deg": 188.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.351,
        "p10_m": 1.339,
        "p50_m": 1.343,
        "p90_m": 1.35,
        "max_m": 1.642,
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
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-26",
      "pred_consensus_m": 1.272,
      "pred_p10_m": 1.145,
      "pred_p90_m": 1.561,
      "nwp_spread_m": 0.011,
      "prob_watch_2_5m": 0.0147,
      "prob_high_2_8m": 0.0061,
      "prob_flood_3_0m": 0.0036,
      "fcst_rain_day_mm": 1.9,
      "fcst_rain_cum_mm": 2.1,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1027.7,
      "wind_max_kmh": 32.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.278,
          "p10_m": 1.176,
          "p90_m": 1.561,
          "rain_day_mm": 3.7,
          "rain_cum_mm": 4.2,
          "p_min_hpa": 1027.7,
          "wind_max_kmh": 32.7,
          "wind_dir_deg": 229.0
        },
        "gfs": {
          "pred_m": 1.256,
          "p10_m": 1.145,
          "p90_m": 1.537,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.1,
          "p_min_hpa": 1027.7,
          "wind_max_kmh": 29.0,
          "wind_dir_deg": 221.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.293,
        "p10_m": 1.244,
        "p50_m": 1.281,
        "p90_m": 1.36,
        "max_m": 1.527,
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
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-27",
      "pred_consensus_m": 1.232,
      "pred_p10_m": 1.107,
      "pred_p90_m": 1.532,
      "nwp_spread_m": 0.016,
      "prob_watch_2_5m": 0.0225,
      "prob_high_2_8m": 0.0103,
      "prob_flood_3_0m": 0.0063,
      "fcst_rain_day_mm": 0.8,
      "fcst_rain_cum_mm": 3.0,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1032.9,
      "wind_max_kmh": 21.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.235,
          "p10_m": 1.142,
          "p90_m": 1.532,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 4.5,
          "p_min_hpa": 1032.9,
          "wind_max_kmh": 21.8,
          "wind_dir_deg": 297.0
        },
        "gfs": {
          "pred_m": 1.211,
          "p10_m": 1.107,
          "p90_m": 1.48,
          "rain_day_mm": 1.3,
          "rain_cum_mm": 1.4,
          "p_min_hpa": 1032.9,
          "wind_max_kmh": 28.0,
          "wind_dir_deg": 306.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.271,
        "p10_m": 1.196,
        "p50_m": 1.25,
        "p90_m": 1.356,
        "max_m": 1.66,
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
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-28",
      "pred_consensus_m": 1.145,
      "pred_p10_m": 1.07,
      "pred_p90_m": 1.472,
      "nwp_spread_m": 0.019,
      "prob_watch_2_5m": 0.029,
      "prob_high_2_8m": 0.0145,
      "prob_flood_3_0m": 0.0093,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 3.0,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1028.5,
      "wind_max_kmh": 17.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.124,
          "p10_m": 1.113,
          "p90_m": 1.399,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 4.5,
          "p_min_hpa": 1028.5,
          "wind_max_kmh": 17.9,
          "wind_dir_deg": 185.0
        },
        "gfs": {
          "pred_m": 1.141,
          "p10_m": 1.07,
          "p90_m": 1.472,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 1.4,
          "p_min_hpa": 1028.5,
          "wind_max_kmh": 18.4,
          "wind_dir_deg": 274.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.191,
        "p10_m": 1.105,
        "p50_m": 1.17,
        "p90_m": 1.245,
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
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Marée de vives-eaux (coeff ~92)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2026-12-29",
      "pred_consensus_m": 1.085,
      "pred_p10_m": 0.995,
      "pred_p90_m": 1.4,
      "nwp_spread_m": 0.034,
      "prob_watch_2_5m": 0.0412,
      "prob_high_2_8m": 0.0225,
      "prob_flood_3_0m": 0.0152,
      "fcst_rain_day_mm": 1.1,
      "fcst_rain_cum_mm": 4.1,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1014.8,
      "wind_max_kmh": 19.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.056,
          "p10_m": 1.049,
          "p90_m": 1.4,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 5.2,
          "p_min_hpa": 1014.8,
          "wind_max_kmh": 19.0,
          "wind_dir_deg": 198.0
        },
        "gfs": {
          "pred_m": 1.067,
          "p10_m": 0.995,
          "p90_m": 1.399,
          "rain_day_mm": 1.6,
          "rain_cum_mm": 3.0,
          "p_min_hpa": 1014.8,
          "wind_max_kmh": 36.7,
          "wind_dir_deg": 275.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.184,
        "p10_m": 1.071,
        "p50_m": 1.132,
        "p90_m": 1.375,
        "max_m": 1.896,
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
          "Marée de vives-eaux (coeff ~84)"
        ]
      }
    }
  ]
};
