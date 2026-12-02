"""Discover all hydrometric stations in the Sienne watershed via Hub'Eau API v2."""
import json
import requests

BASE = "https://hubeau.eaufrance.fr/api/v2/hydrometrie"

# Search stations in Manche (50) and Calvados (14) around the Sienne watershed
# Sienne watershed bounding box: roughly lon -1.65 to -0.95, lat 48.72 to 49.08
params = {
    "bbox": "-1.65,48.72,-0.95,49.08",
    "size": 200,
    "format": "json",
}
r = requests.get(f"{BASE}/referentiel/stations", params=params, timeout=30)
r.raise_for_status()
stations = r.json().get("data", [])

print(f"Found {len(stations)} stations in bounding box:\n")
sienne_stations = []
for s in stations:
    code = s.get("code_station", "")
    lib = s.get("libelle_station", "")
    river = s.get("libelle_cours_eau", "")
    en_service = s.get("en_service")
    ouv = (s.get("date_ouverture_station") or "")[:10]
    ferm = (s.get("date_fermeture_station") or "")[:10]
    lat = s.get("latitude_station")
    lon = s.get("longitude_station")
    if code.startswith("I7"):
        sienne_stations.append(s)
        print(
            f"{code:12s} | active={str(en_service):5s} | {ouv} -> {ferm or 'present':10s} | "
            f"({lat:.4f}, {lon:.4f}) | {river} | {lib}"
        )

# Test obs_elab grandeurs available for I711101001
print("\nTesting obs_elab grandeurs for I711101001 (Cérences):")
for g in ["HIXnJ", "HmnJ", "QmnJ", "QIXnJ", "HIXM", "QmM"]:
    r2 = requests.get(
        f"{BASE}/obs_elab",
        params={"code_entite": "I711101001", "grandeur_hydro_elab": g, "size": 2},
        timeout=30,
    )
    if r2.status_code == 200:
        d = r2.json()
        print(f"  {g:6s}: count={d.get('count')}, sample={d.get('data', [])[:1]}")
    else:
        print(f"  {g:6s}: HTTP {r2.status_code} {r2.text[:120]}")

# Also test code_site I7111010 for QmnJ / QIXnJ (sometimes Q is on site, H on station!)
print("\nTesting obs_elab on site I7111010:")
for g in ["HIXnJ", "QmnJ", "QIXnJ"]:
    r2 = requests.get(
        f"{BASE}/obs_elab",
        params={"code_entite": "I7111010", "grandeur_hydro_elab": g, "size": 2},
        timeout=30,
    )
    if r2.status_code == 200:
        d = r2.json()
        print(f"  {g:6s}: count={d.get('count')}, sample={d.get('data', [])[:1]}")
    else:
        print(f"  {g:6s}: HTTP {r2.status_code}")

# Test observations_tr (real-time)
print("\nTesting observations_tr for I711101001:")
for g in ["H", "Q"]:
    r3 = requests.get(
        f"{BASE}/observations_tr",
        params={"code_entite": "I711101001", "grandeur_hydro": g, "size": 2},
        timeout=30,
    )
    d = r3.json()
    print(f"  TR {g}: count={d.get('count')}, latest={d.get('data', [])[:1]}")
