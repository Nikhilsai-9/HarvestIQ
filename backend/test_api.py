"""Verification script for HarvestIQ backend logic and endpoints."""
import os
import sys
import asyncio

# Ensure parent directory is in sys.path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.data.market_data import get_crop_list
from backend.data.weather_api import geocode_location, fetch_historical_weather
from backend.ml.yield_model import predict_yield, get_shap_explanation
from backend.simulation.monte_carlo import run_monte_carlo, calculate_cost_breakdown
from backend.simulation.recommendation import generate_recommendation

async def main():
    print("--- 1. Testing Crops List ---")
    crops = get_crop_list()
    print(f"Loaded {len(crops)} crops: {[c['name'] for c in crops]}")
    assert len(crops) >= 4

    print("\n--- 2. Testing Weather Fetch (Patiala, Punjab) ---")
    geo = await geocode_location("Patiala, Punjab")
    print(f"Geocoded: {geo}")
    weather = await fetch_historical_weather(geo["lat"], geo["lon"])
    print(f"Weather: {weather}")
    assert "avg_temp_c" in weather

    print("\n--- 3. Testing ML Yield & Physics ---")
    sc_a = {
        "crop": "wheat",
        "area_ha": 2.0,
        "rainfall_mm": 450.0,
        "avg_temp_c": 22.0,
        "soil_type": "loamy",
        "irrigation_type": "flood",
        "fertilizer_kg_ha": 100.0,
        "market_price_rs_qt": 2275.0,
        "seed_cost_rs_ha": 3500.0,
        "fertilizer_cost_rs_ha": 8000.0,
        "irrigation_cost_rs_ha": 4500.0,
        "labour_cost_rs_ha": 8000.0,
    }
    sc_b = {
        "crop": "wheat",
        "area_ha": 2.0,
        "rainfall_mm": 450.0,
        "avg_temp_c": 22.0,
        "soil_type": "loamy",
        "irrigation_type": "drip",
        "fertilizer_kg_ha": 140.0,
        "market_price_rs_qt": 2275.0,
        "seed_cost_rs_ha": 3500.0,
        "fertilizer_cost_rs_ha": 10500.0,
        "irrigation_cost_rs_ha": 3000.0,
        "labour_cost_rs_ha": 7500.0,
    }
    
    y_a = predict_yield(sc_a)
    y_b = predict_yield(sc_b)
    print(f"Scenario A Yield: {y_a['yield_per_ha_qt']} qt/ha (Total: {y_a['total_yield_qt']} qt)")
    print(f"Scenario B Yield (Drip + 40% Fert): {y_b['yield_per_ha_qt']} qt/ha (Total: {y_b['total_yield_qt']} qt)")
    assert y_b["yield_per_ha_qt"] > y_a["yield_per_ha_qt"]

    print("\n--- 4. Testing Monte Carlo & Risk Simulation (1000 runs) ---")
    mc_a = run_monte_carlo(sc_a, n_simulations=1000)
    mc_b = run_monte_carlo(sc_b, n_simulations=1000)
    print(f"Scenario A Expected Profit: Rs. {mc_a['expected_profit_rs']:,} | Loss Prob: {mc_a['probability_of_loss']*100:.1f}% | Risk: {mc_a['risk_level']}")
    print(f"Scenario B Expected Profit: Rs. {mc_b['expected_profit_rs']:,} | Loss Prob: {mc_b['probability_of_loss']*100:.1f}% | Risk: {mc_b['risk_level']}")

    print("\n--- 5. Testing Recommendation Engine ---")
    results = [
        {"name": "Scenario A (Flood + Std Fert)", "monte_carlo": mc_a},
        {"name": "Scenario B (Drip + High Fert)", "monte_carlo": mc_b}
    ]
    rec = generate_recommendation(results, "balanced")
    print(f"Winner: {rec['winner_name']}")
    print(f"Rationale: {rec['rationale']}")
    assert rec["winner_name"] == "Scenario B (Drip + High Fert)"

    print("\n[SUCCESS] All backend logic tests PASSED successfully!")

if __name__ == "__main__":
    asyncio.run(main())
