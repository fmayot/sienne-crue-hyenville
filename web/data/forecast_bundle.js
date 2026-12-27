window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-27 09:59:53",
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
        "time_local": "2026-12-27 08:20",
        "value": 0.913
      },
      "Q": {
        "time_local": "2026-12-27 08:20",
        "value": 11.5
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-27 10:30",
        "value": 0.706
      },
      "Q": {
        "time_local": "2026-12-27 10:30",
        "value": 2.0
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-27 08:20",
        "value": 0.554
      },
      "Q": {
        "time_local": "2026-12-27 08:20",
        "value": 2.42
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-27 08:40",
        "value": 0.5
      },
      "Q": {
        "time_local": "2026-12-27 08:40",
        "value": 3.8
      }
    },
    "rain_past_7d_mm": 30.5,
    "soil_moisture_7_28": 0.343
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
      "pred_consensus_m": 0.933,
      "pred_p10_m": 0.896,
      "pred_p90_m": 0.952,
      "nwp_spread_m": 0.01,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 1.0,
      "fcst_rain_cum_mm": 1.0,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1025.5,
      "wind_max_kmh": 28.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.93,
          "p10_m": 0.896,
          "p90_m": 0.941,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 0.5,
          "p_min_hpa": 1025.5,
          "wind_max_kmh": 28.1,
          "wind_dir_deg": 291.0
        },
        "ecmwf": {
          "pred_m": 0.943,
          "p10_m": 0.896,
          "p90_m": 0.947,
          "rain_day_mm": 1.7,
          "rain_cum_mm": 1.7,
          "p_min_hpa": 1025.5,
          "wind_max_kmh": 25.0,
          "wind_dir_deg": 292.0
        },
        "gfs": {
          "pred_m": 0.918,
          "p10_m": 0.896,
          "p90_m": 0.923,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 0.7,
          "p_min_hpa": 1025.5,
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
        "max_m": 0.959,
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
      "pred_consensus_m": 0.909,
      "pred_p10_m": 0.836,
      "pred_p90_m": 0.966,
      "nwp_spread_m": 0.022,
      "prob_watch_2_5m": 0.0001,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 1.5,
      "fcst_rain_cum_mm": 2.4,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1018.5,
      "wind_max_kmh": 34.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.896,
          "p10_m": 0.836,
          "p90_m": 0.896,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 0.8,
          "p_min_hpa": 1018.5,
          "wind_max_kmh": 34.1,
          "wind_dir_deg": 233.0
        },
        "ecmwf": {
          "pred_m": 0.942,
          "p10_m": 0.849,
          "p90_m": 0.966,
          "rain_day_mm": 3.3,
          "rain_cum_mm": 5.0,
          "p_min_hpa": 1018.5,
          "wind_max_kmh": 29.0,
          "wind_dir_deg": 253.0
        },
        "gfs": {
          "pred_m": 0.883,
          "p10_m": 0.836,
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
        "mean_m": 0.915,
        "p10_m": 0.89,
        "p50_m": 0.913,
        "p90_m": 0.944,
        "max_m": 0.962,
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
      "pred_consensus_m": 1.156,
      "pred_p10_m": 0.852,
      "pred_p90_m": 1.356,
      "nwp_spread_m": 0.081,
      "prob_watch_2_5m": 0.0023,
      "prob_high_2_8m": 0.0008,
      "prob_flood_3_0m": 0.0005,
      "fcst_rain_day_mm": 11.9,
      "fcst_rain_cum_mm": 14.3,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1005.5,
      "wind_max_kmh": 39.9,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.065,
          "p10_m": 0.869,
          "p90_m": 1.091,
          "rain_day_mm": 12.3,
          "rain_cum_mm": 13.2,
          "p_min_hpa": 1005.5,
          "wind_max_kmh": 39.9,
          "wind_dir_deg": 232.0
        },
        "ecmwf": {
          "pred_m": 1.268,
          "p10_m": 0.881,
          "p90_m": 1.315,
          "rain_day_mm": 12.7,
          "rain_cum_mm": 17.7,
          "p_min_hpa": 1005.5,
          "wind_max_kmh": 33.7,
          "wind_dir_deg": 238.0
        },
        "gfs": {
          "pred_m": 1.094,
          "p10_m": 0.852,
          "p90_m": 1.094,
          "rain_day_mm": 10.6,
          "rain_cum_mm": 11.9,
          "p_min_hpa": 1005.5,
          "wind_max_kmh": 39.8,
          "wind_dir_deg": 237.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.179,
        "p10_m": 0.995,
        "p50_m": 1.198,
        "p90_m": 1.356,
        "max_m": 1.457,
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
      "pred_consensus_m": 1.611,
      "pred_p10_m": 0.989,
      "pred_p90_m": 2.154,
      "nwp_spread_m": 0.115,
      "prob_watch_2_5m": 0.0658,
      "prob_high_2_8m": 0.0291,
      "prob_flood_3_0m": 0.0172,
      "fcst_rain_day_mm": 18.8,
      "fcst_rain_cum_mm": 33.6,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1001.5,
      "wind_max_kmh": 35.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.757,
          "p10_m": 1.127,
          "p90_m": 2.154,
          "rain_day_mm": 20.6,
          "rain_cum_mm": 38.3,
          "p_min_hpa": 1001.5,
          "wind_max_kmh": 35.2,
          "wind_dir_deg": 263.0
        },
        "gfs": {
          "pred_m": 1.601,
          "p10_m": 0.989,
          "p90_m": 1.832,
          "rain_day_mm": 17.0,
          "rain_cum_mm": 28.9,
          "p_min_hpa": 1001.5,
          "wind_max_kmh": 42.5,
          "wind_dir_deg": 273.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.475,
        "p10_m": 1.255,
        "p50_m": 1.476,
        "p90_m": 1.786,
        "max_m": 1.994,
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
      "pred_consensus_m": 1.739,
      "pred_p10_m": 1.087,
      "pred_p90_m": 2.344,
      "nwp_spread_m": 0.189,
      "prob_watch_2_5m": 0.1315,
      "prob_high_2_8m": 0.068,
      "prob_flood_3_0m": 0.0433,
      "fcst_rain_day_mm": 12.9,
      "fcst_rain_cum_mm": 46.6,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 995.4,
      "wind_max_kmh": 26.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.965,
          "p10_m": 1.149,
          "p90_m": 2.344,
          "rain_day_mm": 14.1,
          "rain_cum_mm": 52.4,
          "p_min_hpa": 995.4,
          "wind_max_kmh": 26.8,
          "wind_dir_deg": 277.0
        },
        "gfs": {
          "pred_m": 1.751,
          "p10_m": 1.087,
          "p90_m": 2.069,
          "rain_day_mm": 11.8,
          "rain_cum_mm": 40.8,
          "p_min_hpa": 995.4,
          "wind_max_kmh": 32.7,
          "wind_dir_deg": 294.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.581,
        "p10_m": 1.258,
        "p50_m": 1.502,
        "p90_m": 1.981,
        "max_m": 2.517,
        "n_ge_2_5m": 1,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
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
      "pred_consensus_m": 1.791,
      "pred_p10_m": 1.171,
      "pred_p90_m": 2.422,
      "nwp_spread_m": 0.186,
      "prob_watch_2_5m": 0.1786,
      "prob_high_2_8m": 0.1029,
      "prob_flood_3_0m": 0.07,
      "fcst_rain_day_mm": 7.4,
      "fcst_rain_cum_mm": 54.0,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 986.3,
      "wind_max_kmh": 14.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.9,
          "p10_m": 1.187,
          "p90_m": 2.385,
          "rain_day_mm": 1.8,
          "rain_cum_mm": 54.2,
          "p_min_hpa": 986.3,
          "wind_max_kmh": 14.2,
          "wind_dir_deg": 329.0
        },
        "gfs": {
          "pred_m": 1.943,
          "p10_m": 1.171,
          "p90_m": 2.422,
          "rain_day_mm": 12.9,
          "rain_cum_mm": 53.7,
          "p_min_hpa": 986.3,
          "wind_max_kmh": 35.9,
          "wind_dir_deg": 241.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.667,
        "p10_m": 1.289,
        "p50_m": 1.529,
        "p90_m": 2.161,
        "max_m": 2.501,
        "n_ge_2_5m": 1,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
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
      "pred_consensus_m": 1.777,
      "pred_p10_m": 1.16,
      "pred_p90_m": 2.304,
      "nwp_spread_m": 0.143,
      "prob_watch_2_5m": 0.201,
      "prob_high_2_8m": 0.1246,
      "prob_flood_3_0m": 0.089,
      "fcst_rain_day_mm": 1.6,
      "fcst_rain_cum_mm": 55.5,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 986.7,
      "wind_max_kmh": 17.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.667,
          "p10_m": 1.16,
          "p90_m": 1.885,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 54.4,
          "p_min_hpa": 986.7,
          "wind_max_kmh": 17.1,
          "wind_dir_deg": 13.0
        },
        "gfs": {
          "pred_m": 1.98,
          "p10_m": 1.197,
          "p90_m": 2.304,
          "rain_day_mm": 2.9,
          "rain_cum_mm": 56.6,
          "p_min_hpa": 986.7,
          "wind_max_kmh": 33.1,
          "wind_dir_deg": 264.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.687,
        "p10_m": 1.255,
        "p50_m": 1.685,
        "p90_m": 2.067,
        "max_m": 2.269,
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
