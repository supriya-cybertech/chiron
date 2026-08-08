"""Agent 2: Fraud Audit - Performs rule-based fraud scoring on ingested claims."""

from src.models import IngestionOutput, FraudAuditOutput


def run_fraud_audit(data: IngestionOutput) -> FraudAuditOutput:
    """
    Perform dummy fraud audit based on claim value.
    
    If claim_value > 500:
        - fraud_score = 80.0
        - sla_breach = True
        - risk_factors = ["High value variance"]
    Otherwise:
        - fraud_score = 20.0
        - sla_breach = False
        - risk_factors = []
    
    Args:
        data: IngestionOutput from Agent 1
        
    Returns:
        FraudAuditOutput with fraud assessment
    """
    if data.claim_value > 500:
        fraud_score = 80.0
        sla_breach = True
        risk_factors = ["High value variance"]
    else:
        fraud_score = 20.0
        sla_breach = False
        risk_factors = []
    
    return FraudAuditOutput(
        flight_no=data.flight_no,
        pnr=data.pnr,
        bag_tag_id=data.bag_tag_id,
        itemized_loss=data.itemized_loss,
        claim_value=data.claim_value,
        timestamp=data.timestamp,
        sla_breach=sla_breach,
        fraud_score=fraud_score,
        risk_factors=risk_factors
    )