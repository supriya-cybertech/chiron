
Chiron architecture document · MD
# Chiron
## AI-Powered Baggage Claim & Fraud Audit Engine
### System Architecture Document — MVP v1.0
 
---
 
## 1. Executive Summary
 
**Chiron** is an Agent-Driven Lifecycle (ADLC) system built to modernize the airline baggage compensation process. It replaces a manual, multi-day audit workflow with an AI-assisted, multi-agent pipeline capable of processing claims in minutes rather than days.
 
Chiron is built on a **Human-in-the-Loop (HITL)** philosophy: autonomous agents handle data ingestion, policy retrieval, and fraud risk scoring, but the final financial decision always rests with a human **Ground Service Manager**. This ensures speed and consistency without sacrificing accountability, auditability, or regulatory compliance.
 
| | |
|---|---|
| **System Name** | Chiron |
| **Version** | MVP v1.0 |
| **Paradigm** | Agent-Driven Lifecycle (ADLC) |
| **Core Principle** | Human-in-the-Loop (HITL) Financial Authority |
| **Primary Output** | Auditable, policy-cited compensation recommendation |
 
---
 
## 2. Objectives
 
- **Reduce claim resolution time** from days to minutes through automated ingestion and analysis.
- **Standardize fraud detection** using a consistent, explainable scoring model rather than ad-hoc manual judgment.
- **Ground every payout recommendation in policy** via Retrieval-Augmented Generation (RAG), eliminating guesswork.
- **Preserve human accountability** by requiring explicit manager approval before any financial action is finalized.
- **Maintain a tamper-evident audit trail** for compliance, dispute resolution, and continuous model evaluation.
---
 
## 3. System Architecture
 
```mermaid
graph TD
    A[Passenger Claim / Mock Data] -->|JSON Input| B(Agent 1: Ingestion and OCR)
    B -->|Structured Metadata| C(Agent 2: Baseline and Fraud Audit)
    C -->|SLA Breach and Fraud Score| D(Agent 3: Policy Engine - RAG)
 
    subgraph VDB[Vector Database Layer]
        D -.->|Semantic Search Query| DB[(Local ChromaDB)]
        DB -.->|Ranked Policy Citations| D
    end
 
    D -->|Calculated Payout and Citations| E(Agent 4: Response Drafting)
    E -->|Structured JSON Payload| F[Streamlit HITL Dashboard]
    F -->|One-Click Action| G{Ground Service Manager Decision}
    G -->|Approve / Edit / Reject| H[(Immutable Audit Log)]
```
 
The pipeline is intentionally **linear and stateless between agents** — each agent consumes a well-defined JSON contract from its predecessor and emits a well-defined JSON contract to its successor. This makes each agent independently testable, replaceable, and observable.
 
---
 
## 4. Agent Breakdown
 
### Agent 1 — Ingestion & OCR
**Responsibility:** Convert unstructured claim inputs (passenger-submitted forms, boarding passes, baggage tags, photos) into clean, structured metadata.
 
| Aspect | Detail |
|---|---|
| Input | Passenger claim JSON / scanned documents / mock data |
| Core Tasks | OCR extraction, field normalization, schema validation |
| Output | Structured metadata object (flight no., PNR, bag tag ID, itemized loss, timestamps) |
| Failure Handling | Flags incomplete/illegible submissions for manual review before entering the pipeline |
 
### Agent 2 — Baseline & Fraud Audit
**Responsibility:** Establish the SLA context of the claim and generate an explainable fraud risk score.
 
| Aspect | Detail |
|---|---|
| Input | Structured metadata from Agent 1 |
| Core Tasks | SLA breach calculation (delay/loss thresholds), historical pattern cross-checks, anomaly and fraud signal scoring |
| Output | SLA breach status + fraud confidence score with contributing factors |
| Design Note | Score is factor-based and explainable — not a black-box output — so managers can see *why* a claim was flagged |
 
### Agent 3 — Policy Engine (RAG)
**Responsibility:** Ground the claim in actual airline/regulatory policy and calculate the recommended payout.
 
| Aspect | Detail |
|---|---|
| Input | SLA + fraud score from Agent 2 |
| Core Tasks | Semantic search against a local vector store, retrieval of applicable clauses (e.g., Montreal Convention limits, carrier-specific policy), payout calculation |
| Vector Store | Local ChromaDB instance, pre-indexed with policy documents |
| Output | Calculated payout amount with direct policy citations |
| Design Note | Every dollar figure the system proposes is traceable to a specific retrieved clause — no unsupported numbers |
 
### Agent 4 — Response Drafting
**Responsibility:** Compile the outputs of Agents 1–3 into a single, human-readable decision packet.
 
| Aspect | Detail |
|---|---|
| Input | Payout + citations from Agent 3 |
| Core Tasks | Draft passenger-facing communication, assemble manager-facing summary, package structured JSON |
| Output | Structured JSON payload consumed by the HITL Dashboard |
 
---
 
## 5. Human-in-the-Loop (HITL) Layer
 
### 5.1 Streamlit Dashboard
The dashboard is the single interface through which a **Ground Service Manager** reviews every claim before money moves. It presents:
 
- Extracted claim details and passenger context
- Fraud score with the underlying contributing factors (not just a raw number)
- Recommended payout with the exact policy citation(s) backing it
- A drafted passenger response, editable inline
### 5.2 Manager Decision Model
Every claim resolves into exactly one of three actions:
 
| Action | Effect |
|---|---|
| **Approve** | Recommended payout is accepted as-is and released |
| **Edit** | Manager overrides the amount and/or response text before release |
| **Reject** | Claim is denied; reason is captured and logged |
 
No claim can bypass this checkpoint. Chiron never has autonomous authority to disburse funds.
 
---
 
## 6. Audit & Compliance
 
All manager decisions — Approve, Edit, or Reject — are written to an **Immutable Audit Log**. Each entry captures:
 
- Original AI recommendation (payout + fraud score + citations)
- Final human decision and any edits made
- Manager identity and timestamp
- Full lineage back to the source claim
This log serves three purposes: regulatory audit defense, dispute resolution evidence, and a labeled dataset for future model evaluation and fine-tuning.
 
---
 
## 7. Technology Stack (MVP)
 
| Layer | Technology |
|---|---|
| Orchestration | Multi-agent pipeline (sequential, JSON-contract based) |
| Vector Database | ChromaDB (local instance) |
| Human Interface | Streamlit |
| Audit Storage | Immutable/append-only log store |
| Data Interchange | JSON across all agent boundaries |
 
---
 
## 8. Non-Functional Requirements
 
- **Explainability:** Every score and payout must be traceable to a concrete factor or policy clause — no opaque outputs reach the manager.
- **Auditability:** All decisions are immutable once logged; no silent overwrites.
- **Latency:** End-to-end pipeline (ingestion → dashboard-ready packet) targeted in the minutes range, not days.
- **Human Authority:** No agent in the pipeline has write access to financial disbursement systems — only the manager decision layer does.
- **Modularity:** Each agent is independently replaceable without breaking the JSON contracts between stages.
---
 
## 9. Future Roadmap (Post-MVP)
 
- Replace mock data ingestion with live PSS/DCS integrations.
- Expand the policy vector store to multi-carrier, multi-jurisdiction coverage.
- Introduce feedback loops from manager Edits/Rejects into fraud-model recalibration.
- Add passenger-facing status tracking tied to the audit log.
---
 
*Document prepared as the MVP architecture reference for the Chiron baggage claim and fraud audit engine.*
 