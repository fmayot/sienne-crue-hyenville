window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-17 06:02:39",
  "issue_date": "2026-12-17",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.748,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-17 04:30",
        "value": 0.748
      },
      "Q": {
        "time_local": "2026-12-17 04:30",
        "value": 8.35
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-17 06:30",
        "value": 0.694
      },
      "Q": {
        "time_local": "2026-12-17 06:30",
        "value": 1.94
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-17 04:30",
        "value": 0.499
      },
      "Q": {
        "time_local": "2026-12-17 04:30",
        "value": 2.01
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-17 04:40",
        "value": 0.439
      },
      "Q": {
        "time_local": "2026-12-17 04:40",
        "value": 2.47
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
      "h_max_m": 0.748
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-18",
      "pred_consensus_m": 0.843,
      "pred_p10_m": 0.722,
      "pred_p90_m": 1.108,
      "nwp_spread_m": 0.069,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 6.6,
      "fcst_rain_cum_mm": 6.6,
      "tide_coeff_est": 48.2,
      "granville_hw_m": 10.15,
      "pressure_min_hpa": 992.6,
      "wind_max_kmh": 37.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.792,
          "p10_m": 0.722,
          "p90_m": 0.831,
          "rain_day_mm": 3.9,
          "rain_cum_mm": 3.9,
          "p_min_hpa": 992.6,
          "wind_max_kmh": 37.7,
          "wind_dir_deg": 193.0
        },
        "ecmwf": {
          "pred_m": 0.81,
          "p10_m": 0.735,
          "p90_m": 0.861,
          "rain_day_mm": 4.7,
          "rain_cum_mm": 4.7,
          "p_min_hpa": 992.6,
          "wind_max_kmh": 39.1,
          "wind_dir_deg": 192.0
        },
        "gfs": {
          "pred_m": 0.963,
          "p10_m": 0.751,
          "p90_m": 1.108,
          "rain_day_mm": 11.2,
          "rain_cum_mm": 11.2,
          "p_min_hpa": 992.6,
          "wind_max_kmh": 47.1,
          "wind_dir_deg": 195.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.813,
        "p10_m": 0.783,
        "p50_m": 0.808,
        "p90_m": 0.844,
        "max_m": 0.918,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 20.4,
        "estuary_notes": [
          "Dépression creuse (993 hPa, surcote ~+20 cm)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-19",
      "pred_consensus_m": 1.145,
      "pred_p10_m": 0.765,
      "pred_p90_m": 1.617,
      "nwp_spread_m": 0.137,
      "prob_watch_2_5m": 0.0006,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 13.9,
      "fcst_rain_cum_mm": 20.5,
      "tide_coeff_est": 51.4,
      "granville_hw_m": 10.33,
      "pressure_min_hpa": 977.3,
      "wind_max_kmh": 47.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.104,
          "p10_m": 0.802,
          "p90_m": 1.273,
          "rain_day_mm": 14.3,
          "rain_cum_mm": 18.2,
          "p_min_hpa": 977.3,
          "wind_max_kmh": 47.0,
          "wind_dir_deg": 184.0
        },
        "ecmwf": {
          "pred_m": 1.028,
          "p10_m": 0.765,
          "p90_m": 1.094,
          "rain_day_mm": 11.1,
          "rain_cum_mm": 15.8,
          "p_min_hpa": 977.3,
          "wind_max_kmh": 38.1,
          "wind_dir_deg": 188.0
        },
        "gfs": {
          "pred_m": 1.378,
          "p10_m": 0.863,
          "p90_m": 1.617,
          "rain_day_mm": 16.2,
          "rain_cum_mm": 27.5,
          "p_min_hpa": 977.3,
          "wind_max_kmh": 57.3,
          "wind_dir_deg": 198.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.069,
        "p10_m": 0.974,
        "p50_m": 1.072,
        "p90_m": 1.153,
        "max_m": 1.369,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 35.7,
        "estuary_notes": [
          "Dépression creuse (977 hPa, surcote ~+36 cm)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-20",
      "pred_consensus_m": 1.302,
      "pred_p10_m": 0.807,
      "pred_p90_m": 1.65,
      "nwp_spread_m": 0.101,
      "prob_watch_2_5m": 0.0061,
      "prob_high_2_8m": 0.0022,
      "prob_flood_3_0m": 0.0012,
      "fcst_rain_day_mm": 1.6,
      "fcst_rain_cum_mm": 22.1,
      "tide_coeff_est": 58.5,
      "granville_hw_m": 10.73,
      "pressure_min_hpa": 982.6,
      "wind_max_kmh": 34.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.286,
          "p10_m": 0.855,
          "p90_m": 1.346,
          "rain_day_mm": 2.8,
          "rain_cum_mm": 20.9,
          "p_min_hpa": 982.6,
          "wind_max_kmh": 34.0,
          "wind_dir_deg": 303.0
        },
        "ecmwf": {
          "pred_m": 1.191,
          "p10_m": 0.807,
          "p90_m": 1.25,
          "rain_day_mm": 0.8,
          "rain_cum_mm": 16.5,
          "p_min_hpa": 982.6,
          "wind_max_kmh": 30.5,
          "wind_dir_deg": 316.0
        },
        "gfs": {
          "pred_m": 1.466,
          "p10_m": 0.874,
          "p90_m": 1.65,
          "rain_day_mm": 1.3,
          "rain_cum_mm": 28.8,
          "p_min_hpa": 982.6,
          "wind_max_kmh": 37.2,
          "wind_dir_deg": 315.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.26,
        "p10_m": 1.154,
        "p50_m": 1.265,
        "p90_m": 1.376,
        "max_m": 1.508,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 30.4,
        "estuary_notes": [
          "Dépression creuse (983 hPa, surcote ~+30 cm)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-21",
      "pred_consensus_m": 1.347,
      "pred_p10_m": 0.814,
      "pred_p90_m": 1.627,
      "nwp_spread_m": 0.117,
      "prob_watch_2_5m": 0.021,
      "prob_high_2_8m": 0.0088,
      "prob_flood_3_0m": 0.0051,
      "fcst_rain_day_mm": 7.9,
      "fcst_rain_cum_mm": 30.6,
      "tide_coeff_est": 68.0,
      "granville_hw_m": 11.26,
      "pressure_min_hpa": 1002.6,
      "wind_max_kmh": 37.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.224,
          "p10_m": 0.814,
          "p90_m": 1.34,
          "rain_day_mm": 8.3,
          "rain_cum_mm": 24.9,
          "p_min_hpa": 1002.6,
          "wind_max_kmh": 37.1,
          "wind_dir_deg": 292.0
        },
        "gfs": {
          "pred_m": 1.505,
          "p10_m": 0.855,
          "p90_m": 1.627,
          "rain_day_mm": 7.5,
          "rain_cum_mm": 36.3,
          "p_min_hpa": 1002.6,
          "wind_max_kmh": 34.7,
          "wind_dir_deg": 257.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.369,
        "p10_m": 1.188,
        "p50_m": 1.311,
        "p90_m": 1.554,
        "max_m": 1.931,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 10.4,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-22",
      "pred_consensus_m": 1.33,
      "pred_p10_m": 0.81,
      "pred_p90_m": 1.754,
      "nwp_spread_m": 0.11,
      "prob_watch_2_5m": 0.033,
      "prob_high_2_8m": 0.0152,
      "prob_flood_3_0m": 0.0093,
      "fcst_rain_day_mm": 2.6,
      "fcst_rain_cum_mm": 33.2,
      "tide_coeff_est": 78.3,
      "granville_hw_m": 11.83,
      "pressure_min_hpa": 1002.9,
      "wind_max_kmh": 32.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.179,
          "p10_m": 0.81,
          "p90_m": 1.445,
          "rain_day_mm": 1.2,
          "rain_cum_mm": 26.1,
          "p_min_hpa": 1002.9,
          "wind_max_kmh": 32.7,
          "wind_dir_deg": 328.0
        },
        "gfs": {
          "pred_m": 1.436,
          "p10_m": 0.871,
          "p90_m": 1.754,
          "rain_day_mm": 4.1,
          "rain_cum_mm": 40.4,
          "p_min_hpa": 1002.9,
          "wind_max_kmh": 32.4,
          "wind_dir_deg": 334.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.419,
        "p10_m": 1.146,
        "p50_m": 1.375,
        "p90_m": 1.677,
        "max_m": 2.001,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 10.1,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.239,
      "pred_p10_m": 0.756,
      "pred_p90_m": 1.632,
      "nwp_spread_m": 0.135,
      "prob_watch_2_5m": 0.0391,
      "prob_high_2_8m": 0.0197,
      "prob_flood_3_0m": 0.0126,
      "fcst_rain_day_mm": 0.1,
      "fcst_rain_cum_mm": 33.3,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1022.5,
      "wind_max_kmh": 10.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.048,
          "p10_m": 0.756,
          "p90_m": 1.23,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 26.2,
          "p_min_hpa": 1022.5,
          "wind_max_kmh": 10.4,
          "wind_dir_deg": 15.0
        },
        "gfs": {
          "pred_m": 1.335,
          "p10_m": 0.826,
          "p90_m": 1.632,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 40.4,
          "p_min_hpa": 1022.5,
          "wind_max_kmh": 24.3,
          "wind_dir_deg": 360.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.321,
        "p10_m": 1.124,
        "p50_m": 1.334,
        "p90_m": 1.484,
        "max_m": 1.689,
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
      "pred_consensus_m": 1.11,
      "pred_p10_m": 0.759,
      "pred_p90_m": 1.337,
      "nwp_spread_m": 0.097,
      "prob_watch_2_5m": 0.044,
      "prob_high_2_8m": 0.024,
      "prob_flood_3_0m": 0.0162,
      "fcst_rain_day_mm": 0.5,
      "fcst_rain_cum_mm": 33.8,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1026.7,
      "wind_max_kmh": 23.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.974,
          "p10_m": 0.759,
          "p90_m": 1.109,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 27.2,
          "p_min_hpa": 1026.7,
          "wind_max_kmh": 23.2,
          "wind_dir_deg": 188.0
        },
        "gfs": {
          "pred_m": 1.166,
          "p10_m": 0.813,
          "p90_m": 1.264,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 40.4,
          "p_min_hpa": 1026.7,
          "wind_max_kmh": 13.3,
          "wind_dir_deg": 8.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.176,
        "p10_m": 0.996,
        "p50_m": 1.191,
        "p90_m": 1.337,
        "max_m": 1.485,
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
