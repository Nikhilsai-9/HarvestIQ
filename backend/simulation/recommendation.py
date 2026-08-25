"""Automated Decision Intelligence and Strategy Comparison Engine."""
from typing import List, Dict, Any

def generate_recommendation(scenarios: List[Dict[str, Any]], risk_tolerance: str = "balanced") -> Dict[str, Any]:
    """
    Evaluates compared scenarios and computes the optimal strategy recommendation.
    """
    if not scenarios:
        return {"winner": None, "rationale": "No scenarios provided"}
    
    scored_scenarios = []
    for sc in scenarios:
        name = sc.get("name") or sc.get("scenario_name") or "Scenario"
        mc = sc.get("monte_carlo") or sc.get("simulation") or {}
        exp_profit = mc.get("expected_profit_rs", 0.0)
        p_loss = mc.get("probability_of_loss", 0.0)
        percentiles = mc.get("percentiles", {"p10": 0.0, "p50": 0.0, "p90": 0.0})
        p10 = percentiles.get("p10", 0.0)
        cvar = mc.get("cvar_95_rs", 0.0)
        
        # Risk-adjusted score
        # High tolerance: emphasize expected profit
        # Low tolerance (risk-averse): heavily penalize loss probability & down-side
        if risk_tolerance == "conservative":
            score = exp_profit * (1.0 - p_loss * 2.5) + p10 * 0.4
        elif risk_tolerance == "aggressive":
            score = exp_profit * (1.0 - p_loss * 0.6) + percentiles.get("p90", 0.0) * 0.2
        else: # balanced
            score = exp_profit * (1.0 - p_loss * 1.5) + (cvar / max(1.0, exp_profit)) * 5000
            
        scored_scenarios.append({
            "name": name,
            "score": score,
            "expected_profit": exp_profit,
            "loss_prob": p_loss,
            "p10": p10,
            "data": sc
        })
    
    scored_scenarios.sort(key=lambda x: x["score"], reverse=True)
    winner = scored_scenarios[0]
    runner_up = scored_scenarios[1] if len(scored_scenarios) > 1 else None
    
    # Generate explainable rationale
    profit_diff = 0
    risk_diff = 0
    if runner_up:
        profit_diff = int(winner["expected_profit"] - runner_up["expected_profit"])
        risk_diff = round((runner_up["loss_prob"] - winner["loss_prob"]) * 100, 1)
        
    rationale = f"Strategy '{winner['name']}' is recommended as the optimal balance between high expected net returns (Rs. {int(winner['expected_profit']):,}) and down-side risk resilience (Loss Probability: {winner['loss_prob']*100:.1f}%)."
    
    if runner_up:
        if profit_diff >= 0 and risk_diff >= 0:
            rationale += f" It delivers Rs. {profit_diff:,} higher profit while reducing down-side risk by {risk_diff}% compared to '{runner_up['name']}'."
        elif profit_diff >= 0 and risk_diff < 0:
            rationale += f" It yields Rs. {profit_diff:,} additional return with an acceptable risk profile."
        else:
            rationale += f" While '{runner_up['name']}' offers higher peak revenue, '{winner['name']}' offers {abs(risk_diff)}% superior downside protection against climate & market volatility."

    return {
        "winner": winner["name"],
        "winner_name": winner["name"],
        "expected_profit_rs": winner["expected_profit"],
        "loss_probability": winner["loss_prob"],
        "rationale": rationale,
        "key_advantages": [
            f"Expected Net Farm Profit: Rs. {int(winner['expected_profit']):,}",
            f"Downside Risk Floor (P10): Rs. {int(winner['p10']):,}",
            f"Probability of Financial Loss: {winner['loss_prob']*100:.1f}% ({'Low' if winner['loss_prob'] < 0.08 else 'Moderate'})",
            "High resilience under climate and input cost volatility"
        ]
    }
