"""Agent 1: Ingestion - Maps raw claim data to structured IngestionOutput."""

from datetime import datetime
from src.models import IngestionOutput


def run_ingestion(raw_data: dict) -> IngestionOutput:
    """
    Map raw dictionary data to the IngestionOutput model and add current timestamp.
    
    Args:
        raw_data: Dictionary containing claim input fields
        
    Returns:
        IngestionOutput with all fields populated including timestamp
    """
    return IngestionOutput(
        flight_no=raw_data["flight_no"],
        pnr=raw_data["pnr"],
        bag_tag_id=raw_data["bag_tag_id"],
        itemized_loss=raw_data["itemized_loss"],
        claim_value=raw_data["claim_value"],
        timestamp=datetime.utcnow()
    )