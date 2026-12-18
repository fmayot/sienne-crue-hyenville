window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-18 17:53:29",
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
        "time_local": "2026-12-18 16:30",
        "value": 0.717
      },
      "Q": {
        "time_local": "2026-12-18 16:30",
        "value": 7.76
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-18 18:30",
        "value": 0.652
      },
      "Q": {
        "time_local": "2026-12-18 18:30",
        "value": 1.72
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-18 16:20",
        "value": 0.473
      },
      "Q": {
        "time_local": "2026-12-18 16:20",
        "value": 1.82
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-18 16:20",
        "value": 0.434
      },
      "Q": {
        "time_local": "2026-12-18 16:20",
        "value": 2.37
      }
    },
    "rain_past_7d_mm": 26.6,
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
      "pred_consensus_m": 0.976,
      "pred_p10_m": 0.731,
      "pred_p90_m": 1.202,
      "nwp_spread_m": 0.102,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 11.8,
      "fcst_rain_cum_mm": 11.8,
      "tide_coeff_est": 51.4,
      "granville_hw_m": 10.33,
      "pressure_min_hpa": 978.3,
      "wind_max_kmh": 44.8,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.996,
          "p10_m": 0.76,
          "p90_m": 1.066,
          "rain_day_mm": 12.1,
          "rain_cum_mm": 12.1,
          "p_min_hpa": 978.3,
          "wind_max_kmh": 44.8,
          "wind_dir_deg": 190.0
        },
        "ecmwf": {
          "pred_m": 0.845,
          "p10_m": 0.731,
          "p90_m": 0.871,
          "rain_day_mm": 8.2,
          "rain_cum_mm": 8.2,
          "p_min_hpa": 978.3,
          "wind_max_kmh": 38.4,
          "wind_dir_deg": 191.0
        },
        "gfs": {
          "pred_m": 1.125,
          "p10_m": 0.77,
          "p90_m": 1.202,
          "rain_day_mm": 15.1,
          "rain_cum_mm": 15.1,
          "p_min_hpa": 978.3,
          "wind_max_kmh": 54.3,
          "wind_dir_deg": 197.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.934,
        "p10_m": 0.844,
        "p50_m": 0.937,
        "p90_m": 0.986,
        "max_m": 1.069,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 34.7,
        "estuary_notes": [
          "Dépression creuse (978 hPa, surcote ~+35 cm)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-20",
      "pred_consensus_m": 1.093,
      "pred_p10_m": 0.76,
      "pred_p90_m": 1.338,
      "nwp_spread_m": 0.101,
      "prob_watch_2_5m": 0.0004,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 1.8,
      "fcst_rain_cum_mm": 13.6,
      "tide_coeff_est": 58.5,
      "granville_hw_m": 10.73,
      "pressure_min_hpa": 981.0,
      "wind_max_kmh": 36.9,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.091,
          "p10_m": 0.802,
          "p90_m": 1.148,
          "rain_day_mm": 2.3,
          "rain_cum_mm": 14.4,
          "p_min_hpa": 981.0,
          "wind_max_kmh": 36.9,
          "wind_dir_deg": 325.0
        },
        "ecmwf": {
          "pred_m": 0.969,
          "p10_m": 0.76,
          "p90_m": 0.969,
          "rain_day_mm": 2.2,
          "rain_cum_mm": 10.4,
          "p_min_hpa": 981.0,
          "wind_max_kmh": 34.7,
          "wind_dir_deg": 313.0
        },
        "gfs": {
          "pred_m": 1.249,
          "p10_m": 0.793,
          "p90_m": 1.338,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 16.1,
          "p_min_hpa": 981.0,
          "wind_max_kmh": 41.2,
          "wind_dir_deg": 329.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.076,
        "p10_m": 0.979,
        "p50_m": 1.061,
        "p90_m": 1.192,
        "max_m": 1.28,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 32.0,
        "estuary_notes": [
          "Dépression creuse (981 hPa, surcote ~+32 cm)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-21",
      "pred_consensus_m": 1.216,
      "pred_p10_m": 0.766,
      "pred_p90_m": 1.604,
      "nwp_spread_m": 0.102,
      "prob_watch_2_5m": 0.0034,
      "prob_high_2_8m": 0.0013,
      "prob_flood_3_0m": 0.0007,
      "fcst_rain_day_mm": 9.6,
      "fcst_rain_cum_mm": 23.2,
      "tide_coeff_est": 68.0,
      "granville_hw_m": 11.26,
      "pressure_min_hpa": 1000.2,
      "wind_max_kmh": 36.5,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.344,
          "p10_m": 0.858,
          "p90_m": 1.604,
          "rain_day_mm": 16.1,
          "rain_cum_mm": 30.4,
          "p_min_hpa": 1000.2,
          "wind_max_kmh": 36.5,
          "wind_dir_deg": 251.0
        },
        "ecmwf": {
          "pred_m": 1.062,
          "p10_m": 0.766,
          "p90_m": 1.143,
          "rain_day_mm": 5.9,
          "rain_cum_mm": 16.3,
          "p_min_hpa": 1000.2,
          "wind_max_kmh": 29.0,
          "wind_dir_deg": 275.0
        },
        "gfs": {
          "pred_m": 1.25,
          "p10_m": 0.82,
          "p90_m": 1.314,
          "rain_day_mm": 6.9,
          "rain_cum_mm": 23.0,
          "p_min_hpa": 1000.2,
          "wind_max_kmh": 38.9,
          "wind_dir_deg": 280.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.215,
        "p10_m": 1.08,
        "p50_m": 1.206,
        "p90_m": 1.375,
        "max_m": 1.705,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 12.8,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-22",
      "pred_consensus_m": 1.2,
      "pred_p10_m": 0.78,
      "pred_p90_m": 1.569,
      "nwp_spread_m": 0.074,
      "prob_watch_2_5m": 0.0104,
      "prob_high_2_8m": 0.0043,
      "prob_flood_3_0m": 0.0025,
      "fcst_rain_day_mm": 2.4,
      "fcst_rain_cum_mm": 22.1,
      "tide_coeff_est": 78.3,
      "granville_hw_m": 11.83,
      "pressure_min_hpa": 1001.0,
      "wind_max_kmh": 23.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.096,
          "p10_m": 0.78,
          "p90_m": 1.206,
          "rain_day_mm": 4.4,
          "rain_cum_mm": 20.8,
          "p_min_hpa": 1001.0,
          "wind_max_kmh": 23.1,
          "wind_dir_deg": 320.0
        },
        "gfs": {
          "pred_m": 1.264,
          "p10_m": 0.814,
          "p90_m": 1.325,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 23.4,
          "p_min_hpa": 1001.0,
          "wind_max_kmh": 34.3,
          "wind_dir_deg": 342.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.314,
        "p10_m": 1.149,
        "p50_m": 1.239,
        "p90_m": 1.569,
        "max_m": 2.046,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 12.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.075,
      "pred_p10_m": 0.754,
      "pred_p90_m": 1.494,
      "nwp_spread_m": 0.112,
      "prob_watch_2_5m": 0.0121,
      "prob_high_2_8m": 0.0055,
      "prob_flood_3_0m": 0.0034,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 22.1,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1021.1,
      "wind_max_kmh": 13.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.95,
          "p10_m": 0.754,
          "p90_m": 1.129,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 20.8,
          "p_min_hpa": 1021.1,
          "wind_max_kmh": 13.4,
          "wind_dir_deg": 297.0
        },
        "gfs": {
          "pred_m": 1.055,
          "p10_m": 0.779,
          "p90_m": 1.275,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 23.4,
          "p_min_hpa": 1021.1,
          "wind_max_kmh": 24.5,
          "wind_dir_deg": 177.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.259,
        "p10_m": 1.047,
        "p50_m": 1.221,
        "p90_m": 1.494,
        "max_m": 1.892,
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
      "pred_consensus_m": 1.019,
      "pred_p10_m": 0.716,
      "pred_p90_m": 1.391,
      "nwp_spread_m": 0.088,
      "prob_watch_2_5m": 0.0194,
      "prob_high_2_8m": 0.0097,
      "prob_flood_3_0m": 0.0062,
      "fcst_rain_day_mm": 1.9,
      "fcst_rain_cum_mm": 24.0,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1024.5,
      "wind_max_kmh": 22.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.904,
          "p10_m": 0.716,
          "p90_m": 0.967,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 20.9,
          "p_min_hpa": 1024.5,
          "wind_max_kmh": 22.0,
          "wind_dir_deg": 254.0
        },
        "gfs": {
          "pred_m": 1.036,
          "p10_m": 0.754,
          "p90_m": 1.154,
          "rain_day_mm": 3.7,
          "rain_cum_mm": 27.1,
          "p_min_hpa": 1024.5,
          "wind_max_kmh": 28.5,
          "wind_dir_deg": 183.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.136,
        "p10_m": 0.949,
        "p50_m": 1.118,
        "p90_m": 1.391,
        "max_m": 1.736,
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
      "pred_consensus_m": 0.974,
      "pred_p10_m": 0.715,
      "pred_p90_m": 1.261,
      "nwp_spread_m": 0.097,
      "prob_watch_2_5m": 0.0311,
      "prob_high_2_8m": 0.0169,
      "prob_flood_3_0m": 0.0114,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 24.0,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1027.1,
      "wind_max_kmh": 9.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.837,
          "p10_m": 0.715,
          "p90_m": 0.969,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 20.9,
          "p_min_hpa": 1027.1,
          "wind_max_kmh": 9.4,
          "wind_dir_deg": 49.0
        },
        "gfs": {
          "pred_m": 1.038,
          "p10_m": 0.769,
          "p90_m": 1.098,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 27.1,
          "p_min_hpa": 1027.1,
          "wind_max_kmh": 11.6,
          "wind_dir_deg": 185.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.067,
        "p10_m": 0.893,
        "p50_m": 1.047,
        "p90_m": 1.261,
        "max_m": 1.489,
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
