window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-22 10:12:03",
  "issue_date": "2026-12-22",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 1.774,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-22 10:50",
        "value": 1.757
      },
      "Q": {
        "time_local": "2026-12-22 10:50",
        "value": 25.8
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-22 11:00",
        "value": 0.917
      },
      "Q": {
        "time_local": "2026-12-22 11:00",
        "value": 3.11
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-22 10:50",
        "value": 1.012
      },
      "Q": {
        "time_local": "2026-12-22 10:50",
        "value": 6.06
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-22 10:40",
        "value": 0.617
      },
      "Q": {
        "time_local": "2026-12-22 10:40",
        "value": 6.57
      }
    },
    "rain_past_7d_mm": 51.3,
    "soil_moisture_7_28": 0.345
  },
  "recent_history": [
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
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-23",
      "pred_consensus_m": 1.635,
      "pred_p10_m": 1.548,
      "pred_p90_m": 1.741,
      "nwp_spread_m": 0.007,
      "prob_watch_2_5m": 0.0026,
      "prob_high_2_8m": 0.0006,
      "prob_flood_3_0m": 0.0003,
      "fcst_rain_day_mm": 0.5,
      "fcst_rain_cum_mm": 0.5,
      "tide_coeff_est": 87.8,
      "granville_hw_m": 12.36,
      "pressure_min_hpa": 1021.3,
      "wind_max_kmh": 23.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.631,
          "p10_m": 1.554,
          "p90_m": 1.741,
          "rain_day_mm": 1.2,
          "rain_cum_mm": 1.2,
          "p_min_hpa": 1021.3,
          "wind_max_kmh": 23.0,
          "wind_dir_deg": 238.0
        },
        "ecmwf": {
          "pred_m": 1.642,
          "p10_m": 1.567,
          "p90_m": 1.727,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 0.2,
          "p_min_hpa": 1021.3,
          "wind_max_kmh": 20.2,
          "wind_dir_deg": 257.0
        },
        "gfs": {
          "pred_m": 1.625,
          "p10_m": 1.548,
          "p90_m": 1.722,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1021.3,
          "wind_max_kmh": 21.0,
          "wind_dir_deg": 242.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.642,
        "p10_m": 1.641,
        "p50_m": 1.642,
        "p90_m": 1.644,
        "max_m": 1.644,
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
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-24",
      "pred_consensus_m": 1.554,
      "pred_p10_m": 1.387,
      "pred_p90_m": 1.69,
      "nwp_spread_m": 0.019,
      "prob_watch_2_5m": 0.0131,
      "prob_high_2_8m": 0.0042,
      "prob_flood_3_0m": 0.0021,
      "fcst_rain_day_mm": 0.0,
      "fcst_rain_cum_mm": 0.5,
      "tide_coeff_est": 95.2,
      "granville_hw_m": 12.78,
      "pressure_min_hpa": 1029.2,
      "wind_max_kmh": 25.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.585,
          "p10_m": 1.424,
          "p90_m": 1.69,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 1.2,
          "p_min_hpa": 1029.2,
          "wind_max_kmh": 25.2,
          "wind_dir_deg": 196.0
        },
        "ecmwf": {
          "pred_m": 1.537,
          "p10_m": 1.394,
          "p90_m": 1.623,
          "rain_day_mm": -0.0,
          "rain_cum_mm": 0.2,
          "p_min_hpa": 1029.2,
          "wind_max_kmh": 22.7,
          "wind_dir_deg": 227.0
        },
        "gfs": {
          "pred_m": 1.555,
          "p10_m": 1.387,
          "p90_m": 1.613,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1029.2,
          "wind_max_kmh": 22.9,
          "wind_dir_deg": 192.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.547,
        "p10_m": 1.537,
        "p50_m": 1.54,
        "p90_m": 1.555,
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
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-25",
      "pred_consensus_m": 1.351,
      "pred_p10_m": 1.201,
      "pred_p90_m": 1.63,
      "nwp_spread_m": 0.004,
      "prob_watch_2_5m": 0.0084,
      "prob_high_2_8m": 0.0031,
      "prob_flood_3_0m": 0.0017,
      "fcst_rain_day_mm": 0.1,
      "fcst_rain_cum_mm": 0.6,
      "tide_coeff_est": 99.6,
      "granville_hw_m": 13.03,
      "pressure_min_hpa": 1029.7,
      "wind_max_kmh": 21.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.352,
          "p10_m": 1.201,
          "p90_m": 1.63,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 1.2,
          "p_min_hpa": 1029.7,
          "wind_max_kmh": 21.2,
          "wind_dir_deg": 189.0
        },
        "ecmwf": {
          "pred_m": 1.345,
          "p10_m": 1.214,
          "p90_m": 1.625,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 0.5,
          "p_min_hpa": 1029.7,
          "wind_max_kmh": 20.1,
          "wind_dir_deg": 213.0
        },
        "gfs": {
          "pred_m": 1.357,
          "p10_m": 1.205,
          "p90_m": 1.627,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.0,
          "p_min_hpa": 1029.7,
          "wind_max_kmh": 22.3,
          "wind_dir_deg": 188.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.356,
        "p10_m": 1.344,
        "p50_m": 1.348,
        "p90_m": 1.355,
        "max_m": 1.646,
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
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-26",
      "pred_consensus_m": 1.27,
      "pred_p10_m": 1.19,
      "pred_p90_m": 1.567,
      "nwp_spread_m": 0.016,
      "prob_watch_2_5m": 0.0146,
      "prob_high_2_8m": 0.0061,
      "prob_flood_3_0m": 0.0035,
      "fcst_rain_day_mm": 0.7,
      "fcst_rain_cum_mm": 1.0,
      "tide_coeff_est": 100.7,
      "granville_hw_m": 13.09,
      "pressure_min_hpa": 1020.5,
      "wind_max_kmh": 25.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.255,
          "p10_m": 1.211,
          "p90_m": 1.549,
          "rain_day_mm": 1.4,
          "rain_cum_mm": 1.8,
          "p_min_hpa": 1020.5,
          "wind_max_kmh": 25.0,
          "wind_dir_deg": 222.0
        },
        "gfs": {
          "pred_m": 1.263,
          "p10_m": 1.19,
          "p90_m": 1.567,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 0.1,
          "p_min_hpa": 1020.5,
          "wind_max_kmh": 29.0,
          "wind_dir_deg": 221.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.307,
        "p10_m": 1.255,
        "p50_m": 1.293,
        "p90_m": 1.38,
        "max_m": 1.537,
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
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-27",
      "pred_consensus_m": 1.233,
      "pred_p10_m": 1.147,
      "pred_p90_m": 1.551,
      "nwp_spread_m": 0.026,
      "prob_watch_2_5m": 0.0227,
      "prob_high_2_8m": 0.0103,
      "prob_flood_3_0m": 0.0063,
      "fcst_rain_day_mm": 0.7,
      "fcst_rain_cum_mm": 1.6,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1021.8,
      "wind_max_kmh": 15.6,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.208,
          "p10_m": 1.168,
          "p90_m": 1.551,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 1.8,
          "p_min_hpa": 1021.8,
          "wind_max_kmh": 15.6,
          "wind_dir_deg": 313.0
        },
        "gfs": {
          "pred_m": 1.223,
          "p10_m": 1.147,
          "p90_m": 1.523,
          "rain_day_mm": 1.3,
          "rain_cum_mm": 1.4,
          "p_min_hpa": 1021.8,
          "wind_max_kmh": 28.0,
          "wind_dir_deg": 306.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.289,
        "p10_m": 1.213,
        "p50_m": 1.269,
        "p90_m": 1.372,
        "max_m": 1.673,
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
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2026-12-28",
      "pred_consensus_m": 1.155,
      "pred_p10_m": 1.094,
      "pred_p90_m": 1.519,
      "nwp_spread_m": 0.034,
      "prob_watch_2_5m": 0.03,
      "prob_high_2_8m": 0.015,
      "prob_flood_3_0m": 0.0096,
      "fcst_rain_day_mm": 0.2,
      "fcst_rain_cum_mm": 1.8,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1028.5,
      "wind_max_kmh": 16.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.111,
          "p10_m": 1.094,
          "p90_m": 1.494,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 2.2,
          "p_min_hpa": 1028.5,
          "wind_max_kmh": 16.0,
          "wind_dir_deg": 236.0
        },
        "gfs": {
          "pred_m": 1.161,
          "p10_m": 1.099,
          "p90_m": 1.519,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 1.4,
          "p_min_hpa": 1028.5,
          "wind_max_kmh": 18.4,
          "wind_dir_deg": 274.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.211,
        "p10_m": 1.122,
        "p50_m": 1.194,
        "p90_m": 1.27,
        "max_m": 1.618,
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
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2026-12-29",
      "pred_consensus_m": 1.091,
      "pred_p10_m": 0.978,
      "pred_p90_m": 1.44,
      "nwp_spread_m": 0.031,
      "prob_watch_2_5m": 0.0419,
      "prob_high_2_8m": 0.0229,
      "prob_flood_3_0m": 0.0155,
      "fcst_rain_day_mm": 2.5,
      "fcst_rain_cum_mm": 4.3,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1017.6,
      "wind_max_kmh": 21.5,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.067,
          "p10_m": 1.03,
          "p90_m": 1.44,
          "rain_day_mm": 3.5,
          "rain_cum_mm": 5.7,
          "p_min_hpa": 1017.6,
          "wind_max_kmh": 21.5,
          "wind_dir_deg": 237.0
        },
        "gfs": {
          "pred_m": 1.072,
          "p10_m": 0.978,
          "p90_m": 1.423,
          "rain_day_mm": 1.6,
          "rain_cum_mm": 3.0,
          "p_min_hpa": 1017.6,
          "wind_max_kmh": 36.7,
          "wind_dir_deg": 275.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.181,
        "p10_m": 1.075,
        "p50_m": 1.135,
        "p90_m": 1.36,
        "max_m": 1.883,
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
    }
  ]
};
