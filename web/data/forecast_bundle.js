window.EMBEDDED_FORECAST = {
  "generated_at": "2027-01-02 12:28:48",
  "issue_date": "2027-01-02",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 2.521,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2027-01-02 12:50",
        "value": 2.39
      },
      "Q": {
        "time_local": "2027-01-02 12:50",
        "value": 39.6
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2027-01-02 13:00",
        "value": 1.213
      },
      "Q": {
        "time_local": "2027-01-02 13:00",
        "value": 4.77
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2027-01-02 12:30",
        "value": 1.267
      },
      "Q": {
        "time_local": "2027-01-02 12:30",
        "value": 8.26
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2027-01-02 13:00",
        "value": 1.132
      },
      "Q": {
        "time_local": "2027-01-02 13:00",
        "value": 15.2
      }
    },
    "rain_past_7d_mm": 82.3,
    "soil_moisture_7_28": 0.337
  },
  "recent_history": [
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
      "h_max_m": 2.467
    },
    {
      "date": "2027-01-02",
      "h_max_m": 2.521
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2027-01-03",
      "pred_consensus_m": 2.231,
      "pred_p10_m": 2.186,
      "pred_p90_m": 2.477,
      "nwp_spread_m": 0.023,
      "prob_watch_2_5m": 0.2019,
      "prob_high_2_8m": 0.0531,
      "prob_flood_3_0m": 0.0212,
      "fcst_rain_day_mm": 2.7,
      "fcst_rain_cum_mm": 2.7,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 1009.8,
      "wind_max_kmh": 24.5,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.268,
          "p10_m": 2.204,
          "p90_m": 2.477,
          "rain_day_mm": 6.7,
          "rain_cum_mm": 6.7,
          "p_min_hpa": 1009.8,
          "wind_max_kmh": 24.5,
          "wind_dir_deg": 195.0
        },
        "ecmwf": {
          "pred_m": 2.213,
          "p10_m": 2.198,
          "p90_m": 2.407,
          "rain_day_mm": 0.9,
          "rain_cum_mm": 0.9,
          "p_min_hpa": 1009.8,
          "wind_max_kmh": 19.4,
          "wind_dir_deg": 207.0
        },
        "gfs": {
          "pred_m": 2.233,
          "p10_m": 2.186,
          "p90_m": 2.409,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 0.6,
          "p_min_hpa": 1009.8,
          "wind_max_kmh": 24.2,
          "wind_dir_deg": 199.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.212,
        "p10_m": 2.206,
        "p50_m": 2.211,
        "p90_m": 2.216,
        "max_m": 2.228,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "YELLOW",
        "alert_label": "JAUNE — VIGILANCE CRUE (à surveiller)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 3.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2027-01-04",
      "pred_consensus_m": 1.897,
      "pred_p10_m": 1.556,
      "pred_p90_m": 2.475,
      "nwp_spread_m": 0.077,
      "prob_watch_2_5m": 0.0928,
      "prob_high_2_8m": 0.0333,
      "prob_flood_3_0m": 0.017,
      "fcst_rain_day_mm": 2.6,
      "fcst_rain_cum_mm": 5.3,
      "tide_coeff_est": 54.7,
      "granville_hw_m": 10.51,
      "pressure_min_hpa": 1010.8,
      "wind_max_kmh": 18.4,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.03,
          "p10_m": 1.732,
          "p90_m": 2.475,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 6.8,
          "p_min_hpa": 1010.8,
          "wind_max_kmh": 18.4,
          "wind_dir_deg": 1.0
        },
        "ecmwf": {
          "pred_m": 1.849,
          "p10_m": 1.556,
          "p90_m": 2.353,
          "rain_day_mm": 3.9,
          "rain_cum_mm": 4.8,
          "p_min_hpa": 1010.8,
          "wind_max_kmh": 17.3,
          "wind_dir_deg": 339.0
        },
        "gfs": {
          "pred_m": 1.863,
          "p10_m": 1.558,
          "p90_m": 2.353,
          "rain_day_mm": 3.7,
          "rain_cum_mm": 4.3,
          "p_min_hpa": 1010.8,
          "wind_max_kmh": 31.8,
          "wind_dir_deg": 355.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.857,
        "p10_m": 1.83,
        "p50_m": 1.845,
        "p90_m": 1.893,
        "max_m": 2.007,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 2.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2027-01-05",
      "pred_consensus_m": 1.758,
      "pred_p10_m": 1.408,
      "pred_p90_m": 2.365,
      "nwp_spread_m": 0.048,
      "prob_watch_2_5m": 0.0781,
      "prob_high_2_8m": 0.0316,
      "prob_flood_3_0m": 0.0175,
      "fcst_rain_day_mm": 3.8,
      "fcst_rain_cum_mm": 9.2,
      "tide_coeff_est": 59.0,
      "granville_hw_m": 10.75,
      "pressure_min_hpa": 1018.4,
      "wind_max_kmh": 36.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.835,
          "p10_m": 1.58,
          "p90_m": 2.365,
          "rain_day_mm": 8.2,
          "rain_cum_mm": 15.0,
          "p_min_hpa": 1018.4,
          "wind_max_kmh": 36.2,
          "wind_dir_deg": 190.0
        },
        "ecmwf": {
          "pred_m": 1.714,
          "p10_m": 1.452,
          "p90_m": 2.269,
          "rain_day_mm": 2.7,
          "rain_cum_mm": 7.6,
          "p_min_hpa": 1018.4,
          "wind_max_kmh": 31.2,
          "wind_dir_deg": 201.0
        },
        "gfs": {
          "pred_m": 1.723,
          "p10_m": 1.408,
          "p90_m": 2.195,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 4.9,
          "p_min_hpa": 1018.4,
          "wind_max_kmh": 35.4,
          "wind_dir_deg": 179.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.767,
        "p10_m": 1.676,
        "p50_m": 1.76,
        "p90_m": 1.895,
        "max_m": 2.037,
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
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2027-01-06",
      "pred_consensus_m": 1.735,
      "pred_p10_m": 1.225,
      "pred_p90_m": 2.384,
      "nwp_spread_m": 0.137,
      "prob_watch_2_5m": 0.1033,
      "prob_high_2_8m": 0.0481,
      "prob_flood_3_0m": 0.0289,
      "fcst_rain_day_mm": 5.4,
      "fcst_rain_cum_mm": 11.6,
      "tide_coeff_est": 63.4,
      "granville_hw_m": 11.0,
      "pressure_min_hpa": 1018.0,
      "wind_max_kmh": 29.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.846,
          "p10_m": 1.436,
          "p90_m": 2.384,
          "rain_day_mm": 10.1,
          "rain_cum_mm": 17.7,
          "p_min_hpa": 1018.0,
          "wind_max_kmh": 29.1,
          "wind_dir_deg": 242.0
        },
        "gfs": {
          "pred_m": 1.542,
          "p10_m": 1.225,
          "p90_m": 2.138,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 5.6,
          "p_min_hpa": 1018.0,
          "wind_max_kmh": 39.0,
          "wind_dir_deg": 198.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.833,
        "p10_m": 1.659,
        "p50_m": 1.816,
        "p90_m": 2.093,
        "max_m": 2.443,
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
      "target_date": "2027-01-07",
      "pred_consensus_m": 1.935,
      "pred_p10_m": 1.282,
      "pred_p90_m": 2.736,
      "nwp_spread_m": 0.315,
      "prob_watch_2_5m": 0.2151,
      "prob_high_2_8m": 0.1215,
      "prob_flood_3_0m": 0.081,
      "fcst_rain_day_mm": 18.6,
      "fcst_rain_cum_mm": 30.3,
      "tide_coeff_est": 67.2,
      "granville_hw_m": 11.21,
      "pressure_min_hpa": 1009.3,
      "wind_max_kmh": 39.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.342,
          "p10_m": 2.024,
          "p90_m": 2.736,
          "rain_day_mm": 27.8,
          "rain_cum_mm": 45.5,
          "p_min_hpa": 1009.3,
          "wind_max_kmh": 39.2,
          "wind_dir_deg": 243.0
        },
        "gfs": {
          "pred_m": 1.574,
          "p10_m": 1.282,
          "p90_m": 2.173,
          "rain_day_mm": 9.5,
          "rain_cum_mm": 15.1,
          "p_min_hpa": 1009.3,
          "wind_max_kmh": 43.4,
          "wind_dir_deg": 258.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.949,
        "p10_m": 1.615,
        "p50_m": 1.89,
        "p90_m": 2.345,
        "max_m": 2.63,
        "n_ge_2_5m": 2,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 3.7,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-08",
      "pred_consensus_m": 1.986,
      "pred_p10_m": 1.374,
      "pred_p90_m": 2.873,
      "nwp_spread_m": 0.283,
      "prob_watch_2_5m": 0.2626,
      "prob_high_2_8m": 0.1632,
      "prob_flood_3_0m": 0.1158,
      "fcst_rain_day_mm": 6.5,
      "fcst_rain_cum_mm": 36.8,
      "tide_coeff_est": 70.2,
      "granville_hw_m": 11.38,
      "pressure_min_hpa": 1021.8,
      "wind_max_kmh": 24.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.359,
          "p10_m": 2.223,
          "p90_m": 2.873,
          "rain_day_mm": 9.9,
          "rain_cum_mm": 55.4,
          "p_min_hpa": 1021.8,
          "wind_max_kmh": 24.7,
          "wind_dir_deg": 303.0
        },
        "gfs": {
          "pred_m": 1.672,
          "p10_m": 1.374,
          "p90_m": 2.197,
          "rain_day_mm": 3.1,
          "rain_cum_mm": 18.1,
          "p_min_hpa": 1021.8,
          "wind_max_kmh": 30.0,
          "wind_dir_deg": 271.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.931,
        "p10_m": 1.535,
        "p50_m": 1.928,
        "p90_m": 2.339,
        "max_m": 2.564,
        "n_ge_2_5m": 2,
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
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-09",
      "pred_consensus_m": 1.749,
      "pred_p10_m": 1.294,
      "pred_p90_m": 2.744,
      "nwp_spread_m": 0.316,
      "prob_watch_2_5m": 0.1906,
      "prob_high_2_8m": 0.1172,
      "prob_flood_3_0m": 0.0833,
      "fcst_rain_day_mm": 0.1,
      "fcst_rain_cum_mm": 36.8,
      "tide_coeff_est": 72.5,
      "granville_hw_m": 11.51,
      "pressure_min_hpa": 1026.3,
      "wind_max_kmh": 13.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.166,
          "p10_m": 1.889,
          "p90_m": 2.744,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 55.4,
          "p_min_hpa": 1026.3,
          "wind_max_kmh": 13.7,
          "wind_dir_deg": 326.0
        },
        "gfs": {
          "pred_m": 1.402,
          "p10_m": 1.294,
          "p90_m": 1.902,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 18.2,
          "p_min_hpa": 1026.3,
          "wind_max_kmh": 23.9,
          "wind_dir_deg": 178.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.742,
        "p10_m": 1.393,
        "p50_m": 1.678,
        "p90_m": 2.159,
        "max_m": 2.377,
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
