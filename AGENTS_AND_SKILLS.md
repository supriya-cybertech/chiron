# Chiron — Agents & Skills Documentation
### Hackathon Requirement: Custom Agent and Skill Specification
 
---
 
## Overview
 
Chiron's intelligence layer is built as a composition of **custom agents** — autonomous reasoning units with a defined role — and **custom skills** — discrete, reusable, and independently testable capabilities that agents invoke to complete their role. This separation keeps the system modular, explainable, and easy to extend: new policies or calculation rules can be added as new skills without touching agent logic.
 
---
 
## Custom Agents
 
### 1. `PolicyAuditorAgent`
 
| Field | Detail |
|---|---|
| **Role** | Primary intelligence engine for evaluating baggage claims against airline policy |
| **Associated Skills** | `search_baggage_policy`, `calculate_payout` |
 
**Description**
 
`PolicyAuditorAgent` is the decision core of Chiron's policy pipeline. It ingests the mocked claim data — SLA delta, fraud score, and itemized loss details — produced upstream, and determines the precise policy clause that governs the claim. Its defining design constraint is strict **groundedness**: the agent is never permitted to recommend a payout without a verifiable, retrievable citation from the baggage policy corpus. If no matching clause is found, the agent escalates the claim for manual policy review rather than estimating a figure.
 
**Responsibilities**
 
- Interpret structured claim data (SLA breach status, fraud confidence score, item/damage details)
- Invoke `search_baggage_policy` to retrieve the governing clause
- Invoke `calculate_payout` to translate that clause into a concrete dollar recommendation
- Attach the source citation to every output, ensuring full traceability for the human reviewer
**Reasoning Flow**
 
```mermaid
graph LR
    A[Claim Data: SLA + Fraud Score + Item Details] --> B[PolicyAuditorAgent]
    B --> C[search_baggage_policy]
    C -->|Policy Clause + Confidence| B
    B --> D[calculate_payout]
    D -->|Final Payout| B
    B --> E[Cited, Auditable Recommendation]
```
 
---
 
## Custom Skills
 
### 1. `search_baggage_policy`
 
| Field | Detail |
|---|---|
| **Type** | Retrieval-Augmented Generation (RAG) skill |
| **Backing Store** | Local ChromaDB vector index (dummy airline policy corpus) |
 
**Description**
 
A semantic retrieval skill that queries a local ChromaDB vector index built from a mocked corpus of airline baggage policies. Rather than keyword matching, it embeds the claim context and retrieves the policy clause whose meaning most closely matches the situation — allowing it to correctly handle paraphrased or partially-described claims.
 
**I/O Contract**
 
```json
// Input
{
  "claim_context": "Wheel damage on checked bag"
}
 
// Output
{
  "policy_clause": "Section 4.2.1 — Wheel Damage Cap $150",
  "confidence_score": 0.94
}
```
 
| | |
|---|---|
| **Input** | Natural-language claim details (e.g., *"Wheel damage on checked bag"*) |
| **Output** | Most relevant policy clause + a retrieval confidence score |
 
---
 
### 2. `calculate_payout`
 
| Field | Detail |
|---|---|
| **Type** | Deterministic calculation skill |
| **Determinism** | Pure function — same inputs always yield the same output, no LLM variance |
 
**Description**
 
Once a policy clause is retrieved, raw claim value alone isn't enough to determine what's owed — policy caps and depreciation must be applied. `calculate_payout` is a deterministic math skill that takes the retrieved policy constraints and applies them against the claim's actual value, ensuring the final number is both policy-compliant and consistent every time it's run.
 
**I/O Contract**
 
```json
// Input
{
  "actual_value": 220.00,
  "policy_cap": 150.00,
  "depreciation_rate": 0.10
}
 
// Output
{
  "recommended_payout_usd": 138.00
}
```
 
| | |
|---|---|
| **Input** | `actual_value`, `policy_cap`, `depreciation_rate` |
| **Output** | Final recommended payout amount (USD) |
 
---
 
## Why This Design Matters
 
| Design Choice | Benefit |
|---|---|
| Agent never calculates without a citation | Eliminates unsupported or hallucinated payout figures |
| Retrieval and calculation are separate skills | Each is independently testable, auditable, and swappable |
| `calculate_payout` is deterministic | Removes LLM variance from the one place accuracy matters most — the dollar amount |
| Confidence score surfaced at retrieval | Gives the human manager visibility into how certain the policy match is, not just the final number |
 
---
 
*Document prepared as the Agents & Skills reference for the Chiron hackathon submission.*