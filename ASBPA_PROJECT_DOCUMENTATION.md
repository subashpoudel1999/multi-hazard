# ASBPA Project Documentation
## Multi-Hazard Resilience Index (MHRI) for Pacific Coast Counties

---

## 1. Project Overview

This project computes a **Multi-Hazard Resilience Index (MHRI)** for coastal counties across California, Oregon, and Washington. The index integrates 44+ environmental, demographic, and socioeconomic parameters to quantify coastal hazard risk and adaptive capacity at a 1 km spatial resolution.

| Item | Value |
|------|-------|
| Project | American Shore and Beach Preservation Association (ASBPA) |
| Coverage | 60 counties — 29 CA, 12 OR, 19 WA |
| Spatial Resolution | 1 km × 1 km rasters |
| Coordinate Reference System | EPSG:5070 (USA Contiguous Albers Equal Area Conic) |
| Master Raster Extent | 716 × 1920 pixels |
| Total Parameter Raster Files | ~2,642 (60 counties × 44 parameters) |
| Parameter Categories | Hazard (A), Exposure (B), Sensitivity (C), Adaptive Capacity (D) |

---

## 2. Directory Structure

```
1. ASBPA/
│
├── [Root Data Files]
│   ├── 0.master_raster_filepath_definitive.csv   ← Index of all 2,642 raster paths
│   ├── 0.processing_summary_log_definitive.csv   ← Processing status log
│   ├── county_file_map.csv                       ← County → shapefile + SLR raster map
│   ├── gee_asset_list.csv                        ← Google Earth Engine asset IDs
│   ├── pacific_coast_master_1km_epsg5070.tif     ← Master 1km raster grid
│   ├── Annual_NLCD_LndCov_2023_CU_C1V0.tif      ← NLCD 2023 land cover source
│   ├── nlcd_final_production_results.csv
│   ├── nlcd_parameter_final_summary.csv
│   ├── b_1_land_percentage_results.csv
│   ├── b_1_land_percentage_corrected_results.csv
│   ├── d_4_open_area_results.csv
│   ├── d_4_open_area_summary.csv
│   ├── ASBPA_Shapefile_Metadata_Report.json
│   ├── ASBPA_Shapefile_Metadata_Report.txt
│   ├── summary_statistics.json
│   └── detailed_metadata.json
│
├── [Shapefiles & Geographic Data]
│   └── 0. shapefiles/
│       ├── CA_merged.shp, OR_merged.shp, WA_merged.shp, ALL_states_merged.shp
│       ├── shore_ca.shp, shore_or.shp, shore_wa.shp
│       ├── inland_ca.shp, inland_or.shp, inland_wa.shp
│       ├── czma_state.shp, all_states.geojson
│       ├── mhri_all_counties_combined.shp
│       └── [Individual county .shp files for all 60 counties]
│
├── [HAZARD Parameters — A Series]
│   ├── a1_sea_level_rise_trend/        ← {CA|OR|WA}/{County}_slr_trend_lecz.tif
│   ├── a2_maximum_of_maximum/          ← {CA|OR|WA}/{County}_mom_*.tif
│   ├── a3_max_water_above_mhhw/        ← {County}_max_water_*.tif
│   ├── a4_annual_high_tide_flood_days/ ← {County}_htf_*.tif + GeoJSON shapefiles
│   ├── a5_100yr_flood_data/            ← {CA|OR|WA}/{County}_flood_*.tif
│   ├── a6_coastal_erosion_rate/        ← {CA|OR|WA}/{County}_erosion_*.tif
│   ├── a7_vertical_land_motion/        ← {County}_vlm_*.tif + calibration_fix/
│   ├── a8_post_wildfire_debris_flow/   ← {County}_debris_*.tif
│   ├── a9_max_precipitation/           ← {CA|OR|WA}/{County}_precip_*.tif
│   ├── a10_t95_threshold/              ← {County}_t95_threshold_*.tif
│   ├── a11_t95_avg/                    ← {County}_t95_avg_*.tif
│   ├── a12_t5_threshold/               ← {County}_t5_threshold_*.tif
│   ├── a13_t5_avg/                     ← {County}_t5_avg_*.tif
│   ├── a14_wind_95_threshold/          ← {County}_wind95_*.tif
│   └── a15_wind_avg_extreme/           ← {County}_windavg_*.tif
│
├── [EXPOSURE Parameters — B Series]
│   ├── b_1_land_percentage/            ← {County}_land_pct_*.tif
│   ├── b_2_population_density/         ← {County}_popden_*.tif
│   ├── b_3_road_density/               ← {County}_road_*.tif
│   ├── b_4_residential_area_ra/        ← {County}_residential_*.tif
│   ├── b_5_agriculture_area_aa/        ← {County}_agriculture_*.tif
│   ├── b_6_natural_veg_naa/            ← {County}_natural_veg_*.tif
│   ├── b_7_wetlands_area_wa/           ← {County}_wetlands_*.tif
│   ├── b_8_water_bodies_wba/           ← {County}_water_*.tif
│   ├── b_9_prj_lecz/                   ← {CA|OR|WA}/LAND_LECZ_*/LECZ_*/{County}_lecz_*.tif
│   ├── b_10_presence_of_power_plants/  ← {County}_powerplant_*.tif
│   ├── b_11_presence_of_aerodromes/    ← {County}_aerodrome_*.tif
│   └── b_12_presence_of_principal_port/ ← {County}_port_*.tif
│
├── [SENSITIVITY Parameters — C Series]
│   ├── c_1_population_below_5/         ← {County}_pop5_*.tif
│   ├── c_2_population_above_65/        ← {County}_pop65_*.tif
│   ├── c_3_road_density_in_lecz/       ← {County}_road_lecz_*.tif
│   ├── c_4_power_plants_in_lecz/       ← {County}_pp_lecz_*.tif
│   ├── c_5_aerodromes_in_lecz/         ← {County}_aero_lecz_*.tif
│   ├── c_6_emergency_shelters_in_lecz/ ← {County}_shelter_lecz_*.tif
│   ├── c_7_pct_ra_in_lecz/             ← {County}_ra_lecz_*.tif
│   ├── c_8_pct_aa_in_lecz/             ← {County}_aa_lecz_*.tif
│   ├── c_9_pct_nva_in_lecz/            ← {County}_nva_lecz_*.tif
│   └── c_10_pct_wa_in_lecz/            ← {County}_wa_lecz_*.tif
│
├── [ADAPTIVE CAPACITY Parameters — D Series]
│   ├── d_1_higher_education_percentage/ ← {County}_highered_*.tif
│   ├── d_1_higher_education_population/ ← ACS data + rasters
│   ├── d_2_median_family_income_rasters/ ← {County}_income_*.tif
│   ├── d_3_emergency_shelters/          ← {County}_shelter_*.tif + GeoJSON/SHP
│   ├── d_4_open_area/                   ← {County}_openarea_*.tif
│   ├── d_5_economically_active_population/ ← {County}_labor_*.tif
│   ├── d_6_pct_wba_in_lecz/             ← {County}_wba_lecz_*.tif
│   └── d_7_pct_oa_in_lecz/              ← {County}_oa_lecz_*.tif
│
├── [MHRI Results]
│   ├── 0_all_counties_mhri/             ← Raw parameter files by county (60 folders)
│   │   └── {County}_{State}/
│   └── 0_complete_mhri/                 ← Normalized rasters by county (60 folders)
│       └── {County}_{State}/
│           └── {County}_{State}_H_normalized_parameters/
│
├── [Calibration]
│   ├── 0_calibration/                   ← Test runs and iterations
│   │   ├── a_1_sea_level_rise_slr/      ← SLR-specific calibration
│   │   ├── local_nlcd_test/             ← NLCD validation (SD, Multnomah, King)
│   │   ├── corrected_nlcd_test/         ← Corrected NLCD processing
│   │   ├── efficient_production/        ← Efficiency optimization (San Diego)
│   │   ├── pixel_by_pixel_calibration_report.txt
│   │   └── working_calibration_report.txt
│   ├── 0_calibration_analysis/          ← Global parameter statistics
│   │   └── parameter_statistics.csv
│   └── 0_calibration_normalized_rasters/ ← Normalized sample rasters
│       └── normalized_category_statistics.csv
│
├── [Census / Demographic Source Data]
│   ├── c1&2_population/ACS_{CA|OR|WA}/  ← ACSST5Y2023.S0101-Data.csv
│   │   └── TIGER_{CA|OR|WA}/             ← Census tract/block group shapefiles
│   ├── d_1_higher_education_population/ACS_{CA|OR|WA}/ ← ACSST5Y2023.S1501-Data.csv
│   ├── d_2_median_family_income_rasters/ACS_{CA|OR|WA}/ ← ACSDT5Y2023.B19113-Data.csv
│   └── d_5_economically_active_population/ACS_{CA|OR|WA}/ ← ACSST5Y2023.S2301-Data.csv
│
├── [Visualization Outputs]
│   ├── 0. diagrams/                     ← PNG maps, NPY arrays (county maps, grids)
│   ├── 0_city_tract_figures/            ← Census tract-level maps (Nov 2024)
│   ├── 0_county_heatmap_filtered/       ← Filtered heatmap CSVs and outputs
│   ├── 0_county_heatmap_10counties/     ← 10-county heatmap outputs
│   ├── 0_county_heatmap_10counties_final/ ← Final heatmap outputs
│   └── 0_census_tract/                  ← Trimmed census tract shapefiles (Huntington, Newport)
│
├── [Infrastructure Shapefiles]
│   ├── b_10_presence_of_power_plants/Power_Plants.shp
│   ├── b_11_presence_of_aerodromes/    ← Multiple airport category shapefiles
│   ├── b_12_presence_of_principal_port/Principal_Ports.shp
│   └── d_3_emergency_shelters/         ← Shelter location GeoJSON and SHP
│
├── [Miscellaneous]
│   ├── 0.all_hazard/                   ← Aggregated hazard data
│   ├── cache/                          ← ~200+ JSON cache files
│   ├── QGis Folder/                    ← QGIS project files
│   ├── mhri_ca/                        ← California MHRI project folder
│   ├── 0_conference files/             ← Conference presentation materials
│   ├── (outdated)b_1_land_percentage/  ← Archive: old B1 rasters (69 counties)
│   └── a7_vertical_land_motion/California_LLVS.txt ← CA vertical land motion data
│
└── [Jupyter Notebooks — 37 Total]
    ├── [Infrastructure]
    │   ├── 0_raster_file_creation.ipynb
    │   ├── 0_file_management.ipynb
    │   ├── 0_complete_mhri_workflow.ipynb
    │   ├── 0_nlcd_parameters.ipynb
    │   ├── 0_understanding_nfhl.ipynb
    │   └── 0_asset_upload_code.ipynb
    ├── [Hazard — A Series]
    │   ├── a1_sea_level_rise_trend_.ipynb (355 KB)
    │   ├── a2_maximum_inundation.ipynb
    │   ├── a3_monthly_highest_water_level.ipynb
    │   ├── a4_high_tide_flood_days.ipynb
    │   ├── a5_100yr_flood_hazard.ipynb
    │   ├── a6_coastal_erosion_rate.ipynb
    │   ├── a7_vertical_land_motion.ipynb
    │   └── a8_post_wildfire_debris_flow.ipynb
    ├── [Exposure — B Series]
    │   ├── b_1_pct_land.ipynb
    │   ├── b_2_population_density.ipynb
    │   ├── b_3_road_density.ipynb
    │   ├── b9_pct_lecz.ipynb
    │   ├── b_10_presence_of_power_plants.ipynb
    │   ├── b_11_presence_of_aerodromes.ipynb
    │   └── b_12_presence_of_principal_ports.ipynb
    ├── [Sensitivity — C Series]
    │   ├── c_1_2_population_below_5.ipynb
    │   ├── c_3_road_density_in_lecz.ipynb (410 KB)
    │   ├── c_4_powerplants_in_lecz.ipynb
    │   ├── c_5_aerodromes_in_lecz.ipynb
    │   └── c_6_emergency_shelters_in_lecz.ipynb
    ├── [Adaptive Capacity — D Series]
    │   ├── d_1_higher_education_population.ipynb
    │   ├── d_2_median_family_income.ipynb
    │   ├── d_3_emergency_shelters.ipynb
    │   └── d_5_economically_active_pop.ipynb
    └── [Visualization]
        ├── 0_hazards_diagram.ipynb (5.7 MB)
        ├── 0_complete_heatmap.ipynb
        ├── 0_heatmap.ipynb (3.5 MB)
        ├── 0_tract_diagram.ipynb
        ├── 0_diagrams.ipynb (1.4 MB)
        ├── 0_pixel_method.ipynb (1.0 MB)
        └── Untitled2.ipynb (experimental)
```

