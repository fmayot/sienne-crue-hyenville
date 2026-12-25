window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-25 10:09:16",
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
        "time_local": "2026-12-25 08:50",
        "value": 1.068
      },
      "Q": {
        "time_local": "2026-12-25 08:50",
        "value": 14.4
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-25 10:30",
        "value": 0.72
      },
      "Q": {
        "time_local": "2026-12-25 10:30",
        "value": 2.08
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-25 08:40",
        "value": 0.623
      },
      "Q": {
        "time_local": "2026-12-25 08:40",
        "value": 2.92
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-25 08:40",
        "value": 0.533
      },
      "Q": {
        "time_local": "2026-12-25 08:40",
        "value": 4.52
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
      "pred_p10_m": 1.05,
      "pred_p90_m": 1.121,
      "nwp_spread_m": 0.017,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 3.1,
      "fcst_rain_cum_mm": 3.1,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1020.0,
      "wind_max_kmh": 35.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.079,
          "p10_m": 1.053,
          "p90_m": 1.102,
          "rain_day_mm": 2.9,
          "rain_cum_mm": 2.9,
          "p_min_hpa": 1020.0,
          "wind_max_kmh": 35.7,
          "wind_dir_deg": 219.0
        },
        "ecmwf": {
          "pred_m": 1.074,
          "p10_m": 1.054,
          "p90_m": 1.111,
          "rain_day_mm": 2.4,
          "rain_cum_mm": 2.4,
          "p_min_hpa": 1020.0,
          "wind_max_kmh": 36.0,
          "wind_dir_deg": 212.0
        },
        "gfs": {
          "pred_m": 1.108,
          "p10_m": 1.06,
          "p90_m": 1.121,
          "rain_day_mm": 4.1,
          "rain_cum_mm": 4.1,
          "p_min_hpa": 1020.0,
          "wind_max_kmh": 48.6,
          "wind_dir_deg": 215.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.065,
        "p10_m": 1.05,
        "p50_m": 1.063,
        "p90_m": 1.081,
        "max_m": 1.1,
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
      "pred_consensus_m": 1.113,
      "pred_p10_m": 0.976,
      "pred_p90_m": 1.238,
      "nwp_spread_m": 0.035,
      "prob_watch_2_5m": 0.0005,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 5.2,
      "fcst_rain_cum_mm": 8.4,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1023.0,
      "wind_max_kmh": 34.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.17,
          "p10_m": 1.0,
          "p90_m": 1.238,
          "rain_day_mm": 7.7,
          "rain_cum_mm": 10.6,
          "p_min_hpa": 1023.0,
          "wind_max_kmh": 34.0,
          "wind_dir_deg": 269.0
        },
        "ecmwf": {
          "pred_m": 1.087,
          "p10_m": 0.977,
          "p90_m": 1.165,
          "rain_day_mm": 4.7,
          "rain_cum_mm": 7.1,
          "p_min_hpa": 1023.0,
          "wind_max_kmh": 28.3,
          "wind_dir_deg": 286.0
        },
        "gfs": {
          "pred_m": 1.112,
          "p10_m": 0.976,
          "p90_m": 1.197,
          "rain_day_mm": 3.3,
          "rain_cum_mm": 7.4,
          "p_min_hpa": 1023.0,
          "wind_max_kmh": 36.1,
          "wind_dir_deg": 282.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.089,
        "p10_m": 1.049,
        "p50_m": 1.082,
        "p90_m": 1.156,
        "max_m": 1.186,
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
      "pred_consensus_m": 1.08,
      "pred_p10_m": 0.922,
      "pred_p90_m": 1.21,
      "nwp_spread_m": 0.048,
      "prob_watch_2_5m": 0.0013,
      "prob_high_2_8m": 0.0005,
      "prob_flood_3_0m": 0.0003,
      "fcst_rain_day_mm": 0.7,
      "fcst_rain_cum_mm": 9.0,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1025.2,
      "wind_max_kmh": 26.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.163,
          "p10_m": 0.969,
          "p90_m": 1.21,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 10.8,
          "p_min_hpa": 1025.2,
          "wind_max_kmh": 26.1,
          "wind_dir_deg": 282.0
        },
        "ecmwf": {
          "pred_m": 1.045,
          "p10_m": 0.927,
          "p90_m": 1.101,
          "rain_day_mm": 1.4,
          "rain_cum_mm": 8.5,
          "p_min_hpa": 1025.2,
          "wind_max_kmh": 25.5,
          "wind_dir_deg": 279.0
        },
        "gfs": {
          "pred_m": 1.06,
          "p10_m": 0.922,
          "p90_m": 1.104,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 7.8,
          "p_min_hpa": 1025.2,
          "wind_max_kmh": 25.4,
          "wind_dir_deg": 291.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.073,
        "p10_m": 1.003,
        "p50_m": 1.051,
        "p90_m": 1.191,
        "max_m": 1.232,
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
      "pred_consensus_m": 0.965,
      "pred_p10_m": 0.841,
      "pred_p90_m": 1.095,
      "nwp_spread_m": 0.003,
      "prob_watch_2_5m": 0.0033,
      "prob_high_2_8m": 0.0014,
      "prob_flood_3_0m": 0.0009,
      "fcst_rain_day_mm": 0.9,
      "fcst_rain_cum_mm": 9.1,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1009.4,
      "wind_max_kmh": 27.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.962,
          "p10_m": 0.871,
          "p90_m": 1.076,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 10.0,
          "p_min_hpa": 1009.4,
          "wind_max_kmh": 27.4,
          "wind_dir_deg": 243.0
        },
        "gfs": {
          "pred_m": 0.969,
          "p10_m": 0.841,
          "p90_m": 1.036,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 8.1,
          "p_min_hpa": 1009.4,
          "wind_max_kmh": 29.1,
          "wind_dir_deg": 245.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.998,
        "p10_m": 0.914,
        "p50_m": 0.963,
        "p90_m": 1.095,
        "max_m": 1.222,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 3.6,
        "estuary_notes": [
          "Marée de vives-eaux (coeff ~84)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-30",
      "pred_consensus_m": 1.248,
      "pred_p10_m": 0.986,
      "pred_p90_m": 1.608,
      "nwp_spread_m": 0.054,
      "prob_watch_2_5m": 0.024,
      "prob_high_2_8m": 0.011,
      "prob_flood_3_0m": 0.0067,
      "fcst_rain_day_mm": 17.6,
      "fcst_rain_cum_mm": 26.6,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1006.3,
      "wind_max_kmh": 31.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.244,
          "p10_m": 1.016,
          "p90_m": 1.542,
          "rain_day_mm": 13.6,
          "rain_cum_mm": 23.6,
          "p_min_hpa": 1006.3,
          "wind_max_kmh": 31.9,
          "wind_dir_deg": 252.0
        },
        "gfs": {
          "pred_m": 1.315,
          "p10_m": 1.071,
          "p90_m": 1.608,
          "rain_day_mm": 21.7,
          "rain_cum_mm": 29.7,
          "p_min_hpa": 1006.3,
          "wind_max_kmh": 38.2,
          "wind_dir_deg": 254.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.189,
        "p10_m": 0.986,
        "p50_m": 1.184,
        "p90_m": 1.39,
        "max_m": 1.482,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 6.7,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.568,
      "pred_p10_m": 1.143,
      "pred_p90_m": 2.356,
      "nwp_spread_m": 0.187,
      "prob_watch_2_5m": 0.1036,
      "prob_high_2_8m": 0.0554,
      "prob_flood_3_0m": 0.0364,
      "fcst_rain_day_mm": 18.5,
      "fcst_rain_cum_mm": 45.2,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1009.9,
      "wind_max_kmh": 37.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.76,
          "p10_m": 1.32,
          "p90_m": 2.356,
          "rain_day_mm": 27.6,
          "rain_cum_mm": 51.1,
          "p_min_hpa": 1009.9,
          "wind_max_kmh": 37.9,
          "wind_dir_deg": 275.0
        },
        "gfs": {
          "pred_m": 1.629,
          "p10_m": 1.15,
          "p90_m": 2.07,
          "rain_day_mm": 9.4,
          "rain_cum_mm": 39.2,
          "p_min_hpa": 1009.9,
          "wind_max_kmh": 47.1,
          "wind_dir_deg": 318.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.356,
        "p10_m": 1.143,
        "p50_m": 1.315,
        "p90_m": 1.603,
        "max_m": 1.86,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 3.1,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-01",
      "pred_consensus_m": 1.78,
      "pred_p10_m": 1.053,
      "pred_p90_m": 2.756,
      "nwp_spread_m": 0.336,
      "prob_watch_2_5m": 0.202,
      "prob_high_2_8m": 0.1253,
      "prob_flood_3_0m": 0.0896,
      "fcst_rain_day_mm": 14.1,
      "fcst_rain_cum_mm": 59.2,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 987.6,
      "wind_max_kmh": 31.6,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.049,
          "p10_m": 1.378,
          "p90_m": 2.756,
          "rain_day_mm": 7.4,
          "rain_cum_mm": 58.5,
          "p_min_hpa": 987.6,
          "wind_max_kmh": 31.6,
          "wind_dir_deg": 245.0
        },
        "gfs": {
          "pred_m": 1.985,
          "p10_m": 1.377,
          "p90_m": 2.608,
          "rain_day_mm": 20.9,
          "rain_cum_mm": 60.0,
          "p_min_hpa": 987.6,
          "wind_max_kmh": 49.2,
          "wind_dir_deg": 262.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.349,
        "p10_m": 1.053,
        "p50_m": 1.306,
        "p90_m": 1.601,
        "max_m": 2.103,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 1,
        "baro_surge_cm": 25.4,
        "estuary_notes": [
          "Dépression creuse (988 hPa, surcote ~+25 cm)"
        ]
      }
    }
  ]
};
