# Chiron: An Agent-Driven Framework for Automated Baggage Damage Verification, Fraud Detection, and Claims Settlement

[![IEEE Symposium](https://img.shields.io/badge/IC--SIT_2026-Student_Research_Symposium-blue?style=for-the-badge&logo=ieee)](https://ic-sit.in)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Python Version](https://img.shields.io/badge/Python-3.10%2B-blueviolet?style=for-the-badge&logo=python)](https://www.python.org/)
[![Next.js](https://img.shields.io/badge/Frontend-Next.js-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-005571?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Status](https://img.shields.io/badge/Status-Simulation_Stage-orange?style=for-the-badge)]()

---

## 🚀 Overview

**Chiron** is an advanced, production-grade agentic architecture designed to overhaul the manual, high-latency workflows inherent in commercial aviation baggage-damage and mishandling claims. By orchestrating a multi-agent framework integrated with a **Human-in-the-Loop (HITL)** oversight mechanism, Chiron transforms a multi-day adjudication bottleneck into a streamlined, auditable pipeline. 

The system strictly isolates generative reasoning from financial calculations, effectively eliminating large language model hallucinations in payout computations while utilizing computer vision and spatio-temporal heuristics to detect fraud.

---

## ✨ Key Features

* **Multi-Agent Lifecycle (ADLC):** Deconstructs claims processing into four specialized cooperating agents (Data Ingestion/OCR, Visual Baseline & Fraud Audit, Policy Retrieval & Math, and Response Synthesis).
* **Zero-Hallucination Policy Engine:** Couples Retrieval-Augmented Generation (RAG) for semantic policy retrieval with a completely non-generative, deterministic arithmetic module for payout computation.
* **Spatio-Temporal Fraud Detection:** Automatically flags out-of-custody or high-risk claims by analyzing submission-to-retrieval time deltas combined with visual baseline differencing.
* **Human-in-the-Loop (HITL) Oversight:** Empowers ground service managers with a high-performance Next.js dashboard featuring secure single-click decision authorization.
* **Cloud-Native Stack:** Leverages FastAPI asynchronous endpoints, PostgreSQL (Supabase) for structured records, AWS S3 for evidentiary imagery, and ChromaDB/FAISS for massive vector-based policy search.

---

## 🛠️ System Architecture

```mermaid
graph TD
    %% Safe Enterprise Styling Definitions (GitHub Compatible)
    classDef ui fill:#f8fafc,stroke:#64748b,stroke-width:2px,color:#0f172a;
    classDef api fill:#f0fdf4,stroke:#22c55e,stroke-width:2px,color:#14532d;
    classDef agent fill:#eff6ff,stroke:#3b82f6,stroke-width:2px,color:#1e3a8a;
    classDef engine fill:#faf5ff,stroke:#a855f7,stroke-width:2px,color:#581c87;
    classDef db fill:#f1f5f9,stroke:#94a3b8,stroke-width:2px,color:#334155;

    subgraph Presentation_Layer ["Presentation Layer (Client Interfaces)"]
        UI_Pass([Passenger Portal]):::ui
        UI_Admin([HITL Manager Dashboard]):::ui
    end

    subgraph Orchestration_Layer ["Orchestration Layer"]
        API[FastAPI Asynchronous Gateway]:::api
    end

    subgraph Core_Processing ["Core Processing: Agent-Driven Lifecycle (ADLC)"]
        A1[Agent 1: Data Ingestion & OCR]:::agent
        A2[Agent 2: Vision & Spatio-Temporal Audit]:::agent
        A3[Agent 3: RAG Policy Retrieval]:::agent
        A4[Agent 4: Response Synthesis]:::agent
    end

    subgraph Logic_Engine ["Deterministic Logic Engine"]
        Math{{Payout Math Module}}:::engine
    end

    subgraph Persistence_Layer ["Data & Persistence Layer"]
        DB[(PostgreSQL)]:::db
        S3[(AWS S3)]:::db
        VDB[(ChromaDB / FAISS)]:::db
    end

    %% Pipeline Execution Flow
    UI_Pass -->|Submit Claim & Media| API
    API -->|Trigger ADLC Pipeline| A1
    
    A1 -->|Parsed Payload| A2
    A2 -->|Fraud Flags & Delta t| A3
    A3 -->|Semantic Policy Clauses| A4
    A4 -->|Synthesized Context| Math
    
    Math -->|Computed Payout Proposal| UI_Admin

    %% Storage & Background Interactions
    A1 -.->|Store Metadata| DB
    A1 -.->|Save Raw Images| S3
    A3 -.->|Vector Similarity Search| VDB
    UI_Admin -.->|Commit Final Decision| DB

```
## 📂 Project Structure

chiron/
├── backend/
│   ├── agents/            # Multi-agent logic (Ingestion, Vision, RAG, Synthesis)
│   ├── core/              # Deterministic math engine & configuration
│   ├── routers/           # FastAPI asynchronous endpoints
│   └── database/          # Supabase & SQLAlchemy models
├── frontend/
│   ├── src/app/           # Next.js App router (Passenger portal & HITL dashboard)
│   ├── components/        # Reusable UI elements & data visualization cards
│   └── public/            # Static assets and schemas
├── docs/                  # Research paper drafts and IEEE formatting assets
└── README.md



## 💻 Tech Stack
Frontend: Next.js, React, Tailwind CSS

Backend: Python, FastAPI, Pydantic

Database & Storage: PostgreSQL (Supabase), AWS S3

AI & Vector Search: ChromaDB, FAISS, Hugging Face Transformers, TrOCR

Infrastructure: Docker, Cloud-native microservices

## 👥 Authors
Supriya Kumari — BCA (Hons. in AI & ML), Sri Sri University (i.am.supriya15@gmail.com)

Rohit Kumar Panda — BSc. (ITM), Utkal University (rohitpanda91309@gmail.com)


 ## 📜 Citation & Research Paper
This repository hosts the source material and implementation framework associated with our research paper submitted to the IEEE Student Research Symposium (IC-SIT 2026):

Chiron: An Agent-Driven Framework for Automated Baggage Damage Verification, Fraud Detection, and Claims Settlement

@inproceedings{kumari2026chiron,
  title={Chiron: An Agent-Driven Framework for Automated Baggage Damage Verification, Fraud Detection, and Claims Settlement},
  author={Kumari, Supriya and Panda, Rohit Kumar},
  booktitle={IEEE Student Research Symposium (IC-SIT)},
  year={2026}
}

## 📝 License
This project is licensed under the terms of the MIT License.