---

## 3. Core Infrastructure Notebooks

### `0_raster_file_creation.ipynb`
**Purpose:** Creates the master 1 km resolution raster grid for the entire Pacific Coast region.

| | |
|---|---|
| **Input** | `0. shapefiles/` — shore and inland shapefiles for CA, OR, WA |
| **Output** | `pacific_coast_master_1km_epsg5070.tif` (716 × 1920 px, 350,635 county pixels) |
| **CRS** | EPSG:5070 |
| **Steps** | Load all 60 county shapefiles → reproject to EPSG:5070 → create 1km grid → rasterize county boundaries → save master TIF |

---

### `0_file_management.ipynb`
**Purpose:** Builds the master file manifest mapping all county-parameter raster file paths.

| | |
|---|---|
| **Input** | Scans all parameter folders (`a*`, `b_*`, `c_*`, `d_*`) |
| **Output** | `0.master_raster_filepath_definitive.csv` (60 counties × 44 parameters = 2,642 paths) |
| **Output** | `0.processing_summary_log_definitive.csv` (processing status log) |
| **Key Functions** | `final_calibration_with_relative_paths()` — creates portable relative-path CSV |
| | `phase_1_build_processing_plan()` — scans folders, validates file matches |
| | `phase_2_execute_workflow()` — executes analysis functions from plan |
| **Notes** | Uses county manifest derived from `a6_coastal_erosion_rate` folder as the authoritative county list |

