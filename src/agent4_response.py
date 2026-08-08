"""Agent 4: Response Drafter - Creates final decision payload with drafted email."""

from src.models import PolicyPayoutOutput, FinalDecisionPayload


def run_response_drafter(data: PolicyPayoutOutput) -> FinalDecisionPayload:
    """
    Combine all data and add a drafted email addressed to the passenger.
    
    Args:
        data: PolicyPayoutOutput from Agent 3
        
    Returns:
        FinalDecisionPayload with all data and drafted email
    """
    # Create a simple drafted email
    drafted_email = (
        f"Dear Passenger (PNR: {data.pnr}),\n\n"
        f"Thank you for submitting your baggage claim for flight {data.flight_no} "
        f"(Bag Tag: {data.bag_tag_id}).\n\n"
        f"After reviewing your claim for '{data.itemized_loss}' with a claimed value of "
        f"${data.claim_value:.2f}, we have assessed your case.\n\n"
        f"Based on our policy ({data.policy_citation}), the recommended payout is "
        f"${data.recommended_payout:.2f}.\n\n"
        f"Fraud Risk Score: {data.fraud_score}/100\n"
        f"SLA Breach: {'Yes' if data.sla_breach else 'No'}\n\n"
        f"If you have any questions, please contact our customer service team.\n\n"
        f"Sincerely,\n"
        f"Chiron Baggage Claims Team"
    )
    
    return FinalDecisionPayload(
        flight_no=data.flight_no,
        pnr=data.pnr,
        bag_tag_id=data.bag_tag_id,
        itemized_loss=data.itemized_loss,
        claim_value=data.claim_value,
        timestamp=data.timestamp,
        sla_breach=data.sla_breach,
        fraud_score=data.fraud_score,
        risk_factors=data.risk_factors,
        recommended_payout=data.recommended_payout,
        policy_citation=data.policy_citation,
        drafted_email=drafted_email
    )