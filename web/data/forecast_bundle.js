window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-24 14:18:04",
  "issue_date": "2026-12-24",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 1.308,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-24 15:00",
        "value": 1.183
      },
      "Q": {
        "time_local": "2026-12-24 15:00",
        "value": 16.6
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-24 15:00",
        "value": 0.735
      },
      "Q": {
        "time_local": "2026-12-24 15:00",
        "value": 2.16
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-24 14:30",
        "value": 0.678
      },
      "Q": {
        "time_local": "2026-12-24 14:30",
        "value": 3.34
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-24 14:40",
        "value": 0.553
      },
      "Q": {
        "time_local": "2026-12-24 14:40",
        "value": 4.98
      }
    },
    "rain_past_7d_mm": 42.8,
    "soil_moisture_7_28": 0.34
  },
  "recent_history": [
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
      "h_max_m": 1.308
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-25",
      "pred_consensus_m": 1.197,
      "pred_p10_m": 1.17,
      "pred_p90_m": 1.246,
      "nwp_spread_m": 0.002,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 0.2,
      "fcst_rain_cum_mm": 0.2,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1028.6,
      "wind_max_kmh": 24.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.194,
          "p10_m": 1.172,
          "p90_m": 1.241,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.6,
          "wind_max_kmh": 24.2,
          "wind_dir_deg": 212.0
        },
        "ecmwf": {
          "pred_m": 1.197,
          "p10_m": 1.177,
          "p90_m": 1.246,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 0.5,
          "p_min_hpa": 1028.6,
          "wind_max_kmh": 20.2,
          "wind_dir_deg": 220.0
        },
        "gfs": {
          "pred_m": 1.201,
          "p10_m": 1.17,
          "p90_m": 1.24,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1028.6,
          "wind_max_kmh": 19.2,
          "wind_dir_deg": 218.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.197,
        "p10_m": 1.196,
        "p50_m": 1.197,
        "p90_m": 1.198,
        "max_m": 1.2,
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
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-26",
      "pred_consensus_m": 1.153,
      "pred_p10_m": 1.059,
      "pred_p90_m": 1.201,
      "nwp_spread_m": 0.01,
      "prob_watch_2_5m": 0.0006,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 0.8,
      "fcst_rain_cum_mm": 1.0,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1019.2,
      "wind_max_kmh": 34.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.143,
          "p10_m": 1.059,
          "p90_m": 1.185,
          "rain_day_mm": 0.5,
          "rain_cum_mm": 0.5,
          "p_min_hpa": 1019.2,
          "wind_max_kmh": 34.7,
          "wind_dir_deg": 213.0
        },
        "ecmwf": {
          "pred_m": 1.15,
          "p10_m": 1.069,
          "p90_m": 1.194,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 0.6,
          "p_min_hpa": 1019.2,
          "wind_max_kmh": 33.5,
          "wind_dir_deg": 194.0
        },
        "gfs": {
          "pred_m": 1.17,
          "p10_m": 1.067,
          "p90_m": 1.201,
          "rain_day_mm": 1.8,
          "rain_cum_mm": 1.8,
          "p_min_hpa": 1019.2,
          "wind_max_kmh": 49.9,
          "wind_dir_deg": 220.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.155,
        "p10_m": 1.147,
        "p50_m": 1.151,
        "p90_m": 1.17,
        "max_m": 1.198,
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
          "Grande marée (coeff ~101)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-27",
      "pred_consensus_m": 1.164,
      "pred_p10_m": 0.96,
      "pred_p90_m": 1.343,
      "nwp_spread_m": 0.065,
      "prob_watch_2_5m": 0.0024,
      "prob_high_2_8m": 0.0009,
      "prob_flood_3_0m": 0.0005,
      "fcst_rain_day_mm": 5.5,
      "fcst_rain_cum_mm": 6.5,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1021.1,
      "wind_max_kmh": 39.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.111,
          "p10_m": 0.96,
          "p90_m": 1.185,
          "rain_day_mm": 4.1,
          "rain_cum_mm": 4.6,
          "p_min_hpa": 1021.1,
          "wind_max_kmh": 39.1,
          "wind_dir_deg": 261.0
        },
        "ecmwf": {
          "pred_m": 1.276,
          "p10_m": 1.08,
          "p90_m": 1.343,
          "rain_day_mm": 9.9,
          "rain_cum_mm": 10.5,
          "p_min_hpa": 1021.1,
          "wind_max_kmh": 24.1,
          "wind_dir_deg": 299.0
        },
        "gfs": {
          "pred_m": 1.133,
          "p10_m": 0.978,
          "p90_m": 1.186,
          "rain_day_mm": 2.5,
          "rain_cum_mm": 4.3,
          "p_min_hpa": 1021.1,
          "wind_max_kmh": 36.3,
          "wind_dir_deg": 299.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.147,
        "p10_m": 1.062,
        "p50_m": 1.138,
        "p90_m": 1.24,
        "max_m": 1.332,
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
          "Grande marée (coeff ~98)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-28",
      "pred_consensus_m": 1.137,
      "pred_p10_m": 0.949,
      "pred_p90_m": 1.427,
      "nwp_spread_m": 0.107,
      "prob_watch_2_5m": 0.0076,
      "prob_high_2_8m": 0.0032,
      "prob_flood_3_0m": 0.0019,
      "fcst_rain_day_mm": 0.6,
      "fcst_rain_cum_mm": 8.0,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1028.2,
      "wind_max_kmh": 21.6,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.287,
          "p10_m": 1.074,
          "p90_m": 1.427,
          "rain_day_mm": 0.9,
          "rain_cum_mm": 11.5,
          "p_min_hpa": 1028.2,
          "wind_max_kmh": 21.6,
          "wind_dir_deg": 271.0
        },
        "gfs": {
          "pred_m": 1.052,
          "p10_m": 0.949,
          "p90_m": 1.181,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 4.4,
          "p_min_hpa": 1028.2,
          "wind_max_kmh": 23.4,
          "wind_dir_deg": 262.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.1,
        "p10_m": 1.001,
        "p50_m": 1.071,
        "p90_m": 1.202,
        "max_m": 1.332,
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
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-29",
      "pred_consensus_m": 1.044,
      "pred_p10_m": 0.889,
      "pred_p90_m": 1.305,
      "nwp_spread_m": 0.069,
      "prob_watch_2_5m": 0.0107,
      "prob_high_2_8m": 0.0049,
      "prob_flood_3_0m": 0.003,
      "fcst_rain_day_mm": 2.0,
      "fcst_rain_cum_mm": 9.9,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1009.7,
      "wind_max_kmh": 27.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.141,
          "p10_m": 1.097,
          "p90_m": 1.305,
          "rain_day_mm": 2.3,
          "rain_cum_mm": 13.8,
          "p_min_hpa": 1009.7,
          "wind_max_kmh": 27.9,
          "wind_dir_deg": 238.0
        },
        "gfs": {
          "pred_m": 0.982,
          "p10_m": 0.889,
          "p90_m": 1.133,
          "rain_day_mm": 1.7,
          "rain_cum_mm": 6.1,
          "p_min_hpa": 1009.7,
          "wind_max_kmh": 35.3,
          "wind_dir_deg": 258.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.025,
        "p10_m": 0.935,
        "p50_m": 1.009,
        "p90_m": 1.115,
        "max_m": 1.346,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 3.3,
        "estuary_notes": [
          "Marée de vives-eaux (coeff ~84)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-30",
      "pred_consensus_m": 1.18,
      "pred_p10_m": 0.976,
      "pred_p90_m": 1.579,
      "nwp_spread_m": 0.082,
      "prob_watch_2_5m": 0.0324,
      "prob_high_2_8m": 0.0162,
      "prob_flood_3_0m": 0.0104,
      "fcst_rain_day_mm": 8.2,
      "fcst_rain_cum_mm": 18.1,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1005.7,
      "wind_max_kmh": 31.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.227,
          "p10_m": 1.063,
          "p90_m": 1.433,
          "rain_day_mm": 3.6,
          "rain_cum_mm": 17.4,
          "p_min_hpa": 1005.7,
          "wind_max_kmh": 31.9,
          "wind_dir_deg": 247.0
        },
        "gfs": {
          "pred_m": 1.248,
          "p10_m": 1.087,
          "p90_m": 1.579,
          "rain_day_mm": 12.8,
          "rain_cum_mm": 18.9,
          "p_min_hpa": 1005.7,
          "wind_max_kmh": 52.5,
          "wind_dir_deg": 267.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.129,
        "p10_m": 0.976,
        "p50_m": 1.064,
        "p90_m": 1.363,
        "max_m": 1.493,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 7.3,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.244,
      "pred_p10_m": 0.948,
      "pred_p90_m": 1.611,
      "nwp_spread_m": 0.086,
      "prob_watch_2_5m": 0.0617,
      "prob_high_2_8m": 0.0341,
      "prob_flood_3_0m": 0.0231,
      "fcst_rain_day_mm": 3.0,
      "fcst_rain_cum_mm": 21.1,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 999.8,
      "wind_max_kmh": 34.5,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.169,
          "p10_m": 1.053,
          "p90_m": 1.353,
          "rain_day_mm": 1.6,
          "rain_cum_mm": 19.0,
          "p_min_hpa": 999.8,
          "wind_max_kmh": 34.5,
          "wind_dir_deg": 253.0
        },
        "gfs": {
          "pred_m": 1.365,
          "p10_m": 1.109,
          "p90_m": 1.505,
          "rain_day_mm": 4.4,
          "rain_cum_mm": 23.3,
          "p_min_hpa": 999.8,
          "wind_max_kmh": 29.2,
          "wind_dir_deg": 338.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.246,
        "p10_m": 0.948,
        "p50_m": 1.199,
        "p90_m": 1.611,
        "max_m": 1.909,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 13.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