---

### `0_complete_mhri_workflow.ipynb`
**Purpose:** Orchestrates the full MHRI calculation — loads all parameter rasters, computes global statistics, applies normalization, and assembles final scores.

| | |
|---|---|
| **Input** | `0.master_raster_filepath_definitive.csv`, county shapefiles |
| **Output** | Normalized parameter rasters in `0_complete_mhri/{County}/{County}_{State}_H_normalized_parameters/` |
| **Steps** | Load master data → build file inventory → calculate global min/max per parameter → test normalization → validate file accessibility → memory/performance estimates |

---

### `0_nlcd_parameters.ipynb`
**Purpose:** Processes NLCD 2023 land cover data into 5 land-use percentage parameters (B4–B8).

| | |
|---|---|
| **Input** | `Annual_NLCD_LndCov_2023_CU_C1V0.tif` (NLCD 2023 source raster) |
| **Output** | `b_4_residential_area_ra/`, `b_5_agriculture_area_aa/`, `b_6_natural_veg_naa/`, `b_7_wetlands_area_wa/`, `b_8_water_bodies_wba/` |
| **Output** | `nlcd_final_production_results.csv`, `nlcd_parameter_final_summary.csv` |
| **Method** | Aggregates 30m NLCD pixels to 1km county rasters, calculates % coverage per NLCD class |

