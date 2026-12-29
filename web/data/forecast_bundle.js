window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-29 14:17:09",
  "issue_date": "2026-12-29",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.889,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-29 15:00",
        "value": 0.854
      },
      "Q": {
        "time_local": "2026-12-29 15:00",
        "value": 10.4
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-29 15:00",
        "value": 0.689
      },
      "Q": {
        "time_local": "2026-12-29 15:00",
        "value": 1.91
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-29 14:30",
        "value": 0.525
      },
      "Q": {
        "time_local": "2026-12-29 14:30",
        "value": 2.2
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-29 14:40",
        "value": 0.505
      },
      "Q": {
        "time_local": "2026-12-29 14:40",
        "value": 3.91
      }
    },
    "rain_past_7d_mm": 19.5,
    "soil_moisture_7_28": 0.337
  },
  "recent_history": [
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
      "h_max_m": 1.064
    },
    {
      "date": "2026-12-28",
      "h_max_m": 1.057
    },
    {
      "date": "2026-12-29",
      "h_max_m": 0.889
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-30",
      "pred_consensus_m": 1.344,
      "pred_p10_m": 0.909,
      "pred_p90_m": 1.683,
      "nwp_spread_m": 0.115,
      "prob_watch_2_5m": 0.0004,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0001,
      "fcst_rain_day_mm": 19.4,
      "fcst_rain_cum_mm": 19.4,
      "tide_coeff_est": 74.0,
      "granville_hw_m": 11.59,
      "pressure_min_hpa": 1001.9,
      "wind_max_kmh": 31.8,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.472,
          "p10_m": 0.914,
          "p90_m": 1.683,
          "rain_day_mm": 25.0,
          "rain_cum_mm": 25.0,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 31.8,
          "wind_dir_deg": 228.0
        },
        "ecmwf": {
          "pred_m": 1.333,
          "p10_m": 0.909,
          "p90_m": 1.5,
          "rain_day_mm": 15.6,
          "rain_cum_mm": 15.6,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 32.4,
          "wind_dir_deg": 232.0
        },
        "gfs": {
          "pred_m": 1.408,
          "p10_m": 0.914,
          "p90_m": 1.547,
          "rain_day_mm": 17.7,
          "rain_cum_mm": 17.7,
          "p_min_hpa": 1001.9,
          "wind_max_kmh": 39.8,
          "wind_dir_deg": 241.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.195,
        "p10_m": 1.028,
        "p50_m": 1.165,
        "p90_m": 1.405,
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
        "baro_surge_cm": 11.1,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.677,
      "pred_p10_m": 1.055,
      "pred_p90_m": 2.244,
      "nwp_spread_m": 0.168,
      "prob_watch_2_5m": 0.03,
      "prob_high_2_8m": 0.0098,
      "prob_flood_3_0m": 0.0049,
      "fcst_rain_day_mm": 21.5,
      "fcst_rain_cum_mm": 40.9,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1001.1,
      "wind_max_kmh": 35.2,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.913,
          "p10_m": 1.064,
          "p90_m": 2.244,
          "rain_day_mm": 25.0,
          "rain_cum_mm": 50.1,
          "p_min_hpa": 1001.1,
          "wind_max_kmh": 35.2,
          "wind_dir_deg": 276.0
        },
        "ecmwf": {
          "pred_m": 1.571,
          "p10_m": 1.067,
          "p90_m": 1.854,
          "rain_day_mm": 17.0,
          "rain_cum_mm": 32.6,
          "p_min_hpa": 1001.1,
          "wind_max_kmh": 33.3,
          "wind_dir_deg": 262.0
        },
        "gfs": {
          "pred_m": 1.749,
          "p10_m": 1.055,
          "p90_m": 1.95,
          "rain_day_mm": 22.4,
          "rain_cum_mm": 40.1,
          "p_min_hpa": 1001.1,
          "wind_max_kmh": 43.0,
          "wind_dir_deg": 287.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.475,
        "p10_m": 1.308,
        "p50_m": 1.476,
        "p90_m": 1.621,
        "max_m": 1.882,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 11.9,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2027-01-01",
      "pred_consensus_m": 2.177,
      "pred_p10_m": 1.153,
      "pred_p90_m": 2.865,
      "nwp_spread_m": 0.177,
      "prob_watch_2_5m": 0.2981,
      "prob_high_2_8m": 0.1611,
      "prob_flood_3_0m": 0.102,
      "fcst_rain_day_mm": 25.2,
      "fcst_rain_cum_mm": 66.2,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 989.6,
      "wind_max_kmh": 72.3,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.26,
          "p10_m": 1.168,
          "p90_m": 2.567,
          "rain_day_mm": 20.1,
          "rain_cum_mm": 70.2,
          "p_min_hpa": 989.6,
          "wind_max_kmh": 72.3,
          "wind_dir_deg": 262.0
        },
        "ecmwf": {
          "pred_m": 2.134,
          "p10_m": 1.17,
          "p90_m": 2.544,
          "rain_day_mm": 22.4,
          "rain_cum_mm": 55.0,
          "p_min_hpa": 989.6,
          "wind_max_kmh": 55.4,
          "wind_dir_deg": 273.0
        },
        "gfs": {
          "pred_m": 2.397,
          "p10_m": 1.153,
          "p90_m": 2.865,
          "rain_day_mm": 33.2,
          "rain_cum_mm": 73.3,
          "p_min_hpa": 989.6,
          "wind_max_kmh": 56.9,
          "wind_dir_deg": 251.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.922,
        "p10_m": 1.672,
        "p50_m": 1.916,
        "p90_m": 2.199,
        "max_m": 2.324,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 2,
        "baro_surge_cm": 23.4,
        "estuary_notes": [
          "Dépression creuse (990 hPa, surcote ~+23 cm)",
          "Vent d'ouest/SO soutenu (72 km/h)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2027-01-02",
      "pred_consensus_m": 2.317,
      "pred_p10_m": 1.126,
      "pred_p90_m": 2.903,
      "nwp_spread_m": 0.209,
      "prob_watch_2_5m": 0.4017,
      "prob_high_2_8m": 0.2589,
      "prob_flood_3_0m": 0.1844,
      "fcst_rain_day_mm": 4.0,
      "fcst_rain_cum_mm": 68.2,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 1000.5,
      "wind_max_kmh": 15.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.254,
          "p10_m": 1.13,
          "p90_m": 2.695,
          "rain_day_mm": 2.8,
          "rain_cum_mm": 57.9,
          "p_min_hpa": 1000.5,
          "wind_max_kmh": 15.4,
          "wind_dir_deg": 301.0
        },
        "gfs": {
          "pred_m": 2.598,
          "p10_m": 1.126,
          "p90_m": 2.903,
          "rain_day_mm": 5.2,
          "rain_cum_mm": 78.5,
          "p_min_hpa": 1000.5,
          "wind_max_kmh": 48.4,
          "wind_dir_deg": 282.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.119,
        "p10_m": 1.843,
        "p50_m": 2.099,
        "p90_m": 2.4,
        "max_m": 2.641,
        "n_ge_2_5m": 3,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 12.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2027-01-03",
      "pred_consensus_m": 1.95,
      "pred_p10_m": 1.07,
      "pred_p90_m": 2.618,
      "nwp_spread_m": 0.22,
      "prob_watch_2_5m": 0.2222,
      "prob_high_2_8m": 0.1264,
      "prob_flood_3_0m": 0.0846,
      "fcst_rain_day_mm": 1.3,
      "fcst_rain_cum_mm": 69.6,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 1006.3,
      "wind_max_kmh": 25.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.862,
          "p10_m": 1.07,
          "p90_m": 2.326,
          "rain_day_mm": 2.3,
          "rain_cum_mm": 60.2,
          "p_min_hpa": 1006.3,
          "wind_max_kmh": 25.0,
          "wind_dir_deg": 279.0
        },
        "gfs": {
          "pred_m": 2.253,
          "p10_m": 1.156,
          "p90_m": 2.618,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 78.9,
          "p_min_hpa": 1006.3,
          "wind_max_kmh": 37.0,
          "wind_dir_deg": 348.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.811,
        "p10_m": 1.539,
        "p50_m": 1.735,
        "p90_m": 2.276,
        "max_m": 2.51,
        "n_ge_2_5m": 1,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 6.7,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-04",
      "pred_consensus_m": 1.726,
      "pred_p10_m": 1.121,
      "pred_p90_m": 2.027,
      "nwp_spread_m": 0.108,
      "prob_watch_2_5m": 0.1541,
      "prob_high_2_8m": 0.0867,
      "prob_flood_3_0m": 0.0583,
      "fcst_rain_day_mm": 0.9,
      "fcst_rain_cum_mm": 70.5,
      "tide_coeff_est": 54.7,
      "granville_hw_m": 10.51,
      "pressure_min_hpa": 1004.8,
      "wind_max_kmh": 36.6,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.671,
          "p10_m": 1.14,
          "p90_m": 1.797,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 61.7,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 36.6,
          "wind_dir_deg": 157.0
        },
        "gfs": {
          "pred_m": 1.876,
          "p10_m": 1.121,
          "p90_m": 2.027,
          "rain_day_mm": 0.4,
          "rain_cum_mm": 79.3,
          "p_min_hpa": 1004.8,
          "wind_max_kmh": 40.8,
          "wind_dir_deg": 226.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.685,
        "p10_m": 1.517,
        "p50_m": 1.63,
        "p90_m": 1.999,
        "max_m": 2.293,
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
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-05",
      "pred_consensus_m": 1.816,
      "pred_p10_m": 1.22,
      "pred_p90_m": 2.153,
      "nwp_spread_m": 0.092,
      "prob_watch_2_5m": 0.2154,
      "prob_high_2_8m": 0.135,
      "prob_flood_3_0m": 0.0971,
      "fcst_rain_day_mm": 8.7,
      "fcst_rain_cum_mm": 79.2,
      "tide_coeff_est": 59.0,
      "granville_hw_m": 10.75,
      "pressure_min_hpa": 1008.5,
      "wind_max_kmh": 38.6,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.861,
          "p10_m": 1.224,
          "p90_m": 2.153,
          "rain_day_mm": 12.4,
          "rain_cum_mm": 74.1,
          "p_min_hpa": 1008.5,
          "wind_max_kmh": 38.6,
          "wind_dir_deg": 274.0
        },
        "gfs": {
          "pred_m": 1.898,
          "p10_m": 1.22,
          "p90_m": 1.925,
          "rain_day_mm": 4.9,
          "rain_cum_mm": 84.2,
          "p_min_hpa": 1008.5,
          "wind_max_kmh": 43.7,
          "wind_dir_deg": 288.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.695,
        "p10_m": 1.378,
        "p50_m": 1.688,
        "p90_m": 2.022,
        "max_m": 2.2,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 4.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
