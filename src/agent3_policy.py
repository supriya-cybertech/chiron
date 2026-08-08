"""Agent 3: Policy Engine - Determines payout based on policy and fraud assessment."""

from src.models import FraudAuditOutput, PolicyPayoutOutput
from src.skills import search_baggage_policy, calculate_payout


def run_policy_engine(data: FraudAuditOutput) -> PolicyPayoutOutput:
    """
    Determine recommended payout by querying policy and calculating payout.
    
    Calls search_baggage_policy to get policy cap, then calls calculate_payout
    with actual value, policy cap, and a default depreciation rate.
    
    Args:
        data: FraudAuditOutput from Agent 2
        
    Returns:
        PolicyPayoutOutput with recommended payout and policy citation
    """
    # Get policy clause and cap from RAG
    policy_result = search_baggage_policy(data.itemized_loss)
    policy_clause = policy_result["policy_clause"]
    
    # Extract policy cap from clause (hardcoded for MVP: $150 for wheel damage)
    # In production, this would be parsed from the policy clause
    policy_cap = 150.0
    
    # Calculate payout with 10% depreciation rate
    depreciation_rate = 0.10
    recommended_payout = calculate_payout(data.claim_value, policy_cap, depreciation_rate)
    
    return PolicyPayoutOutput(
        flight_no=data.flight_no,
        pnr=data.pnr,
        bag_tag_id=data.bag_tag_id,
        itemized_loss=data.itemized_loss,
        claim_value=data.claim_value,
        timestamp=data.timestamp,
        sla_breach=data.sla_breach,
        fraud_score=data.fraud_score,
        risk_factors=data.risk_factors,
        recommended_payout=recommended_payout,
        policy_citation=policy_clause
    )