---

### `0_understanding_nfhl.ipynb`
**Purpose:** Documentation and exploration of the FEMA National Flood Hazard Layer (NFHL) data structure. Reference notebook for understanding how the 100-year flood hazard data (`a5`) was processed.

---

### `0_asset_upload_code.ipynb`
**Purpose:** Utilities for uploading raster assets to Google Earth Engine (GEE) for cloud-based processing.

| | |
|---|---|
| **Input** | `gee_asset_list.csv` (60-county GEE asset paths) |
| **Output** | GEE cloud assets for remote processing |

---

## 4. Hazard Parameter Notebooks (A-Series)

All hazard outputs are 1km rasters in EPSG:5070 stored at `a{N}_{name}/{STATE}/{County}_*.tif`.

---

### `a1_sea_level_rise_trend_.ipynb` *(355 KB — most comprehensive)*
**Purpose:** Calculate sea level rise trend (mm/year) for each county's LECZ pixels.

| | |
|---|---|
| **Input** | NOAA SLR monitoring station data (point locations with trend values) |
| **Input** | `b_9_prj_lecz/` — LECZ boundary polygons |
| **Input** | `0. shapefiles/` — county boundaries |
| **Output** | `a1_sea_level_rise_trend/{STATE}/{County}_slr_trend_lecz.tif` |
| **Method** | RBF (Radial Basis Function) spatial interpolation from NOAA tide gauge points → rasterized to 1km county grid |
| **Value Range** | −1.7 to +5.04 mm/year |
| **Coverage** | 51 of 60 counties have data (12,563 valid pixels) |
| **Notes** | Handles coastal and inland pixels separately; uses LECZ as primary spatial domain |

---

### `a2_maximum_inundation.ipynb`
**Purpose:** Maximum storm surge inundation depth for Category 1 and 2 hurricane scenarios.

| | |
|---|---|
| **Input** | NOAA storm surge inundation model outputs |
| **Output** | `a2_maximum_of_maximum/{STATE}/{County}_mom_*.tif` |
| **Value Range** | 0.656 to 8.204 m |
| **Coverage** | 481 county pixels |

---

### `a3_monthly_highest_water_level.ipynb`
**Purpose:** Maximum monthly water level above Mean Higher High Water (MHHW) baseline.

| | |
|---|---|
| **Input** | NOAA tide gauge water level records |
| **Output** | `a3_max_water_above_mhhw/{County}_max_water_*.tif` |
| **Value Range** | 0.0 to 1.673 m above MHHW |
| **Coverage** | 12,567 county pixels |

---

### `a4_high_tide_flood_days.ipynb`
**Purpose:** Annual frequency of "nuisance" high tide flooding events.

| | |
|---|---|
| **Input** | NOAA high tide flood day records |
| **Output** | `a4_annual_high_tide_flood_days/{County}_htf_*.tif` |
| **Output** | GeoJSON and SHP shapefiles of processed shoreline |
| **Value Range** | 0.0 to 11.88 days/year |
| **Coverage** | 12,566 county pixels |

---

### `a5_100yr_flood_hazard.ipynb`
**Purpose:** Percentage of each 1km pixel covered by FEMA 100-year (1% annual chance) flood zone.

| | |
|---|---|
| **Input** | FEMA National Flood Hazard Layer (NFHL) flood zone polygons |
| **Output** | `a5_100yr_flood_data/{STATE}/{County}_flood_*.tif` |
| **Value Range** | 0 to 100% |
| **Coverage** | 345,378 county pixels |

---

### `a6_coastal_erosion_rate.ipynb`
**Purpose:** Long-term coastal erosion/accretion rate from USGS shoreline data.

| | |
|---|---|
| **Input** | USGS Digital Shoreline Analysis System (DSAS) data |
| **Output** | `a6_coastal_erosion_rate/{STATE}/{County}_erosion_*.tif` |
| **Value Range** | −4.632 (accretion) to +17.588 (erosion) m/year |
| **Coverage** | 7,225 county pixels |
| **Notes** | This notebook's county manifest is used as the authoritative county list in `0_file_management.ipynb` |

---

### `a7_vertical_land_motion.ipynb`
**Purpose:** Vertical land motion (subsidence or uplift) from NOAA continuous GPS network.

| | |
|---|---|
| **Input** | NOAA VLM GPS station data + `a7_vertical_land_motion/California_LLVS.txt` |
| **Output** | `a7_vertical_land_motion/{STATE}/{County}_vlm_*.tif` |
| **Output** | `a7_vertical_land_motion/calibration_fix/` — corrected rasters for problem counties |
| **Value Range** | −10.726 to +11.325 mm/year |
| **Coverage** | 63,657 county pixels |
| **Notes** | A calibration fix was applied post-processing for select counties |

---

### `a8_post_wildfire_debris_flow.ipynb`
**Purpose:** Post-wildfire debris flow hazard probability based on USGS hazard assessments.

| | |
|---|---|
| **Input** | USGS post-wildfire debris flow hazard data |
| **Output** | `a8_post_wildfire_debris_flow/{County}_debris_*.tif` |
| **Value Range** | 0.0 to 0.866 (probability) |
| **Coverage** | 340,758 county pixels |

---

