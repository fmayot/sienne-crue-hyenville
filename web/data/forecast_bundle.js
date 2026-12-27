window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-27 21:56:04",
  "issue_date": "2026-12-27",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 1.052,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-27 21:00",
        "value": 1.052
      },
      "Q": {
        "time_local": "2026-12-27 21:00",
        "value": 14.1
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-27 22:30",
        "value": 0.838
      },
      "Q": {
        "time_local": "2026-12-27 22:30",
        "value": 2.7
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-27 20:30",
        "value": 0.644
      },
      "Q": {
        "time_local": "2026-12-27 20:30",
        "value": 3.08
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-27 20:40",
        "value": 0.549
      },
      "Q": {
        "time_local": "2026-12-27 20:40",
        "value": 4.88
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
      "h_max_m": 1.052
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-28",
      "pred_consensus_m": 1.089,
      "pred_p10_m": 0.966,
      "pred_p90_m": 1.183,
      "nwp_spread_m": 0.011,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 0.9,
      "fcst_rain_cum_mm": 0.9,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1024.8,
      "wind_max_kmh": 28.3,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.077,
          "p10_m": 0.966,
          "p90_m": 1.094,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 0.2,
          "p_min_hpa": 1024.8,
          "wind_max_kmh": 28.3,
          "wind_dir_deg": 289.0
        },
        "ecmwf": {
          "pred_m": 1.101,
          "p10_m": 0.988,
          "p90_m": 1.157,
          "rain_day_mm": 1.6,
          "rain_cum_mm": 1.6,
          "p_min_hpa": 1024.8,
          "wind_max_kmh": 27.3,
          "wind_dir_deg": 290.0
        },
        "gfs": {
          "pred_m": 1.081,
          "p10_m": 0.985,
          "p90_m": 1.183,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 1.0,
          "p_min_hpa": 1024.8,
          "wind_max_kmh": 35.3,
          "wind_dir_deg": 301.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.101,
        "p10_m": 1.092,
        "p50_m": 1.099,
        "p90_m": 1.116,
        "max_m": 1.121,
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
      "pred_consensus_m": 1.022,
      "pred_p10_m": 0.873,
      "pred_p90_m": 1.134,
      "nwp_spread_m": 0.014,
      "prob_watch_2_5m": 0.0002,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 1.1,
      "fcst_rain_cum_mm": 2.0,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1018.1,
      "wind_max_kmh": 29.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.004,
          "p10_m": 0.873,
          "p90_m": 1.024,
          "rain_day_mm": 1.2,
          "rain_cum_mm": 1.4,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 29.0,
          "wind_dir_deg": 241.0
        },
        "ecmwf": {
          "pred_m": 1.039,
          "p10_m": 0.901,
          "p90_m": 1.134,
          "rain_day_mm": 1.9,
          "rain_cum_mm": 3.5,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 28.6,
          "wind_dir_deg": 259.0
        },
        "gfs": {
          "pred_m": 1.013,
          "p10_m": 0.881,
          "p90_m": 1.102,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 1.2,
          "p_min_hpa": 1018.1,
          "wind_max_kmh": 30.0,
          "wind_dir_deg": 234.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.036,
        "p10_m": 1.013,
        "p50_m": 1.034,
        "p90_m": 1.054,
        "max_m": 1.084,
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
      "pred_consensus_m": 1.372,
      "pred_p10_m": 0.963,
      "pred_p90_m": 1.532,
      "nwp_spread_m": 0.095,
      "prob_watch_2_5m": 0.0097,
      "prob_high_2_8m": 0.0035,
      "prob_flood_3_0m": 0.0019,
      "fcst_rain_day_mm": 15.9,
      "fcst_rain_cum_mm": 18.0,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1002.4,
      "wind_max_kmh": 39.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.409,
          "p10_m": 0.993,
          "p90_m": 1.419,
          "rain_day_mm": 17.1,
          "rain_cum_mm": 18.5,
          "p_min_hpa": 1002.4,
          "wind_max_kmh": 39.7,
          "wind_dir_deg": 227.0
        },
        "ecmwf": {
          "pred_m": 1.505,
          "p10_m": 1.033,
          "p90_m": 1.532,
          "rain_day_mm": 17.6,
          "rain_cum_mm": 21.1,
          "p_min_hpa": 1002.4,
          "wind_max_kmh": 32.4,
          "wind_dir_deg": 236.0
        },
        "gfs": {
          "pred_m": 1.251,
          "p10_m": 0.963,
          "p90_m": 1.271,
          "rain_day_mm": 13.1,
          "rain_cum_mm": 14.3,
          "p_min_hpa": 1002.4,
          "wind_max_kmh": 44.3,
          "wind_dir_deg": 242.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.309,
        "p10_m": 1.182,
        "p50_m": 1.325,
        "p90_m": 1.516,
        "max_m": 1.535,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 10.6,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.81,
      "pred_p10_m": 1.169,
      "pred_p90_m": 2.344,
      "nwp_spread_m": 0.114,
      "prob_watch_2_5m": 0.132,
      "prob_high_2_8m": 0.0638,
      "prob_flood_3_0m": 0.0389,
      "fcst_rain_day_mm": 17.9,
      "fcst_rain_cum_mm": 35.6,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1001.3,
      "wind_max_kmh": 32.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.95,
          "p10_m": 1.236,
          "p90_m": 2.344,
          "rain_day_mm": 17.2,
          "rain_cum_mm": 38.3,
          "p_min_hpa": 1001.3,
          "wind_max_kmh": 32.4,
          "wind_dir_deg": 257.0
        },
        "gfs": {
          "pred_m": 1.809,
          "p10_m": 1.169,
          "p90_m": 2.156,
          "rain_day_mm": 18.7,
          "rain_cum_mm": 32.9,
          "p_min_hpa": 1001.3,
          "wind_max_kmh": 41.5,
          "wind_dir_deg": 290.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.692,
        "p10_m": 1.493,
        "p50_m": 1.67,
        "p90_m": 1.978,
        "max_m": 2.08,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 11.7,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2027-01-01",
      "pred_consensus_m": 2.095,
      "pred_p10_m": 1.279,
      "pred_p90_m": 2.736,
      "nwp_spread_m": 0.169,
      "prob_watch_2_5m": 0.295,
      "prob_high_2_8m": 0.1802,
      "prob_flood_3_0m": 0.1254,
      "fcst_rain_day_mm": 19.6,
      "fcst_rain_cum_mm": 55.1,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 998.0,
      "wind_max_kmh": 31.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.309,
          "p10_m": 1.32,
          "p90_m": 2.736,
          "rain_day_mm": 23.0,
          "rain_cum_mm": 61.3,
          "p_min_hpa": 998.0,
          "wind_max_kmh": 31.0,
          "wind_dir_deg": 272.0
        },
        "gfs": {
          "pred_m": 2.078,
          "p10_m": 1.279,
          "p90_m": 2.476,
          "rain_day_mm": 16.1,
          "rain_cum_mm": 49.0,
          "p_min_hpa": 998.0,
          "wind_max_kmh": 36.1,
          "wind_dir_deg": 262.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.924,
        "p10_m": 1.539,
        "p50_m": 1.897,
        "p90_m": 2.353,
        "max_m": 2.654,
        "n_ge_2_5m": 2,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 15.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-02",
      "pred_consensus_m": 2.279,
      "pred_p10_m": 1.366,
      "pred_p90_m": 2.93,
      "nwp_spread_m": 0.176,
      "prob_watch_2_5m": 0.4011,
      "prob_high_2_8m": 0.2797,
      "prob_flood_3_0m": 0.2126,
      "fcst_rain_day_mm": 11.5,
      "fcst_rain_cum_mm": 66.5,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 988.9,
      "wind_max_kmh": 21.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.354,
          "p10_m": 1.366,
          "p90_m": 2.835,
          "rain_day_mm": 2.3,
          "rain_cum_mm": 63.5,
          "p_min_hpa": 988.9,
          "wind_max_kmh": 21.7,
          "wind_dir_deg": 319.0
        },
        "gfs": {
          "pred_m": 2.448,
          "p10_m": 1.398,
          "p90_m": 2.93,
          "rain_day_mm": 20.6,
          "rain_cum_mm": 69.6,
          "p_min_hpa": 988.9,
          "wind_max_kmh": 58.1,
          "wind_dir_deg": 272.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.015,
        "p10_m": 1.555,
        "p50_m": 2.036,
        "p90_m": 2.458,
        "max_m": 2.703,
        "n_ge_2_5m": 3,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 1,
        "baro_surge_cm": 24.1,
        "estuary_notes": [
          "Dépression creuse (989 hPa, surcote ~+24 cm)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-03",
      "pred_consensus_m": 2.24,
      "pred_p10_m": 1.385,
      "pred_p90_m": 3.066,
      "nwp_spread_m": 0.248,
      "prob_watch_2_5m": 0.393,
      "prob_high_2_8m": 0.2816,
      "prob_flood_3_0m": 0.2192,
      "fcst_rain_day_mm": 6.5,
      "fcst_rain_cum_mm": 73.2,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 994.5,
      "wind_max_kmh": 12.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.15,
          "p10_m": 1.385,
          "p90_m": 2.628,
          "rain_day_mm": 4.1,
          "rain_cum_mm": 67.7,
          "p_min_hpa": 994.5,
          "wind_max_kmh": 12.2,
          "wind_dir_deg": 339.0
        },
        "gfs": {
          "pred_m": 2.579,
          "p10_m": 1.475,
          "p90_m": 3.066,
          "rain_day_mm": 9.0,
          "rain_cum_mm": 78.6,
          "p_min_hpa": 994.5,
          "wind_max_kmh": 43.7,
          "wind_dir_deg": 322.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.965,
        "p10_m": 1.536,
        "p50_m": 1.991,
        "p90_m": 2.389,
        "max_m": 2.576,
        "n_ge_2_5m": 3,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 1,
        "baro_surge_cm": 18.5,
        "estuary_notes": [
          "Dépression creuse (994 hPa, surcote ~+18 cm)"
        ]
      }
    }
  ]
};
