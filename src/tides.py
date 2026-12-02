"""
Astronomical tidal coefficient estimator for the English Channel / Havre de la Sienne
(Granville / Regnéville-sur-Mer), using Meeus lunar-solar mean longitudes and the
four principal semi-diurnal harmonic constituents (M2, S2, N2, K2) plus the 18.6-year
lunar nodal cycle and ~36h age-of-tide lag characteristic of the Channel.
"""
from __future__ import annotations

import numpy as np
import pandas as pd

# Reference J2000.0 epoch: 2000-01-01 12:00 UTC
J2000 = pd.Timestamp("2000-01-01 12:00:00")
AGE_OF_TIDE_DAYS = 1.5  # ~36 hours lag in the English Channel (Granville / Brest)


def estimate_tide_features(dates: pd.Series | pd.DatetimeIndex) -> pd.DataFrame:
    """
    Compute deterministic daily astronomical tidal indicators for Havre de la Sienne:
      - tide_coeff_est: estimated French SHOM-like tidal coefficient (20..120)
      - tide_is_vive_eau: 1 if coeff >= 85 (spring tides / grandes marées)
      - tide_is_grande_maree: 1 if coeff >= 95
      - tide_spring_neap_cos: cos(2*(s-h)) spring-neap phase (+1 spring, -1 neap)
      - tide_granville_hw_m: approximate high-water level at Granville (m above chart datum)
    """
    dt = pd.DatetimeIndex(pd.to_datetime(dates))
    # Days since J2000.0 (shifted by age of tide)
    d = (dt - J2000).total_seconds() / 86400.0 - AGE_OF_TIDE_DAYS
    d = np.asarray(d, dtype=float)

    # Mean astronomical longitudes in radians (Meeus)
    deg2rad = np.pi / 180.0
    s = (218.3164477 + 13.17639648 * d) * deg2rad  # Moon mean longitude
    h = (280.4664567 + 0.98564736 * d) * deg2rad   # Sun mean longitude
    p = (83.3532465 + 0.11140353 * d) * deg2rad    # Lunar perigee
    N = (125.04452 - 0.05295377 * d) * deg2rad     # Lunar ascending node

    # Nodal modulation of M2 (~ +-3.7%)
    f_m2 = 1.0 - 0.037 * np.cos(N)

    # Complex semi-diurnal envelope relative to M2 (Brest/Granville ratios)
    # M2 + S2 + N2 + K2
    z = (
        f_m2
        + 0.353 * np.exp(1j * 2.0 * (s - h))
        + 0.206 * np.exp(-1j * (s - p))
        + 0.100 * np.exp(1j * 2.0 * s)
    )
    amp = np.abs(z)
    coeff = np.clip(amp * 70.5, 20.0, 120.0)

    # Approximate high-water height at Granville (chart datum):
    # coeff 45 -> ~10.0m, coeff 95 -> ~12.8m, coeff 115 -> ~13.9m
    hw_granville = 7.45 + 0.056 * coeff

    return pd.DataFrame(
        {
            "date": dt.normalize(),
            "tide_coeff_est": np.round(coeff, 1),
            "tide_is_vive_eau": (coeff >= 85.0).astype(int),
            "tide_is_grande_maree": (coeff >= 95.0).astype(int),
            "tide_spring_neap_cos": np.round(np.cos(2.0 * (s - h)), 4),
            "tide_granville_hw_m": np.round(hw_granville, 2),
        }
    )


if __name__ == "__main__":
    # Sanity check against known historic spring/neap tides (e.g. Mar 21, 2015 "marée du siècle" = coeff 119)
    test_dates = pd.to_datetime([
        "2015-03-21",  # Marée du siècle (SHOM: 119)
        "2015-03-14",  # Neap tide (SHOM: ~40-45)
        "2024-03-11",  # Grande marée (SHOM: 115)
        "2026-12-02",  # Today
        "2026-12-03",
        "2026-12-04",
        "2026-12-05",
    ])
    print(estimate_tide_features(test_dates).to_string(index=False))
