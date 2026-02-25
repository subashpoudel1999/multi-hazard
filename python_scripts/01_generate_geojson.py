"""
01_generate_geojson.py
----------------------
Converts the ALL_states_merged.shp shapefile into a GeoJSON file
that the Flutter app reads to draw county polygons on the map.

Adds two derived fields:
  - county_key   : matches the folder names in 0_all_counties_mhri/
                   e.g. "Alameda_CA", "Grays_Harbor_WA"
  - display_name : human-readable label from NAMELSAD
                   e.g. "Alameda County, California"
  - state_code   : two-letter state abbreviation ("CA", "OR", "WA")

Run from the project root (1. ASBPA/):
    python python_scripts/01_generate_geojson.py
"""

import os
import sys
import geopandas as gpd
from pathlib import Path

# ── Paths ──────────────────────────────────────────────────────────────────
SCRIPT_DIR   = Path(__file__).parent
PROJECT_ROOT = SCRIPT_DIR.parent
SHP_PATH     = PROJECT_ROOT / "0. shapefiles" / "ALL_states_merged.shp"
OUT_PATH     = PROJECT_ROOT / "asbpa_dashboard" / "assets" / "counties.geojson"

# STATEFP → two-letter abbreviation
STATE_MAP = {"06": "CA", "41": "OR", "53": "WA"}


def namelsad_to_key(namelsad: str, statefp: str) -> str:
    """
    Convert shapefile NAMELSAD + STATEFP into the folder key used in
    0_all_counties_mhri/.

    Examples:
      "Alameda County, California",      "06" → "Alameda_CA"
      "Contra Costa County, California", "06" → "Contra_Costa_CA"
      "Grays Harbor County, Washington", "53" → "Grays_Harbor_WA"
      "San Luis Obispo County, ...",     "06" → "San_Luis_Obispo_CA"
    """
    # Strip everything from " County" onward
    county_name = namelsad.split(" County")[0].strip()
    # Replace spaces with underscores
    county_name_clean = county_name.replace(" ", "_")
    # Look up state abbreviation
    state = STATE_MAP.get(str(statefp).zfill(2), "")
    return f"{county_name_clean}_{state}"


def main():
    if not SHP_PATH.exists():
        print(f"ERROR: Shapefile not found at:\n  {SHP_PATH}")
        sys.exit(1)

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)

    print(f"Reading shapefile: {SHP_PATH}")
    gdf = gpd.read_file(SHP_PATH)
    print(f"  {len(gdf)} features loaded, CRS: {gdf.crs}")

    # Ensure WGS84 (flutter_map expects lat/lng)
    if gdf.crs and gdf.crs.to_epsg() != 4326:
        print("  Reprojecting to EPSG:4326 (WGS84)...")
        gdf = gdf.to_crs("EPSG:4326")

    # Build derived fields
    gdf["county_key"]   = gdf.apply(
        lambda r: namelsad_to_key(r["NAMELSAD"], r["STATEFP"]), axis=1
    )
    gdf["display_name"] = gdf["NAMELSAD"]
    gdf["state_code"]   = gdf["STATEFP"].apply(
        lambda fp: STATE_MAP.get(str(fp).zfill(2), "")
    )

    # Keep only what the Flutter app needs
    out_gdf = gdf[["geometry", "county_key", "display_name", "state_code"]]

    print(f"Writing GeoJSON: {OUT_PATH}")
    out_gdf.to_file(OUT_PATH, driver="GeoJSON")

    # Sanity-check output
    print("\nSample county keys generated:")
    for key in sorted(out_gdf["county_key"].tolist())[:8]:
        print(f"  {key}")
    print(f"  ... ({len(out_gdf)} total counties)")
    print("\nDone! counties.geojson written to Flutter assets.")


if __name__ == "__main__":
    main()
