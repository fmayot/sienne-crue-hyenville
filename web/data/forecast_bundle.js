window.EMBEDDED_FORECAST = {
  "generated_at": "2026-12-30 10:10:15",
  "issue_date": "2026-12-30",
  "site": "La Sienne à Cérences (I711101001) -> Hyenville",
  "thresholds_m": {
    "watch": 2.5,
    "high": 2.8,
    "flood": 3.0
  },
  "current_state": {
    "cerences_h_day_max_m": 0.859,
    "cerences_latest_rt": {
      "H": {
        "time_local": "2026-12-30 08:30",
        "value": 0.858
      },
      "Q": {
        "time_local": "2026-12-30 08:30",
        "value": 10.4
      }
    },
    "sainte_cecile_latest_rt": {
      "H": {
        "time_local": "2026-12-30 10:30",
        "value": 0.767
      },
      "Q": {
        "time_local": "2026-12-30 10:30",
        "value": 2.32
      }
    },
    "airou_latest_rt": {
      "H": {
        "time_local": "2026-12-30 08:50",
        "value": 0.525
      },
      "Q": {
        "time_local": "2026-12-30 08:50",
        "value": 2.2
      }
    },
    "soulles_latest_rt": {
      "H": {
        "time_local": "2026-12-30 09:00",
        "value": 0.518
      },
      "Q": {
        "time_local": "2026-12-30 09:00",
        "value": 4.19
      }
    },
    "rain_past_7d_mm": 37.4,
    "soil_moisture_7_28": 0.352
  },
  "recent_history": [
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
      "h_max_m": 0.886
    },
    {
      "date": "2026-12-30",
      "h_max_m": 0.859
    }
  ],
  "forecasts": [
    {
      "horizon_days": 1,
      "tier": 1,
      "target_date": "2026-12-31",
      "pred_consensus_m": 1.408,
      "pred_p10_m": 0.893,
      "pred_p90_m": 1.868,
      "nwp_spread_m": 0.076,
      "prob_watch_2_5m": 0.0004,
      "prob_high_2_8m": 0.0001,
      "prob_flood_3_0m": 0.0,
      "fcst_rain_day_mm": 21.5,
      "fcst_rain_cum_mm": 21.5,
      "tide_coeff_est": 64.2,
      "granville_hw_m": 11.04,
      "pressure_min_hpa": 1000.5,
      "wind_max_kmh": 54.7,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 1.496,
          "p10_m": 0.897,
          "p90_m": 1.868,
          "rain_day_mm": 26.2,
          "rain_cum_mm": 26.2,
          "p_min_hpa": 1000.5,
          "wind_max_kmh": 54.7,
          "wind_dir_deg": 273.0
        },
        "ecmwf": {
          "pred_m": 1.345,
          "p10_m": 0.893,
          "p90_m": 1.486,
          "rain_day_mm": 16.2,
          "rain_cum_mm": 16.2,
          "p_min_hpa": 1000.5,
          "wind_max_kmh": 34.8,
          "wind_dir_deg": 269.0
        },
        "gfs": {
          "pred_m": 1.469,
          "p10_m": 0.902,
          "p90_m": 1.661,
          "rain_day_mm": 22.0,
          "rain_cum_mm": 22.0,
          "p_min_hpa": 1000.5,
          "wind_max_kmh": 38.7,
          "wind_dir_deg": 286.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.247,
        "p10_m": 0.995,
        "p50_m": 1.32,
        "p90_m": 1.437,
        "max_m": 1.596,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 1,
        "baro_surge_cm": 12.5,
        "estuary_notes": [
          "Vent d'ouest/SO soutenu (55 km/h)"
        ]
      }
    },
    {
      "horizon_days": 2,
      "tier": 1,
      "target_date": "2027-01-01",
      "pred_consensus_m": 1.849,
      "pred_p10_m": 1.04,
      "pred_p90_m": 2.495,
      "nwp_spread_m": 0.174,
      "prob_watch_2_5m": 0.0769,
      "prob_high_2_8m": 0.0272,
      "prob_flood_3_0m": 0.0139,
      "fcst_rain_day_mm": 17.9,
      "fcst_rain_cum_mm": 39.4,
      "tide_coeff_est": 56.3,
      "granville_hw_m": 10.6,
      "pressure_min_hpa": 987.1,
      "wind_max_kmh": 70.9,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.146,
          "p10_m": 1.04,
          "p90_m": 2.495,
          "rain_day_mm": 20.3,
          "rain_cum_mm": 46.5,
          "p_min_hpa": 987.1,
          "wind_max_kmh": 70.9,
          "wind_dir_deg": 266.0
        },
        "ecmwf": {
          "pred_m": 1.756,
          "p10_m": 1.069,
          "p90_m": 1.947,
          "rain_day_mm": 21.5,
          "rain_cum_mm": 37.7,
          "p_min_hpa": 987.1,
          "wind_max_kmh": 56.1,
          "wind_dir_deg": 265.0
        },
        "gfs": {
          "pred_m": 1.789,
          "p10_m": 1.046,
          "p90_m": 1.943,
          "rain_day_mm": 11.8,
          "rain_cum_mm": 33.9,
          "p_min_hpa": 987.1,
          "wind_max_kmh": 60.1,
          "wind_dir_deg": 266.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.741,
        "p10_m": 1.508,
        "p50_m": 1.704,
        "p90_m": 2.017,
        "max_m": 2.152,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 2,
        "baro_surge_cm": 25.9,
        "estuary_notes": [
          "Dépression creuse (987 hPa, surcote ~+26 cm)",
          "Vent d'ouest/SO soutenu (71 km/h)"
        ]
      }
    },
    {
      "horizon_days": 3,
      "tier": 1,
      "target_date": "2027-01-02",
      "pred_consensus_m": 1.931,
      "pred_p10_m": 1.053,
      "pred_p90_m": 2.556,
      "nwp_spread_m": 0.094,
      "prob_watch_2_5m": 0.1522,
      "prob_high_2_8m": 0.0686,
      "prob_flood_3_0m": 0.0397,
      "fcst_rain_day_mm": 2.3,
      "fcst_rain_cum_mm": 41.7,
      "tide_coeff_est": 52.0,
      "granville_hw_m": 10.36,
      "pressure_min_hpa": 997.6,
      "wind_max_kmh": 33.5,
      "by_weather_model": {
        "meteofrance": {
          "pred_m": 2.086,
          "p10_m": 1.147,
          "p90_m": 2.556,
          "rain_day_mm": 2.1,
          "rain_cum_mm": 48.7,
          "p_min_hpa": 997.6,
          "wind_max_kmh": 33.5,
          "wind_dir_deg": 311.0
        },
        "ecmwf": {
          "pred_m": 1.926,
          "p10_m": 1.127,
          "p90_m": 2.261,
          "rain_day_mm": 2.7,
          "rain_cum_mm": 40.4,
          "p_min_hpa": 997.6,
          "wind_max_kmh": 24.5,
          "wind_dir_deg": 302.0
        },
        "gfs": {
          "pred_m": 1.844,
          "p10_m": 1.053,
          "p90_m": 2.136,
          "rain_day_mm": 2.1,
          "rain_cum_mm": 35.9,
          "p_min_hpa": 997.6,
          "wind_max_kmh": 29.3,
          "wind_dir_deg": 314.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.892,
        "p10_m": 1.576,
        "p50_m": 1.868,
        "p90_m": 2.193,
        "max_m": 2.424,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 15.4,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 4,
      "tier": 1,
      "target_date": "2027-01-03",
      "pred_consensus_m": 1.634,
      "pred_p10_m": 0.966,
      "pred_p90_m": 2.092,
      "nwp_spread_m": 0.035,
      "prob_watch_2_5m": 0.0717,
      "prob_high_2_8m": 0.032,
      "prob_flood_3_0m": 0.0189,
      "fcst_rain_day_mm": 1.1,
      "fcst_rain_cum_mm": 39.2,
      "tide_coeff_est": 51.8,
      "granville_hw_m": 10.35,
      "pressure_min_hpa": 1009.4,
      "wind_max_kmh": 18.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.663,
          "p10_m": 0.992,
          "p90_m": 1.95,
          "rain_day_mm": 1.2,
          "rain_cum_mm": 41.6,
          "p_min_hpa": 1009.4,
          "wind_max_kmh": 18.9,
          "wind_dir_deg": 333.0
        },
        "gfs": {
          "pred_m": 1.585,
          "p10_m": 0.966,
          "p90_m": 1.77,
          "rain_day_mm": 1.0,
          "rain_cum_mm": 36.9,
          "p_min_hpa": 1009.4,
          "wind_max_kmh": 30.8,
          "wind_dir_deg": 328.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.691,
        "p10_m": 1.343,
        "p50_m": 1.653,
        "p90_m": 2.092,
        "max_m": 2.574,
        "n_ge_2_5m": 1,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 3.6,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 5,
      "tier": 2,
      "target_date": "2027-01-04",
      "pred_consensus_m": 1.405,
      "pred_p10_m": 0.929,
      "pred_p90_m": 1.835,
      "nwp_spread_m": 0.028,
      "prob_watch_2_5m": 0.0439,
      "prob_high_2_8m": 0.0204,
      "prob_flood_3_0m": 0.0125,
      "fcst_rain_day_mm": 1.1,
      "fcst_rain_cum_mm": 40.3,
      "tide_coeff_est": 54.7,
      "granville_hw_m": 10.51,
      "pressure_min_hpa": 1005.8,
      "wind_max_kmh": 33.9,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.401,
          "p10_m": 1.001,
          "p90_m": 1.606,
          "rain_day_mm": 1.3,
          "rain_cum_mm": 42.9,
          "p_min_hpa": 1005.8,
          "wind_max_kmh": 33.9,
          "wind_dir_deg": 175.0
        },
        "gfs": {
          "pred_m": 1.373,
          "p10_m": 0.929,
          "p90_m": 1.486,
          "rain_day_mm": 0.8,
          "rain_cum_mm": 37.7,
          "p_min_hpa": 1005.8,
          "wind_max_kmh": 30.9,
          "wind_dir_deg": 290.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.492,
        "p10_m": 1.252,
        "p50_m": 1.442,
        "p90_m": 1.835,
        "max_m": 2.25,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 7.2,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 6,
      "tier": 2,
      "target_date": "2027-01-05",
      "pred_consensus_m": 1.467,
      "pred_p10_m": 0.877,
      "pred_p90_m": 1.917,
      "nwp_spread_m": 0.1,
      "prob_watch_2_5m": 0.0781,
      "prob_high_2_8m": 0.0407,
      "prob_flood_3_0m": 0.0265,
      "fcst_rain_day_mm": 3.4,
      "fcst_rain_cum_mm": 43.6,
      "tide_coeff_est": 59.0,
      "granville_hw_m": 10.75,
      "pressure_min_hpa": 1006.5,
      "wind_max_kmh": 36.4,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.429,
          "p10_m": 0.942,
          "p90_m": 1.463,
          "rain_day_mm": 3.1,
          "rain_cum_mm": 46.0,
          "p_min_hpa": 1006.5,
          "wind_max_kmh": 36.4,
          "wind_dir_deg": 278.0
        },
        "gfs": {
          "pred_m": 1.368,
          "p10_m": 0.877,
          "p90_m": 1.424,
          "rain_day_mm": 3.6,
          "rain_cum_mm": 41.3,
          "p_min_hpa": 1006.5,
          "wind_max_kmh": 41.3,
          "wind_dir_deg": 242.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.567,
        "p10_m": 1.272,
        "p50_m": 1.603,
        "p90_m": 1.917,
        "max_m": 2.245,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 6.5,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    },
    {
      "horizon_days": 7,
      "tier": 2,
      "target_date": "2027-01-06",
      "pred_consensus_m": 1.623,
      "pred_p10_m": 0.892,
      "pred_p90_m": 2.196,
      "nwp_spread_m": 0.254,
      "prob_watch_2_5m": 0.1486,
      "prob_high_2_8m": 0.0883,
      "prob_flood_3_0m": 0.0617,
      "fcst_rain_day_mm": 12.3,
      "fcst_rain_cum_mm": 56.0,
      "tide_coeff_est": 63.4,
      "granville_hw_m": 11.0,
      "pressure_min_hpa": 1006.6,
      "wind_max_kmh": 40.5,
      "by_weather_model": {
        "ecmwf": {
          "pred_m": 1.938,
          "p10_m": 1.158,
          "p90_m": 2.196,
          "rain_day_mm": 23.5,
          "rain_cum_mm": 69.5,
          "p_min_hpa": 1006.6,
          "wind_max_kmh": 40.5,
          "wind_dir_deg": 266.0
        },
        "gfs": {
          "pred_m": 1.316,
          "p10_m": 0.892,
          "p90_m": 1.364,
          "rain_day_mm": 1.1,
          "rain_cum_mm": 42.4,
          "p_min_hpa": 1006.6,
          "wind_max_kmh": 38.3,
          "wind_dir_deg": 300.0
        }
      },
      "ecmwf_ensemble": {
        "n_members": 51,
        "mean_m": 1.637,
        "p10_m": 1.345,
        "p50_m": 1.615,
        "p90_m": 1.955,
        "max_m": 2.085,
        "n_ge_2_5m": 0,
        "n_ge_2_8m": 0,
        "n_ge_3_0m": 0,
        "pct_ge_3_0m": 0.0
      },
      "hyenville_risk": {
        "alert_code": "GREEN",
        "alert_label": "VERT — SITUATION NORMALE",
        "estuary_braking_score": 0,
        "baro_surge_cm": 6.4,
        "estuary_notes": [
          "Écoulement estuarien libre (pas de bouchon marée/surcote)"
        ]
      }
    }
  ]
};