### Temperature & Wind Parameters (a9–a15)
These parameters were processed via climate data workflows (embedded in the MHRI workflow or standalone scripts).

| Code | Parameter | Source | Output Folder | Value Range |
|------|-----------|--------|---------------|-------------|
| a9 | Max precipitation Rx1day (mm/day), 2000–2024 | Climate reanalysis | `a9_max_precipitation/{STATE}/` | 0–269.4 |
| a10 | 95th percentile temperature threshold (°C) | Climate reanalysis | `a10_t95_threshold/` | 0–45.6 |
| a11 | Average of 95th percentile temperature days (°C) | Climate reanalysis | `a11_t95_avg/` | 0–47.1 |
| a12 | 5th percentile temperature threshold (°C) | Climate reanalysis | `a12_t5_threshold/` | −22.7 to +10.0 |
| a13 | Average of 5th percentile temperature days (°C) | Climate reanalysis | `a13_t5_avg/` | −25.8 to +8.7 |
| a14 | 95th percentile wind speed threshold (m/s) | Climate reanalysis | `a14_wind_95_threshold/` | 0–12.9 |
| a15 | Average extreme wind speed (m/s) | Climate reanalysis | `a15_wind_avg_extreme/` | 0–1.23×10³³* |

*a15 has a suspected outlier value — flagged during calibration.

---

## 5. Exposure Parameter Notebooks (B-Series)

> **Critical dependency:** `b9_pct_lecz.ipynb` produces the LECZ boundary that all C-series parameters depend on.

---

### `b_1_pct_land.ipynb`
**Purpose:** Percentage of each 1km pixel that is land (vs. water body).

| | |
|---|---|
| **Input** | Master raster grid, land/water classification |
| **Output** | `b_1_land_percentage/{County}_land_pct_*.tif` |
| **Output** | `b_1_land_percentage_results.csv`, `b_1_land_percentage_corrected_results.csv` |
| **Value Range** | 0–100% |
| **Coverage** | 345,377 county pixels |

---

### `b_2_population_density.ipynb`
**Purpose:** Population density per square kilometer from census data.

| | |
|---|---|
| **Input** | US Census Bureau spatial population data |
| **Output** | `b_2_population_density/{County}_popden_*.tif` |
| **Value Range** | 0–27,989.6 people/km² |
| **Coverage** | 337,098 county pixels |

---

### `b_3_road_density.ipynb`
**Purpose:** Road network density (total road length per km²).

| | |
|---|---|
| **Input** | Road network vector data |
| **Output** | `b_3_road_density/{County}_road_*.tif` |
| **Value Range** | 0–98.99 km/km² |
| **Coverage** | 334,595 county pixels |

---

### `b9_pct_lecz.ipynb` *(FOUNDATIONAL — used by all C-series)*
**Purpose:** Percentage of each pixel within the Low Elevation Coastal Zone (LECZ, defined as areas ≤5m above sea level).

| | |
|---|---|
| **Input** | Digital Elevation Model (DEM) |
| **Input** | `0. shapefiles/` — county boundaries |
| **Output** | `b_9_prj_lecz/{STATE}/LAND_LECZ_{County}/LECZ_{County}/{County}_lecz_*.tif` |
| **Output** | LECZ boundary polygons (SHP/GeoJSON) used by all C-series notebooks |
| **Value Range** | 0–100% |
| **Coverage** | 317,541 county pixels |
| **Notes** | LECZ is the primary spatial domain for C-series sensitivity parameters |

---

### `b_4` through `b_8` — NLCD Land Cover Classes

Produced by `0_nlcd_parameters.ipynb` from NLCD 2023.

| Code | Parameter | NLCD Class | Output Folder |
|------|-----------|------------|---------------|
| b4 | Residential area (%) | Developed classes | `b_4_residential_area_ra/` |
| b5 | Agriculture area (%) | Cropland/pasture | `b_5_agriculture_area_aa/` |
| b6 | Natural vegetation area (%) | Forest/shrub/grassland | `b_6_natural_veg_naa/` |
| b7 | Wetlands area (%) | Wetland classes | `b_7_wetlands_area_wa/` |
| b8 | Water bodies area (%) | Open water | `b_8_water_bodies_wba/` |

---

### Infrastructure Proximity Parameters (b10–b12)
All use a normalized proximity index (0 = far, 1 = at location) applied across county pixels.

| Code | Notebook | Infrastructure | Source | Output Folder | Range |
|------|----------|---------------|--------|---------------|-------|
| b10 | `b_10_presence_of_power_plants.ipynb` | Power plants | EIA database | `b_10_presence_of_power_plants/` | 0–1.0 |
| b11 | `b_11_presence_of_aerodromes.ipynb` | Airports/heliports | FAA (4 categories) | `b_11_presence_of_aerodromes/` | 0–1.0 |
| b12 | `b_12_presence_of_principal_ports.ipynb` | Major ports | USACE | `b_12_presence_of_principal_port/` | 0–0.996 |

Infrastructure shapefiles: `Power_Plants.shp`, multiple aerodrome SHPs (small, medium, large, heliports), `Principal_Ports.shp`

---

## 6. Sensitivity Parameter Notebooks (C-Series)

All C-series parameters restrict analysis to pixels **within the LECZ** (from `b_9_prj_lecz/`). LECZ pixel count: ~2,668.

