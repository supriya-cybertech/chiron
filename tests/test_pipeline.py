"""Pytest tests for the Chiron pipeline skills and agents."""

from datetime import datetime
from src.skills import calculate_payout
from src.agent2_fraud import run_fraud_audit
from src.models import IngestionOutput


def test_calculate_payout_normal():
    """Test calculate_payout with standard values where actual_value < policy_cap."""
    # actual_value=100, policy_cap=150, depreciation_rate=0.10
    # capped_value = min(100, 150) = 100
    # payout = 100 * (1 - 0.10) = 90.0
    result = calculate_payout(actual_value=100.0, policy_cap=150.0, depreciation_rate=0.10)
    assert result == 90.0


def test_calculate_payout_cap():
    """Test calculate_payout where actual_value exceeds policy_cap."""
    # actual_value=200, policy_cap=150, depreciation_rate=0.10
    # capped_value = min(200, 150) = 150
    # payout = 150 * (1 - 0.10) = 135.0
    result = calculate_payout(actual_value=200.0, policy_cap=150.0, depreciation_rate=0.10)
    assert result == 135.0


def test_agent2_fraud_high():
    """Test run_fraud_audit with claim_value > 500 (high fraud)."""
    dummy_claim = IngestionOutput(
        flight_no="AA123",
        pnr="PNR456",
        bag_tag_id="TAG789",
        itemized_loss="Laptop and electronics",
        claim_value=600.0,
        timestamp=datetime.utcnow()
    )
    result = run_fraud_audit(dummy_claim)
    assert result.fraud_score == 80.0
    assert result.sla_breach is True


def test_agent2_fraud_low():
    """Test run_fraud_audit with claim_value <= 500 (low fraud)."""
    dummy_claim = IngestionOutput(
        flight_no="AA123",
        pnr="PNR456",
        bag_tag_id="TAG789",
        itemized_loss="Clothing and toiletries",
        claim_value=300.0,
        timestamp=datetime.utcnow()
    )
    result = run_fraud_audit(dummy_claim)
    assert result.fraud_score == 20.0
    assert result.sla_breach is False