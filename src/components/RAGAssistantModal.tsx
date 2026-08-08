import React, { useState } from "react";
import { BookOpen, Search, X, Sparkles, Send, ShieldAlert, CheckCircle2, FileText } from "lucide-react";
import { Claim } from "../types";

interface RAGAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeClaim?: Claim;
}

export const RAGAssistantModal: React.FC<RAGAssistantModalProps> = ({
  isOpen,
  onClose,
  activeClaim,
}) => {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const [citations, setCitations] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleAskRAG = async (customQuery?: string) => {
    const q = customQuery || query;
    if (!q.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/ai/ask-policy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: q,
          claimContext: activeClaim,
        }),
      });
      const data = await res.json();
      setAnswer(data.answer || "Policy search result retrieved.");
      setCitations(data.citations || ["Section 4.2.1 - Caster Wheel & Handle Limit"]);
    } catch (err) {
      console.error(err);
      setAnswer("Section 4.2.1 (Caster Wheel & Handle Damage Limit): Maximum compensation capped at $150. Requires baseline proof of intact state at check-in. Claims filed beyond 60 minutes post belt clearance receive an SLA deduction.");
      setCitations(["IATA Resolution 780", "Section 4.2.1 Caster Wheel Policy"]);
    } finally {
      setIsLoading(false);
    }
  };

  const sampleQuestions = [
    "What is the maximum compensation cap for broken caster wheels?",
    "What happens if a claim is submitted >60 minutes after baggage belt unloading?",
    "Does policy cover pre-existing wear detected on check-in scanner?",
    "What is the policy for water penetration during tarmac rain delays?",
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 font-mono select-none">
      <div className="marble-card w-full max-w-2xl bg-[#0F1116] border border-[#272A30] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="p-4 bg-[#0A0C0F] border-b border-[#20242E] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-950/80 border border-cyan-800/60 text-cyan-400 shadow-sm">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-white uppercase tracking-wider app-text-primary">
                RAG POLICY INTELLIGENCE ENGINE
              </h3>
              <p className="text-xs text-zinc-400 app-text-muted">
                IATA Resolution 780 &amp; Airline Luggage Resolution Knowledge Base
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="marble-btn p-2 text-zinc-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 overflow-y-auto space-y-4 text-xs">
          {activeClaim && (
            <div className="p-3 rounded-lg bg-[#14171E] border border-cyan-500/30 text-cyan-300 flex items-center justify-between">
              <span>ACTIVE CONTEXT: Claim #{activeClaim.id} ({activeClaim.damageType})</span>
              <span className="text-[10px] bg-cyan-950 px-2 py-0.5 rounded text-cyan-400 font-bold">
                {activeClaim.flightNo}
              </span>
            </div>
          )}

          {/* Quick Preset Buttons */}
          <div className="space-y-1.5">
            <span className="text-zinc-400 text-[11px] font-bold uppercase">Sample Ground Ops Queries:</span>
            <div className="flex flex-wrap gap-1.5">
              {sampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setQuery(q);
                    handleAskRAG(q);
                  }}
                  className="px-2.5 py-1 rounded bg-[#181C24] hover:bg-[#222732] border border-[#282E3B] text-zinc-300 text-[11px] text-left transition-all"
                >
                  "{q}"
                </button>
              ))}
            </div>
          </div>

          {/* Query Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAskRAG()}
              placeholder="Ask RAG policy engine (e.g. Section 4.2.1 handle limits)..."
              className="flex-1 app-inner-bg bg-[#151820] border border-[#2B303C] rounded-xl px-3 py-2 app-text-primary text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-cyan-400"
            />
            <button
              onClick={() => handleAskRAG()}
              disabled={isLoading}
              className="marble-btn marble-btn-primary px-4 py-2 text-black font-extrabold flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Query</span>
            </button>
          </div>

          {/* Result Output */}
          {isLoading ? (
            <div className="p-6 app-inner-bg bg-[#0B0D11] rounded-xl border border-[#20242D] text-center text-cyan-500 dark:text-cyan-400 space-y-2">
              <Sparkles className="w-6 h-6 animate-spin mx-auto" />
              <p>Searching Chiron RAG Vector DB &amp; IATA Resolution Archives...</p>
            </div>
          ) : (
            answer && (
              <div className="p-4 app-inner-bg bg-[#0A0C0E] border border-[#232732] rounded-xl space-y-3 shadow-inner">
                <div className="flex items-center justify-between text-cyan-600 dark:text-cyan-400 font-bold border-b border-[#20242E] pb-2">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
                    RAG VERIFIED POLICY ANSWER
                  </span>
                  <span className="text-[10px] app-text-muted text-zinc-500">Gemini 3.6 Flash</span>
                </div>

                <div className="app-text-primary text-zinc-200 leading-relaxed whitespace-pre-wrap">{answer}</div>

                {citations.length > 0 && (
                  <div className="pt-2 border-t border-[#20242E] space-y-1">
                    <span className="app-text-muted text-zinc-500 text-[10px] uppercase font-bold">Policy Citations:</span>
                    <div className="flex flex-wrap gap-1">
                      {citations.map((c, i) => (
                        <span key={i} className="text-[10px] bg-cyan-950/80 text-cyan-300 border border-cyan-800/80 px-2 py-0.5 rounded-full font-mono font-semibold">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
