window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-18 10:08:34",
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
        "time_local": "2026-12-18 08:30",
        "value": 0.726
      },
      "Q": {
        "time_local": "2026-12-18 08:30",
        "value": 7.93
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-18 10:30",
        "value": 0.616
      },
      "Q": {
        "time_local": "2026-12-18 10:30",
        "value": 1.53
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-18 08:50",
        "value": 0.449
      },
      "Q": {
        "time_local": "2026-12-18 08:50",
        "value": 1.66
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-18 08:40",
        "value": 0.432
      },
      "Q": {
        "time_local": "2026-12-18 08:40",
        "value": 2.33
      }
    },
    "rain_past_7d_mm": 27.8,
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
      "pred_consensus_m": 1.04,
      "pred_p10_m": 0.744,
      "pred_p90_m": 1.273,
      "nwp_spread_m": 0.108,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 14.2,
      "fcst_rain_cum_mm": 14.2,
      "tide_coeff_est": 51.4,
      "granville_hw_m": 10.33,
      "pressure_min_hpa": 976.2,
      "wind_max_kmh": 45.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.197,
          "p10_m": 0.777,
          "p90_m": 1.273,
          "rain_day_mm": 18.0,
          "rain_cum_mm": 18.0,
          "p_min_hpa": 976.2,
          "wind_max_kmh": 45.2,
          "wind_dir_deg": 192.0
        },
        "ecmwf": {
          "pred_m": 0.934,
          "p10_m": 0.744,
          "p90_m": 0.991,
          "rain_day_mm": 10.2,
          "rain_cum_mm": 10.2,
          "p_min_hpa": 976.2,
          "wind_max_kmh": 37.8,
          "wind_dir_deg": 198.0
        },
        "gfs": {
          "pred_m": 1.084,
          "p10_m": 0.769,
          "p90_m": 1.169,
          "rain_day_mm": 14.5,
          "rain_cum_mm": 14.5,
          "p_min_hpa": 976.2,
          "wind_max_kmh": 60.5,
          "wind_dir_deg": 202.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.941,
        "p10_m": 0.843,
        "p50_m": 0.947,
        "p90_m": 1.002,
        "max_m": 1.13,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 36.8,
        "estuary_notes": [
          "Dépression creuse (976 hPa, surcote ~+37 cm)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-20",
      "pred_consensus_m": 1.181,
      "pred_p10_m": 0.773,
      "pred_p90_m": 1.404,
      "nwp_spread_m": 0.129,
      "prob_watch_2_5m": 0.0008,
      "prob_high_2_8m": 0.0003,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 3.8,
      "fcst_rain_cum_mm": 18.1,
      "tide_coeff_est": 58.5,
      "granville_hw_m": 10.73,
      "pressure_min_hpa": 979.7,
      "wind_max_kmh": 40.3,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.323,
          "p10_m": 0.885,
          "p90_m": 1.404,
          "rain_day_mm": 2.9,
          "rain_cum_mm": 21.0,
          "p_min_hpa": 979.7,
          "wind_max_kmh": 40.3,
          "wind_dir_deg": 315.0
        },
        "ecmwf": {
          "pred_m": 1.034,
          "p10_m": 0.773,
          "p90_m": 1.095,
          "rain_day_mm": 3.1,
          "rain_cum_mm": 13.3,
          "p_min_hpa": 979.7,
          "wind_max_kmh": 35.7,
          "wind_dir_deg": 307.0
        },
        "gfs": {
          "pred_m": 1.296,
          "p10_m": 0.805,
          "p90_m": 1.296,
          "rain_day_mm": 5.4,
          "rain_cum_mm": 20.0,
          "p_min_hpa": 979.7,
          "wind_max_kmh": 42.5,
          "wind_dir_deg": 320.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.095,
        "p10_m": 0.977,
        "p50_m": 1.072,
        "p90_m": 1.241,
        "max_m": 1.437,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 33.3,
        "estuary_notes": [
          "Dépression creuse (980 hPa, surcote ~+33 cm)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-21",
      "pred_consensus_m": 1.311,
      "pred_p10_m": 0.779,
      "pred_p90_m": 1.963,
      "nwp_spread_m": 0.17,
      "prob_watch_2_5m": 0.0065,
      "prob_high_2_8m": 0.0024,
      "prob_flood_3_0m": 0.0013,
      "fcst_rain_day_mm": 9.4,
      "fcst_rain_cum_mm": 27.4,
      "tide_coeff_est": 68.0,
      "granville_hw_m": 11.26,
      "pressure_min_hpa": 1003.0,
      "wind_max_kmh": 35.8,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.56,
          "p10_m": 0.956,
          "p90_m": 1.963,
          "rain_day_mm": 16.8,
          "rain_cum_mm": 37.8,
          "p_min_hpa": 1003.0,
          "wind_max_kmh": 35.8,
          "wind_dir_deg": 249.0
        },
        "ecmwf": {
          "pred_m": 1.106,
          "p10_m": 0.779,
          "p90_m": 1.214,
          "rain_day_mm": 4.0,
          "rain_cum_mm": 17.3,
          "p_min_hpa": 1003.0,
          "wind_max_kmh": 30.6,
          "wind_dir_deg": 283.0
        },
        "gfs": {
          "pred_m": 1.364,
          "p10_m": 0.831,
          "p90_m": 1.632,
          "rain_day_mm": 7.3,
          "rain_cum_mm": 27.2,
          "p_min_hpa": 1003.0,
          "wind_max_kmh": 44.9,
          "wind_dir_deg": 295.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.239,
        "p10_m": 1.079,
        "p50_m": 1.214,
        "p90_m": 1.391,
        "max_m": 1.733,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 10.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-22",
      "pred_consensus_m": 1.224,
      "pred_p10_m": 0.765,
      "pred_p90_m": 1.575,
      "nwp_spread_m": 0.067,
      "prob_watch_2_5m": 0.0117,
      "prob_high_2_8m": 0.0049,
      "prob_flood_3_0m": 0.0028,
      "fcst_rain_day_mm": 2.6,
      "fcst_rain_cum_mm": 24.8,
      "tide_coeff_est": 78.3,
      "granville_hw_m": 11.83,
      "pressure_min_hpa": 1003.7,
      "wind_max_kmh": 22.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.132,
          "p10_m": 0.765,
          "p90_m": 1.252,
          "rain_day_mm": 4.4,
          "rain_cum_mm": 21.6,
          "p_min_hpa": 1003.7,
          "wind_max_kmh": 22.7,
          "wind_dir_deg": 314.0
        },
        "gfs": {
          "pred_m": 1.292,
          "p10_m": 0.829,
          "p90_m": 1.364,
          "rain_day_mm": 0.7,
          "rain_cum_mm": 27.9,
          "p_min_hpa": 1003.7,
          "wind_max_kmh": 39.0,
          "wind_dir_deg": 339.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.296,
        "p10_m": 1.118,
        "p50_m": 1.247,
        "p90_m": 1.575,
        "max_m": 1.877,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 9.3,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.095,
      "pred_p10_m": 0.757,
      "pred_p90_m": 1.454,
      "nwp_spread_m": 0.085,
      "prob_watch_2_5m": 0.0131,
      "prob_high_2_8m": 0.006,
      "prob_flood_3_0m": 0.0037,
      "fcst_rain_day_mm": 0.1,
      "fcst_rain_cum_mm": 24.9,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1018.9,
      "wind_max_kmh": 19.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.983,
          "p10_m": 0.757,
          "p90_m": 1.192,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 22.0,
          "p_min_hpa": 1018.9,
          "wind_max_kmh": 19.8,
          "wind_dir_deg": 267.0
        },
        "gfs": {
          "pred_m": 1.114,
          "p10_m": 0.797,
          "p90_m": 1.325,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 27.9,
          "p_min_hpa": 1018.9,
          "wind_max_kmh": 17.1,
          "wind_dir_deg": 198.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.209,
        "p10_m": 0.973,
        "p50_m": 1.188,
        "p90_m": 1.454,
        "max_m": 1.805,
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
      "pred_consensus_m": 1.026,
      "pred_p10_m": 0.72,
      "pred_p90_m": 1.373,
      "nwp_spread_m": 0.086,
      "prob_watch_2_5m": 0.0199,
      "prob_high_2_8m": 0.0099,
      "prob_flood_3_0m": 0.0064,
      "fcst_rain_day_mm": 0.2,
      "fcst_rain_cum_mm": 25.2,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1024.5,
      "wind_max_kmh": 22.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.909,
          "p10_m": 0.72,
          "p90_m": 1.001,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 22.0,
          "p_min_hpa": 1024.5,
          "wind_max_kmh": 22.0,
          "wind_dir_deg": 268.0
        },
        "gfs": {
          "pred_m": 1.055,
          "p10_m": 0.742,
          "p90_m": 1.169,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 28.4,
          "p_min_hpa": 1024.5,
          "wind_max_kmh": 16.2,
          "wind_dir_deg": 215.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.128,
        "p10_m": 0.922,
        "p50_m": 1.114,
        "p90_m": 1.373,
        "max_m": 1.669,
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
      "pred_consensus_m": 0.97,
      "pred_p10_m": 0.736,
      "pred_p90_m": 1.249,
      "nwp_spread_m": 0.104,
      "prob_watch_2_5m": 0.0307,
      "prob_high_2_8m": 0.0168,
      "prob_flood_3_0m": 0.0113,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 25.2,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1027.1,
      "wind_max_kmh": 9.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 0.83,
          "p10_m": 0.736,
          "p90_m": 0.967,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 22.0,
          "p_min_hpa": 1027.1,
          "wind_max_kmh": 9.4,
          "wind_dir_deg": 49.0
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
        "mean_m": 1.065,
        "p10_m": 0.869,
        "p50_m": 1.081,
        "p90_m": 1.249,
        "max_m": 1.54,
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