---

### `c_1_2_population_below_5.ipynb`
**Purpose:** Calculates both C1 (population under 5 years) and C2 (population over 65 years) as percentages within the LECZ.

| | |
|---|---|
| **Input** | `c1&2_population/ACS_{STATE}/ACSST5Y2023.S0101-Data.csv` (ACS 2023 Table S0101) |
| **Input** | `c1&2_population/TIGER_{STATE}/` — census tract shapefiles |
| **Input** | `b_9_prj_lecz/` — LECZ boundaries |
| **Output** | `c_1_population_below_5/{County}_pop5_*.tif` |
| **Output** | `c_2_population_above_65/{County}_pop65_*.tif` |
| **Value Range C1** | 0.0–31.954% |
| **Value Range C2** | (similar range) |
| **Coverage** | 344,641 county pixels |

---

### `c_3_road_density_in_lecz.ipynb` *(410 KB — largest C-series notebook)*
**Purpose:** Road density specifically within LECZ boundaries.

| | |
|---|---|
| **Input** | Road network data + `b_9_prj_lecz/` LECZ boundaries |
| **Output** | `c_3_road_density_in_lecz/{County}_road_lecz_*.tif` |
| **Value Range** | 0.0–67.613 km/km² |
| **Coverage** | 2,668 LECZ pixels |

---

### `c_4_powerplants_in_lecz.ipynb`
**Purpose:** Power plant proximity index within LECZ.

| | |
|---|---|
| **Input** | `b_10_presence_of_power_plants/Power_Plants.shp` + `b_9_prj_lecz/` |
| **Output** | `c_4_power_plants_in_lecz/{County}_pp_lecz_*.tif` |
| **Value Range** | 0.0–0.9998 |
| **Coverage** | 2,668 LECZ pixels |

---

### `c_5_aerodromes_in_lecz.ipynb`
**Purpose:** Aerodrome proximity index within LECZ.

| | |
|---|---|
| **Input** | Aerodrome shapefiles + `b_9_prj_lecz/` |
| **Output** | `c_5_aerodromes_in_lecz/{County}_aero_lecz_*.tif` |
| **Value Range** | 0.0–0.9985 |

---

### `c_6_emergency_shelters_in_lecz.ipynb`
**Purpose:** Emergency shelter proximity within LECZ.

| | |
|---|---|
| **Input** | `d_3_emergency_shelters/` shelter locations + `b_9_prj_lecz/` |
| **Output** | `c_6_emergency_shelters_in_lecz/{County}_shelter_lecz_*.tif` |
| **Value Range** | 0.0–0.9990 |

---

### C7–C10 — NLCD Land Classes within LECZ
Overlay of NLCD land-use rasters (b4–b8) with LECZ boundaries.

| Code | Parameter | Input | Output Folder |
|------|-----------|-------|---------------|
| c7 | % Residential area in LECZ | b4 + b9 | `c_7_pct_ra_in_lecz/` |
| c8 | % Agriculture area in LECZ | b5 + b9 | `c_8_pct_aa_in_lecz/` |
| c9 | % Natural vegetation in LECZ | b6 + b9 | `c_9_pct_nva_in_lecz/` |
| c10 | % Wetlands area in LECZ | b7 + b9 | `c_10_pct_wa_in_lecz/` |

---

## 7. Adaptive Capacity Parameter Notebooks (D-Series)

All ACS data uses 5-year estimates (2023): **ACSST5Y2023** / **ACSDT5Y2023**

---

