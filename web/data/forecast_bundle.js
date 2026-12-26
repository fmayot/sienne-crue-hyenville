window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-26 06:01:01",
  "issue_date": "2026-12-26",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.996,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-26 04:40",
        "value": 0.97
      },
      "Q": {
        "time_local": "2026-12-26 04:40",
        "value": 12.6
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-26 06:30",
        "value": 0.699
      },
      "Q": {
        "time_local": "2026-12-26 06:30",
        "value": 1.97
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-26 04:40",
        "value": 0.573
      },
      "Q": {
        "time_local": "2026-12-26 04:40",
        "value": 2.56
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-26 04:40",
        "value": 0.51
      },
      "Q": {
        "time_local": "2026-12-26 04:40",
        "value": 4.02
      }
    },
    "rain_past_7d_mm": 17.5,
    "soil_moisture_7_28": 0.34
  },
  "recent_history": [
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
      "h_max_m": 1.301
    },
    {
      "date": "2026-12-25",
      "h_max_m": 1.118
    },
    {
      "date": "2026-12-26",
      "h_max_m": 0.996
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-27",
      "pred_consensus_m": 0.996,
      "pred_p10_m": 0.946,
      "pred_p90_m": 1.041,
      "nwp_spread_m": 0.001,
      "prob_watch_2_5m": 0.0,
      "prob_high_2_8m": 0.0,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 4.3,
      "fcst_rain_cum_mm": 4.3,
      "tide_coeff_est": 98.1,
      "granville_hw_m": 12.94,
      "pressure_min_hpa": 1024.8,
      "wind_max_kmh": 33.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.997,
          "p10_m": 0.948,
          "p90_m": 1.041,
          "rain_day_mm": 4.7,
          "rain_cum_mm": 4.7,
          "p_min_hpa": 1024.8,
          "wind_max_kmh": 33.0,
          "wind_dir_deg": 270.0
        },
        "ecmwf": {
          "pred_m": 0.995,
          "p10_m": 0.948,
          "p90_m": 1.032,
          "rain_day_mm": 3.9,
          "rain_cum_mm": 3.9,
          "p_min_hpa": 1024.8,
          "wind_max_kmh": 32.0,
          "wind_dir_deg": 276.0
        },
        "gfs": {
          "pred_m": 0.998,
          "p10_m": 0.946,
          "p90_m": 1.023,
          "rain_day_mm": 4.2,
          "rain_cum_mm": 4.2,
          "p_min_hpa": 1024.8,
          "wind_max_kmh": 41.4,
          "wind_dir_deg": 276.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.0,
        "p10_m": 0.975,
        "p50_m": 0.995,
        "p90_m": 1.019,
        "max_m": 1.114,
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
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-28",
      "pred_consensus_m": 0.995,
      "pred_p10_m": 0.874,
      "pred_p90_m": 1.071,
      "nwp_spread_m": 0.005,
      "prob_watch_2_5m": 0.0002,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 0.6,
      "fcst_rain_cum_mm": 4.8,
      "tide_coeff_est": 92.3,
      "granville_hw_m": 12.62,
      "pressure_min_hpa": 1025.8,
      "wind_max_kmh": 27.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.001,
          "p10_m": 0.874,
          "p90_m": 1.051,
          "rain_day_mm": 0.2,
          "rain_cum_mm": 4.9,
          "p_min_hpa": 1025.8,
          "wind_max_kmh": 27.1,
          "wind_dir_deg": 291.0
        },
        "ecmwf": {
          "pred_m": 0.991,
          "p10_m": 0.877,
          "p90_m": 1.035,
          "rain_day_mm": 1.2,
          "rain_cum_mm": 5.1,
          "p_min_hpa": 1025.8,
          "wind_max_kmh": 25.3,
          "wind_dir_deg": 286.0
        },
        "gfs": {
          "pred_m": 0.999,
          "p10_m": 0.878,
          "p90_m": 1.071,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 4.5,
          "p_min_hpa": 1025.8,
          "wind_max_kmh": 26.0,
          "wind_dir_deg": 298.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.003,
        "p10_m": 0.964,
        "p50_m": 0.989,
        "p90_m": 1.051,
        "max_m": 1.194,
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
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2026-12-29",
      "pred_consensus_m": 0.955,
      "pred_p10_m": 0.83,
      "pred_p90_m": 1.114,
      "nwp_spread_m": 0.025,
      "prob_watch_2_5m": 0.0006,
      "prob_high_2_8m": 0.0002,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 1.2,
      "fcst_rain_cum_mm": 6.1,
      "tide_coeff_est": 83.9,
      "granville_hw_m": 12.15,
      "pressure_min_hpa": 1015.8,
      "wind_max_kmh": 32.0,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 0.918,
          "p10_m": 0.83,
          "p90_m": 0.969,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 5.3,
          "p_min_hpa": 1015.8,
          "wind_max_kmh": 32.0,
          "wind_dir_deg": 226.0
        },
        "ecmwf": {
          "pred_m": 0.972,
          "p10_m": 0.843,
          "p90_m": 1.012,
          "rain_day_mm": 3.1,
          "rain_cum_mm": 8.2,
          "p_min_hpa": 1015.8,
          "wind_max_kmh": 25.6,
          "wind_dir_deg": 252.0
        },
        "gfs": {
          "pred_m": 0.945,
          "p10_m": 0.833,
          "p90_m": 0.968,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 4.7,
          "p_min_hpa": 1015.8,
          "wind_max_kmh": 28.7,
          "wind_dir_deg": 230.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.008,
        "p10_m": 0.934,
        "p50_m": 0.984,
        "p90_m": 1.114,
        "max_m": 1.3,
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
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2026-12-30",
      "pred_consensus_m": 1.294,
      "pred_p10_m": 0.901,
      "pred_p90_m": 1.641,
      "nwp_spread_m": 0.035,
      "prob_watch_2_5m": 0.0164,
      "prob_high_2_8m": 0.0068,
      "prob_flood_3_0m": 0.004,
      "fcst_rain_day_mm": 14.5,
      "fcst_rain_cum_mm": 21.0,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1006.0,
      "wind_max_kmh": 34.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.328,
          "p10_m": 0.923,
          "p90_m": 1.641,
          "rain_day_mm": 13.8,
          "rain_cum_mm": 22.1,
          "p_min_hpa": 1006.0,
          "wind_max_kmh": 34.8,
          "wind_dir_deg": 234.0
        },
        "gfs": {
          "pred_m": 1.246,
          "p10_m": 0.901,
          "p90_m": 1.521,
          "rain_day_mm": 15.2,
          "rain_cum_mm": 19.8,
          "p_min_hpa": 1006.0,
          "wind_max_kmh": 45.9,
          "wind_dir_deg": 242.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.297,
        "p10_m": 1.146,
        "p50_m": 1.309,
        "p90_m": 1.436,
        "max_m": 1.652,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 7.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.638,
      "pred_p10_m": 1.012,
      "pred_p90_m": 1.999,
      "nwp_spread_m": 0.034,
      "prob_watch_2_5m": 0.0974,
      "prob_high_2_8m": 0.0484,
      "prob_flood_3_0m": 0.0303,
      "fcst_rain_day_mm": 16.2,
      "fcst_rain_cum_mm": 37.2,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1005.1,
      "wind_max_kmh": 32.8,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.65,
          "p10_m": 1.079,
          "p90_m": 1.999,
          "rain_day_mm": 16.5,
          "rain_cum_mm": 38.5,
          "p_min_hpa": 1005.1,
          "wind_max_kmh": 32.8,
          "wind_dir_deg": 257.0
        },
        "gfs": {
          "pred_m": 1.672,
          "p10_m": 1.012,
          "p90_m": 1.969,
          "rain_day_mm": 16.0,
          "rain_cum_mm": 35.9,
          "p_min_hpa": 1005.1,
          "wind_max_kmh": 42.8,
          "wind_dir_deg": 278.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.557,
        "p10_m": 1.356,
        "p50_m": 1.592,
        "p90_m": 1.79,
        "max_m": 1.851,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 7.9,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-01",
      "pred_consensus_m": 1.878,
      "pred_p10_m": 1.082,
      "pred_p90_m": 2.953,
      "nwp_spread_m": 0.331,
      "prob_watch_2_5m": 0.2144,
      "prob_high_2_8m": 0.1277,
      "prob_flood_3_0m": 0.0884,
      "fcst_rain_day_mm": 22.0,
      "fcst_rain_cum_mm": 59.2,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 982.0,
      "wind_max_kmh": 33.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.681,
          "p10_m": 1.082,
          "p90_m": 2.055,
          "rain_day_mm": 5.5,
          "rain_cum_mm": 44.0,
          "p_min_hpa": 982.0,
          "wind_max_kmh": 33.7,
          "wind_dir_deg": 305.0
        },
        "gfs": {
          "pred_m": 2.344,
          "p10_m": 1.279,
          "p90_m": 2.953,
          "rain_day_mm": 38.5,
          "rain_cum_mm": 74.4,
          "p_min_hpa": 982.0,
          "wind_max_kmh": 47.2,
          "wind_dir_deg": 281.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.617,
        "p10_m": 1.324,
        "p50_m": 1.609,
        "p90_m": 1.943,
        "max_m": 2.187,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 1,
        "baro_surge_cm": 31.0,
        "estuary_notes": [
          "Dépression creuse (982 hPa, surcote ~+31 cm)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-02",
      "pred_consensus_m": 2.084,
      "pred_p10_m": 1.19,
      "pred_p90_m": 3.03,
      "nwp_spread_m": 0.374,
      "prob_watch_2_5m": 0.3257,
      "prob_high_2_8m": 0.2223,
      "prob_flood_3_0m": 0.1678,
      "fcst_rain_day_mm": 4.7,
      "fcst_rain_cum_mm": 63.9,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 999.2,
      "wind_max_kmh": 34.1,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.684,
          "p10_m": 1.19,
          "p90_m": 1.998,
          "rain_day_mm": 6.1,
          "rain_cum_mm": 50.1,
          "p_min_hpa": 999.2,
          "wind_max_kmh": 34.1,
          "wind_dir_deg": 210.0
        },
        "gfs": {
          "pred_m": 2.583,
          "p10_m": 1.407,
          "p90_m": 3.03,
          "rain_day_mm": 3.3,
          "rain_cum_mm": 77.7,
          "p_min_hpa": 999.2,
          "wind_max_kmh": 34.8,
          "wind_dir_deg": 347.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.961,
        "p10_m": 1.469,
        "p50_m": 1.985,
        "p90_m": 2.417,
        "max_m": 2.739,
        "n_ge_2_5m": 2,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 13.8,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
