from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Importing models and agents from your pipeline
from src.models import ClaimInput, FinalDecisionPayload
from src.agent1_ingestion import run_ingestion
from src.agent2_fraud import run_fraud_audit
from src.agent3_policy import run_policy_engine
from src.agent4_response import run_response_drafter

app = FastAPI(title="Chiron Baggage Claims API", version="1.0.0")

# CORS middleware is crucial here so your React/Node UI can talk to Python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins (perfect for local testing)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check() -> dict:
    """Health check endpoint to verify the server is running."""
    return {"status": "ok", "message": "Chiron Python AI Backend is Live!"}

@app.post("/evaluate", response_model=FinalDecisionPayload)
async def evaluate_claim(claim: ClaimInput) -> FinalDecisionPayload:
    """
    Evaluate a baggage claim through the full 4-agent pipeline.
    """
    # Convert incoming FastAPI model to dictionary for the agents
    claim_dict = claim.model_dump()
    
    # Agent 1: Ingestion
    ingestion_output = run_ingestion(claim_dict)

    # Agent 2: Fraud Audit
    fraud_output = run_fraud_audit(ingestion_output)

    # Agent 3: Policy Engine
    policy_output = run_policy_engine(fraud_output)

    # Agent 4: Response Drafter
    final_output = run_response_drafter(policy_output)

    return final_output