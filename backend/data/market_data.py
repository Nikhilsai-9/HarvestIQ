"""Crop benchmarks, MSP pricing, and standard cost structures."""
from typing import Dict, Any, List

CROPS_DATABASE: Dict[str, Dict[str, Any]] = {
    "wheat": {
        "id": "wheat",
        "name": "Wheat",
        "season": "Rabi",
        "base_yield_qt_ha": 46.0,
        "optimal_rainfall_mm": 450.0,
        "optimal_temp_c": 21.0,
        "optimal_fertilizer_kg_ha": 120.0,
        "market_price_rs_qt": 2275.0,  # MSP 2024-25 baseline
        "seed_cost_rs_ha": 3500.0,
        "fertilizer_cost_rs_ha": 8000.0,
        "irrigation_cost_rs_ha": 4500.0,
        "labour_cost_rs_ha": 8000.0,
        "pesticide_cost_rs_ha": 2000.0,
        "transport_cost_rs_qt": 15.0,
        "water_yield_response_ky": 1.05,  # AquaCrop FAO yield response factor
    },
    "rice": {
        "id": "rice",
        "name": "Paddy Rice",
        "season": "Kharif",
        "base_yield_qt_ha": 42.0,
        "optimal_rainfall_mm": 950.0,
        "optimal_temp_c": 28.0,
        "optimal_fertilizer_kg_ha": 140.0,
        "market_price_rs_qt": 2300.0,
        "seed_cost_rs_ha": 2800.0,
        "fertilizer_cost_rs_ha": 9500.0,
        "irrigation_cost_rs_ha": 7500.0,
        "labour_cost_rs_ha": 11000.0,
        "pesticide_cost_rs_ha": 3000.0,
        "transport_cost_rs_qt": 18.0,
        "water_yield_response_ky": 1.20,
    },
    "maize": {
        "id": "maize",
        "name": "Maize",
        "season": "Kharif / Rabi",
        "base_yield_qt_ha": 38.0,
        "optimal_rainfall_mm": 550.0,
        "optimal_temp_c": 24.0,
        "optimal_fertilizer_kg_ha": 110.0,
        "market_price_rs_qt": 2090.0,
        "seed_cost_rs_ha": 4200.0,
        "fertilizer_cost_rs_ha": 7500.0,
        "irrigation_cost_rs_ha": 3800.0,
        "labour_cost_rs_ha": 7000.0,
        "pesticide_cost_rs_ha": 2200.0,
        "transport_cost_rs_qt": 14.0,
        "water_yield_response_ky": 1.25,
    },
    "cotton": {
        "id": "cotton",
        "name": "Cotton",
        "season": "Kharif",
        "base_yield_qt_ha": 18.0,
        "optimal_rainfall_mm": 700.0,
        "optimal_temp_c": 27.0,
        "optimal_fertilizer_kg_ha": 130.0,
        "market_price_rs_qt": 7121.0,
        "seed_cost_rs_ha": 5500.0,
        "fertilizer_cost_rs_ha": 11000.0,
        "irrigation_cost_rs_ha": 6000.0,
        "labour_cost_rs_ha": 14000.0,
        "pesticide_cost_rs_ha": 6500.0,
        "transport_cost_rs_qt": 35.0,
        "water_yield_response_ky": 0.85,
    },
    "mustard": {
        "id": "mustard",
        "name": "Mustard",
        "season": "Rabi",
        "base_yield_qt_ha": 19.5,
        "optimal_rainfall_mm": 300.0,
        "optimal_temp_c": 19.0,
        "optimal_fertilizer_kg_ha": 80.0,
        "market_price_rs_qt": 5650.0,
        "seed_cost_rs_ha": 2000.0,
        "fertilizer_cost_rs_ha": 5500.0,
        "irrigation_cost_rs_ha": 2800.0,
        "labour_cost_rs_ha": 6500.0,
        "pesticide_cost_rs_ha": 1800.0,
        "transport_cost_rs_qt": 20.0,
        "water_yield_response_ky": 0.95,
    }
}

SOIL_MULTIPLIERS = {
    "loamy": 1.05,
    "clay_loam": 1.02,
    "alluvial": 1.08,
    "black_cotton": 1.00,
    "sandy_loam": 0.92,
    "sandy": 0.82,
    "saline": 0.75,
    "red_soil": 0.94,
    "laterite": 0.88
}

IRRIGATION_EFFICIENCY = {
    "drip": 1.22,
    "sprinkler": 1.12,
    "furrow": 1.04,
    "flood": 1.00,
    "rainfed": 0.78
}

def get_crop_list() -> List[Dict[str, Any]]:
    return [
        {
            "id": v["id"],
            "name": v["name"],
            "season": v["season"],
            "base_yield": v["base_yield_qt_ha"],
            "avg_price": v["market_price_rs_qt"]
        }
        for v in CROPS_DATABASE.values()
    ]
