window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-29 10:16:20",
  "issue_date": "2026-12-29",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.889,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-29 11:00",
        "value": 0.858
      },
      "Q": {
        "time_local": "2026-12-29 11:00",
        "value": 10.4
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-29 11:00",
        "value": 0.695
      },
      "Q": {
        "time_local": "2026-12-29 11:00",
        "value": 1.95
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-29 10:30",
        "value": 0.526
      },
      "Q": {
        "time_local": "2026-12-29 10:30",
        "value": 2.21
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-29 10:40",
        "value": 0.504
      },
      "Q": {
        "time_local": "2026-12-29 10:40",
        "value": 3.88
      }
    },
    "rain_past_7d_mm": 19.8,
    "soil_moisture_7_28": 0.337
  },
  "recent_history": [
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
      "h_max_m": 1.057
    },
    {
      "date": "2026-12-29",
      "h_max_m": 0.889
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-30",
      "pred_consensus_m": 1.274,
      "pred_p10_m": 0.895,
      "pred_p90_m": 1.574,
      "nwp_spread_m": 0.123,
      "prob_watch_2_5m": 0.0002,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 16.9,
      "fcst_rain_cum_mm": 16.9,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1001.9,
      "wind_max_kmh": 47.5,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.396,
          "p10_m": 0.918,
          "p90_m": 1.574,
          "rain_day_mm": 20.8,
          "rain_cum_mm": 20.8,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 47.5,
          "wind_dir_deg": 232.0
        },
        "ecmwf": {
          "pred_m": 1.136,
          "p10_m": 0.895,
          "p90_m": 1.314,
          "rain_day_mm": 12.3,
          "rain_cum_mm": 12.3,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 31.3,
          "wind_dir_deg": 235.0
        },
        "gfs": {
          "pred_m": 1.397,
          "p10_m": 0.917,
          "p90_m": 1.552,
          "rain_day_mm": 17.6,
          "rain_cum_mm": 17.6,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 41.8,
          "wind_dir_deg": 242.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.187,
        "p10_m": 1.033,
        "p50_m": 1.168,
        "p90_m": 1.368,
        "max_m": 1.437,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 11.1,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.671,
      "pred_p10_m": 1.046,
      "pred_p90_m": 2.301,
      "nwp_spread_m": 0.219,
      "prob_watch_2_5m": 0.0364,
      "prob_high_2_8m": 0.0127,
      "prob_flood_3_0m": 0.0065,
      "fcst_rain_day_mm": 20.8,
      "fcst_rain_cum_mm": 37.8,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1000.9,
      "wind_max_kmh": 38.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.011,
          "p10_m": 1.063,
          "p90_m": 2.301,
          "rain_day_mm": 26.2,
          "rain_cum_mm": 47.0,
          "p_min_hpa": 1000.9,
          "wind_max_kmh": 38.7,
          "wind_dir_deg": 280.0
        },
        "ecmwf": {
          "pred_m": 1.496,
          "p10_m": 1.065,
          "p90_m": 1.757,
          "rain_day_mm": 16.4,
          "rain_cum_mm": 28.8,
          "p_min_hpa": 1000.9,
          "wind_max_kmh": 36.3,
          "wind_dir_deg": 270.0
        },
        "gfs": {
          "pred_m": 1.716,
          "p10_m": 1.046,
          "p90_m": 1.923,
          "rain_day_mm": 19.9,
          "rain_cum_mm": 37.6,
          "p_min_hpa": 1000.9,
          "wind_max_kmh": 43.4,
          "wind_dir_deg": 291.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.46,
        "p10_m": 1.332,
        "p50_m": 1.462,
        "p90_m": 1.583,
        "max_m": 1.7,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 12.1,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2027-01-01",
      "pred_consensus_m": 2.131,
      "pred_p10_m": 1.151,
      "pred_p90_m": 2.828,
      "nwp_spread_m": 0.213,
      "prob_watch_2_5m": 0.2687,
      "prob_high_2_8m": 0.1404,
      "prob_flood_3_0m": 0.0873,
      "fcst_rain_day_mm": 25.0,
      "fcst_rain_cum_mm": 62.8,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 989.6,
      "wind_max_kmh": 73.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.347,
          "p10_m": 1.165,
          "p90_m": 2.721,
          "rain_day_mm": 25.7,
          "rain_cum_mm": 72.7,
          "p_min_hpa": 989.6,
          "wind_max_kmh": 73.7,
          "wind_dir_deg": 261.0
        },
        "ecmwf": {
          "pred_m": 1.94,
          "p10_m": 1.151,
          "p90_m": 2.344,
          "rain_day_mm": 19.7,
          "rain_cum_mm": 48.4,
          "p_min_hpa": 989.6,
          "wind_max_kmh": 59.9,
          "wind_dir_deg": 266.0
        },
        "gfs": {
          "pred_m": 2.339,
          "p10_m": 1.157,
          "p90_m": 2.828,
          "rain_day_mm": 29.6,
          "rain_cum_mm": 67.2,
          "p_min_hpa": 989.6,
          "wind_max_kmh": 58.8,
          "wind_dir_deg": 246.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.897,
        "p10_m": 1.657,
        "p50_m": 1.898,
        "p90_m": 2.156,
        "max_m": 2.285,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 2,
        "baro_surge_cm": 23.4,
        "estuary_notes": [
          "Dépression creuse (990 hPa, surcote ~+23 cm)",
          "Vent d'ouest/SO soutenu (74 km/h)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2027-01-02",
      "pred_consensus_m": 2.332,
      "pred_p10_m": 1.108,
      "pred_p90_m": 2.882,
      "nwp_spread_m": 0.233,
      "prob_watch_2_5m": 0.4099,
      "prob_high_2_8m": 0.2663,
      "prob_flood_3_0m": 0.1906,
      "fcst_rain_day_mm": 11.4,
      "fcst_rain_cum_mm": 69.2,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 1000.5,
      "wind_max_kmh": 16.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.113,
          "p10_m": 1.108,
          "p90_m": 2.574,
          "rain_day_mm": 3.0,
          "rain_cum_mm": 51.4,
          "p_min_hpa": 1000.5,
          "wind_max_kmh": 16.7,
          "wind_dir_deg": 300.0
        },
        "gfs": {
          "pred_m": 2.655,
          "p10_m": 1.133,
          "p90_m": 2.882,
          "rain_day_mm": 19.9,
          "rain_cum_mm": 87.1,
          "p_min_hpa": 1000.5,
          "wind_max_kmh": 41.6,
          "wind_dir_deg": 286.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.176,
        "p10_m": 1.818,
        "p50_m": 2.227,
        "p90_m": 2.487,
        "max_m": 2.65,
        "n_ge_2_5m": 5,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 12.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2027-01-03",
      "pred_consensus_m": 2.029,
      "pred_p10_m": 1.047,
      "pred_p90_m": 2.824,
      "nwp_spread_m": 0.367,
      "prob_watch_2_5m": 0.2614,
      "prob_high_2_8m": 0.1546,
      "prob_flood_3_0m": 0.1057,
      "fcst_rain_day_mm": 1.0,
      "fcst_rain_cum_mm": 70.2,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 1006.3,
      "wind_max_kmh": 21.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.671,
          "p10_m": 1.047,
          "p90_m": 1.88,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 51.5,
          "p_min_hpa": 1006.3,
          "wind_max_kmh": 21.8,
          "wind_dir_deg": 348.0
        },
        "gfs": {
          "pred_m": 2.534,
          "p10_m": 1.174,
          "p90_m": 2.824,
          "rain_day_mm": 1.8,
          "rain_cum_mm": 89.0,
          "p_min_hpa": 1006.3,
          "wind_max_kmh": 39.2,
          "wind_dir_deg": 343.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.93,
        "p10_m": 1.56,
        "p50_m": 1.883,
        "p90_m": 2.419,
        "max_m": 2.64,
        "n_ge_2_5m": 2,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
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
      "target_date": "2027-01-04",
      "pred_consensus_m": 1.815,
      "pred_p10_m": 1.064,
      "pred_p90_m": 2.64,
      "nwp_spread_m": 0.294,
      "prob_watch_2_5m": 0.1884,
      "prob_high_2_8m": 0.1095,
      "prob_flood_3_0m": 0.0749,
      "fcst_rain_day_mm": 4.7,
      "fcst_rain_cum_mm": 75.0,
      "tide_coeff_est": 54.7,
      "granville_hw_m": 10.51,
      "pressure_min_hpa": 1004.8,
      "wind_max_kmh": 36.6,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.508,
          "p10_m": 1.064,
          "p90_m": 1.631,
          "rain_day_mm": 0.9,
          "rain_cum_mm": 52.4,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 36.6,
          "wind_dir_deg": 167.0
        },
        "gfs": {
          "pred_m": 2.211,
          "p10_m": 1.181,
          "p90_m": 2.64,
          "rain_day_mm": 8.5,
          "rain_cum_mm": 97.5,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 50.9,
          "wind_dir_deg": 184.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.776,
        "p10_m": 1.457,
        "p50_m": 1.727,
        "p90_m": 2.131,
        "max_m": 2.428,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "YELLOW",
        "alert_label": "JAUNE — VIGILANCE CRUE (à surveiller)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 8.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-05",
      "pred_consensus_m": 1.905,
      "pred_p10_m": 1.177,
      "pred_p90_m": 2.355,
      "nwp_spread_m": 0.201,
      "prob_watch_2_5m": 0.2503,
      "prob_high_2_8m": 0.1613,
      "prob_flood_3_0m": 0.1178,
      "fcst_rain_day_mm": 9.4,
      "fcst_rain_cum_mm": 84.3,
      "tide_coeff_est": 59.0,
      "granville_hw_m": 10.75,
      "pressure_min_hpa": 1008.5,
      "wind_max_kmh": 38.6,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.679,
          "p10_m": 1.177,
          "p90_m": 1.937,
          "rain_day_mm": 12.4,
          "rain_cum_mm": 64.8,
          "p_min_hpa": 1008.5,
          "wind_max_kmh": 38.6,
          "wind_dir_deg": 274.0
        },
        "gfs": {
          "pred_m": 2.167,
          "p10_m": 1.298,
          "p90_m": 2.355,
          "rain_day_mm": 6.4,
          "rain_cum_mm": 103.9,
          "p_min_hpa": 1008.5,
          "wind_max_kmh": 59.3,
          "wind_dir_deg": 295.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.847,
        "p10_m": 1.533,
        "p50_m": 1.868,
        "p90_m": 2.212,
        "max_m": 2.48,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 4.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
