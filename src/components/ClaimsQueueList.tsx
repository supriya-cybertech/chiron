import React, { useState } from "react";
import { Claim, FilterOption } from "../types";
import { Search, Tag, Plane, User, CheckCircle2, ShieldAlert } from "lucide-react";

interface ClaimsQueueListProps {
  claims: Claim[];
  selectedClaimId: string;
  onSelectClaim: (id: string) => void;
}

export const ClaimsQueueList: React.FC<ClaimsQueueListProps> = ({
  claims,
  selectedClaimId,
  onSelectClaim,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const filteredClaims = claims.filter((claim) => {
    // Search query check
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      claim.id.toLowerCase().includes(q) ||
      claim.passengerName.toLowerCase().includes(q) ||
      claim.pnr.toLowerCase().includes(q) ||
      claim.bagTagId.toLowerCase().includes(q) ||
      claim.flightNo.toLowerCase().includes(q);

    if (!matchesSearch) return false;

    // Filter chip check
    if (activeFilter === "high-risk") return claim.riskLevel === "HIGH";
    if (activeFilter === "sla-urgent") return claim.minutesPostArrival > 60 || claim.slaRemainingSeconds < 900;
    if (activeFilter === "pending") return claim.status === "Pending Manager Review";
    if (activeFilter === "gold-tier") return claim.passengerTier.includes("Gold") || claim.passengerTier.includes("First") || claim.passengerTier.includes("Platinum");

    return true;
  });

  const formatSLA = (claim: Claim) => {
    if (claim.minutesPostArrival > claim.slaThresholdMinutes || claim.slaRemainingSeconds <= 0) {
      return {
        label: `SLA EXPIRED (+${claim.minutesPostArrival - claim.slaThresholdMinutes}m)`,
        style: "bg-red-950/80 text-red-400 border-red-800/80 animate-pulse",
      };
    }
    const mins = Math.floor(claim.slaRemainingSeconds / 60);
    const secs = claim.slaRemainingSeconds % 60;
    const isUrgent = mins < 15;

    return {
      label: `⏱️ ${mins}m ${secs < 10 ? "0" : ""}${secs}s remaining`,
      style: isUrgent
        ? "bg-amber-950/80 text-amber-300 border-amber-800/80 animate-pulse"
        : "bg-emerald-950/70 text-emerald-400 border-emerald-800/60",
    };
  };

  const getRiskBadge = (claim: Claim) => {
    if (claim.riskLevel === "HIGH") {
      return {
        label: `Risk: ${claim.fraudScore}/100`,
        style: "bg-red-950 text-red-400 border-red-800/70 font-semibold",
      };
    }
    if (claim.riskLevel === "MEDIUM") {
      return {
        label: `Risk: ${claim.fraudScore}/100`,
        style: "bg-amber-950 text-amber-300 border-amber-800/70",
      };
    }
    return {
      label: `Risk: ${claim.fraudScore}/100`,
      style: "bg-emerald-950 text-emerald-400 border-emerald-800/70",
    };
  };

  return (
    <div className="w-full h-full app-bg-panel bg-[#0E1014] border-r border-[#1E2228] flex flex-col overflow-hidden select-none transition-colors duration-200">
      {/* Header & Search */}
      <div className="m-3 p-3.5 glass-nav-bar space-y-2.5 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plane className="w-4 h-4 text-cyan-500 dark:text-cyan-400 rotate-45" />
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold app-text-primary text-zinc-300">
              INBOUND BAGGAGE QUEUE
            </h2>
            <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 shadow-sm">
              {filteredClaims.length} Active
            </span>
          </div>
          <span className="text-[10px] font-mono app-text-muted text-zinc-500">CAROUSEL 07</span>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Flight, Tag, PNR, Passenger..."
            className="w-full app-inner-bg bg-[#15181E] border border-[#272A30] rounded-xl pl-9 pr-3 py-1.5 text-xs app-text-primary text-zinc-200 placeholder-zinc-500 font-mono focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all shadow-inner"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1 pb-0.5">
          <button
            onClick={() => setActiveFilter("all")}
            className={`marble-btn px-2.5 py-1 text-[11px] font-mono font-medium whitespace-nowrap ${
              activeFilter === "all"
                ? "marble-btn-primary"
                : ""
            }`}
          >
            All Flights ({claims.length})
          </button>
          <button
            onClick={() => setActiveFilter("high-risk")}
            className={`marble-btn px-2.5 py-1 text-[11px] font-mono font-medium whitespace-nowrap ${
              activeFilter === "high-risk"
                ? "bg-red-950/80 text-red-300 border-red-700/80 shadow-md"
                : ""
            }`}
          >
            High Risk
          </button>
          <button
            onClick={() => setActiveFilter("sla-urgent")}
            className={`marble-btn px-2.5 py-1 text-[11px] font-mono font-medium whitespace-nowrap ${
              activeFilter === "sla-urgent"
                ? "bg-amber-950/80 text-amber-300 border-amber-700/80 shadow-md"
                : ""
            }`}
          >
            SLA &lt;10m
          </button>
          <button
            onClick={() => setActiveFilter("pending")}
            className={`marble-btn px-2.5 py-1 text-[11px] font-mono font-medium whitespace-nowrap ${
              activeFilter === "pending"
                ? "bg-blue-950/80 text-blue-300 border-blue-700/80 shadow-md"
                : ""
            }`}
          >
            Pending
          </button>
        </div>
      </div>

      {/* Claims Cards Scroll List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filteredClaims.length === 0 ? (
          <div className="p-8 text-center text-zinc-500 font-mono text-xs">
            No baggage claims match current filter criteria.
          </div>
        ) : (
          filteredClaims.map((claim) => {
            const isSelected = claim.id === selectedClaimId;
            const sla = formatSLA(claim);
            const risk = getRiskBadge(claim);

            return (
              <div
                key={claim.id}
                onClick={() => onSelectClaim(claim.id)}
                className={`marble-card group relative p-3.5 rounded-2xl cursor-pointer transition-all ${
                  isSelected
                    ? "ring-2 ring-cyan-500/80 shadow-[0_12px_32px_rgba(6,182,212,0.25)]"
                    : ""
                }`}
              >
                {/* Top Row: Claim ID & Flight Vector Badge */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs app-text-primary text-white group-hover:text-cyan-400 transition-colors flex items-center gap-1">
                      {isSelected && <Plane className="w-3.5 h-3.5 text-cyan-400 animate-pulse rotate-45" />}
                      #{claim.id}
                    </span>
                    <span className="text-[10px] font-mono app-text-muted text-zinc-400 app-inner-bg bg-[#1C2028] px-2 py-0.5 rounded-full border border-[#292F3B]">
                      {claim.pnr}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-amber-500 dark:text-amber-300 font-bold bg-amber-950/60 dark:bg-amber-950/60 bg-amber-100 px-2 py-0.5 rounded-full border border-amber-800/50 flex items-center gap-1 shadow-sm">
                    <Plane className="w-3 h-3" />
                    {claim.flightNo}
                  </span>
                </div>

                {/* Flight Route Leg Line (Airport Look) */}
                <div className="my-2 app-inner-bg bg-[#0a0c10] border border-[#202530] rounded-xl p-2 flex items-center justify-between text-[11px] font-mono text-zinc-300 shadow-inner">
                  <span className="font-bold text-cyan-500 dark:text-cyan-400">{claim.origin}</span>
                  <div className="flex-1 flex items-center justify-center gap-1 px-2 text-zinc-500">
                    <span className="w-2 h-[1px] bg-zinc-500" />
                    <Plane className="w-3 h-3 text-cyan-500 dark:text-cyan-400 rotate-90" />
                    <span className="w-2 h-[1px] bg-zinc-500" />
                  </div>
                  <span className="font-bold text-emerald-500 dark:text-emerald-400">{claim.destination}</span>
                </div>

                {/* Middle Row: Passenger & Class */}
                <div className="flex items-center justify-between text-xs mb-2">
                  <div className="flex items-center gap-1.5 truncate">
                    <User className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <span className="text-zinc-200 font-medium truncate">{claim.passengerName}</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400 shrink-0">
                    {claim.passengerTier}
                  </span>
                </div>

                {/* Bag Tag ID & Barcode Styling */}
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <Tag className="w-3 h-3 text-cyan-400" />
                    <span className="text-zinc-200">TAG #{claim.bagTagId}</span>
                  </div>
                  <span className="truncate text-zinc-400 text-[10px]">{claim.bagType}</span>
                </div>

                {/* Bottom Row: Badges (SLA Timer + Fraud Score) */}
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                  {/* SLA Badge */}
                  <span className={`px-2 py-0.5 rounded border font-semibold ${sla.style}`}>
                    {sla.label}
                  </span>

                  {/* Fraud Risk Score Badge */}
                  <span className={`px-2 py-0.5 rounded border font-bold ${risk.style}`}>
                    {risk.label}
                  </span>
                </div>

                {/* Decision status badge overlay if decided */}
                {claim.status !== "Pending Manager Review" && (
                  <div className="mt-2 pt-1.5 border-t border-[#232732] flex items-center justify-between text-[10px] font-mono">
                    <span className="text-zinc-400">DISPATCH STATUS:</span>
                    <span
                      className={`font-bold uppercase ${
                        claim.status === "Approved"
                          ? "text-emerald-400"
                          : claim.status === "Modified"
                          ? "text-amber-400"
                          : "text-red-400"
                      }`}
                    >
                      {claim.status} (${claim.approvedAmount ?? 0})
                    </span>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer Info */}
      <div className="p-3 border-t border-[#1E2228] bg-[#0A0C0F] text-[10px] font-mono text-zinc-500 flex items-center justify-between">
        <span className="flex items-center gap-1">
          <Plane className="w-3 h-3 text-cyan-400" />
          USE UP/DOWN TO SELECT
        </span>
        <span className="text-cyan-400 font-bold">[A] APPROVE  [R] REJECT</span>
      </div>
    </div>
  );
};

