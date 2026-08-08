"""Deterministic skills for the Chiron baggage claim pipeline."""

from typing import Dict


def calculate_payout(actual_value: float, policy_cap: float, depreciation_rate: float) -> float:
    """
    Calculate the recommended payout based on actual value, policy cap, and depreciation.
    
    Formula: min(actual_value, policy_cap) * (1 - depreciation_rate)
    Result rounded to 2 decimal places.
    
    Args:
        actual_value: The claimed value of the lost/damaged items
        policy_cap: Maximum payout allowed by policy for this category
        depreciation_rate: Depreciation rate as a decimal (e.g., 0.10 for 10%)
    
    Returns:
        Calculated payout rounded to 2 decimal places
    """
    capped_value = min(actual_value, policy_cap)
    payout = capped_value * (1 - depreciation_rate)
    return round(payout, 2)


def search_baggage_policy(claim_context: str) -> Dict[str, object]:
    """
    Dummy RAG function that returns a hardcoded policy clause and confidence score.
    
    In production, this would query a vector database (ChromaDB) with the claim context
    to retrieve the most relevant policy clause.
    
    Args:
        claim_context: Natural language description of the claim (e.g., "Wheel damage on checked bag")
    
    Returns:
        Dictionary with policy_clause and confidence_score
    """
    # Hardcoded policy response for MVP
    return {
        "policy_clause": "Section 4.2.1 — Wheel Damage Cap $150",
        "confidence_score": 0.94
    }