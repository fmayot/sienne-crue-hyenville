window.EMBEDDED_FORECAST = {
  "generated_at": "2027-01-01 20:56:49",
  "issue_date": "2027-01-01",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 2.381,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2027-01-01 21:00",
        "value": 2.381
      },
      "Q": {
        "time_local": "2027-01-01 21:00",
        "value": 39.3
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2027-01-01 21:30",
        "value": 1.569
      },
      "Q": {
        "time_local": "2027-01-01 21:30",
        "value": 6.89
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2027-01-01 21:00",
        "value": 1.532
      },
      "Q": {
        "time_local": "2027-01-01 21:00",
        "value": 10.7
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2027-01-01 21:00",
        "value": 1.034
      },
      "Q": {
        "time_local": "2027-01-01 21:00",
        "value": 14.0
      }
    },
    "rain_past_7d_mm": 81.3,
    "soil_moisture_7_28": 0.344
  },
  "recent_history": [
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
      "h_max_m": 2.381
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2027-01-02",
      "pred_consensus_m": 2.446,
      "pred_p10_m": 2.282,
      "pred_p90_m": 2.634,
      "nwp_spread_m": 0.018,
      "prob_watch_2_5m": 0.4388,
      "prob_high_2_8m": 0.1656,
      "prob_flood_3_0m": 0.0745,
      "fcst_rain_day_mm": 5.3,
      "fcst_rain_cum_mm": 5.3,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 997.8,
      "wind_max_kmh": 18.4,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.416,
          "p10_m": 2.282,
          "p90_m": 2.544,
          "rain_day_mm": 3.3,
          "rain_cum_mm": 3.3,
          "p_min_hpa": 997.8,
          "wind_max_kmh": 18.4,
          "wind_dir_deg": 319.0
        },
        "ecmwf": {
          "pred_m": 2.454,
          "p10_m": 2.323,
          "p90_m": 2.629,
          "rain_day_mm": 6.6,
          "rain_cum_mm": 6.6,
          "p_min_hpa": 997.8,
          "wind_max_kmh": 19.4,
          "wind_dir_deg": 304.0
        },
        "gfs": {
          "pred_m": 2.46,
          "p10_m": 2.322,
          "p90_m": 2.634,
          "rain_day_mm": 6.1,
          "rain_cum_mm": 6.1,
          "p_min_hpa": 997.8,
          "wind_max_kmh": 32.6,
          "wind_dir_deg": 323.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.473,
        "p10_m": 2.44,
        "p50_m": 2.455,
        "p90_m": 2.527,
        "max_m": 2.564,
        "n_ge_2_5m": 12,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "YELLOW",
        "alert_label": "JAUNE — VIGILANCE CRUE (à surveiller)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 15.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2027-01-03",
      "pred_consensus_m": 2.131,
      "pred_p10_m": 1.771,
      "pred_p90_m": 2.456,
      "nwp_spread_m": 0.055,
      "prob_watch_2_5m": 0.2268,
      "prob_high_2_8m": 0.0984,
      "prob_flood_3_0m": 0.0541,
      "fcst_rain_day_mm": 3.3,
      "fcst_rain_cum_mm": 8.7,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 1010.3,
      "wind_max_kmh": 20.4,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.046,
          "p10_m": 1.771,
          "p90_m": 2.385,
          "rain_day_mm": 3.8,
          "rain_cum_mm": 7.1,
          "p_min_hpa": 1010.3,
          "wind_max_kmh": 20.4,
          "wind_dir_deg": 181.0
        },
        "ecmwf": {
          "pred_m": 2.164,
          "p10_m": 1.91,
          "p90_m": 2.447,
          "rain_day_mm": 2.4,
          "rain_cum_mm": 9.1,
          "p_min_hpa": 1010.3,
          "wind_max_kmh": 19.7,
          "wind_dir_deg": 219.0
        },
        "gfs": {
          "pred_m": 2.121,
          "p10_m": 1.896,
          "p90_m": 2.456,
          "rain_day_mm": 3.7,
          "rain_cum_mm": 9.8,
          "p_min_hpa": 1010.3,
          "wind_max_kmh": 38.4,
          "wind_dir_deg": 264.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 2.176,
        "p10_m": 2.066,
        "p50_m": 2.192,
        "p90_m": 2.29,
        "max_m": 2.386,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "YELLOW",
        "alert_label": "JAUNE — VIGILANCE CRUE (à surveiller)",
        "estuary_braking_score": 0,
        "baro_surge_cm": 2.7,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2027-01-04",
      "pred_consensus_m": 1.774,
      "pred_p10_m": 1.464,
      "pred_p90_m": 2.224,
      "nwp_spread_m": 0.04,
      "prob_watch_2_5m": 0.0836,
      "prob_high_2_8m": 0.0341,
      "prob_flood_3_0m": 0.0189,
      "fcst_rain_day_mm": 0.7,
      "fcst_rain_cum_mm": 9.4,
      "tide_coeff_est": 54.7,
      "granville_hw_m": 10.51,
      "pressure_min_hpa": 1011.4,
      "wind_max_kmh": 20.6,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.718,
          "p10_m": 1.464,
          "p90_m": 2.195,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 7.2,
          "p_min_hpa": 1011.4,
          "wind_max_kmh": 20.6,
          "wind_dir_deg": 359.0
        },
        "ecmwf": {
          "pred_m": 1.77,
          "p10_m": 1.562,
          "p90_m": 2.224,
          "rain_day_mm": 2.1,
          "rain_cum_mm": 11.2,
          "p_min_hpa": 1011.4,
          "wind_max_kmh": 22.0,
          "wind_dir_deg": 329.0
        },
        "gfs": {
          "pred_m": 1.832,
          "p10_m": 1.561,
          "p90_m": 2.212,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 9.8,
          "p_min_hpa": 1011.4,
          "wind_max_kmh": 20.7,
          "wind_dir_deg": 357.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.819,
        "p10_m": 1.676,
        "p50_m": 1.775,
        "p90_m": 2.009,
        "max_m": 2.104,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 1.6,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2027-01-05",
      "pred_consensus_m": 1.682,
      "pred_p10_m": 1.354,
      "pred_p90_m": 2.101,
      "nwp_spread_m": 0.056,
      "prob_watch_2_5m": 0.0858,
      "prob_high_2_8m": 0.0391,
      "prob_flood_3_0m": 0.0232,
      "fcst_rain_day_mm": 1.3,
      "fcst_rain_cum_mm": 11.8,
      "tide_coeff_est": 59.0,
      "granville_hw_m": 10.75,
      "pressure_min_hpa": 1019.8,
      "wind_max_kmh": 31.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.66,
          "p10_m": 1.402,
          "p90_m": 2.101,
          "rain_day_mm": 2.6,
          "rain_cum_mm": 13.8,
          "p_min_hpa": 1019.8,
          "wind_max_kmh": 31.4,
          "wind_dir_deg": 209.0
        },
        "gfs": {
          "pred_m": 1.627,
          "p10_m": 1.354,
          "p90_m": 2.049,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 9.8,
          "p_min_hpa": 1019.8,
          "wind_max_kmh": 35.3,
          "wind_dir_deg": 186.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.761,
        "p10_m": 1.608,
        "p50_m": 1.759,
        "p90_m": 1.885,
        "max_m": 2.221,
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
      "target_date": "2027-01-06",
      "pred_consensus_m": 1.626,
      "pred_p10_m": 1.122,
      "pred_p90_m": 2.141,
      "nwp_spread_m": 0.172,
      "prob_watch_2_5m": 0.0937,
      "prob_high_2_8m": 0.0463,
      "prob_flood_3_0m": 0.029,
      "fcst_rain_day_mm": 2.8,
      "fcst_rain_cum_mm": 14.6,
      "tide_coeff_est": 63.4,
      "granville_hw_m": 11.0,
      "pressure_min_hpa": 1017.9,
      "wind_max_kmh": 33.7,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.655,
          "p10_m": 1.304,
          "p90_m": 2.012,
          "rain_day_mm": 5.5,
          "rain_cum_mm": 19.3,
          "p_min_hpa": 1017.9,
          "wind_max_kmh": 33.7,
          "wind_dir_deg": 252.0
        },
        "gfs": {
          "pred_m": 1.402,
          "p10_m": 1.122,
          "p90_m": 1.826,
          "rain_day_mm": 0.1,
          "rain_cum_mm": 9.9,
          "p_min_hpa": 1017.9,
          "wind_max_kmh": 25.5,
          "wind_dir_deg": 217.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.842,
        "p10_m": 1.591,
        "p50_m": 1.82,
        "p90_m": 2.141,
        "max_m": 2.407,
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
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-07",
      "pred_consensus_m": 1.569,
      "pred_p10_m": 0.924,
      "pred_p90_m": 2.235,
      "nwp_spread_m": 0.257,
      "prob_watch_2_5m": 0.104,
      "prob_high_2_8m": 0.0557,
      "prob_flood_3_0m": 0.0366,
      "fcst_rain_day_mm": 1.1,
      "fcst_rain_cum_mm": 15.8,
      "tide_coeff_est": 67.2,
      "granville_hw_m": 11.21,
      "pressure_min_hpa": 1009.3,
      "wind_max_kmh": 23.3,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.538,
          "p10_m": 1.18,
          "p90_m": 1.883,
          "rain_day_mm": 2.3,
          "rain_cum_mm": 21.6,
          "p_min_hpa": 1009.3,
          "wind_max_kmh": 23.3,
          "wind_dir_deg": 270.0
        },
        "gfs": {
          "pred_m": 1.272,
          "p10_m": 0.924,
          "p90_m": 1.64,
          "rain_day_mm": 0.0,
          "rain_cum_mm": 9.9,
          "p_min_hpa": 1009.3,
          "wind_max_kmh": 35.4,
          "wind_dir_deg": 218.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.922,
        "p10_m": 1.605,
        "p50_m": 1.898,
        "p90_m": 2.235,
        "max_m": 2.483,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 3.7,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-08",
      "pred_consensus_m": 1.585,
      "pred_p10_m": 0.99,
      "pred_p90_m": 2.385,
      "nwp_spread_m": 0.289,
      "prob_watch_2_5m": 0.1372,
      "prob_high_2_8m": 0.0807,
      "prob_flood_3_0m": 0.0561,
      "fcst_rain_day_mm": 5.0,
      "fcst_rain_cum_mm": 20.8,
      "tide_coeff_est": 70.2,
      "granville_hw_m": 11.38,
      "pressure_min_hpa": 1019.6,
      "wind_max_kmh": 25.0,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.442,
          "p10_m": 1.255,
          "p90_m": 1.674,
          "rain_day_mm": 2.2,
          "rain_cum_mm": 23.8,
          "p_min_hpa": 1019.6,
          "wind_max_kmh": 25.0,
          "wind_dir_deg": 306.0
        },
        "gfs": {
          "pred_m": 1.325,
          "p10_m": 0.99,
          "p90_m": 1.623,
          "rain_day_mm": 7.8,
          "rain_cum_mm": 17.7,
          "p_min_hpa": 1019.6,
          "wind_max_kmh": 34.3,
          "wind_dir_deg": 268.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.979,
        "p10_m": 1.606,
        "p50_m": 1.988,
        "p90_m": 2.385,
        "max_m": 2.61,
        "n_ge_2_5m": 4,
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
