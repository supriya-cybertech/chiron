import React, { useState, useEffect } from "react";
import { Claim } from "./types";
import { INITIAL_CLAIMS } from "./data/mockClaims";
import { HeaderBar } from "./components/HeaderBar";
import { ClaimsQueueList } from "./components/ClaimsQueueList";
import { ComparisonViewer } from "./components/ComparisonViewer";
import { RiskGauge } from "./components/RiskGauge";
import { PolicyMathTree } from "./components/PolicyMathTree";
import { ActionPanel } from "./components/ActionPanel";
import { AuditTrail } from "./components/AuditTrail";
import { RAGAssistantModal } from "./components/RAGAssistantModal";
import { ShortcutsModal } from "./components/ShortcutsModal";
import { SimulateClaimModal } from "./components/SimulateClaimModal";
import { Clock, Tag, User, Plane, Luggage } from "lucide-react";

export default function App() {
  const [claims, setClaims] = useState<Claim[]>(INITIAL_CLAIMS);
  const [selectedClaimId, setSelectedClaimId] = useState<string>("LX-88301");
  const [isGeneratingDraft, setIsGeneratingDraft] = useState<boolean>(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Modal States
  const [isRAGOpen, setIsRAGOpen] = useState<boolean>(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);
  const [isSimulateOpen, setIsSimulateOpen] = useState<boolean>(false);

  // Mobile View Navigation Tab State ('queue' | 'inspection' | 'action')
  const [mobileTab, setMobileTab] = useState<"queue" | "inspection" | "action">("inspection");

  // Active selected claim object
  const activeClaim = claims.find((c) => c.id === selectedClaimId) || claims[0];

  // Live decrementing timer for SLA countdowns
  useEffect(() => {
    const timer = setInterval(() => {
      setClaims((prevClaims) =>
        prevClaims.map((claim) => {
          if (claim.slaRemainingSeconds > 0) {
            return {
              ...claim,
              slaRemainingSeconds: claim.slaRemainingSeconds - 1,
            };
          }
          return claim;
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Keyboard navigation listener for desk speed
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      const key = e.key.toUpperCase();
      const currentIndex = claims.findIndex((c) => c.id === selectedClaimId);

      if (key === "A") {
        e.preventDefault();
        handleApproveClaim(activeClaim.recommendedPayout);
      } else if (key === "R") {
        e.preventDefault();
        handleRejectClaim();
      } else if (key === "J" || e.key === "ArrowDown") {
        e.preventDefault();
        if (currentIndex < claims.length - 1) {
          setSelectedClaimId(claims[currentIndex + 1].id);
        }
      } else if (key === "K" || e.key === "ArrowUp") {
        e.preventDefault();
        if (currentIndex > 0) {
          setSelectedClaimId(claims[currentIndex - 1].id);
        }
      } else if (e.key === "?") {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [claims, selectedClaimId, activeClaim]);

  // Handle Manager Decision: Approve
  const handleApproveClaim = (amount: number, customDraft?: string) => {
    const timestamp = new Date().toLocaleTimeString("en-US", { hour12: false }) + " IST";
    setClaims((prev) =>
      prev.map((c) => {
        if (c.id === activeClaim.id) {
          return {
            ...c,
            status: "Approved",
            approvedAmount: amount,
            emailDraft: customDraft || c.emailDraft,
            auditTrail: [
              ...c.auditTrail,
              {
                id: `at-app-${Date.now()}`,
                timestamp,
                event: `Damage Refund APPROVED ($${amount.toFixed(2)})`,
                actor: "Ground Service Manager",
                type: "user",
                details: `Dispatched approved refund payout authorization payload.`,
              },
            ],
          };
        }
        return c;
      })
    );
  };

  // Handle Manager Decision: Reject
  const handleRejectClaim = (customDraft?: string) => {
    const timestamp = new Date().toLocaleTimeString("en-US", { hour12: false }) + " IST";
    setClaims((prev) =>
      prev.map((c) => {
        if (c.id === activeClaim.id) {
          return {
            ...c,
            status: "Rejected",
            approvedAmount: 0,
            emailDraft: customDraft || c.emailDraft,
            auditTrail: [
              ...c.auditTrail,
              {
                id: `at-rej-${Date.now()}`,
                timestamp,
                event: "Damage Claim REJECTED ($0.00)",
                actor: "Ground Service Manager",
                type: "user",
                details: `Policy ${c.policyChunk.section} rejection notice dispatched.`,
              },
            ],
          };
        }
        return c;
      })
    );
  };

  // Handle Custom Payout Edit
  const handleEditAmount = (newAmount: number) => {
    setClaims((prev) =>
      prev.map((c) => {
        if (c.id === activeClaim.id) {
          return {
            ...c,
            recommendedPayout: newAmount,
          };
        }
        return c;
      })
    );
  };

  // Handle AI Draft Regeneration
  const handleRegenerateDraft = async (action: "approve" | "edit" | "reject", customPrompt?: string) => {
    setIsGeneratingDraft(true);
    try {
      const res = await fetch("/api/ai/draft-response", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          claim: activeClaim,
          action,
          customInstructions: customPrompt,
        }),
      });

      const data = await res.json();
      if (data.draft) {
        setClaims((prev) =>
          prev.map((c) => {
            if (c.id === activeClaim.id) {
              return {
                ...c,
                emailDraft: data.draft,
                bankingPayloadNote: data.bankingPayloadNote || c.bankingPayloadNote,
                auditNote: data.auditNote || c.auditNote,
              };
            }
            return c;
          })
        );
      }
    } catch (err) {
      console.error("Failed to generate AI draft:", err);
    } finally {
      setIsGeneratingDraft(false);
    }
  };

  // Add new simulated claim
  const handleAddClaim = (newClaim: Claim) => {
    setClaims((prev) => [newClaim, ...prev]);
    setSelectedClaimId(newClaim.id);
  };

  const highRiskCount = claims.filter((c) => c.riskLevel === "HIGH").length;
  const urgentSlaCount = claims.filter((c) => c.minutesPostArrival > 60 || c.slaRemainingSeconds < 600).length;

  return (
    <div className={`${theme} h-screen max-h-screen app-bg-main bg-[#09090B] text-zinc-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black overflow-hidden transition-colors duration-200`}>
      {/* Top Command Center Bar */}
      <HeaderBar
        onOpenRAG={() => setIsRAGOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onSimulateClaim={() => setIsSimulateOpen(true)}
        highRiskCount={highRiskCount}
        urgentSlaCount={urgentSlaCount}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Mobile Segmented Workspace Navigation Bar (Visible only on mobile/tablet) */}
      <div className="lg:hidden px-3 py-2 app-bg-panel bg-[#0E1014] border-b border-[#1E2228] flex items-center justify-between text-xs font-mono select-none shrink-0 z-30">
        <div className="flex items-center gap-1 w-full app-inner-bg bg-[#14171D] p-1 rounded-xl border border-[#272A30]">
          <button
            onClick={() => setMobileTab("queue")}
            className={`flex-1 py-1.5 px-2 rounded-lg text-center font-bold transition-all text-[11px] ${
              mobileTab === "queue"
                ? "marble-btn-primary shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            📋 Queue ({claims.length})
          </button>

          <button
            onClick={() => setMobileTab("inspection")}
            className={`flex-1 py-1.5 px-2 rounded-lg text-center font-bold transition-all text-[11px] ${
              mobileTab === "inspection"
                ? "marble-btn-primary shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            🔍 Inspection
          </button>

          <button
            onClick={() => setMobileTab("action")}
            className={`flex-1 py-1.5 px-2 rounded-lg text-center font-bold transition-all text-[11px] ${
              mobileTab === "action"
                ? "marble-btn-primary shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            ⚡ Dispatch ({activeClaim.id})
          </button>
        </div>
      </div>

      {/* Main 3-Column Responsive Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
        {/* COLUMN 1: CLAIMS QUEUE & LIVE SLA TRACKER (Fixed Left Sidebar) */}
        <div className={`${mobileTab === "queue" ? "flex" : "hidden lg:flex"} w-full lg:w-[320px] xl:w-[380px] flex-col shrink-0 h-full min-h-0`}>
          <ClaimsQueueList
            claims={claims}
            selectedClaimId={selectedClaimId}
            onSelectClaim={(id) => {
              setSelectedClaimId(id);
              setMobileTab("inspection");
            }}
          />
        </div>

        {/* COLUMN 2: INSPECTION & AUDIT WORKSPACE (Scrollable Center Panel) */}
        <div className={`${mobileTab === "inspection" ? "block" : "hidden lg:block"} flex-1 h-full overflow-y-auto p-3 sm:p-4 space-y-4 app-bg-center bg-[#0B0D10] transition-colors duration-200 min-h-0`}>
          {/* Header Badge Bar for Active Claim (Floating Marble Card) */}
          <div className="marble-card bg-[#14171D] border border-[#272A30] rounded-2xl p-4 space-y-3">
            {/* Top Title Line */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#222630]/60 dark:border-[#222630]/60 border-zinc-200">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 bg-cyan-950/80 text-cyan-300 border border-cyan-800 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold shadow-sm">
                  <Plane className="w-3.5 h-3.5 text-cyan-400 rotate-45" />
                  <span>FLIGHT {activeClaim.flightNo}</span>
                </div>
                <span className="text-lg font-mono font-black app-text-primary text-white tracking-tight">
                  CLAIM #{activeClaim.id}
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800 flex items-center gap-1 shadow-sm">
                  <Tag className="w-3 h-3 text-cyan-400" />
                  TAG #{activeClaim.bagTagId}
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-zinc-800/80 dark:bg-zinc-800/80 bg-zinc-200 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700">
                  PNR: {activeClaim.pnr}
                </span>
              </div>

              {/* Status Pill */}
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="app-text-muted text-zinc-400 font-medium">REFUND STATUS:</span>
                <span
                  className={`font-bold uppercase px-3 py-1 rounded-full border shadow-sm ${
                    activeClaim.status === "Pending Manager Review"
                      ? "bg-amber-950/80 text-amber-300 border-amber-700/80 animate-pulse"
                      : activeClaim.status === "Approved"
                      ? "bg-emerald-950/80 text-emerald-300 border-emerald-700/80"
                      : "bg-red-950/80 text-red-300 border-red-700/80"
                  }`}
                >
                  {activeClaim.status}
                </span>
              </div>
            </div>

            {/* Metadata Pill Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
              <div className="p-2.5 rounded-xl app-inner-bg bg-[#0D0F13] border border-[#20242D] space-y-0.5 shadow-sm">
                <span className="text-[10px] app-text-muted text-zinc-400 uppercase block">Passenger &amp; Tier</span>
                <span className="font-bold app-text-primary text-zinc-100 truncate block flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
                  {activeClaim.passengerName}
                </span>
                <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-semibold">{activeClaim.passengerTier}</span>
              </div>

              <div className="p-2.5 rounded-xl app-inner-bg bg-[#0D0F13] border border-[#20242D] space-y-0.5 shadow-sm">
                <span className="text-[10px] app-text-muted text-zinc-400 uppercase block">Flight Route</span>
                <span className="font-bold app-text-primary text-zinc-100 block">
                  {activeClaim.flightNo} ({activeClaim.origin} → {activeClaim.destination})
                </span>
                <span className="text-[10px] app-text-muted text-zinc-400">Arrival: {activeClaim.beltArrivalTimestamp}</span>
              </div>

              <div className="p-2.5 rounded-xl app-inner-bg bg-[#0D0F13] border border-[#20242D] space-y-0.5 shadow-sm">
                <span className="text-[10px] app-text-muted text-zinc-400 uppercase block">Baggage Details</span>
                <span className="font-bold app-text-primary text-zinc-100 truncate block flex items-center gap-1">
                  <Luggage className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                  {activeClaim.bagType}
                </span>
                <span className="text-[10px] app-text-muted text-zinc-400">{activeClaim.bagColor}</span>
              </div>

              <div className="p-2.5 rounded-xl app-inner-bg bg-[#0D0F13] border border-[#20242D] space-y-0.5 shadow-sm">
                <span className="text-[10px] app-text-muted text-zinc-400 uppercase block">Reported Damage</span>
                <span className="font-bold text-amber-500 dark:text-amber-300 block">{activeClaim.damageType}</span>
                <span className="text-[10px] app-text-muted text-zinc-400">{activeClaim.minutesPostArrival}m post-arrival</span>
              </div>
            </div>

            {/* SLA Status Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  FILING SLA TRACKER (60-MIN MANDATORY FILING WINDOW)
                </span>
                <span
                  className={
                    activeClaim.minutesPostArrival > 60
                      ? "text-red-400 font-bold"
                      : "text-emerald-400 font-bold"
                  }
                >
                  {activeClaim.minutesPostArrival > 60
                    ? `⚠️ SLA EXPIRED BY ${activeClaim.minutesPostArrival - 60}m`
                    : `✅ WITHIN SLA (${60 - activeClaim.minutesPostArrival}m remaining)`}
                </span>
              </div>

              <div className="w-full bg-[#0D0F13] border border-[#20242D] h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    activeClaim.minutesPostArrival > 60
                      ? "bg-red-500"
                      : activeClaim.minutesPostArrival > 45
                      ? "bg-amber-400"
                      : "bg-emerald-500"
                  }`}
                  style={{
                    width: `${Math.min(100, (activeClaim.minutesPostArrival / 60) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Side-by-Side Visual Inspection Module */}
          <ComparisonViewer
            preFlightScanUrl={activeClaim.preFlightScanUrl}
            postFlightUploadUrl={activeClaim.postFlightUploadUrl}
            damageBoundingBox={activeClaim.damageBoundingBox}
            bagTagId={activeClaim.bagTagId}
            beltArrivalTimestamp={activeClaim.beltArrivalTimestamp}
            claimSubmittedTime={activeClaim.claimSubmittedTime}
          />

          {/* Fraud Risk Intelligence Engine */}
          <RiskGauge
            score={activeClaim.fraudScore}
            riskLevel={activeClaim.riskLevel}
            evidenceList={activeClaim.evidenceList}
          />

          {/* RAG Policy Citation & Payout Math Tree */}
          <PolicyMathTree
            policyChunk={activeClaim.policyChunk}
            basePolicyCap={activeClaim.basePolicyCap}
            wearDeduction={activeClaim.wearDeduction}
            slaDeduction={activeClaim.slaDeduction}
            recommendedPayout={activeClaim.recommendedPayout}
            onUpdatePayout={(newPayout) => handleEditAmount(newPayout)}
          />

          {/* Immutable Audit Trail Timeline */}
          <AuditTrail events={activeClaim.auditTrail} />
        </div>

        {/* COLUMN 3: ACTION & DYNAMIC RESPONSE DRAFTING (25% Width Right) */}
        <div className={`${mobileTab === "action" ? "flex" : "hidden lg:flex"} w-full lg:w-[340px] xl:w-[400px] flex-col shrink-0 h-full min-h-0`}>
          <ActionPanel
            claim={activeClaim}
            onApprove={(amt, draft) => handleApproveClaim(amt, draft)}
            onReject={(draft) => handleRejectClaim(draft)}
            onEditAmount={(amt) => handleEditAmount(amt)}
            onRegenerateDraft={(act, pr) => handleRegenerateDraft(act, pr)}
            isGeneratingDraft={isGeneratingDraft}
          />
        </div>
      </div>

      {/* Global Modals */}
      <RAGAssistantModal
        isOpen={isRAGOpen}
        onClose={() => setIsRAGOpen(false)}
        activeClaim={activeClaim}
      />

      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <SimulateClaimModal
        isOpen={isSimulateOpen}
        onClose={() => setIsSimulateOpen(false)}
        onAddClaim={(newClaim) => handleAddClaim(newClaim)}
      />
    </div>
  );
}
