window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-27 06:02:11",
  "issue_date": "2026-12-27",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.929,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-27 04:40",
        "value": 0.929
      },
      "Q": {
        "time_local": "2026-12-27 04:40",
        "value": 11.8
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-27 06:30",
        "value": 0.696
      },
      "Q": {
        "time_local": "2026-12-27 06:30",
        "value": 1.95
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-27 04:30",
        "value": 0.563
      },
      "Q": {
        "time_local": "2026-12-27 04:30",
        "value": 2.48
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-27 04:40",
        "value": 0.5
      },
      "Q": {
        "time_local": "2026-12-27 04:40",
        "value": 3.8
      }
    },
    "rain_past_7d_mm": 29.9,
    "soil_moisture_7_28": 0.344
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
      "h_max_m": 0.929
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-28",
      "pred_consensus_m": 0.931,
      "pred_p10_m": 0.895,
      "pred_p90_m": 0.954,
      "nwp_spread_m": 0.009,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 0.9,
      "fcst_rain_cum_mm": 0.9,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1025.1,
      "wind_max_kmh": 28.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.928,
          "p10_m": 0.895,
          "p90_m": 0.941,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 0.5,
          "p_min_hpa": 1025.1,
          "wind_max_kmh": 28.1,
          "wind_dir_deg": 291.0
        },
        "ecmwf": {
          "pred_m": 0.938,
          "p10_m": 0.896,
          "p90_m": 0.954,
          "rain_day_mm": 1.4,
          "rain_cum_mm": 1.4,
          "p_min_hpa": 1025.1,
          "wind_max_kmh": 24.7,
          "wind_dir_deg": 290.0
        },
        "gfs": {
          "pred_m": 0.917,
          "p10_m": 0.896,
          "p90_m": 0.923,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 0.7,
          "p_min_hpa": 1025.1,
          "wind_max_kmh": 30.0,
          "wind_dir_deg": 298.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.942,
        "p10_m": 0.934,
        "p50_m": 0.94,
        "p90_m": 0.952,
        "max_m": 0.96,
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
      "pred_consensus_m": 0.901,
      "pred_p10_m": 0.838,
      "pred_p90_m": 0.955,
      "nwp_spread_m": 0.014,
      "prob_watch_2_5m": 0.0001,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 1.1,
      "fcst_rain_cum_mm": 1.9,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1018.5,
      "wind_max_kmh": 34.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.895,
          "p10_m": 0.838,
          "p90_m": 0.895,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 0.8,
          "p_min_hpa": 1018.5,
          "wind_max_kmh": 34.1,
          "wind_dir_deg": 233.0
        },
        "ecmwf": {
          "pred_m": 0.916,
          "p10_m": 0.853,
          "p90_m": 0.955,
          "rain_day_mm": 2.1,
          "rain_cum_mm": 3.5,
          "p_min_hpa": 1018.5,
          "wind_max_kmh": 26.1,
          "wind_dir_deg": 249.0
        },
        "gfs": {
          "pred_m": 0.882,
          "p10_m": 0.84,
          "p90_m": 0.897,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 1.4,
          "p_min_hpa": 1018.5,
          "wind_max_kmh": 26.6,
          "wind_dir_deg": 240.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.916,
        "p10_m": 0.891,
        "p50_m": 0.913,
        "p90_m": 0.945,
        "max_m": 0.96,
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
      "pred_consensus_m": 1.141,
      "pred_p10_m": 0.852,
      "pred_p90_m": 1.353,
      "nwp_spread_m": 0.084,
      "prob_watch_2_5m": 0.002,
      "prob_high_2_8m": 0.0008,
      "prob_flood_3_0m": 0.0004,
      "fcst_rain_day_mm": 12.3,
      "fcst_rain_cum_mm": 14.2,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1005.5,
      "wind_max_kmh": 39.9,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.046,
          "p10_m": 0.869,
          "p90_m": 1.093,
          "rain_day_mm": 12.3,
          "rain_cum_mm": 13.2,
          "p_min_hpa": 1005.5,
          "wind_max_kmh": 39.9,
          "wind_dir_deg": 232.0
        },
        "ecmwf": {
          "pred_m": 1.253,
          "p10_m": 0.882,
          "p90_m": 1.299,
          "rain_day_mm": 14.1,
          "rain_cum_mm": 17.6,
          "p_min_hpa": 1005.5,
          "wind_max_kmh": 32.2,
          "wind_dir_deg": 231.0
        },
        "gfs": {
          "pred_m": 1.075,
          "p10_m": 0.852,
          "p90_m": 1.089,
          "rain_day_mm": 10.6,
          "rain_cum_mm": 11.9,
          "p_min_hpa": 1005.5,
          "wind_max_kmh": 39.8,
          "wind_dir_deg": 237.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.174,
        "p10_m": 0.994,
        "p50_m": 1.189,
        "p90_m": 1.353,
        "max_m": 1.459,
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
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.551,
      "pred_p10_m": 0.986,
      "pred_p90_m": 1.859,
      "nwp_spread_m": 0.062,
      "prob_watch_2_5m": 0.0516,
      "prob_high_2_8m": 0.0224,
      "prob_flood_3_0m": 0.0131,
      "fcst_rain_day_mm": 16.1,
      "fcst_rain_cum_mm": 30.8,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1001.5,
      "wind_max_kmh": 32.6,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.601,
          "p10_m": 1.044,
          "p90_m": 1.859,
          "rain_day_mm": 15.1,
          "rain_cum_mm": 32.7,
          "p_min_hpa": 1001.5,
          "wind_max_kmh": 32.6,
          "wind_dir_deg": 259.0
        },
        "gfs": {
          "pred_m": 1.588,
          "p10_m": 0.986,
          "p90_m": 1.83,
          "rain_day_mm": 17.0,
          "rain_cum_mm": 28.9,
          "p_min_hpa": 1001.5,
          "wind_max_kmh": 42.5,
          "wind_dir_deg": 273.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.468,
        "p10_m": 1.269,
        "p50_m": 1.463,
        "p90_m": 1.787,
        "max_m": 1.992,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 11.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2027-01-01",
      "pred_consensus_m": 1.718,
      "pred_p10_m": 1.087,
      "pred_p90_m": 2.291,
      "nwp_spread_m": 0.165,
      "prob_watch_2_5m": 0.1237,
      "prob_high_2_8m": 0.0633,
      "prob_flood_3_0m": 0.0402,
      "fcst_rain_day_mm": 15.2,
      "fcst_rain_cum_mm": 46.1,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 1000.5,
      "wind_max_kmh": 28.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.899,
          "p10_m": 1.136,
          "p90_m": 2.291,
          "rain_day_mm": 18.7,
          "rain_cum_mm": 51.4,
          "p_min_hpa": 1000.5,
          "wind_max_kmh": 28.1,
          "wind_dir_deg": 276.0
        },
        "gfs": {
          "pred_m": 1.755,
          "p10_m": 1.087,
          "p90_m": 2.071,
          "rain_day_mm": 11.8,
          "rain_cum_mm": 40.8,
          "p_min_hpa": 1000.5,
          "wind_max_kmh": 32.7,
          "wind_dir_deg": 294.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.579,
        "p10_m": 1.253,
        "p50_m": 1.499,
        "p90_m": 1.973,
        "max_m": 2.523,
        "n_ge_2_5m": 1,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 12.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-02",
      "pred_consensus_m": 1.774,
      "pred_p10_m": 1.163,
      "pred_p90_m": 2.405,
      "nwp_spread_m": 0.187,
      "prob_watch_2_5m": 0.1723,
      "prob_high_2_8m": 0.0986,
      "prob_flood_3_0m": 0.0669,
      "fcst_rain_day_mm": 6.8,
      "fcst_rain_cum_mm": 52.9,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 988.4,
      "wind_max_kmh": 17.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.883,
          "p10_m": 1.163,
          "p90_m": 2.335,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 52.1,
          "p_min_hpa": 988.4,
          "wind_max_kmh": 17.1,
          "wind_dir_deg": 340.0
        },
        "gfs": {
          "pred_m": 1.929,
          "p10_m": 1.168,
          "p90_m": 2.405,
          "rain_day_mm": 12.9,
          "rain_cum_mm": 53.7,
          "p_min_hpa": 988.4,
          "wind_max_kmh": 35.9,
          "wind_dir_deg": 241.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.634,
        "p10_m": 1.26,
        "p50_m": 1.511,
        "p90_m": 2.095,
        "max_m": 2.452,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 24.6,
        "estuary_notes": [
          "Dépression creuse (988 hPa, surcote ~+25 cm)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-03",
      "pred_consensus_m": 1.748,
      "pred_p10_m": 1.159,
      "pred_p90_m": 2.321,
      "nwp_spread_m": 0.171,
      "prob_watch_2_5m": 0.1905,
      "prob_high_2_8m": 0.1171,
      "prob_flood_3_0m": 0.0833,
      "fcst_rain_day_mm": 1.8,
      "fcst_rain_cum_mm": 54.7,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 1001.9,
      "wind_max_kmh": 30.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.613,
          "p10_m": 1.159,
          "p90_m": 1.884,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 52.8,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 30.9,
          "wind_dir_deg": 154.0
        },
        "gfs": {
          "pred_m": 1.989,
          "p10_m": 1.203,
          "p90_m": 2.321,
          "rain_day_mm": 2.9,
          "rain_cum_mm": 56.6,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 33.1,
          "wind_dir_deg": 264.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.649,
        "p10_m": 1.232,
        "p50_m": 1.643,
        "p90_m": 2.039,
        "max_m": 2.225,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 11.1,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
