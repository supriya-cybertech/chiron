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

```text
 ┌────────────────────────────────────────────────────────┐
 │                   Passenger Portal                     │
 │          (Image Upload, PNR, Tag Scans)                │
 └───────────────────────────┬────────────────────────────┘
                             │
                             ▼
 ┌────────────────────────────────────────────────────────┐
 │             FastAPI Asynchronous Orchestration         │
 ├───────────────────────────┬────────────────────────────┤
 │  Agent 1: OCR & Ingestion │  Agent 2: Vision & Fraud   │
 ├───────────────────────────┼────────────────────────────┤
 │  Agent 3: RAG Policy      │  Agent 4: Response Synth   │
 └───────────────────────────┬────────────────────────────┘
                             │
                             ▼
 ┌────────────────────────────────────────────────────────┐
 │           Deterministic Payout Math Module             │
 │   Payout = min(Cap, Value) - Depreciation + Allowances │
 └───────────────────────────┬────────────────────────────┘
                             │
                             ▼
 ┌────────────────────────────────────────────────────────┐
 │               Human-in-the-Loop Dashboard              │
 │          (Ground Manager Review & Authorization)       │
 └────────────────────────────────────────────────────────┘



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


📐 Core Mathematical Formulations1. Spatio-Temporal Fraud Heuristic$$\Delta t = T_{\text{submission}} - T_{\text{retrieval}}$$$$\Delta t > 60\text{ min} \implies \text{FraudFlag} = 1$$2. Zero-Hallucination Deterministic Payout$$\text{Payout} = \min(\text{Cap}, \text{Actual Value}) - \text{Depreciation} + \text{Allowances}$$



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


