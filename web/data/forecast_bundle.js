window.EMBEDDED_FORECAST = {
  "generated_at": "2027-01-01 10:12:21",
  "issue_date": "2027-01-01",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 2.028,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2027-01-01 11:00",
        "value": 2.028
      },
      "Q": {
        "time_local": "2027-01-01 11:00",
        "value": 31.1
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2027-01-01 11:00",
        "value": 1.513
      },
      "Q": {
        "time_local": "2027-01-01 11:00",
        "value": 6.55
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2027-01-01 11:00",
        "value": 1.34
      },
      "Q": {
        "time_local": "2027-01-01 11:00",
        "value": 8.89
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2027-01-01 11:00",
        "value": 0.973
      },
      "Q": {
        "time_local": "2027-01-01 11:00",
        "value": 13.2
      }
    },
    "rain_past_7d_mm": 82.8,
    "soil_moisture_7_28": 0.345
  },
  "recent_history": [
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
      "h_max_m": 1.057
    },
    {
      "date": "2026-12-29",
      "h_max_m": 0.886
    },
    {
      "date": "2026-12-30",
      "h_max_m": 1.412
    },
    {
      "date": "2026-12-31",
      "h_max_m": 1.832
    },
    {
      "date": "2027-01-01",
      "h_max_m": 2.028
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2027-01-02",
      "pred_consensus_m": 2.162,
      "pred_p10_m": 1.92,
      "pred_p90_m": 2.267,
      "nwp_spread_m": 0.035,
      "prob_watch_2_5m": 0.1425,
      "prob_high_2_8m": 0.0343,
      "prob_flood_3_0m": 0.0135,
      "fcst_rain_day_mm": 3.4,
      "fcst_rain_cum_mm": 3.4,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 997.4,
      "wind_max_kmh": 35.4,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.103,
          "p10_m": 1.92,
          "p90_m": 2.19,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 1.0,
          "p_min_hpa": 997.4,
          "wind_max_kmh": 35.4,
          "wind_dir_deg": 304.0
        },
        "ecmwf": {
          "pred_m": 2.168,
          "p10_m": 1.954,
          "p90_m": 2.241,
          "rain_day_mm": 4.0,
          "rain_cum_mm": 4.0,
          "p_min_hpa": 997.4,
          "wind_max_kmh": 15.3,
          "wind_dir_deg": 294.0
        },
        "gfs": {
          "pred_m": 2.187,
          "p10_m": 1.975,
          "p90_m": 2.267,
          "rain_day_mm": 5.3,
          "rain_cum_mm": 5.3,
          "p_min_hpa": 997.4,
          "wind_max_kmh": 31.3,
          "wind_dir_deg": 317.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.2,
        "p10_m": 2.169,
        "p50_m": 2.19,
        "p90_m": 2.257,
        "max_m": 2.345,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 15.6,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2027-01-03",
      "pred_consensus_m": 1.943,
      "pred_p10_m": 1.429,
      "pred_p90_m": 2.138,
      "nwp_spread_m": 0.077,
      "prob_watch_2_5m": 0.1138,
      "prob_high_2_8m": 0.0421,
      "prob_flood_3_0m": 0.0218,
      "fcst_rain_day_mm": 1.6,
      "fcst_rain_cum_mm": 5.0,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 1009.5,
      "wind_max_kmh": 17.6,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.823,
          "p10_m": 1.429,
          "p90_m": 2.007,
          "rain_day_mm": 2.6,
          "rain_cum_mm": 3.6,
          "p_min_hpa": 1009.5,
          "wind_max_kmh": 17.6,
          "wind_dir_deg": 180.0
        },
        "ecmwf": {
          "pred_m": 1.934,
          "p10_m": 1.585,
          "p90_m": 2.138,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 4.2,
          "p_min_hpa": 1009.5,
          "wind_max_kmh": 19.9,
          "wind_dir_deg": 234.0
        },
        "gfs": {
          "pred_m": 1.985,
          "p10_m": 1.619,
          "p90_m": 2.094,
          "rain_day_mm": 2.0,
          "rain_cum_mm": 7.3,
          "p_min_hpa": 1009.5,
          "wind_max_kmh": 40.9,
          "wind_dir_deg": 274.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.02,
        "p10_m": 1.943,
        "p50_m": 2.029,
        "p90_m": 2.095,
        "max_m": 2.257,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 3.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2027-01-04",
      "pred_consensus_m": 1.616,
      "pred_p10_m": 1.272,
      "pred_p90_m": 1.943,
      "nwp_spread_m": 0.071,
      "prob_watch_2_5m": 0.0396,
      "prob_high_2_8m": 0.015,
      "prob_flood_3_0m": 0.0082,
      "fcst_rain_day_mm": 2.7,
      "fcst_rain_cum_mm": 7.7,
      "tide_coeff_est": 54.7,
      "granville_hw_m": 10.51,
      "pressure_min_hpa": 1012.5,
      "wind_max_kmh": 19.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.533,
          "p10_m": 1.272,
          "p90_m": 1.84,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 4.6,
          "p_min_hpa": 1012.5,
          "wind_max_kmh": 19.1,
          "wind_dir_deg": 346.0
        },
        "ecmwf": {
          "pred_m": 1.56,
          "p10_m": 1.371,
          "p90_m": 1.867,
          "rain_day_mm": 1.9,
          "rain_cum_mm": 6.1,
          "p_min_hpa": 1012.5,
          "wind_max_kmh": 29.5,
          "wind_dir_deg": 226.0
        },
        "gfs": {
          "pred_m": 1.706,
          "p10_m": 1.443,
          "p90_m": 1.943,
          "rain_day_mm": 5.1,
          "rain_cum_mm": 12.4,
          "p_min_hpa": 1012.5,
          "wind_max_kmh": 22.3,
          "wind_dir_deg": 344.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.678,
        "p10_m": 1.597,
        "p50_m": 1.664,
        "p90_m": 1.785,
        "max_m": 1.995,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 0.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2027-01-05",
      "pred_consensus_m": 1.593,
      "pred_p10_m": 1.212,
      "pred_p90_m": 1.798,
      "nwp_spread_m": 0.077,
      "prob_watch_2_5m": 0.0613,
      "prob_high_2_8m": 0.027,
      "prob_flood_3_0m": 0.0159,
      "fcst_rain_day_mm": 1.9,
      "fcst_rain_cum_mm": 11.1,
      "tide_coeff_est": 59.0,
      "granville_hw_m": 10.75,
      "pressure_min_hpa": 1020.7,
      "wind_max_kmh": 33.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.485,
          "p10_m": 1.212,
          "p90_m": 1.733,
          "rain_day_mm": 3.6,
          "rain_cum_mm": 9.7,
          "p_min_hpa": 1020.7,
          "wind_max_kmh": 33.2,
          "wind_dir_deg": 224.0
        },
        "gfs": {
          "pred_m": 1.641,
          "p10_m": 1.289,
          "p90_m": 1.788,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 12.5,
          "p_min_hpa": 1020.7,
          "wind_max_kmh": 34.6,
          "wind_dir_deg": 192.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.652,
        "p10_m": 1.513,
        "p50_m": 1.654,
        "p90_m": 1.798,
        "max_m": 1.937,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2027-01-06",
      "pred_consensus_m": 1.562,
      "pred_p10_m": 1.072,
      "pred_p90_m": 1.872,
      "nwp_spread_m": 0.094,
      "prob_watch_2_5m": 0.0763,
      "prob_high_2_8m": 0.037,
      "prob_flood_3_0m": 0.0229,
      "fcst_rain_day_mm": 5.0,
      "fcst_rain_cum_mm": 16.1,
      "tide_coeff_est": 63.4,
      "granville_hw_m": 11.0,
      "pressure_min_hpa": 1018.2,
      "wind_max_kmh": 38.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.609,
          "p10_m": 1.347,
          "p90_m": 1.796,
          "rain_day_mm": 9.4,
          "rain_cum_mm": 19.1,
          "p_min_hpa": 1018.2,
          "wind_max_kmh": 38.2,
          "wind_dir_deg": 253.0
        },
        "gfs": {
          "pred_m": 1.431,
          "p10_m": 1.072,
          "p90_m": 1.554,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 13.1,
          "p_min_hpa": 1018.2,
          "wind_max_kmh": 28.6,
          "wind_dir_deg": 228.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.682,
        "p10_m": 1.44,
        "p50_m": 1.647,
        "p90_m": 1.872,
        "max_m": 2.383,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-07",
      "pred_consensus_m": 1.552,
      "pred_p10_m": 0.938,
      "pred_p90_m": 2.229,
      "nwp_spread_m": 0.215,
      "prob_watch_2_5m": 0.0993,
      "prob_high_2_8m": 0.0529,
      "prob_flood_3_0m": 0.0347,
      "fcst_rain_day_mm": 0.7,
      "fcst_rain_cum_mm": 16.8,
      "tide_coeff_est": 67.2,
      "granville_hw_m": 11.21,
      "pressure_min_hpa": 1009.3,
      "wind_max_kmh": 20.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.542,
          "p10_m": 1.259,
          "p90_m": 1.806,
          "rain_day_mm": 1.3,
          "rain_cum_mm": 20.4,
          "p_min_hpa": 1009.3,
          "wind_max_kmh": 20.8,
          "wind_dir_deg": 281.0
        },
        "gfs": {
          "pred_m": 1.294,
          "p10_m": 0.938,
          "p90_m": 1.454,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 13.1,
          "p_min_hpa": 1009.3,
          "wind_max_kmh": 27.2,
          "wind_dir_deg": 197.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.832,
        "p10_m": 1.457,
        "p50_m": 1.821,
        "p90_m": 2.229,
        "max_m": 2.501,
        "n_ge_2_5m": 1,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 3.7,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-08",
      "pred_consensus_m": 1.539,
      "pred_p10_m": 0.873,
      "pred_p90_m": 2.421,
      "nwp_spread_m": 0.309,
      "prob_watch_2_5m": 0.1243,
      "prob_high_2_8m": 0.0723,
      "prob_flood_3_0m": 0.05,
      "fcst_rain_day_mm": 5.5,
      "fcst_rain_cum_mm": 22.4,
      "tide_coeff_est": 70.2,
      "granville_hw_m": 11.38,
      "pressure_min_hpa": 1013.1,
      "wind_max_kmh": 31.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.534,
          "p10_m": 1.277,
          "p90_m": 1.839,
          "rain_day_mm": 11.0,
          "rain_cum_mm": 31.4,
          "p_min_hpa": 1013.1,
          "wind_max_kmh": 31.0,
          "wind_dir_deg": 312.0
        },
        "gfs": {
          "pred_m": 1.163,
          "p10_m": 0.873,
          "p90_m": 1.378,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 13.3,
          "p_min_hpa": 1013.1,
          "wind_max_kmh": 41.4,
          "wind_dir_deg": 192.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.894,
        "p10_m": 1.433,
        "p50_m": 1.921,
        "p90_m": 2.421,
        "max_m": 2.769,
        "n_ge_2_5m": 3,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