### `d_1_higher_education_population.ipynb`
**Purpose:** Percentage of population with a higher education degree (bachelor's or higher).

| | |
|---|---|
| **Input** | `d_1_higher_education_population/ACS_{STATE}/ACSST5Y2023.S1501-Data.csv` (ACS Table S1501) |
| **Input** | TIGER census tract shapefiles |
| **Output** | `d_1_higher_education_percentage/{County}_highered_*.tif` |
| **Value Range** | 0.0–87.35% |
| **Coverage** | 324,566 county pixels |

---

### `d_2_median_family_income.ipynb`
**Purpose:** Median family income as a proxy for economic adaptive capacity.

| | |
|---|---|
| **Input** | `d_2_median_family_income_rasters/ACS_{STATE}/ACSDT5Y2023.B19113-Data.csv` (ACS Table B19113) |
| **Output** | `d_2_median_family_income_rasters/{County}_income_*.tif` |
| **Value Range** | $31,510–$249,829 |
| **Coverage** | 307,759 county pixels |

---

### `d_3_emergency_shelters.ipynb`
**Purpose:** Proximity index to emergency shelter locations.

| | |
|---|---|
| **Input** | Emergency shelter location database |
| **Output** | `d_3_emergency_shelters/{County}_shelter_*.tif` |
| **Output** | `d_3_emergency_shelters/` GeoJSON and SHP files of shelter locations |
| **Value Range** | 0.0–1.0 proximity index |
| **Coverage** | 334,595 county pixels |

---

### `d_5_economically_active_pop.ipynb` *(273 KB)*
**Purpose:** Labor force participation rate as indicator of economic resilience.

| | |
|---|---|
| **Input** | `d_5_economically_active_population/ACS_{STATE}/ACSST5Y2023.S2301-Data.csv` (ACS Table S2301) |
| **Output** | `d_5_economically_active_population/{County}_labor_*.tif` |
| **Value Range** | 0.0–100.0% |
| **Coverage** | 344,641 county pixels |

---

### D4, D6, D7 — NLCD-derived / LECZ Overlay Parameters

| Code | Parameter | Input | Output Folder | Notes |
|------|-----------|-------|---------------|-------|
| d4 | Open area (%) | NLCD 2023 | `d_4_open_area/` | Results: `d_4_open_area_results.csv` |
| d6 | % Water bodies in LECZ | b8 + b9 | `d_6_pct_wba_in_lecz/` | |
| d7 | % Open area in LECZ | d4 + b9 | `d_7_pct_oa_in_lecz/` | |

---

## 8. Visualization Notebooks

### `0_hazards_diagram.ipynb` *(5.7 MB — largest file)*
**Purpose:** Comprehensive diagnostic diagrams for all hazard parameters.
- Generates distribution plots, spatial maps, and validation figures for a1–a15
- Outputs saved to `0. diagrams/` as PNG maps and NPY numpy arrays
- Includes county-specific maps (Alameda, Orange, San Diego, Los Angeles)
- Parameter grids (Exposure, Hazard, Adaptive Capacity), vulnerability grids

### `0_heatmap.ipynb` *(3.5 MB)* and `0_complete_heatmap.ipynb`
**Purpose:** County-level MHRI score heatmap visualizations.

| | |
|---|---|
| **Outputs** | `0_county_heatmap_filtered/county_parameter_values.csv` |
| | `0_county_heatmap_filtered/county_mhri_scores.csv` |
| | `0_county_heatmap_filtered/outlier_filtering_thresholds.csv` |
| | `0_county_heatmap_10counties/` and `0_county_heatmap_10counties_final/` |

### `0_tract_diagram.ipynb` *(Latest: Nov 2024)*
**Purpose:** Census tract-level analysis and visualization.

| | |
|---|---|
| **Input** | Trimmed census tract shapefiles (`0_census_tract/trimmed_huntington_beach_ca.shp`, `trimmed_newport_beach_ca.shp`) |
| **Output** | `0_city_tract_figures/` — tract-level maps and `mhri_summary_statistics.csv` |

### `0_diagrams.ipynb`
**Purpose:** General purpose map and diagram generation. Outputs to `0. diagrams/`.

### `0_pixel_method.ipynb` *(1.0 MB)*
**Purpose:** Documents and validates the pixel-by-pixel analysis methodology — explains how 30m source data is aggregated to 1km county rasters.

---

## 9. Calibration Workflow & Progression

### Development Timeline

| Phase | Period | Activity |
|-------|--------|----------|
| 1 | Sep 12–14, 2024 | Infrastructure setup: raster creation, GEE upload, NFHL understanding |
| 2 | Sep 15–22, 2024 | Hazard parameter notebooks: a1–a8 |
| 3 | Sep 22–25, 2024 | Exposure and LECZ: b1–b12, b9 LECZ foundation |
| 4 | Sep 22–25, 2024 | Sensitivity/adaptive capacity: c-series and d-series |
| 5 | Sep 25–26, 2024 | File management and master manifest (`0_file_management.ipynb`) |
| 6 | Sep 26–Oct 2, 2024 | Calibration testing — see subfolder breakdown below |
| 7 | Oct 2024 | Global normalization and statistics (`0_calibration_analysis/`) |
| 8 | Oct–Nov 2024 | Visualization and final MHRI assembly |

---

### Calibration Test Folders (`0_calibration/`)

| Subfolder | Purpose | Counties Tested | Key Outputs |
|-----------|---------|-----------------|-------------|
| `a_1_sea_level_rise_slr/` | SLR interpolation calibration | Monterey CA | `slr_calibration_summary.csv`, boundary/segment shapefiles |
| `local_nlcd_test/` | NLCD aggregation validation | San Diego CA, Multnomah OR, King WA | `calibration_county_results.csv`, `calibration_parameter_summary.csv` |
| `corrected_nlcd_test/` | Corrected NLCD processing | Same 3 counties | `corrected_county_results.csv`, `corrected_parameter_summary.csv` |
| `efficient_production/` | Efficiency optimization | San Diego CA | `efficient_san_diego_results.csv`, county TIF files |
| Root files | Calibration reports | — | `pixel_by_pixel_calibration_report.txt`, `working_calibration_report.txt` |

---

### Normalization Method

**Formula:** `normalized = (value − global_min) / (global_max − global_min)`

- Global min/max computed across **all 60 counties** per parameter
- Produces normalized [0, 1] rasters per county
- Stored in: `0_complete_mhri/{County}_{State}/{County}_{State}_H_normalized_parameters/`
- Validated on: Alameda County a1 SLR trend → normalized to [0.389–0.745]

---

### Global Parameter Statistics (`0_calibration_analysis/parameter_statistics.csv`)

Contains for each of the 45 parameters: `min`, `max`, `mean`, `median`, `std`, `p01`, `p1`, `p5`, `p95`, `p99`, `p99.9`, IQR-based outlier flags.

**Summary of ranges:**

| Category | Parameter | Units | Global Min | Global Max | Valid Pixels |
|----------|-----------|-------|-----------|-----------|--------------|
| Hazard | a1 SLR trend | mm/yr | −1.700 | 5.040 | 12,563 |
| Hazard | a2 storm surge | m | 0.656 | 8.204 | 481 |
| Hazard | a3 max water | m MHHW | 0.0 | 1.673 | 12,567 |
| Hazard | a4 HTF days | days/yr | 0.0 | 11.88 | 12,566 |
| Hazard | a5 100yr flood | % | 0 | 100 | 345,378 |
| Hazard | a6 erosion | m/yr | −4.632 | 17.588 | 7,225 |
| Hazard | a7 VLM | mm/yr | −10.726 | 11.325 | 63,657 |
| Hazard | a8 debris flow | prob. | 0.0 | 0.866 | 340,758 |
| Hazard | a9 max precip | mm/day | 0 | 269.4 | 316,510 |
| Hazard | a10 T95 thresh | °C | 0 | 45.618 | 313,870 |
| Hazard | a11 T95 avg | °C | 0 | 47.104 | 313,870 |
| Hazard | a12 T5 thresh | °C | −22.65 | 9.954 | 313,870 |
| Hazard | a13 T5 avg | °C | −25.832 | 8.728 | 313,870 |
| Hazard | a14 wind 95th | m/s | 0 | 12.936 | 337,279 |
| Exposure | b1 land % | % | 0 | 100 | 345,377 |
| Exposure | b2 pop density | ppl/km² | 0 | 27,990 | 337,098 |
| Exposure | b3 road density | km/km² | 0 | 98.99 | 334,595 |
| Exposure | b9 LECZ % | % | 0 | 100 | 317,541 |
| Adaptive | d1 higher ed | % | 0 | 87.35 | 324,566 |
| Adaptive | d2 income | USD | 31,510 | 249,829 | 307,759 |
| Adaptive | d5 labor force | % | 0 | 100 | 344,641 |

---

## 10. Key Master Files Reference

| File | Location | Description |
|------|----------|-------------|
| `0.master_raster_filepath_definitive.csv` | Root | Master index: 60 counties × 44 params = 2,642 file paths |
| `0.processing_summary_log_definitive.csv` | Root | Processing status (success/skip) per county-parameter |
| `county_file_map.csv` | Root | County → land shapefile, LECZ shapefile, SLR raster paths |
| `gee_asset_list.csv` | Root | GEE asset IDs for all 60 counties |
| `pacific_coast_master_1km_epsg5070.tif` | Root | Master 1km Pacific Coast raster (716 × 1920 px) |
| `Annual_NLCD_LndCov_2023_CU_C1V0.tif` | Root | NLCD 2023 source raster (input to b4–b8, d4) |
| `parameter_statistics.csv` | `0_calibration_analysis/` | Global statistics for all 45 parameters |
| `normalized_category_statistics.csv` | `0_calibration_normalized_rasters/` | Normalized category-level stats |

---

## 11. Spatial & Technical Standards

| Standard | Value |
|----------|-------|
| CRS | EPSG:5070 (USA Contiguous Albers Equal Area Conic) |
| Pixel resolution | 1000 m × 1000 m |
| Master extent | 716 × 1920 pixels |
| Total coast pixels | ~350,635 |
| LECZ pixels | ~2,668 (areas ≤5m elevation) |
| File format | GeoTIFF (.tif) |
| Naming convention | `{County}_{State}_{parameter}_{descriptor}.tif` |
| County naming | `{CountyName}_{StateCode}` (e.g., `Alameda_CA`, `Lincoln_OR`, `King_WA`) |

---

## 12. Data Flow Summary

```
External Data Sources
    │
    ├── NOAA (SLR, VLM, water levels, HTF days) ──────────► a1, a2, a3, a4, a7
    ├── FEMA NFHL (flood zones) ──────────────────────────► a5
    ├── USGS (erosion, debris flow, precipitation) ────────► a6, a8, a9
    ├── Climate reanalysis (temperature, wind) ────────────► a10–a15
    ├── US Census / ACS 2023 ─────────────────────────────► b2, c1, c2, d1, d2, d5
    ├── NLCD 2023 ────────────────────────────────────────► b4–b8, d4
    ├── Road network ─────────────────────────────────────► b3, c3
    ├── EIA / FAA / USACE infrastructure data ────────────► b10, b11, b12, c4, c5
    ├── DEM (<5m LECZ) ───────────────────────────────────► b9 (LECZ foundation)
    └── 0. shapefiles/ (county boundaries) ──────────────► all notebooks
              │
              ▼
    [Parameter Notebooks a1–d7]
    60 counties × 44 parameters → 2,642 raster TIFs (1km, EPSG:5070)
              │
              ▼
    0_file_management.ipynb
    → 0.master_raster_filepath_definitive.csv
              │
              ▼
    0_complete_mhri_workflow.ipynb
    → Global statistics → Normalization [0, 1]
    → 0_complete_mhri/{County}_H_normalized_parameters/
              │
              ▼
    Visualization Notebooks
    → Heatmaps, County maps, Tract diagrams
    → 0_county_heatmap_*/, 0_city_tract_figures/, 0. diagrams/
```

---

*Documentation generated: February 2026*
*Project active period: September–November 2024*
