"""Monte Carlo Profit Simulator, Risk Distribution, and Cost Structure Analysis."""
import numpy as np
from typing import Dict, Any, List
from backend.data.market_data import CROPS_DATABASE
from backend.ml.yield_model import predict_yield

def calculate_cost_breakdown(data: Dict[str, Any]) -> Dict[str, Any]:
    """Calculates granular cost itemization per hectare and for total farm area."""
    crop_key = data.get("crop", "wheat").lower()
    crop_info = CROPS_DATABASE.get(crop_key, CROPS_DATABASE["wheat"])
    area_ha = float(data.get("area_ha", 2.0))
    
    seed = float(data.get("seed_cost_rs_ha", crop_info["seed_cost_rs_ha"])) * area_ha
    fert = float(data.get("fertilizer_cost_rs_ha", crop_info["fertilizer_cost_rs_ha"])) * area_ha
    irr = float(data.get("irrigation_cost_rs_ha", crop_info["irrigation_cost_rs_ha"])) * area_ha
    labour = float(data.get("labour_cost_rs_ha", crop_info["labour_cost_rs_ha"])) * area_ha
    pesticide = float(data.get("pesticide_cost_rs_ha", crop_info["pesticide_cost_rs_ha"])) * area_ha
    other = float(data.get("other_costs_rs", 2000.0))
    
    # Expected yield for transport cost
    yield_est = predict_yield(data)["total_yield_qt"]
    trans_rate = float(data.get("transport_cost_rs_qt", crop_info["transport_cost_rs_qt"]))
    transport = yield_est * trans_rate
    
    total = seed + fert + irr + labour + pesticide + other + transport
    
    return {
        "seed_rs": round(seed, 0),
        "fertilizer_rs": round(fert, 0),
        "irrigation_rs": round(irr, 0),
        "labour_rs": round(labour, 0),
        "pesticide_rs": round(pesticide, 0),
        "transport_rs": round(transport, 0),
        "other_rs": round(other, 0),
        "total": round(total, 0),
        "cost_per_ha": round(total / max(0.1, area_ha), 0),
    }

def run_monte_carlo(data: Dict[str, Any], n_simulations: int = 1000) -> Dict[str, Any]:
    """
    Executes vectorized Monte Carlo simulation with stochastic yield, climate, price, and cost variations.
    """
    np.random.seed(42)
    area_ha = float(data.get("area_ha", 2.0))
    crop_key = data.get("crop", "wheat").lower()
    crop_info = CROPS_DATABASE.get(crop_key, CROPS_DATABASE["wheat"])
    base_price = float(data.get("market_price_rs_qt", crop_info["market_price_rs_qt"]))
    
    # Deterministic base yield & cost
    yield_res = predict_yield(data)
    mean_yield_ha = yield_res["yield_per_ha_qt"]
    cost_data = calculate_cost_breakdown(data)
    total_cost_base = cost_data["total"]
    
    # 1. Stochastic yield distribution (weather + pest volatility)
    # Stdev scaled by rainfall deviation
    yield_volatility = 0.14
    irrigation = data.get("irrigation_type", "flood")
    if irrigation == "rainfed":
        yield_volatility = 0.24
    elif irrigation == "drip":
        yield_volatility = 0.09
        
    sim_yields_ha = np.random.normal(mean_yield_ha, mean_yield_ha * yield_volatility, n_simulations)
    sim_yields_ha = np.clip(sim_yields_ha, 5.0, 80.0)
    sim_total_yields = sim_yields_ha * area_ha
    
    # 2. Stochastic market price distribution (log-normal price shocks)
    price_volatility = 0.16
    sim_prices = np.random.lognormal(np.log(base_price), price_volatility, n_simulations)
    
    # 3. Stochastic cost variations (fuel, input inflation)
    sim_costs = total_cost_base * np.random.uniform(0.92, 1.10, n_simulations)
    
    # 4. Profit realizations
    sim_revenues = sim_total_yields * sim_prices
    sim_profits = sim_revenues - sim_costs
    
    # Risk metrics
    target_profit = float(data.get("target_profit_rs", 50000.0))
    p_loss = float(np.mean(sim_profits < 0))
    p_target_achieved = float(np.mean(sim_profits >= target_profit))
    
    p10 = float(np.percentile(sim_profits, 10))
    p25 = float(np.percentile(sim_profits, 25))
    p50 = float(np.percentile(sim_profits, 50))
    p75 = float(np.percentile(sim_profits, 75))
    p90 = float(np.percentile(sim_profits, 90))
    
    # Value-at-Risk (95% VaR) & Conditional VaR (Expected Shortfall)
    var_95 = float(np.percentile(sim_profits, 5))
    cvar_95 = float(np.mean(sim_profits[sim_profits <= var_95])) if np.any(sim_profits <= var_95) else var_95
    
    # Histogram Bins for frontend Recharts
    hist_counts, bin_edges = np.histogram(sim_profits, bins=12)
    histogram_data: List[Dict[str, Any]] = []
    for i in range(len(hist_counts)):
        mid = (bin_edges[i] + bin_edges[i+1]) / 2.0
        histogram_data.append({
            "bin_label": f"₹{int(mid/1000)}k",
            "range": f"₹{int(bin_edges[i]):,} - ₹{int(bin_edges[i+1]):,}",
            "frequency": int(hist_counts[i]),
            "profit": round(mid, 0),
            "is_loss": bool(mid < 0)
        })
        
    risk_level = "Low" if p_loss < 0.08 else "Medium" if p_loss < 0.22 else "High"
    
    return {
        "n_simulations": n_simulations,
        "expected_profit_rs": round(float(np.mean(sim_profits)), 0),
        "median_profit_rs": round(p50, 0),
        "min_profit_rs": round(float(np.min(sim_profits)), 0),
        "max_profit_rs": round(float(np.max(sim_profits)), 0),
        "profit_std_dev_rs": round(float(np.std(sim_profits)), 0),
        "percentiles": {
            "p10": round(p10, 0),
            "p25": round(p25, 0),
            "p50": round(p50, 0),
            "p75": round(p75, 0),
            "p90": round(p90, 0),
        },
        "probability_of_loss": round(p_loss, 3),
        "probability_target_met": round(p_target_achieved, 3),
        "var_95_rs": round(var_95, 0),
        "cvar_95_rs": round(cvar_95, 0),
        "risk_level": risk_level,
        "histogram": histogram_data,
    }
