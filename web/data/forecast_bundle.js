window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-27 14:02:40",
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
        "time_local": "2026-12-27 13:00",
        "value": 0.916
      },
      "Q": {
        "time_local": "2026-12-27 13:00",
        "value": 11.5
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-27 14:30",
        "value": 0.818
      },
      "Q": {
        "time_local": "2026-12-27 14:30",
        "value": 2.59
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-27 12:40",
        "value": 0.57
      },
      "Q": {
        "time_local": "2026-12-27 12:40",
        "value": 2.53
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-27 12:10",
        "value": 0.516
      },
      "Q": {
        "time_local": "2026-12-27 12:10",
        "value": 4.15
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
      "h_max_m": 0.929
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-28",
      "pred_consensus_m": 0.981,
      "pred_p10_m": 0.905,
      "pred_p90_m": 1.042,
      "nwp_spread_m": 0.007,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 1.2,
      "fcst_rain_cum_mm": 1.2,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1025.0,
      "wind_max_kmh": 29.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.985,
          "p10_m": 0.905,
          "p90_m": 1.027,
          "rain_day_mm": 1.1,
          "rain_cum_mm": 1.1,
          "p_min_hpa": 1025.0,
          "wind_max_kmh": 29.2,
          "wind_dir_deg": 292.0
        },
        "ecmwf": {
          "pred_m": 0.988,
          "p10_m": 0.907,
          "p90_m": 1.018,
          "rain_day_mm": 1.8,
          "rain_cum_mm": 1.8,
          "p_min_hpa": 1025.0,
          "wind_max_kmh": 25.2,
          "wind_dir_deg": 291.0
        },
        "gfs": {
          "pred_m": 0.969,
          "p10_m": 0.907,
          "p90_m": 1.042,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 0.7,
          "p_min_hpa": 1025.0,
          "wind_max_kmh": 27.6,
          "wind_dir_deg": 298.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.983,
        "p10_m": 0.972,
        "p50_m": 0.982,
        "p90_m": 0.99,
        "max_m": 1.008,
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
      "pred_consensus_m": 0.942,
      "pred_p10_m": 0.84,
      "pred_p90_m": 0.964,
      "nwp_spread_m": 0.014,
      "prob_watch_2_5m": 0.0001,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 1.3,
      "fcst_rain_cum_mm": 2.5,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1019.4,
      "wind_max_kmh": 32.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.953,
          "p10_m": 0.847,
          "p90_m": 0.953,
          "rain_day_mm": 1.7,
          "rain_cum_mm": 2.8,
          "p_min_hpa": 1019.4,
          "wind_max_kmh": 32.0,
          "wind_dir_deg": 233.0
        },
        "ecmwf": {
          "pred_m": 0.95,
          "p10_m": 0.851,
          "p90_m": 0.962,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 3.3,
          "p_min_hpa": 1019.4,
          "wind_max_kmh": 29.8,
          "wind_dir_deg": 251.0
        },
        "gfs": {
          "pred_m": 0.918,
          "p10_m": 0.84,
          "p90_m": 0.925,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 1.4,
          "p_min_hpa": 1019.4,
          "wind_max_kmh": 30.4,
          "wind_dir_deg": 239.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.949,
        "p10_m": 0.929,
        "p50_m": 0.948,
        "p90_m": 0.964,
        "max_m": 1.042,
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
      "pred_consensus_m": 1.208,
      "pred_p10_m": 0.884,
      "pred_p90_m": 1.382,
      "nwp_spread_m": 0.089,
      "prob_watch_2_5m": 0.0033,
      "prob_high_2_8m": 0.0012,
      "prob_flood_3_0m": 0.0007,
      "fcst_rain_day_mm": 14.1,
      "fcst_rain_cum_mm": 16.7,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1007.5,
      "wind_max_kmh": 38.9,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.137,
          "p10_m": 0.884,
          "p90_m": 1.216,
          "rain_day_mm": 12.1,
          "rain_cum_mm": 14.9,
          "p_min_hpa": 1007.5,
          "wind_max_kmh": 38.9,
          "wind_dir_deg": 232.0
        },
        "ecmwf": {
          "pred_m": 1.26,
          "p10_m": 0.888,
          "p90_m": 1.346,
          "rain_day_mm": 13.5,
          "rain_cum_mm": 16.8,
          "p_min_hpa": 1007.5,
          "wind_max_kmh": 34.5,
          "wind_dir_deg": 241.0
        },
        "gfs": {
          "pred_m": 1.327,
          "p10_m": 0.9,
          "p90_m": 1.382,
          "rain_day_mm": 16.8,
          "rain_cum_mm": 18.3,
          "p_min_hpa": 1007.5,
          "wind_max_kmh": 41.3,
          "wind_dir_deg": 242.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.131,
        "p10_m": 1.012,
        "p50_m": 1.108,
        "p90_m": 1.307,
        "max_m": 1.409,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 5.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.655,
      "pred_p10_m": 1.029,
      "pred_p90_m": 2.185,
      "nwp_spread_m": 0.128,
      "prob_watch_2_5m": 0.0777,
      "prob_high_2_8m": 0.035,
      "prob_flood_3_0m": 0.0207,
      "fcst_rain_day_mm": 16.6,
      "fcst_rain_cum_mm": 34.0,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1004.9,
      "wind_max_kmh": 35.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.628,
          "p10_m": 1.029,
          "p90_m": 1.878,
          "rain_day_mm": 13.8,
          "rain_cum_mm": 30.6,
          "p_min_hpa": 1004.9,
          "wind_max_kmh": 35.1,
          "wind_dir_deg": 263.0
        },
        "gfs": {
          "pred_m": 1.824,
          "p10_m": 1.129,
          "p90_m": 2.185,
          "rain_day_mm": 19.3,
          "rain_cum_mm": 37.5,
          "p_min_hpa": 1004.9,
          "wind_max_kmh": 38.9,
          "wind_dir_deg": 287.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.507,
        "p10_m": 1.327,
        "p50_m": 1.513,
        "p90_m": 1.664,
        "max_m": 1.842,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 8.1,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2027-01-01",
      "pred_consensus_m": 1.873,
      "pred_p10_m": 1.153,
      "pred_p90_m": 2.391,
      "nwp_spread_m": 0.129,
      "prob_watch_2_5m": 0.1862,
      "prob_high_2_8m": 0.1021,
      "prob_flood_3_0m": 0.067,
      "fcst_rain_day_mm": 14.7,
      "fcst_rain_cum_mm": 48.8,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 995.4,
      "wind_max_kmh": 24.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.855,
          "p10_m": 1.153,
          "p90_m": 2.223,
          "rain_day_mm": 15.7,
          "rain_cum_mm": 46.3,
          "p_min_hpa": 995.4,
          "wind_max_kmh": 24.8,
          "wind_dir_deg": 271.0
        },
        "gfs": {
          "pred_m": 2.039,
          "p10_m": 1.154,
          "p90_m": 2.391,
          "rain_day_mm": 13.7,
          "rain_cum_mm": 51.2,
          "p_min_hpa": 995.4,
          "wind_max_kmh": 36.7,
          "wind_dir_deg": 302.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.735,
        "p10_m": 1.345,
        "p50_m": 1.724,
        "p90_m": 2.179,
        "max_m": 2.422,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "YELLOW",
        "alert_label": "JAUNE — VIGILANCE CRUE (à surveiller)",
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
      "pred_consensus_m": 1.918,
      "pred_p10_m": 1.073,
      "pred_p90_m": 2.873,
      "nwp_spread_m": 0.322,
      "prob_watch_2_5m": 0.2318,
      "prob_high_2_8m": 0.1402,
      "prob_flood_3_0m": 0.098,
      "fcst_rain_day_mm": 10.3,
      "fcst_rain_cum_mm": 59.1,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 986.3,
      "wind_max_kmh": 14.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.717,
          "p10_m": 1.073,
          "p90_m": 2.076,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 46.5,
          "p_min_hpa": 986.3,
          "wind_max_kmh": 14.4,
          "wind_dir_deg": 342.0
        },
        "gfs": {
          "pred_m": 2.373,
          "p10_m": 1.28,
          "p90_m": 2.873,
          "rain_day_mm": 20.5,
          "rain_cum_mm": 71.7,
          "p_min_hpa": 986.3,
          "wind_max_kmh": 37.5,
          "wind_dir_deg": 265.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.745,
        "p10_m": 1.312,
        "p50_m": 1.664,
        "p90_m": 2.257,
        "max_m": 2.453,
        "n_ge_2_5m": 0,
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
      "pred_consensus_m": 1.922,
      "pred_p10_m": 1.107,
      "pred_p90_m": 2.941,
      "nwp_spread_m": 0.486,
      "prob_watch_2_5m": 0.2572,
      "prob_high_2_8m": 0.1667,
      "prob_flood_3_0m": 0.122,
      "fcst_rain_day_mm": 8.0,
      "fcst_rain_cum_mm": 67.1,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 986.7,
      "wind_max_kmh": 17.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.507,
          "p10_m": 1.107,
          "p90_m": 1.744,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 46.7,
          "p_min_hpa": 986.7,
          "wind_max_kmh": 17.1,
          "wind_dir_deg": 13.0
        },
        "gfs": {
          "pred_m": 2.603,
          "p10_m": 1.369,
          "p90_m": 2.941,
          "rain_day_mm": 15.7,
          "rain_cum_mm": 87.4,
          "p_min_hpa": 986.7,
          "wind_max_kmh": 40.8,
          "wind_dir_deg": 248.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.71,
        "p10_m": 1.316,
        "p50_m": 1.655,
        "p90_m": 2.163,
        "max_m": 2.313,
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
