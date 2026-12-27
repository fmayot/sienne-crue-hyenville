window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-27 17:53:27",
  "issue_date": "2026-12-27",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.967,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-27 17:00",
        "value": 0.967
      },
      "Q": {
        "time_local": "2026-12-27 17:00",
        "value": 12.5
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-27 18:30",
        "value": 0.885
      },
      "Q": {
        "time_local": "2026-12-27 18:30",
        "value": 2.94
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-27 17:00",
        "value": 0.636
      },
      "Q": {
        "time_local": "2026-12-27 17:00",
        "value": 3.02
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-27 16:30",
        "value": 0.534
      },
      "Q": {
        "time_local": "2026-12-27 16:30",
        "value": 4.54
      }
    },
    "rain_past_7d_mm": 29.9,
    "soil_moisture_7_28": 0.341
  },
  "recent_history": [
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
      "h_max_m": 1.118
    },
    {
      "date": "2026-12-26",
      "h_max_m": 0.99
    },
    {
      "date": "2026-12-27",
      "h_max_m": 0.967
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-28",
      "pred_consensus_m": 1.035,
      "pred_p10_m": 0.908,
      "pred_p90_m": 1.111,
      "nwp_spread_m": 0.01,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 1.1,
      "fcst_rain_cum_mm": 1.1,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1024.9,
      "wind_max_kmh": 29.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.026,
          "p10_m": 0.908,
          "p90_m": 1.079,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 0.4,
          "p_min_hpa": 1024.9,
          "wind_max_kmh": 29.7,
          "wind_dir_deg": 291.0
        },
        "ecmwf": {
          "pred_m": 1.046,
          "p10_m": 0.926,
          "p90_m": 1.092,
          "rain_day_mm": 1.8,
          "rain_cum_mm": 1.8,
          "p_min_hpa": 1024.9,
          "wind_max_kmh": 25.2,
          "wind_dir_deg": 291.0
        },
        "gfs": {
          "pred_m": 1.026,
          "p10_m": 0.923,
          "p90_m": 1.111,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 1.0,
          "p_min_hpa": 1024.9,
          "wind_max_kmh": 35.3,
          "wind_dir_deg": 301.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.044,
        "p10_m": 1.028,
        "p50_m": 1.044,
        "p90_m": 1.057,
        "max_m": 1.067,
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
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-29",
      "pred_consensus_m": 0.98,
      "pred_p10_m": 0.835,
      "pred_p90_m": 1.061,
      "nwp_spread_m": 0.011,
      "prob_watch_2_5m": 0.0002,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 1.1,
      "fcst_rain_cum_mm": 2.1,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1018.1,
      "wind_max_kmh": 29.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.971,
          "p10_m": 0.835,
          "p90_m": 0.981,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 1.9,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 29.0,
          "wind_dir_deg": 240.0
        },
        "ecmwf": {
          "pred_m": 0.991,
          "p10_m": 0.85,
          "p90_m": 1.061,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 3.3,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 29.8,
          "wind_dir_deg": 251.0
        },
        "gfs": {
          "pred_m": 0.967,
          "p10_m": 0.835,
          "p90_m": 1.056,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 1.2,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 30.0,
          "wind_dir_deg": 234.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.992,
        "p10_m": 0.97,
        "p50_m": 0.99,
        "p90_m": 1.011,
        "max_m": 1.037,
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
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-30",
      "pred_consensus_m": 1.304,
      "pred_p10_m": 0.895,
      "pred_p90_m": 1.489,
      "nwp_spread_m": 0.078,
      "prob_watch_2_5m": 0.0062,
      "prob_high_2_8m": 0.0023,
      "prob_flood_3_0m": 0.0012,
      "fcst_rain_day_mm": 14.6,
      "fcst_rain_cum_mm": 16.7,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1002.4,
      "wind_max_kmh": 39.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.406,
          "p10_m": 0.923,
          "p90_m": 1.465,
          "rain_day_mm": 17.1,
          "rain_cum_mm": 19.1,
          "p_min_hpa": 1002.4,
          "wind_max_kmh": 39.7,
          "wind_dir_deg": 227.0
        },
        "ecmwf": {
          "pred_m": 1.353,
          "p10_m": 0.905,
          "p90_m": 1.429,
          "rain_day_mm": 13.5,
          "rain_cum_mm": 16.8,
          "p_min_hpa": 1002.4,
          "wind_max_kmh": 34.5,
          "wind_dir_deg": 241.0
        },
        "gfs": {
          "pred_m": 1.214,
          "p10_m": 0.895,
          "p90_m": 1.222,
          "rain_day_mm": 13.1,
          "rain_cum_mm": 14.3,
          "p_min_hpa": 1002.4,
          "wind_max_kmh": 44.3,
          "wind_dir_deg": 242.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.268,
        "p10_m": 1.132,
        "p50_m": 1.243,
        "p90_m": 1.489,
        "max_m": 1.508,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 10.6,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.74,
      "pred_p10_m": 1.054,
      "pred_p90_m": 2.092,
      "nwp_spread_m": 0.056,
      "prob_watch_2_5m": 0.1053,
      "prob_high_2_8m": 0.0492,
      "prob_flood_3_0m": 0.0296,
      "fcst_rain_day_mm": 16.2,
      "fcst_rain_cum_mm": 31.8,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1001.3,
      "wind_max_kmh": 35.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.735,
          "p10_m": 1.054,
          "p90_m": 1.987,
          "rain_day_mm": 13.8,
          "rain_cum_mm": 30.6,
          "p_min_hpa": 1001.3,
          "wind_max_kmh": 35.1,
          "wind_dir_deg": 263.0
        },
        "gfs": {
          "pred_m": 1.811,
          "p10_m": 1.09,
          "p90_m": 2.092,
          "rain_day_mm": 18.7,
          "rain_cum_mm": 32.9,
          "p_min_hpa": 1001.3,
          "wind_max_kmh": 41.5,
          "wind_dir_deg": 290.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.681,
        "p10_m": 1.481,
        "p50_m": 1.675,
        "p90_m": 1.946,
        "max_m": 2.053,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 11.7,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2027-01-01",
      "pred_consensus_m": 1.945,
      "pred_p10_m": 1.178,
      "pred_p90_m": 2.425,
      "nwp_spread_m": 0.079,
      "prob_watch_2_5m": 0.2196,
      "prob_high_2_8m": 0.1246,
      "prob_flood_3_0m": 0.0833,
      "fcst_rain_day_mm": 15.9,
      "fcst_rain_cum_mm": 47.6,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 995.4,
      "wind_max_kmh": 24.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.914,
          "p10_m": 1.184,
          "p90_m": 2.319,
          "rain_day_mm": 15.7,
          "rain_cum_mm": 46.3,
          "p_min_hpa": 995.4,
          "wind_max_kmh": 24.8,
          "wind_dir_deg": 271.0
        },
        "gfs": {
          "pred_m": 2.053,
          "p10_m": 1.178,
          "p90_m": 2.425,
          "rain_day_mm": 16.1,
          "rain_cum_mm": 49.0,
          "p_min_hpa": 995.4,
          "wind_max_kmh": 36.1,
          "wind_dir_deg": 262.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.901,
        "p10_m": 1.514,
        "p50_m": 1.867,
        "p90_m": 2.344,
        "max_m": 2.638,
        "n_ge_2_5m": 2,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 17.6,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-02",
      "pred_consensus_m": 2.039,
      "pred_p10_m": 1.105,
      "pred_p90_m": 2.881,
      "nwp_spread_m": 0.263,
      "prob_watch_2_5m": 0.287,
      "prob_high_2_8m": 0.1822,
      "prob_flood_3_0m": 0.1308,
      "fcst_rain_day_mm": 10.4,
      "fcst_rain_cum_mm": 58.0,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 986.3,
      "wind_max_kmh": 14.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.769,
          "p10_m": 1.105,
          "p90_m": 2.153,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 46.5,
          "p_min_hpa": 986.3,
          "wind_max_kmh": 14.4,
          "wind_dir_deg": 342.0
        },
        "gfs": {
          "pred_m": 2.395,
          "p10_m": 1.312,
          "p90_m": 2.881,
          "rain_day_mm": 20.6,
          "rain_cum_mm": 69.6,
          "p_min_hpa": 986.3,
          "wind_max_kmh": 58.1,
          "wind_dir_deg": 272.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.931,
        "p10_m": 1.476,
        "p50_m": 1.953,
        "p90_m": 2.375,
        "max_m": 2.607,
        "n_ge_2_5m": 1,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 1,
        "baro_surge_cm": 26.7,
        "estuary_notes": [
          "Dépression creuse (986 hPa, surcote ~+27 cm)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-03",
      "pred_consensus_m": 2.0,
      "pred_p10_m": 1.142,
      "pred_p90_m": 2.981,
      "nwp_spread_m": 0.408,
      "prob_watch_2_5m": 0.2898,
      "prob_high_2_8m": 0.1925,
      "prob_flood_3_0m": 0.143,
      "fcst_rain_day_mm": 4.7,
      "fcst_rain_cum_mm": 62.6,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 986.7,
      "wind_max_kmh": 17.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.552,
          "p10_m": 1.142,
          "p90_m": 1.795,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 46.7,
          "p_min_hpa": 986.7,
          "wind_max_kmh": 17.1,
          "wind_dir_deg": 13.0
        },
        "gfs": {
          "pred_m": 2.539,
          "p10_m": 1.413,
          "p90_m": 2.981,
          "rain_day_mm": 9.0,
          "rain_cum_mm": 78.6,
          "p_min_hpa": 986.7,
          "wind_max_kmh": 43.7,
          "wind_dir_deg": 322.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.883,
        "p10_m": 1.461,
        "p50_m": 1.909,
        "p90_m": 2.313,
        "max_m": 2.491,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 1,
        "baro_surge_cm": 26.3,
        "estuary_notes": [
          "Dépression creuse (987 hPa, surcote ~+26 cm)"
        ]
      }
    }
  ]
};
