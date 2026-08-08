"""Pydantic models defining strict JSON contracts between Chiron's 4 agents."""

from datetime import datetime
from typing import List
from pydantic import BaseModel, Field


class ClaimInput(BaseModel):
    """Initial claim input from the user."""
    flight_no: str = Field(..., description="Flight number")
    pnr: str = Field(..., description="Passenger Name Record")
    bag_tag_id: str = Field(..., description="Baggage tag identifier")
    itemized_loss: str = Field(..., description="Description of lost/damaged items")
    claim_value: float = Field(..., description="Claimed monetary value in USD")


class IngestionOutput(ClaimInput):
    """Output from the ingestion agent with timestamp."""
    timestamp: datetime = Field(default_factory=datetime.utcnow, description="Ingestion timestamp")


class FraudAuditOutput(IngestionOutput):
    """Output from the fraud audit agent."""
    sla_breach: bool = Field(..., description="Whether SLA was breached")
    fraud_score: float = Field(..., ge=0, le=100, description="Fraud risk score 0-100")
    risk_factors: List[str] = Field(default_factory=list, description="Identified risk factors")


class PolicyPayoutOutput(FraudAuditOutput):
    """Output from the policy payout agent."""
    recommended_payout: float = Field(..., description="Recommended payout amount in USD")
    policy_citation: str = Field(..., description="Policy clause citation")


class FinalDecisionPayload(PolicyPayoutOutput):
    """Final combined output with drafted email."""
    drafted_email: str = Field(..., description="Drafted response email to passenger")