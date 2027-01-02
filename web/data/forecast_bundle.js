window.EMBEDDED_FORECAST = {
  "generated_at": "2027-01-02 02:04:28",
  "issue_date": "2027-01-02",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 2.467,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2027-01-02 01:00",
        "value": 2.467
      },
      "Q": {
        "time_local": "2027-01-02 01:00",
        "value": 42.0
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2027-01-02 02:30",
        "value": 1.415
      },
      "Q": {
        "time_local": "2027-01-02 02:30",
        "value": 5.96
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2027-01-02 01:00",
        "value": 1.397
      },
      "Q": {
        "time_local": "2027-01-02 01:00",
        "value": 9.39
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2027-01-02 01:00",
        "value": 1.08
      },
      "Q": {
        "time_local": "2027-01-02 01:00",
        "value": 14.5
      }
    },
    "rain_past_7d_mm": 78.7,
    "soil_moisture_7_28": 0.332
  },
  "recent_history": [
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
      "h_max_m": 0.886
    },
    {
      "date": "2026-12-30",
      "h_max_m": 1.412
    },
    {
      "date": "2026-12-31",
      "h_max_m": 1.832
    },
    {
      "date": "2027-01-01",
      "h_max_m": 2.448
    },
    {
      "date": "2027-01-02",
      "h_max_m": 2.467
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2027-01-03",
      "pred_consensus_m": 2.229,
      "pred_p10_m": 2.208,
      "pred_p90_m": 2.449,
      "nwp_spread_m": 0.017,
      "prob_watch_2_5m": 0.2002,
      "prob_high_2_8m": 0.0525,
      "prob_flood_3_0m": 0.021,
      "fcst_rain_day_mm": 2.6,
      "fcst_rain_cum_mm": 2.6,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 1010.1,
      "wind_max_kmh": 19.9,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.226,
          "p10_m": 2.226,
          "p90_m": 2.449,
          "rain_day_mm": 5.5,
          "rain_cum_mm": 5.5,
          "p_min_hpa": 1010.1,
          "wind_max_kmh": 19.9,
          "wind_dir_deg": 185.0
        },
        "ecmwf": {
          "pred_m": 2.216,
          "p10_m": 2.216,
          "p90_m": 2.395,
          "rain_day_mm": 1.5,
          "rain_cum_mm": 1.5,
          "p_min_hpa": 1010.1,
          "wind_max_kmh": 17.6,
          "wind_dir_deg": 212.0
        },
        "gfs": {
          "pred_m": 2.258,
          "p10_m": 2.216,
          "p90_m": 2.396,
          "rain_day_mm": 0.8,
          "rain_cum_mm": 0.8,
          "p_min_hpa": 1010.1,
          "wind_max_kmh": 28.3,
          "wind_dir_deg": 219.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.219,
        "p10_m": 2.208,
        "p50_m": 2.218,
        "p90_m": 2.229,
        "max_m": 2.256,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "YELLOW",
        "alert_label": "JAUNE — VIGILANCE CRUE (à surveiller)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 2.9,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2027-01-04",
      "pred_consensus_m": 1.888,
      "pred_p10_m": 1.718,
      "pred_p90_m": 2.418,
      "nwp_spread_m": 0.019,
      "prob_watch_2_5m": 0.0892,
      "prob_high_2_8m": 0.0318,
      "prob_flood_3_0m": 0.0162,
      "fcst_rain_day_mm": 3.5,
      "fcst_rain_cum_mm": 6.1,
      "tide_coeff_est": 54.7,
      "granville_hw_m": 10.51,
      "pressure_min_hpa": 1011.2,
      "wind_max_kmh": 23.6,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.913,
          "p10_m": 1.807,
          "p90_m": 2.418,
          "rain_day_mm": 0.3,
          "rain_cum_mm": 5.8,
          "p_min_hpa": 1011.2,
          "wind_max_kmh": 23.6,
          "wind_dir_deg": 350.0
        },
        "ecmwf": {
          "pred_m": 1.873,
          "p10_m": 1.718,
          "p90_m": 2.321,
          "rain_day_mm": 5.1,
          "rain_cum_mm": 6.5,
          "p_min_hpa": 1011.2,
          "wind_max_kmh": 18.3,
          "wind_dir_deg": 346.0
        },
        "gfs": {
          "pred_m": 1.899,
          "p10_m": 1.718,
          "p90_m": 2.332,
          "rain_day_mm": 5.1,
          "rain_cum_mm": 6.0,
          "p_min_hpa": 1011.2,
          "wind_max_kmh": 21.5,
          "wind_dir_deg": 3.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.876,
        "p10_m": 1.828,
        "p50_m": 1.868,
        "p90_m": 1.932,
        "max_m": 2.124,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 1.8,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2027-01-05",
      "pred_consensus_m": 1.795,
      "pred_p10_m": 1.499,
      "pred_p90_m": 2.331,
      "nwp_spread_m": 0.036,
      "prob_watch_2_5m": 0.0913,
      "prob_high_2_8m": 0.0377,
      "prob_flood_3_0m": 0.021,
      "fcst_rain_day_mm": 5.1,
      "fcst_rain_cum_mm": 11.2,
      "tide_coeff_est": 59.0,
      "granville_hw_m": 10.75,
      "pressure_min_hpa": 1020.0,
      "wind_max_kmh": 37.1,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.794,
          "p10_m": 1.555,
          "p90_m": 2.317,
          "rain_day_mm": 7.6,
          "rain_cum_mm": 13.4,
          "p_min_hpa": 1020.0,
          "wind_max_kmh": 37.1,
          "wind_dir_deg": 187.0
        },
        "ecmwf": {
          "pred_m": 1.851,
          "p10_m": 1.598,
          "p90_m": 2.331,
          "rain_day_mm": 7.7,
          "rain_cum_mm": 14.2,
          "p_min_hpa": 1020.0,
          "wind_max_kmh": 31.6,
          "wind_dir_deg": 210.0
        },
        "gfs": {
          "pred_m": 1.782,
          "p10_m": 1.499,
          "p90_m": 2.245,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 6.1,
          "p_min_hpa": 1020.0,
          "wind_max_kmh": 33.1,
          "wind_dir_deg": 185.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.771,
        "p10_m": 1.667,
        "p50_m": 1.752,
        "p90_m": 1.924,
        "max_m": 1.985,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2027-01-06",
      "pred_consensus_m": 1.819,
      "pred_p10_m": 1.314,
      "pred_p90_m": 2.437,
      "nwp_spread_m": 0.17,
      "prob_watch_2_5m": 0.1357,
      "prob_high_2_8m": 0.0659,
      "prob_flood_3_0m": 0.0403,
      "fcst_rain_day_mm": 4.2,
      "fcst_rain_cum_mm": 14.3,
      "tide_coeff_est": 63.4,
      "granville_hw_m": 11.0,
      "pressure_min_hpa": 1018.2,
      "wind_max_kmh": 33.2,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.996,
          "p10_m": 1.561,
          "p90_m": 2.437,
          "rain_day_mm": 7.4,
          "rain_cum_mm": 21.6,
          "p_min_hpa": 1018.2,
          "wind_max_kmh": 33.2,
          "wind_dir_deg": 238.0
        },
        "gfs": {
          "pred_m": 1.59,
          "p10_m": 1.314,
          "p90_m": 2.113,
          "rain_day_mm": 0.9,
          "rain_cum_mm": 7.0,
          "p_min_hpa": 1018.2,
          "wind_max_kmh": 30.6,
          "wind_dir_deg": 221.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.878,
        "p10_m": 1.661,
        "p50_m": 1.87,
        "p90_m": 2.089,
        "max_m": 2.258,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2027-01-07",
      "pred_consensus_m": 1.983,
      "pred_p10_m": 1.256,
      "pred_p90_m": 2.853,
      "nwp_spread_m": 0.357,
      "prob_watch_2_5m": 0.2384,
      "prob_high_2_8m": 0.1379,
      "prob_flood_3_0m": 0.0931,
      "fcst_rain_day_mm": 19.0,
      "fcst_rain_cum_mm": 33.4,
      "tide_coeff_est": 67.2,
      "granville_hw_m": 11.21,
      "pressure_min_hpa": 1009.3,
      "wind_max_kmh": 35.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.435,
          "p10_m": 2.165,
          "p90_m": 2.853,
          "rain_day_mm": 29.9,
          "rain_cum_mm": 51.6,
          "p_min_hpa": 1009.3,
          "wind_max_kmh": 35.0,
          "wind_dir_deg": 243.0
        },
        "gfs": {
          "pred_m": 1.562,
          "p10_m": 1.256,
          "p90_m": 2.127,
          "rain_day_mm": 8.1,
          "rain_cum_mm": 15.1,
          "p_min_hpa": 1009.3,
          "wind_max_kmh": 21.4,
          "wind_dir_deg": 262.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.0,
        "p10_m": 1.695,
        "p50_m": 1.953,
        "p90_m": 2.341,
        "max_m": 2.572,
        "n_ge_2_5m": 1,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 3.7,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-08",
      "pred_consensus_m": 1.989,
      "pred_p10_m": 1.36,
      "pred_p90_m": 2.783,
      "nwp_spread_m": 0.307,
      "prob_watch_2_5m": 0.2638,
      "prob_high_2_8m": 0.1641,
      "prob_flood_3_0m": 0.1165,
      "fcst_rain_day_mm": 1.4,
      "fcst_rain_cum_mm": 34.8,
      "tide_coeff_est": 70.2,
      "granville_hw_m": 11.38,
      "pressure_min_hpa": 1019.6,
      "wind_max_kmh": 25.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.395,
          "p10_m": 2.207,
          "p90_m": 2.783,
          "rain_day_mm": 2.2,
          "rain_cum_mm": 53.8,
          "p_min_hpa": 1019.6,
          "wind_max_kmh": 25.0,
          "wind_dir_deg": 306.0
        },
        "gfs": {
          "pred_m": 1.652,
          "p10_m": 1.36,
          "p90_m": 2.097,
          "rain_day_mm": 0.6,
          "rain_cum_mm": 15.8,
          "p_min_hpa": 1019.6,
          "wind_max_kmh": 17.6,
          "wind_dir_deg": 279.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.96,
        "p10_m": 1.686,
        "p50_m": 1.92,
        "p90_m": 2.297,
        "max_m": 2.539,
        "n_ge_2_5m": 1,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "ORANGE",
        "alert_label": "ORANGE — PRÉ-ALERTE FORTE (proche 3,0 m)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-09",
      "pred_consensus_m": 1.703,
      "pred_p10_m": 1.214,
      "pred_p90_m": 2.572,
      "nwp_spread_m": 0.303,
      "prob_watch_2_5m": 0.1745,
      "prob_high_2_8m": 0.1059,
      "prob_flood_3_0m": 0.0748,
      "fcst_rain_day_mm": 0.1,
      "fcst_rain_cum_mm": 34.9,
      "tide_coeff_est": 72.5,
      "granville_hw_m": 11.51,
      "pressure_min_hpa": 1021.4,
      "wind_max_kmh": 18.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 2.071,
          "p10_m": 1.831,
          "p90_m": 2.572,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 53.9,
          "p_min_hpa": 1021.4,
          "wind_max_kmh": 18.4,
          "wind_dir_deg": 327.0
        },
        "gfs": {
          "pred_m": 1.329,
          "p10_m": 1.214,
          "p90_m": 1.788,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 15.8,
          "p_min_hpa": 1021.4,
          "wind_max_kmh": 13.0,
          "wind_dir_deg": 202.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.757,
        "p10_m": 1.524,
        "p50_m": 1.708,
        "p90_m": 2.056,
        "max_m": 2.288,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 0.0,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
