window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-17 17:56:26",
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
        "time_local": "2026-12-17 16:30",
        "value": 0.771
      },
      "Q": {
        "time_local": "2026-12-17 16:30",
        "value": 8.79
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-17 18:00",
        "value": 0.642
      },
      "Q": {
        "time_local": "2026-12-17 18:00",
        "value": 1.67
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-17 16:50",
        "value": 0.47
      },
      "Q": {
        "time_local": "2026-12-17 16:50",
        "value": 1.8
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-17 16:40",
        "value": 0.439
      },
      "Q": {
        "time_local": "2026-12-17 16:40",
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
      "pred_consensus_m": 0.833,
      "pred_p10_m": 0.744,
      "pred_p90_m": 0.941,
      "nwp_spread_m": 0.018,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 5.3,
      "fcst_rain_cum_mm": 5.3,
      "tide_coeff_est": 48.2,
      "granville_hw_m": 10.15,
      "pressure_min_hpa": 992.0,
      "wind_max_kmh": 37.8,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.816,
          "p10_m": 0.744,
          "p90_m": 0.839,
          "rain_day_mm": 3.9,
          "rain_cum_mm": 3.9,
          "p_min_hpa": 992.0,
          "wind_max_kmh": 37.8,
          "wind_dir_deg": 190.0
        },
        "ecmwf": {
          "pred_m": 0.83,
          "p10_m": 0.756,
          "p90_m": 0.867,
          "rain_day_mm": 4.4,
          "rain_cum_mm": 4.4,
          "p_min_hpa": 992.0,
          "wind_max_kmh": 34.1,
          "wind_dir_deg": 194.0
        },
        "gfs": {
          "pred_m": 0.863,
          "p10_m": 0.756,
          "p90_m": 0.941,
          "rain_day_mm": 7.6,
          "rain_cum_mm": 7.6,
          "p_min_hpa": 992.0,
          "wind_max_kmh": 44.1,
          "wind_dir_deg": 195.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 0.831,
        "p10_m": 0.796,
        "p50_m": 0.825,
        "p90_m": 0.875,
        "max_m": 0.94,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 21.0,
        "estuary_notes": [
          "Dépression creuse (992 hPa, surcote ~+21 cm)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-19",
      "pred_consensus_m": 1.136,
      "pred_p10_m": 0.796,
      "pred_p90_m": 1.481,
      "nwp_spread_m": 0.115,
      "prob_watch_2_5m": 0.0006,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 13.3,
      "fcst_rain_cum_mm": 18.6,
      "tide_coeff_est": 51.4,
      "granville_hw_m": 10.33,
      "pressure_min_hpa": 976.0,
      "wind_max_kmh": 46.6,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.042,
          "p10_m": 0.806,
          "p90_m": 1.083,
          "rain_day_mm": 11.8,
          "rain_cum_mm": 15.7,
          "p_min_hpa": 976.0,
          "wind_max_kmh": 46.6,
          "wind_dir_deg": 189.0
        },
        "ecmwf": {
          "pred_m": 1.065,
          "p10_m": 0.796,
          "p90_m": 1.103,
          "rain_day_mm": 11.3,
          "rain_cum_mm": 15.6,
          "p_min_hpa": 976.0,
          "wind_max_kmh": 41.1,
          "wind_dir_deg": 191.0
        },
        "gfs": {
          "pred_m": 1.332,
          "p10_m": 0.887,
          "p90_m": 1.481,
          "rain_day_mm": 16.9,
          "rain_cum_mm": 24.5,
          "p_min_hpa": 976.0,
          "wind_max_kmh": 51.1,
          "wind_dir_deg": 193.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.094,
        "p10_m": 1.003,
        "p50_m": 1.104,
        "p90_m": 1.193,
        "max_m": 1.252,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 37.0,
        "estuary_notes": [
          "Dépression creuse (976 hPa, surcote ~+37 cm)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-20",
      "pred_consensus_m": 1.292,
      "pred_p10_m": 0.852,
      "pred_p90_m": 1.539,
      "nwp_spread_m": 0.081,
      "prob_watch_2_5m": 0.0057,
      "prob_high_2_8m": 0.0021,
      "prob_flood_3_0m": 0.0011,
      "fcst_rain_day_mm": 2.5,
      "fcst_rain_cum_mm": 21.1,
      "tide_coeff_est": 58.5,
      "granville_hw_m": 10.73,
      "pressure_min_hpa": 979.8,
      "wind_max_kmh": 39.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.222,
          "p10_m": 0.857,
          "p90_m": 1.23,
          "rain_day_mm": 2.4,
          "rain_cum_mm": 18.1,
          "p_min_hpa": 979.8,
          "wind_max_kmh": 39.1,
          "wind_dir_deg": 317.0
        },
        "ecmwf": {
          "pred_m": 1.231,
          "p10_m": 0.852,
          "p90_m": 1.313,
          "rain_day_mm": 4.1,
          "rain_cum_mm": 19.7,
          "p_min_hpa": 979.8,
          "wind_max_kmh": 29.2,
          "wind_dir_deg": 314.0
        },
        "gfs": {
          "pred_m": 1.425,
          "p10_m": 0.907,
          "p90_m": 1.539,
          "rain_day_mm": 0.9,
          "rain_cum_mm": 25.4,
          "p_min_hpa": 979.8,
          "wind_max_kmh": 43.0,
          "wind_dir_deg": 323.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.283,
        "p10_m": 1.183,
        "p50_m": 1.291,
        "p90_m": 1.381,
        "max_m": 1.45,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 33.2,
        "estuary_notes": [
          "Dépression creuse (980 hPa, surcote ~+33 cm)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-21",
      "pred_consensus_m": 1.319,
      "pred_p10_m": 0.853,
      "pred_p90_m": 1.638,
      "nwp_spread_m": 0.028,
      "prob_watch_2_5m": 0.0184,
      "prob_high_2_8m": 0.0077,
      "prob_flood_3_0m": 0.0045,
      "fcst_rain_day_mm": 6.7,
      "fcst_rain_cum_mm": 29.2,
      "tide_coeff_est": 68.0,
      "granville_hw_m": 11.26,
      "pressure_min_hpa": 998.1,
      "wind_max_kmh": 36.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.292,
          "p10_m": 0.853,
          "p90_m": 1.41,
          "rain_day_mm": 8.4,
          "rain_cum_mm": 28.1,
          "p_min_hpa": 998.1,
          "wind_max_kmh": 36.7,
          "wind_dir_deg": 290.0
        },
        "gfs": {
          "pred_m": 1.307,
          "p10_m": 0.857,
          "p90_m": 1.467,
          "rain_day_mm": 4.9,
          "rain_cum_mm": 30.3,
          "p_min_hpa": 998.1,
          "wind_max_kmh": 50.1,
          "wind_dir_deg": 290.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.395,
        "p10_m": 1.177,
        "p50_m": 1.358,
        "p90_m": 1.638,
        "max_m": 1.847,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 14.9,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-22",
      "pred_consensus_m": 1.33,
      "pred_p10_m": 0.843,
      "pred_p90_m": 1.749,
      "nwp_spread_m": 0.114,
      "prob_watch_2_5m": 0.0331,
      "prob_high_2_8m": 0.0152,
      "prob_flood_3_0m": 0.0093,
      "fcst_rain_day_mm": 2.0,
      "fcst_rain_cum_mm": 31.1,
      "tide_coeff_est": 78.3,
      "granville_hw_m": 11.83,
      "pressure_min_hpa": 997.8,
      "wind_max_kmh": 27.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.268,
          "p10_m": 0.866,
          "p90_m": 1.512,
          "rain_day_mm": 2.6,
          "rain_cum_mm": 30.7,
          "p_min_hpa": 997.8,
          "wind_max_kmh": 27.8,
          "wind_dir_deg": 323.0
        },
        "gfs": {
          "pred_m": 1.233,
          "p10_m": 0.843,
          "p90_m": 1.403,
          "rain_day_mm": 1.3,
          "rain_cum_mm": 31.5,
          "p_min_hpa": 997.8,
          "wind_max_kmh": 49.6,
          "wind_dir_deg": 340.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.468,
        "p10_m": 1.163,
        "p50_m": 1.49,
        "p90_m": 1.749,
        "max_m": 2.205,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 15.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.241,
      "pred_p10_m": 0.808,
      "pred_p90_m": 1.562,
      "nwp_spread_m": 0.096,
      "prob_watch_2_5m": 0.0394,
      "prob_high_2_8m": 0.0198,
      "prob_flood_3_0m": 0.0127,
      "fcst_rain_day_mm": 1.6,
      "fcst_rain_cum_mm": 32.7,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1020.3,
      "wind_max_kmh": 24.3,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.168,
          "p10_m": 0.853,
          "p90_m": 1.43,
          "rain_day_mm": 3.3,
          "rain_cum_mm": 33.9,
          "p_min_hpa": 1020.3,
          "wind_max_kmh": 24.3,
          "wind_dir_deg": 261.0
        },
        "gfs": {
          "pred_m": 1.178,
          "p10_m": 0.808,
          "p90_m": 1.339,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 31.5,
          "p_min_hpa": 1020.3,
          "wind_max_kmh": 12.3,
          "wind_dir_deg": 7.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.354,
        "p10_m": 1.128,
        "p50_m": 1.377,
        "p90_m": 1.562,
        "max_m": 2.04,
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
      "pred_consensus_m": 1.127,
      "pred_p10_m": 0.798,
      "pred_p90_m": 1.468,
      "nwp_spread_m": 0.088,
      "prob_watch_2_5m": 0.0458,
      "prob_high_2_8m": 0.0251,
      "prob_flood_3_0m": 0.0169,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 32.7,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1029.1,
      "wind_max_kmh": 20.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.12,
          "p10_m": 0.812,
          "p90_m": 1.213,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 33.9,
          "p_min_hpa": 1029.1,
          "wind_max_kmh": 20.1,
          "wind_dir_deg": 240.0
        },
        "gfs": {
          "pred_m": 1.022,
          "p10_m": 0.798,
          "p90_m": 1.179,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 31.5,
          "p_min_hpa": 1029.1,
          "wind_max_kmh": 7.4,
          "wind_dir_deg": 235.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.221,
        "p10_m": 1.005,
        "p50_m": 1.238,
        "p90_m": 1.468,
        "max_m": 1.693,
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
