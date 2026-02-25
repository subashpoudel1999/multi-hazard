"""
02_render_scores.py
-------------------
Renders each county's 5 GeoTIFF score rasters into PNG images
that the Flutter dashboard app can display as assets.

Score files expected per county (in 0_all_counties_mhri/{county_key}/):
    {county_key}_H_Score.tif
    {county_key}_E_Score.tif
    {county_key}_S_Score.tif
    {county_key}_AC_Score.tif
    {county_key}_MHRI_Score.tif

Special case: if a pre-made PNG already exists in 0_all_counties_mhri/MHRI/
for the MHRI score, that file is copied directly instead of re-rendering.

Outputs go to:
    asbpa_dashboard/assets/score_images/{county_key}_{score}_Score.png

Run from the project root (1. ASBPA/):
    python python_scripts/02_render_scores.py
"""

import os
import sys
import shutil
import numpy as np
import matplotlib
matplotlib.use("Agg")           # headless rendering – no display required
import matplotlib.pyplot as plt
import matplotlib.colors as mcolors
import rasterio
from rasterio.enums import ColorInterp
from pathlib import Path

# ── Paths ──────────────────────────────────────────────────────────────────
SCRIPT_DIR   = Path(__file__).parent
PROJECT_ROOT = SCRIPT_DIR.parent
INPUT_DIR    = PROJECT_ROOT / "0_all_counties_mhri"
MHRI_PNG_DIR = INPUT_DIR / "MHRI"
OUTPUT_DIR   = PROJECT_ROOT / "asbpa_dashboard" / "assets" / "score_images"

# ── Score metadata ─────────────────────────────────────────────────────────
SCORES = {
    "H_Score":    ("Hazard Score",            "Reds",      "Score (0–1)"),
    "E_Score":    ("Exposure Score",          "YlOrBr",    "Score (0–1)"),
    "S_Score":    ("Susceptibility Score",    "Purples",   "Score (0–1)"),
    "AC_Score":   ("Adaptive Capacity Score", "Greens",    "Score (0–1)"),
    "MHRI_Score": ("MHRI Composite Score",    "RdYlGn_r",  "Score (0–1)"),
}


def render_tif_to_png(tif_path: Path, out_path: Path, title: str,
                      cmap: str, cbar_label: str) -> bool:
    """Read a GeoTIFF and save a PNG visualization with colorbar."""
    try:
        with rasterio.open(tif_path) as src:
            data = src.read(1).astype(np.float32)
            nodata = src.nodata

        # Mask no-data values
        if nodata is not None:
            data = np.where(data == nodata, np.nan, data)
        data = np.where(np.isinf(data), np.nan, data)   # catch +/-inf

        valid = data[~np.isnan(data)]
        if valid.size == 0:
            print(f"    WARN: no valid pixels in {tif_path.name}, skipping")
            return False

        vmin, vmax = float(np.nanpercentile(valid, 2)), float(np.nanpercentile(valid, 98))
        if vmin == vmax:
            vmin, vmax = float(valid.min()), float(valid.max())
        if vmin == vmax:
            vmin, vmax = 0.0, 1.0

        fig, ax = plt.subplots(figsize=(6, 5), facecolor="#0D1B2A")
        ax.set_facecolor("#0D1B2A")

        norm = mcolors.Normalize(vmin=vmin, vmax=vmax)
        im = ax.imshow(data, cmap=cmap, norm=norm, interpolation="nearest")

        cbar = fig.colorbar(im, ax=ax, fraction=0.046, pad=0.04)
        cbar.set_label(cbar_label, color="white", fontsize=9)
        cbar.ax.yaxis.set_tick_params(color="white", labelcolor="white",
                                      labelsize=8)

        ax.set_title(title, color="white", fontsize=11, fontweight="bold",
                     pad=8)
        ax.axis("off")

        plt.tight_layout(pad=0.5)
        plt.savefig(out_path, dpi=150, bbox_inches="tight",
                    facecolor="#0D1B2A")
        plt.close(fig)
        return True

    except Exception as exc:
        print(f"    ERROR rendering {tif_path.name}: {exc}")
        return False


def main():
    if not INPUT_DIR.exists():
        print(f"ERROR: Input directory not found:\n  {INPUT_DIR}")
        sys.exit(1)

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    county_folders = sorted([
        d for d in INPUT_DIR.iterdir()
        if d.is_dir() and d.name != "MHRI"
    ])

    if not county_folders:
        print("ERROR: No county folders found in 0_all_counties_mhri/")
        sys.exit(1)

    print(f"Found {len(county_folders)} county folders.")
    print(f"Output directory: {OUTPUT_DIR}\n")

    total_ok = total_skip = total_err = 0

    for county_folder in county_folders:
        county_key = county_folder.name
        print(f"  [{county_key}]")

        for score_code, (label, cmap, cbar_label) in SCORES.items():
            out_png = OUTPUT_DIR / f"{county_key}_{score_code}.png"

            # Skip if already rendered
            if out_png.exists():
                total_skip += 1
                continue

            # For MHRI, try to use the pre-made PNG first
            if score_code == "MHRI_Score":
                premade = MHRI_PNG_DIR / f"{county_key}_MHRI_Visualization.png"
                if premade.exists():
                    shutil.copy(premade, out_png)
                    print(f"    {score_code}: copied pre-made PNG")
                    total_ok += 1
                    continue

            tif_path = county_folder / f"{county_key}_{score_code}.tif"
            if not tif_path.exists():
                print(f"    {score_code}: TIF not found – {tif_path.name}")
                total_err += 1
                continue

            title = f"{county_key.replace('_', ' ')}\n{label}"
            ok = render_tif_to_png(tif_path, out_png, title, cmap, cbar_label)
            if ok:
                print(f"    {score_code}: rendered OK")
                total_ok += 1
            else:
                total_err += 1

    print(f"\n{'-'*50}")
    print(f"Done.  Rendered: {total_ok}  |  Skipped: {total_skip}  |  Errors: {total_err}")
    print(f"PNG files in: {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
