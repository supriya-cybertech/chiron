import React, { useState, useEffect } from "react";
import { Claim } from "../types";
import { CheckCircle2, XCircle, Edit3, Send, Sparkles, Copy, FileText, Landmark, ShieldCheck, RefreshCw, Plane } from "lucide-react";

interface ActionPanelProps {
  claim: Claim;
  onApprove: (amount: number, customDraft?: string) => void;
  onReject: (customDraft?: string) => void;
  onEditAmount: (newAmount: number) => void;
  onRegenerateDraft: (action: "approve" | "edit" | "reject", prompt?: string) => Promise<void>;
  isGeneratingDraft: boolean;
}

export const ActionPanel: React.FC<ActionPanelProps> = ({
  claim,
  onApprove,
  onReject,
  onEditAmount,
  onRegenerateDraft,
  isGeneratingDraft,
}) => {
  const [activeTab, setActiveTab] = useState<"email" | "banking" | "audit">("email");
  const [selectedAction, setSelectedAction] = useState<"approve" | "edit" | "reject">("approve");
  const [customAmount, setCustomAmount] = useState<number>(claim.recommendedPayout);
  const [isEditingAmountInline, setIsEditingAmountInline] = useState<boolean>(false);
  const [draftText, setDraftText] = useState<string>(claim.emailDraft);
  const [bankingNote, setBankingNote] = useState<string>(claim.bankingPayloadNote);
  const [auditNote, setAuditNote] = useState<string>(claim.auditNote);
  const [customPrompt, setCustomPrompt] = useState<string>("");
  const [showPromptInput, setShowPromptInput] = useState<boolean>(false);
  const [isSending, setIsSending] = useState<boolean>(false);
  const [sendSuccessMessage, setSendSuccessMessage] = useState<string | null>(null);

  // Sync draft text when claim changes
  useEffect(() => {
    setDraftText(claim.emailDraft);
    setBankingNote(claim.bankingPayloadNote);
    setAuditNote(claim.auditNote);
    setCustomAmount(claim.recommendedPayout);
  }, [claim.id, claim.emailDraft, claim.recommendedPayout]);

  // Handle action button selection
  const handleSelectAction = (action: "approve" | "edit" | "reject") => {
    setSelectedAction(action);
    if (action === "edit") {
      setIsEditingAmountInline(true);
    } else {
      setIsEditingAmountInline(false);
    }

    // Auto update text depending on action
    if (action === "reject") {
      setDraftText(`Dear ${claim.passengerName},

Re: Baggage Claim #${claim.id} for Flight ${claim.flightNo} (${claim.origin} -> ${claim.destination}).

Following a comprehensive Ground Service Manager inspection of baggage tag #${claim.bagTagId} and check-in origin baseline scanner records, we regret to inform you that your claim has been REJECTED.

Under Airline Policy ${claim.policyChunk.section}, compensation is unavailable due to detected pre-existing baseline scuffs and late submission beyond the 60-minute SLA threshold.

If you have additional documented evidence, please respond to this notice within 7 days.

Sincerely,
Ground Operations Manager
Chiron LuggageShield Terminal Engine`);
      setBankingNote(`CLAIM_REJECTED_REF_${claim.id}_NO_PAYOUT`);
      setAuditNote(`Ground Manager REJECTED claim #${claim.id}. Fraud score: ${claim.fraudScore}. Citation: ${claim.policyChunk.section}`);
    } else if (action === "approve") {
      setDraftText(claim.emailDraft);
      setBankingNote(`PAYOUT_REF_${claim.id}_AMT_${claim.recommendedPayout.toFixed(2)}_APPROVED`);
      setAuditNote(`Ground Manager APPROVED claim #${claim.id} for $${claim.recommendedPayout}. Citation: ${claim.policyChunk.section}`);
    }
  };

  const handleSendAndClose = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSendSuccessMessage(`Claim #${claim.id} successfully processed & closed! Notification sent.`);

      if (selectedAction === "approve") {
        onApprove(customAmount, draftText);
      } else if (selectedAction === "edit") {
        onApprove(customAmount, draftText);
      } else {
        onReject(draftText);
      }

      setTimeout(() => setSendSuccessMessage(null), 4000);
    }, 800);
  };

  const handleTriggerAIRegenerate = async () => {
    await onRegenerateDraft(selectedAction, customPrompt);
    setShowPromptInput(false);
  };

  return (
    <div className="w-full h-full app-bg-panel bg-[#0E1014] border-l border-[#1E2228] flex flex-col select-none overflow-y-auto p-3.5 space-y-3 transition-colors duration-200">
      {/* 1. PRIMARY DECISION ACTION BAR */}
      <div className="marble-card bg-[#14171D] border border-[#272A30] rounded-2xl p-3.5 space-y-2.5 shrink-0 transition-all">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Plane className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400 rotate-45" />
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider app-text-primary text-zinc-300">
              DISPATCH CONTROL CONSOLE
            </span>
          </div>
          <span className="text-[10px] font-mono app-text-muted text-zinc-500">[A] / [E] / [R]</span>
        </div>

        {/* 3 High-Contrast Marble Action Buttons */}
        <div className="grid grid-cols-3 gap-2">
          {/* Green Approve */}
          <button
            onClick={() => handleSelectAction("approve")}
            className={`marble-btn py-2 px-2 text-xs flex flex-col items-center justify-center gap-1 transition-all ${
              selectedAction === "approve"
                ? "bg-emerald-500 text-black shadow-[0_8px_20px_rgba(16,185,129,0.5)] border-2 border-white font-bold"
                : "bg-emerald-950/60 text-emerald-300 border border-emerald-800/80 hover:bg-emerald-900/80"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-300" />
            <span className="truncate text-[11px] font-bold">APPROVE (${claim.recommendedPayout})</span>
          </button>

          {/* Amber Edit */}
          <button
            onClick={() => handleSelectAction("edit")}
            className={`marble-btn py-2 px-2 text-xs flex flex-col items-center justify-center gap-1 transition-all ${
              selectedAction === "edit"
                ? "bg-amber-500 text-black shadow-[0_8px_20px_rgba(245,158,11,0.5)] border-2 border-white font-bold"
                : "bg-amber-950/60 text-amber-300 border border-amber-800/80 hover:bg-amber-900/80"
            }`}
          >
            <Edit3 className="w-4 h-4 text-amber-400 dark:text-amber-300" />
            <span className="truncate text-[11px] font-bold">EDIT AMOUNT</span>
          </button>

          {/* Red Reject */}
          <button
            onClick={() => handleSelectAction("reject")}
            className={`marble-btn py-2 px-2 text-xs flex flex-col items-center justify-center gap-1 transition-all ${
              selectedAction === "reject"
                ? "bg-red-500 text-white shadow-[0_8px_20px_rgba(239,68,68,0.5)] border-2 border-white font-bold"
                : "bg-red-950/60 text-red-300 border border-red-800/80 hover:bg-red-900/80"
            }`}
          >
            <XCircle className="w-4 h-4 text-red-400 dark:text-red-300" />
            <span className="truncate text-[11px] font-bold">REJECT ($0)</span>
          </button>
        </div>

        {/* Inline Amount Customizer if Edit is active */}
        {isEditingAmountInline && (
          <div className="mt-2.5 p-2.5 bg-[#0A0C0F] border border-amber-500/50 rounded-lg space-y-2 font-mono">
            <div className="flex items-center justify-between text-xs">
              <span className="text-amber-300 font-bold">Custom Approved Payout:</span>
              <span className="text-zinc-400 text-[10px]">Cap: ${claim.basePolicyCap}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-sm font-bold">$</span>
              <input
                type="number"
                value={customAmount}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCustomAmount(val);
                  onEditAmount(val);
                }}
                className="w-full bg-[#161920] border border-[#2D3340] rounded px-2 py-1 text-sm text-amber-300 font-bold focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Quick slider */}
            <input
              type="range"
              min="0"
              max={claim.basePolicyCap}
              value={customAmount}
              onChange={(e) => {
                const val = Number(e.target.value);
                setCustomAmount(val);
                onEditAmount(val);
              }}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* 2. LIVE AUTO-DRAFT COMMUNICATION EDITOR */}
      <div className="marble-card flex-1 min-h-0 bg-[#14171D] border border-[#272A30] rounded-2xl p-3.5 space-y-3 flex flex-col font-mono transition-all">
        {/* Editor Tabs & AI Regenerate Trigger */}
        <div className="flex items-center justify-between border-b border-[#232730]/80 pb-2 shrink-0">
          <div className="flex items-center gap-1 app-inner-bg bg-[#0D0F13] p-1 rounded-xl border border-[#222630] text-xs">
            <button
              onClick={() => setActiveTab("email")}
              className={`marble-btn px-2.5 py-1 text-[11px] font-bold flex items-center gap-1 ${
                activeTab === "email"
                  ? "marble-btn-primary"
                  : ""
              }`}
            >
              <FileText className="w-3 h-3" />
              <span>Email Draft</span>
            </button>

            <button
              onClick={() => setActiveTab("banking")}
              className={`marble-btn px-2.5 py-1 text-[11px] font-bold flex items-center gap-1 ${
                activeTab === "banking"
                  ? "marble-btn-primary"
                  : ""
              }`}
            >
              <Landmark className="w-3 h-3" />
              <span>Banking</span>
            </button>

            <button
              onClick={() => setActiveTab("audit")}
              className={`marble-btn px-2.5 py-1 text-[11px] font-bold flex items-center gap-1 ${
                activeTab === "audit"
                  ? "marble-btn-primary"
                  : ""
              }`}
            >
              <ShieldCheck className="w-3 h-3" />
              <span>Audit Note</span>
            </button>
          </div>

          <button
            onClick={() => setShowPromptInput(!showPromptInput)}
            className="marble-btn flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold"
            title="Refine Draft with Gemini AI"
          >
            <Sparkles className="w-3 h-3 text-cyan-500 dark:text-cyan-400" />
            <span>AI Refine</span>
          </button>
        </div>

        {/* Optional Custom AI Prompt Bar */}
        {showPromptInput && (
          <div className="p-2.5 bg-[#0B0D11] border border-cyan-500/40 rounded-lg space-y-2 text-xs shrink-0">
            <div className="flex items-center justify-between text-cyan-300 font-bold">
              <span>Gemini Prompt Tuning:</span>
              <span className="text-[10px] text-zinc-500">gemini-3.6-flash</span>
            </div>
            <input
              type="text"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="e.g. Include $50 flight credit voucher or make tone more formal..."
              className="w-full bg-[#161922] border border-[#2B3140] rounded px-2.5 py-1 text-zinc-200 text-xs focus:outline-none focus:border-cyan-400"
            />
            <button
              onClick={handleTriggerAIRegenerate}
              disabled={isGeneratingDraft}
              className="w-full py-1 bg-cyan-600 hover:bg-cyan-500 text-black font-bold rounded text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              {isGeneratingDraft ? (
                <>
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  <span>Generating AI Draft...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3" />
                  <span>Regenerate Draft</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Text Area Content Depending on Active Tab */}
        {activeTab === "email" && (
          <div className="flex-1 min-h-0 space-y-2 flex flex-col">
            <div className="flex items-center justify-between text-[11px] text-zinc-400 shrink-0">
              <span>TO: {claim.passengerName} ({claim.passengerTier})</span>
              <button
                onClick={() => navigator.clipboard.writeText(draftText)}
                className="flex items-center gap-1 text-cyan-400 hover:underline"
              >
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </button>
            </div>
            <textarea
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              className="w-full flex-1 min-h-0 bg-[#090A0D] border border-[#232732] rounded-lg p-2.5 text-xs text-zinc-200 font-mono leading-relaxed focus:outline-none focus:border-cyan-500/60 resize-none overflow-y-auto"
            />
          </div>
        )}

        {activeTab === "banking" && (
          <div className="flex-1 min-h-0 space-y-2 flex flex-col">
            <span className="text-[11px] text-zinc-400 shrink-0">FINANCE / PAYOUT PAYLOAD STRING:</span>
            <textarea
              value={bankingNote}
              onChange={(e) => setBankingNote(e.target.value)}
              className="w-full flex-1 min-h-0 bg-[#090A0D] border border-[#232732] rounded-lg p-2.5 text-xs text-emerald-300 font-mono focus:outline-none focus:border-emerald-500/60 resize-none overflow-y-auto"
            />
            <div className="text-[10px] text-zinc-500 shrink-0">
              Payload automatically synced to SWIFT / ACH airport finance gateway upon approval.
            </div>
          </div>
        )}

        {activeTab === "audit" && (
          <div className="flex-1 min-h-0 space-y-2 flex flex-col">
            <span className="text-[11px] text-zinc-400 shrink-0">IMMUTABLE LOG NOTE:</span>
            <textarea
              value={auditNote}
              onChange={(e) => setAuditNote(e.target.value)}
              className="w-full flex-1 min-h-0 bg-[#090A0D] border border-[#232732] rounded-lg p-2.5 text-xs text-amber-200 font-mono focus:outline-none focus:border-amber-500/60 resize-none overflow-y-auto"
            />
            <div className="text-[10px] text-zinc-500 shrink-0">
              Saved permanently to Chiron airport audit ledger with Ground Manager credentials.
            </div>
          </div>
        )}

        {/* SUCCESS BANNER */}
        {sendSuccessMessage && (
          <div className="p-2.5 bg-emerald-950 border border-emerald-500 text-emerald-300 rounded text-xs flex items-center gap-2 animate-bounce shrink-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{sendSuccessMessage}</span>
          </div>
        )}

        {/* Send & Close Claim Button */}
        <button
          onClick={handleSendAndClose}
          disabled={isSending}
          className="marble-btn marble-btn-primary w-full py-2.5 text-black font-extrabold text-xs flex items-center justify-center gap-2 disabled:opacity-50 shrink-0"
        >
          {isSending ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-black" />
              <span>DISPATCHING & CLOSING...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>SEND & CLOSE CLAIM (#{claim.id})</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
