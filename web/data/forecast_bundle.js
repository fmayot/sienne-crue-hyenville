window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-28 06:23:59",
  "issue_date": "2026-12-28",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 1.059,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-28 07:00",
        "value": 0.993
      },
      "Q": {
        "time_local": "2026-12-28 07:00",
        "value": 13.0
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-28 07:00",
        "value": 0.755
      },
      "Q": {
        "time_local": "2026-12-28 07:00",
        "value": 2.26
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-28 06:30",
        "value": 0.57
      },
      "Q": {
        "time_local": "2026-12-28 06:30",
        "value": 2.53
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-28 07:00",
        "value": 0.559
      },
      "Q": {
        "time_local": "2026-12-28 07:00",
        "value": 5.13
      }
    },
    "rain_past_7d_mm": 19.5,
    "soil_moisture_7_28": 0.335
  },
  "recent_history": [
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
      "h_max_m": 1.064
    },
    {
      "date": "2026-12-28",
      "h_max_m": 1.059
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-29",
      "pred_consensus_m": 1.009,
      "pred_p10_m": 0.985,
      "pred_p90_m": 1.051,
      "nwp_spread_m": 0.006,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 1.2,
      "fcst_rain_cum_mm": 1.2,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1018.1,
      "wind_max_kmh": 28.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.001,
          "p10_m": 0.985,
          "p90_m": 1.027,
          "rain_day_mm": 1.1,
          "rain_cum_mm": 1.1,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 28.0,
          "wind_dir_deg": 242.0
        },
        "ecmwf": {
          "pred_m": 1.019,
          "p10_m": 0.986,
          "p90_m": 1.051,
          "rain_day_mm": 2.0,
          "rain_cum_mm": 2.0,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 27.6,
          "wind_dir_deg": 257.0
        },
        "gfs": {
          "pred_m": 1.008,
          "p10_m": 0.991,
          "p90_m": 1.028,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 0.4,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 28.2,
          "wind_dir_deg": 239.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.014,
        "p10_m": 1.004,
        "p50_m": 1.01,
        "p90_m": 1.028,
        "max_m": 1.064,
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
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-30",
      "pred_consensus_m": 1.371,
      "pred_p10_m": 0.998,
      "pred_p90_m": 1.708,
      "nwp_spread_m": 0.088,
      "prob_watch_2_5m": 0.0035,
      "prob_high_2_8m": 0.0011,
      "prob_flood_3_0m": 0.0006,
      "fcst_rain_day_mm": 16.2,
      "fcst_rain_cum_mm": 17.4,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1001.7,
      "wind_max_kmh": 36.5,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.411,
          "p10_m": 1.066,
          "p90_m": 1.507,
          "rain_day_mm": 17.0,
          "rain_cum_mm": 18.1,
          "p_min_hpa": 1001.7,
          "wind_max_kmh": 36.5,
          "wind_dir_deg": 226.0
        },
        "ecmwf": {
          "pred_m": 1.484,
          "p10_m": 1.112,
          "p90_m": 1.708,
          "rain_day_mm": 20.3,
          "rain_cum_mm": 22.3,
          "p_min_hpa": 1001.7,
          "wind_max_kmh": 32.0,
          "wind_dir_deg": 232.0
        },
        "gfs": {
          "pred_m": 1.245,
          "p10_m": 0.998,
          "p90_m": 1.264,
          "rain_day_mm": 11.3,
          "rain_cum_mm": 11.7,
          "p_min_hpa": 1001.7,
          "wind_max_kmh": 38.6,
          "wind_dir_deg": 235.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.339,
        "p10_m": 1.17,
        "p50_m": 1.343,
        "p90_m": 1.462,
        "max_m": 1.527,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 11.3,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.731,
      "pred_p10_m": 1.156,
      "pred_p90_m": 2.286,
      "nwp_spread_m": 0.059,
      "prob_watch_2_5m": 0.0692,
      "prob_high_2_8m": 0.0276,
      "prob_flood_3_0m": 0.0152,
      "fcst_rain_day_mm": 15.8,
      "fcst_rain_cum_mm": 33.2,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 998.7,
      "wind_max_kmh": 41.6,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.709,
          "p10_m": 1.229,
          "p90_m": 2.054,
          "rain_day_mm": 14.1,
          "rain_cum_mm": 32.2,
          "p_min_hpa": 998.7,
          "wind_max_kmh": 41.6,
          "wind_dir_deg": 267.0
        },
        "ecmwf": {
          "pred_m": 1.83,
          "p10_m": 1.282,
          "p90_m": 2.286,
          "rain_day_mm": 16.7,
          "rain_cum_mm": 39.0,
          "p_min_hpa": 998.7,
          "wind_max_kmh": 33.4,
          "wind_dir_deg": 264.0
        },
        "gfs": {
          "pred_m": 1.676,
          "p10_m": 1.156,
          "p90_m": 2.097,
          "rain_day_mm": 16.5,
          "rain_cum_mm": 28.3,
          "p_min_hpa": 998.7,
          "wind_max_kmh": 47.1,
          "wind_dir_deg": 283.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.702,
        "p10_m": 1.561,
        "p50_m": 1.708,
        "p90_m": 1.809,
        "max_m": 2.139,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 14.3,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2027-01-01",
      "pred_consensus_m": 2.226,
      "pred_p10_m": 1.28,
      "pred_p90_m": 2.923,
      "nwp_spread_m": 0.162,
      "prob_watch_2_5m": 0.3497,
      "prob_high_2_8m": 0.2144,
      "prob_flood_3_0m": 0.1481,
      "fcst_rain_day_mm": 26.5,
      "fcst_rain_cum_mm": 60.1,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 992.8,
      "wind_max_kmh": 46.6,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.444,
          "p10_m": 1.301,
          "p90_m": 2.923,
          "rain_day_mm": 30.5,
          "rain_cum_mm": 69.5,
          "p_min_hpa": 992.8,
          "wind_max_kmh": 46.6,
          "wind_dir_deg": 274.0
        },
        "gfs": {
          "pred_m": 2.179,
          "p10_m": 1.28,
          "p90_m": 2.575,
          "rain_day_mm": 22.5,
          "rain_cum_mm": 50.8,
          "p_min_hpa": 992.8,
          "wind_max_kmh": 60.5,
          "wind_dir_deg": 248.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.006,
        "p10_m": 1.659,
        "p50_m": 2.055,
        "p90_m": 2.393,
        "max_m": 2.552,
        "n_ge_2_5m": 2,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 1,
        "baro_surge_cm": 20.2,
        "estuary_notes": [
          "Dépression creuse (993 hPa, surcote ~+20 cm)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2027-01-02",
      "pred_consensus_m": 2.235,
      "pred_p10_m": 1.255,
      "pred_p90_m": 2.984,
      "nwp_spread_m": 0.187,
      "prob_watch_2_5m": 0.3684,
      "prob_high_2_8m": 0.2407,
      "prob_flood_3_0m": 0.1744,
      "fcst_rain_day_mm": 1.4,
      "fcst_rain_cum_mm": 61.5,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 988.9,
      "wind_max_kmh": 28.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.496,
          "p10_m": 1.345,
          "p90_m": 2.984,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 71.0,
          "p_min_hpa": 988.9,
          "wind_max_kmh": 28.2,
          "wind_dir_deg": 301.0
        },
        "gfs": {
          "pred_m": 2.142,
          "p10_m": 1.255,
          "p90_m": 2.483,
          "rain_day_mm": 1.2,
          "rain_cum_mm": 51.9,
          "p_min_hpa": 988.9,
          "wind_max_kmh": 56.4,
          "wind_dir_deg": 301.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.066,
        "p10_m": 1.705,
        "p50_m": 2.067,
        "p90_m": 2.492,
        "max_m": 2.59,
        "n_ge_2_5m": 5,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 1,
        "baro_surge_cm": 24.1,
        "estuary_notes": [
          "Dépression creuse (989 hPa, surcote ~+24 cm)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-03",
      "pred_consensus_m": 1.962,
      "pred_p10_m": 1.282,
      "pred_p90_m": 2.715,
      "nwp_spread_m": 0.167,
      "prob_watch_2_5m": 0.2513,
      "prob_high_2_8m": 0.1547,
      "prob_flood_3_0m": 0.1091,
      "fcst_rain_day_mm": 3.7,
      "fcst_rain_cum_mm": 65.2,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 994.5,
      "wind_max_kmh": 12.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.185,
          "p10_m": 1.352,
          "p90_m": 2.715,
          "rain_day_mm": 4.1,
          "rain_cum_mm": 75.1,
          "p_min_hpa": 994.5,
          "wind_max_kmh": 12.2,
          "wind_dir_deg": 339.0
        },
        "gfs": {
          "pred_m": 1.918,
          "p10_m": 1.282,
          "p90_m": 2.342,
          "rain_day_mm": 3.3,
          "rain_cum_mm": 55.2,
          "p_min_hpa": 994.5,
          "wind_max_kmh": 31.1,
          "wind_dir_deg": 326.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.87,
        "p10_m": 1.574,
        "p50_m": 1.782,
        "p90_m": 2.244,
        "max_m": 2.374,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 1,
        "baro_surge_cm": 18.5,
        "estuary_notes": [
          "Dépression creuse (994 hPa, surcote ~+18 cm)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-04",
      "pred_consensus_m": 1.857,
      "pred_p10_m": 1.328,
      "pred_p90_m": 2.112,
      "nwp_spread_m": 0.117,
      "prob_watch_2_5m": 0.2312,
      "prob_high_2_8m": 0.1468,
      "prob_flood_3_0m": 0.1063,
      "fcst_rain_day_mm": 3.8,
      "fcst_rain_cum_mm": 68.9,
      "tide_coeff_est": 54.7,
      "granville_hw_m": 10.51,
      "pressure_min_hpa": 1019.3,
      "wind_max_kmh": 28.5,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.016,
          "p10_m": 1.365,
          "p90_m": 2.112,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 75.1,
          "p_min_hpa": 1019.3,
          "wind_max_kmh": 28.5,
          "wind_dir_deg": 170.0
        },
        "gfs": {
          "pred_m": 1.816,
          "p10_m": 1.328,
          "p90_m": 2.024,
          "rain_day_mm": 7.6,
          "rain_cum_mm": 62.8,
          "p_min_hpa": 1019.3,
          "wind_max_kmh": 43.2,
          "wind_dir_deg": 151.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.72,
        "p10_m": 1.418,
        "p50_m": 1.738,
        "p90_m": 2.032,
        "max_m": 2.378,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
