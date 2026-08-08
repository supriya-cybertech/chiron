import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI client (lazy or guarded)
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Draft Generator & Claim Analysis
app.post("/api/ai/draft-response", async (req, res) => {
  try {
    const { claim, action, customInstructions } = req.body;
    if (!claim || !action) {
      return res.status(400).json({ error: "Missing claim or action" });
    }

    const ai = getGenAI();
    if (!ai) {
      // Return structured fallback if API key is not configured yet
      return res.json({
        draft: `Dear ${claim.passengerName},\n\nRe: Baggage Claim ${claim.id} (Flight ${claim.flightNo})\n\nAction: ${action.toUpperCase()}\nAmount: $${claim.recommendedPayout}\n\nThis claim has been processed in accordance with Star Alliance IATA Resolution 780 and Section 4.2.1 Caster Wheel & Handle Damage Policy.\n\nSincerely,\nGround Operations Manager\nChiron Apex Terminal Systems`,
        mode: "fallback",
      });
    }

    const prompt = `You are Chiron Apex AI Assistant for Ground Service Managers at an international airport baggage desk.
Generate a concise, highly professional passenger email draft and audit note for a baggage claim decision.

Claim Details:
- Claim ID: ${claim.id}
- Passenger Name: ${claim.passengerName}
- Passenger Tier: ${claim.passengerTier}
- Flight No: ${claim.flightNo} (${claim.origin} -> ${claim.destination})
- Bag Tag ID: ${claim.bagTagId}
- Damage Description: ${claim.damageDescription}
- Fraud Risk Score: ${claim.fraudScore}/100 (${claim.riskLevel} risk)
- Recommended Payout: $${claim.recommendedPayout}
- Decision Action Selected: ${action} (Approve, Edit Amount, or Reject)
${customInstructions ? `- Ground Manager Tone/Instructions: ${customInstructions}` : ""}

Please return JSON with:
1. "emailSubject": Professional email subject line.
2. "emailBody": Formal, empathetic, clear passenger email body detailing the decision, policy rationale (quoting Section 4.2.1 or SLA timing), and next steps.
3. "bankingPayloadNote": Concise 1-sentence note for bank transfer reference/finance system.
4. "auditNote": Brief technical ground manager internal log note.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    const data = JSON.parse(text);

    return res.json({
      draft: data.emailBody || text,
      emailSubject: data.emailSubject || `Update on Baggage Claim #${claim.id}`,
      bankingPayloadNote: data.bankingPayloadNote || `PAYOUT_REF_${claim.id}_${action.toUpperCase()}`,
      auditNote: data.auditNote || `Ground Manager action: ${action}. Fraud Score: ${claim.fraudScore}.`,
      mode: "ai",
    });
  } catch (err: any) {
    console.error("Error generating draft:", err);
    return res.status(500).json({ error: err.message || "Failed to generate AI draft" });
  }
});

// AI RAG Policy Search Assistant
app.post("/api/ai/ask-policy", async (req, res) => {
  try {
    const { query, claimContext } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        answer: "Chiron Apex Policy RAG Engine (Fallback): Section 4.2.1 caps wheel/caster damage at $150 max payout. Claims filed beyond 60 minutes post-belt clearance receive an SLA deduction.",
        citations: ["Section 4.2.1 - Caster Wheel & Handle Limit", "IATA Resolution 780 - Delayed & Damaged Luggage Framework"],
      });
    }

    const prompt = `You are Chiron Apex RAG Policy Intelligence Engine. Answer the Ground Service Manager's inquiry using international airline baggage policies (IATA Resolution 780, Section 4.2.1 Caster Wheel & Handle Limits, SLA 60-min Filing Rules, and High-Value Electronics Rules).

Ground Manager Query: "${query}"
${claimContext ? `Active Claim Context: ${JSON.stringify(claimContext)}` : ""}

Provide a precise, bulleted response with policy citations and actionable advice for the desk officer. Return JSON with keys: "answer" (markdown text) and "citations" (array of string policy references).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    const parsed = JSON.parse(text);
    return res.json(parsed);
  } catch (err: any) {
    console.error("Error answering policy query:", err);
    return res.status(500).json({ error: err.message || "Failed to search policy" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Chiron Apex Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
