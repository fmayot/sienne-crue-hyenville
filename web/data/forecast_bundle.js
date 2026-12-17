window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-17 14:15:36",
  "issue_date": "2026-12-17",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.779,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-17 14:30",
        "value": 0.774
      },
      "Q": {
        "time_local": "2026-12-17 14:30",
        "value": 8.84
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-17 15:00",
        "value": 0.644
      },
      "Q": {
        "time_local": "2026-12-17 15:00",
        "value": 1.68
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-17 14:40",
        "value": 0.477
      },
      "Q": {
        "time_local": "2026-12-17 14:40",
        "value": 1.85
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-17 14:40",
        "value": 0.439
      },
      "Q": {
        "time_local": "2026-12-17 14:40",
        "value": 2.47
      }
    },
    "rain_past_7d_mm": 22.1,
    "soil_moisture_7_28": 0.34
  },
  "recent_history": [
    {
      "date": "2026-12-06",
      "h_max_m": 0.758
    },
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
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-18",
      "pred_consensus_m": 0.837,
      "pred_p10_m": 0.748,
      "pred_p90_m": 0.949,
      "nwp_spread_m": 0.018,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 5.9,
      "fcst_rain_cum_mm": 5.9,
      "tide_coeff_est": 48.2,
      "granville_hw_m": 10.15,
      "pressure_min_hpa": 991.5,
      "wind_max_kmh": 39.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.868,
          "p10_m": 0.76,
          "p90_m": 0.949,
          "rain_day_mm": 8.2,
          "rain_cum_mm": 8.2,
          "p_min_hpa": 991.5,
          "wind_max_kmh": 39.7,
          "wind_dir_deg": 192.0
        },
        "ecmwf": {
          "pred_m": 0.829,
          "p10_m": 0.756,
          "p90_m": 0.866,
          "rain_day_mm": 4.4,
          "rain_cum_mm": 4.4,
          "p_min_hpa": 991.5,
          "wind_max_kmh": 34.1,
          "wind_dir_deg": 194.0
        },
        "gfs": {
          "pred_m": 0.822,
          "p10_m": 0.748,
          "p90_m": 0.873,
          "rain_day_mm": 5.0,
          "rain_cum_mm": 5.0,
          "p_min_hpa": 991.5,
          "wind_max_kmh": 43.8,
          "wind_dir_deg": 199.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.84,
        "p10_m": 0.803,
        "p50_m": 0.83,
        "p90_m": 0.936,
        "max_m": 1.002,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 21.5,
        "estuary_notes": [
          "Dépression creuse (992 hPa, surcote ~+22 cm)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-19",
      "pred_consensus_m": 1.14,
      "pred_p10_m": 0.783,
      "pred_p90_m": 1.581,
      "nwp_spread_m": 0.123,
      "prob_watch_2_5m": 0.0006,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 13.4,
      "fcst_rain_cum_mm": 19.2,
      "tide_coeff_est": 51.4,
      "granville_hw_m": 10.33,
      "pressure_min_hpa": 978.5,
      "wind_max_kmh": 48.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.353,
          "p10_m": 0.925,
          "p90_m": 1.581,
          "rain_day_mm": 18.3,
          "rain_cum_mm": 26.5,
          "p_min_hpa": 978.5,
          "wind_max_kmh": 48.2,
          "wind_dir_deg": 191.0
        },
        "ecmwf": {
          "pred_m": 1.064,
          "p10_m": 0.794,
          "p90_m": 1.103,
          "rain_day_mm": 11.3,
          "rain_cum_mm": 15.6,
          "p_min_hpa": 978.5,
          "wind_max_kmh": 41.1,
          "wind_dir_deg": 191.0
        },
        "gfs": {
          "pred_m": 1.071,
          "p10_m": 0.783,
          "p90_m": 1.163,
          "rain_day_mm": 10.5,
          "rain_cum_mm": 15.6,
          "p_min_hpa": 978.5,
          "wind_max_kmh": 55.4,
          "wind_dir_deg": 195.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.087,
        "p10_m": 0.975,
        "p50_m": 1.072,
        "p90_m": 1.231,
        "max_m": 1.293,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 34.5,
        "estuary_notes": [
          "Dépression creuse (978 hPa, surcote ~+34 cm)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-20",
      "pred_consensus_m": 1.306,
      "pred_p10_m": 0.848,
      "pred_p90_m": 1.619,
      "nwp_spread_m": 0.1,
      "prob_watch_2_5m": 0.0063,
      "prob_high_2_8m": 0.0023,
      "prob_flood_3_0m": 0.0012,
      "fcst_rain_day_mm": 3.7,
      "fcst_rain_cum_mm": 23.0,
      "tide_coeff_est": 58.5,
      "granville_hw_m": 10.73,
      "pressure_min_hpa": 982.3,
      "wind_max_kmh": 43.8,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.465,
          "p10_m": 0.963,
          "p90_m": 1.619,
          "rain_day_mm": 2.6,
          "rain_cum_mm": 29.1,
          "p_min_hpa": 982.3,
          "wind_max_kmh": 43.8,
          "wind_dir_deg": 313.0
        },
        "ecmwf": {
          "pred_m": 1.227,
          "p10_m": 0.854,
          "p90_m": 1.312,
          "rain_day_mm": 4.1,
          "rain_cum_mm": 19.7,
          "p_min_hpa": 982.3,
          "wind_max_kmh": 29.2,
          "wind_dir_deg": 314.0
        },
        "gfs": {
          "pred_m": 1.318,
          "p10_m": 0.848,
          "p90_m": 1.387,
          "rain_day_mm": 4.5,
          "rain_cum_mm": 20.1,
          "p_min_hpa": 982.3,
          "wind_max_kmh": 34.5,
          "wind_dir_deg": 336.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.238,
        "p10_m": 1.083,
        "p50_m": 1.216,
        "p90_m": 1.392,
        "max_m": 1.605,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 30.7,
        "estuary_notes": [
          "Dépression creuse (982 hPa, surcote ~+31 cm)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-21",
      "pred_consensus_m": 1.339,
      "pred_p10_m": 0.853,
      "pred_p90_m": 1.573,
      "nwp_spread_m": 0.088,
      "prob_watch_2_5m": 0.0203,
      "prob_high_2_8m": 0.0085,
      "prob_flood_3_0m": 0.0049,
      "fcst_rain_day_mm": 10.7,
      "fcst_rain_cum_mm": 30.6,
      "tide_coeff_est": 68.0,
      "granville_hw_m": 11.26,
      "pressure_min_hpa": 1005.8,
      "wind_max_kmh": 36.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.29,
          "p10_m": 0.853,
          "p90_m": 1.411,
          "rain_day_mm": 8.4,
          "rain_cum_mm": 28.1,
          "p_min_hpa": 1005.8,
          "wind_max_kmh": 36.7,
          "wind_dir_deg": 290.0
        },
        "gfs": {
          "pred_m": 1.463,
          "p10_m": 0.885,
          "p90_m": 1.573,
          "rain_day_mm": 13.0,
          "rain_cum_mm": 33.1,
          "p_min_hpa": 1005.8,
          "wind_max_kmh": 36.1,
          "wind_dir_deg": 261.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.302,
        "p10_m": 1.102,
        "p50_m": 1.265,
        "p90_m": 1.569,
        "max_m": 1.986,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 7.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-22",
      "pred_consensus_m": 1.354,
      "pred_p10_m": 0.865,
      "pred_p90_m": 1.759,
      "nwp_spread_m": 0.103,
      "prob_watch_2_5m": 0.0362,
      "prob_high_2_8m": 0.0167,
      "prob_flood_3_0m": 0.0102,
      "fcst_rain_day_mm": 3.5,
      "fcst_rain_cum_mm": 34.1,
      "tide_coeff_est": 78.3,
      "granville_hw_m": 11.83,
      "pressure_min_hpa": 1006.5,
      "wind_max_kmh": 27.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.248,
          "p10_m": 0.865,
          "p90_m": 1.511,
          "rain_day_mm": 2.6,
          "rain_cum_mm": 30.7,
          "p_min_hpa": 1006.5,
          "wind_max_kmh": 27.8,
          "wind_dir_deg": 323.0
        },
        "gfs": {
          "pred_m": 1.493,
          "p10_m": 0.9,
          "p90_m": 1.759,
          "rain_day_mm": 4.4,
          "rain_cum_mm": 37.5,
          "p_min_hpa": 1006.5,
          "wind_max_kmh": 41.0,
          "wind_dir_deg": 328.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.38,
        "p10_m": 1.128,
        "p50_m": 1.322,
        "p90_m": 1.695,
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
        "baro_surge_cm": 6.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.298,
      "pred_p10_m": 0.849,
      "pred_p90_m": 1.613,
      "nwp_spread_m": 0.101,
      "prob_watch_2_5m": 0.0471,
      "prob_high_2_8m": 0.0238,
      "prob_flood_3_0m": 0.0153,
      "fcst_rain_day_mm": 1.6,
      "fcst_rain_cum_mm": 35.7,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1022.5,
      "wind_max_kmh": 24.3,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.162,
          "p10_m": 0.849,
          "p90_m": 1.426,
          "rain_day_mm": 3.3,
          "rain_cum_mm": 33.9,
          "p_min_hpa": 1022.5,
          "wind_max_kmh": 24.3,
          "wind_dir_deg": 261.0
        },
        "gfs": {
          "pred_m": 1.405,
          "p10_m": 0.864,
          "p90_m": 1.613,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 37.5,
          "p_min_hpa": 1022.5,
          "wind_max_kmh": 16.6,
          "wind_dir_deg": 5.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.326,
        "p10_m": 1.082,
        "p50_m": 1.327,
        "p90_m": 1.572,
        "max_m": 1.991,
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
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2026-12-24",
      "pred_consensus_m": 1.164,
      "pred_p10_m": 0.809,
      "pred_p90_m": 1.425,
      "nwp_spread_m": 0.031,
      "prob_watch_2_5m": 0.0503,
      "prob_high_2_8m": 0.0276,
      "prob_flood_3_0m": 0.0187,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 35.7,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1029.1,
      "wind_max_kmh": 20.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.127,
          "p10_m": 0.809,
          "p90_m": 1.221,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 33.9,
          "p_min_hpa": 1029.1,
          "wind_max_kmh": 20.1,
          "wind_dir_deg": 240.0
        },
        "gfs": {
          "pred_m": 1.202,
          "p10_m": 0.822,
          "p90_m": 1.258,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 37.5,
          "p_min_hpa": 1029.1,
          "wind_max_kmh": 10.1,
          "wind_dir_deg": 67.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.183,
        "p10_m": 0.933,
        "p50_m": 1.162,
        "p90_m": 1.425,
        "max_m": 1.756,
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
    }
  ]
};
