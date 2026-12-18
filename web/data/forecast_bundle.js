window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-18 06:02:07",
  "issue_date": "2026-12-18",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.745,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-18 04:30",
        "value": 0.734
      },
      "Q": {
        "time_local": "2026-12-18 04:30",
        "value": 8.08
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-18 06:30",
        "value": 0.61
      },
      "Q": {
        "time_local": "2026-12-18 06:30",
        "value": 1.5
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-18 05:00",
        "value": 0.453
      },
      "Q": {
        "time_local": "2026-12-18 05:00",
        "value": 1.68
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-18 04:40",
        "value": 0.432
      },
      "Q": {
        "time_local": "2026-12-18 04:40",
        "value": 2.33
      }
    },
    "rain_past_7d_mm": 24.9,
    "soil_moisture_7_28": 0.348
  },
  "recent_history": [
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
    },
    {
      "date": "2026-12-18",
      "h_max_m": 0.745
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-19",
      "pred_consensus_m": 1.005,
      "pred_p10_m": 0.73,
      "pred_p90_m": 1.283,
      "nwp_spread_m": 0.131,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 13.3,
      "fcst_rain_cum_mm": 13.3,
      "tide_coeff_est": 51.4,
      "granville_hw_m": 10.33,
      "pressure_min_hpa": 976.1,
      "wind_max_kmh": 45.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.166,
          "p10_m": 0.773,
          "p90_m": 1.283,
          "rain_day_mm": 18.0,
          "rain_cum_mm": 18.0,
          "p_min_hpa": 976.1,
          "wind_max_kmh": 45.2,
          "wind_dir_deg": 192.0
        },
        "ecmwf": {
          "pred_m": 0.825,
          "p10_m": 0.73,
          "p90_m": 0.846,
          "rain_day_mm": 7.4,
          "rain_cum_mm": 7.4,
          "p_min_hpa": 976.1,
          "wind_max_kmh": 40.3,
          "wind_dir_deg": 188.0
        },
        "gfs": {
          "pred_m": 1.084,
          "p10_m": 0.767,
          "p90_m": 1.169,
          "rain_day_mm": 14.5,
          "rain_cum_mm": 14.5,
          "p_min_hpa": 976.1,
          "wind_max_kmh": 60.5,
          "wind_dir_deg": 202.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.935,
        "p10_m": 0.839,
        "p50_m": 0.944,
        "p90_m": 0.996,
        "max_m": 1.115,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 36.9,
        "estuary_notes": [
          "Dépression creuse (976 hPa, surcote ~+37 cm)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-20",
      "pred_consensus_m": 1.155,
      "pred_p10_m": 0.759,
      "pred_p90_m": 1.39,
      "nwp_spread_m": 0.144,
      "prob_watch_2_5m": 0.0006,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 4.6,
      "fcst_rain_cum_mm": 17.9,
      "tide_coeff_est": 58.5,
      "granville_hw_m": 10.73,
      "pressure_min_hpa": 979.6,
      "wind_max_kmh": 40.3,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.296,
          "p10_m": 0.881,
          "p90_m": 1.39,
          "rain_day_mm": 2.9,
          "rain_cum_mm": 21.0,
          "p_min_hpa": 979.6,
          "wind_max_kmh": 40.3,
          "wind_dir_deg": 315.0
        },
        "ecmwf": {
          "pred_m": 0.971,
          "p10_m": 0.759,
          "p90_m": 1.014,
          "rain_day_mm": 5.4,
          "rain_cum_mm": 12.7,
          "p_min_hpa": 979.6,
          "wind_max_kmh": 31.6,
          "wind_dir_deg": 307.0
        },
        "gfs": {
          "pred_m": 1.297,
          "p10_m": 0.805,
          "p90_m": 1.297,
          "rain_day_mm": 5.4,
          "rain_cum_mm": 20.0,
          "p_min_hpa": 979.6,
          "wind_max_kmh": 42.5,
          "wind_dir_deg": 320.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.086,
        "p10_m": 0.964,
        "p50_m": 1.058,
        "p90_m": 1.224,
        "max_m": 1.407,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 33.4,
        "estuary_notes": [
          "Dépression creuse (980 hPa, surcote ~+33 cm)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-21",
      "pred_consensus_m": 1.301,
      "pred_p10_m": 0.776,
      "pred_p90_m": 1.968,
      "nwp_spread_m": 0.175,
      "prob_watch_2_5m": 0.0061,
      "prob_high_2_8m": 0.0022,
      "prob_flood_3_0m": 0.0012,
      "fcst_rain_day_mm": 9.3,
      "fcst_rain_cum_mm": 27.2,
      "tide_coeff_est": 68.0,
      "granville_hw_m": 11.26,
      "pressure_min_hpa": 1003.2,
      "wind_max_kmh": 35.8,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.549,
          "p10_m": 0.961,
          "p90_m": 1.968,
          "rain_day_mm": 16.8,
          "rain_cum_mm": 37.8,
          "p_min_hpa": 1003.2,
          "wind_max_kmh": 35.8,
          "wind_dir_deg": 249.0
        },
        "ecmwf": {
          "pred_m": 1.08,
          "p10_m": 0.776,
          "p90_m": 1.203,
          "rain_day_mm": 3.8,
          "rain_cum_mm": 16.5,
          "p_min_hpa": 1003.2,
          "wind_max_kmh": 31.8,
          "wind_dir_deg": 297.0
        },
        "gfs": {
          "pred_m": 1.365,
          "p10_m": 0.833,
          "p90_m": 1.641,
          "rain_day_mm": 7.3,
          "rain_cum_mm": 27.2,
          "p_min_hpa": 1003.2,
          "wind_max_kmh": 44.9,
          "wind_dir_deg": 295.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.234,
        "p10_m": 1.078,
        "p50_m": 1.212,
        "p90_m": 1.382,
        "max_m": 1.703,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 9.8,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-22",
      "pred_consensus_m": 1.197,
      "pred_p10_m": 0.76,
      "pred_p90_m": 1.555,
      "nwp_spread_m": 0.103,
      "prob_watch_2_5m": 0.0102,
      "prob_high_2_8m": 0.0043,
      "prob_flood_3_0m": 0.0025,
      "fcst_rain_day_mm": 2.1,
      "fcst_rain_cum_mm": 24.0,
      "tide_coeff_est": 78.3,
      "granville_hw_m": 11.83,
      "pressure_min_hpa": 1004.8,
      "wind_max_kmh": 24.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.054,
          "p10_m": 0.76,
          "p90_m": 1.175,
          "rain_day_mm": 3.5,
          "rain_cum_mm": 20.1,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 24.7,
          "wind_dir_deg": 318.0
        },
        "gfs": {
          "pred_m": 1.291,
          "p10_m": 0.828,
          "p90_m": 1.364,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 27.9,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 39.0,
          "wind_dir_deg": 339.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.289,
        "p10_m": 1.116,
        "p50_m": 1.245,
        "p90_m": 1.555,
        "max_m": 1.865,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 8.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.08,
      "pred_p10_m": 0.752,
      "pred_p90_m": 1.447,
      "nwp_spread_m": 0.102,
      "prob_watch_2_5m": 0.0123,
      "prob_high_2_8m": 0.0056,
      "prob_flood_3_0m": 0.0035,
      "fcst_rain_day_mm": 0.5,
      "fcst_rain_cum_mm": 24.4,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1019.9,
      "wind_max_kmh": 30.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.942,
          "p10_m": 0.752,
          "p90_m": 1.108,
          "rain_day_mm": 0.9,
          "rain_cum_mm": 20.9,
          "p_min_hpa": 1019.9,
          "wind_max_kmh": 30.4,
          "wind_dir_deg": 244.0
        },
        "gfs": {
          "pred_m": 1.112,
          "p10_m": 0.797,
          "p90_m": 1.326,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 27.9,
          "p_min_hpa": 1019.9,
          "wind_max_kmh": 17.1,
          "wind_dir_deg": 198.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.205,
        "p10_m": 0.972,
        "p50_m": 1.187,
        "p90_m": 1.447,
        "max_m": 1.75,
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
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-24",
      "pred_consensus_m": 1.033,
      "pred_p10_m": 0.727,
      "pred_p90_m": 1.393,
      "nwp_spread_m": 0.083,
      "prob_watch_2_5m": 0.0203,
      "prob_high_2_8m": 0.0101,
      "prob_flood_3_0m": 0.0065,
      "fcst_rain_day_mm": 1.0,
      "fcst_rain_cum_mm": 25.4,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1024.5,
      "wind_max_kmh": 22.3,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.922,
          "p10_m": 0.727,
          "p90_m": 0.984,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 22.4,
          "p_min_hpa": 1024.5,
          "wind_max_kmh": 22.3,
          "wind_dir_deg": 216.0
        },
        "gfs": {
          "pred_m": 1.057,
          "p10_m": 0.744,
          "p90_m": 1.162,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 28.4,
          "p_min_hpa": 1024.5,
          "wind_max_kmh": 16.2,
          "wind_dir_deg": 215.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.139,
        "p10_m": 0.933,
        "p50_m": 1.121,
        "p90_m": 1.393,
        "max_m": 1.683,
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
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2026-12-25",
      "pred_consensus_m": 0.987,
      "pred_p10_m": 0.747,
      "pred_p90_m": 1.27,
      "nwp_spread_m": 0.09,
      "prob_watch_2_5m": 0.0321,
      "prob_high_2_8m": 0.0175,
      "prob_flood_3_0m": 0.0118,
      "fcst_rain_day_mm": 0.5,
      "fcst_rain_cum_mm": 25.9,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1027.1,
      "wind_max_kmh": 17.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.871,
          "p10_m": 0.747,
          "p90_m": 0.944,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 23.4,
          "p_min_hpa": 1027.1,
          "wind_max_kmh": 17.2,
          "wind_dir_deg": 227.0
        },
        "gfs": {
          "pred_m": 0.998,
          "p10_m": 0.757,
          "p90_m": 1.084,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 28.4,
          "p_min_hpa": 1027.1,
          "wind_max_kmh": 8.0,
          "wind_dir_deg": 166.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.078,
        "p10_m": 0.875,
        "p50_m": 1.091,
        "p90_m": 1.27,
        "max_m": 1.53,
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
          "Grande marée (coeff ~100)"
        ]
      }
    }
  ]
};
