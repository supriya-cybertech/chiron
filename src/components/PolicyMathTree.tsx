import React, { useState } from "react";
import { PolicyChunk } from "../types";
import { BookOpen, Calculator, ChevronDown, ChevronUp, Edit3, DollarSign, Info } from "lucide-react";

interface PolicyMathTreeProps {
  policyChunk: PolicyChunk;
  basePolicyCap: number;
  wearDeduction: number;
  slaDeduction: number;
  recommendedPayout: number;
  onUpdatePayout: (newPayout: number, newCap?: number, newWear?: number, newSla?: number) => void;
}

export const PolicyMathTree: React.FC<PolicyMathTreeProps> = ({
  policyChunk,
  basePolicyCap: initialCap,
  wearDeduction: initialWear,
  slaDeduction: initialSla,
  recommendedPayout,
  onUpdatePayout,
}) => {
  const [isAccordionOpen, setIsAccordionOpen] = useState(true);
  const [isCustomizing, setIsCustomizing] = useState(false);

  const [cap, setCap] = useState(initialCap);
  const [wear, setWear] = useState(initialWear);
  const [sla, setSla] = useState(initialSla);

  const calculatedTotal = Math.max(0, cap - wear - sla);

  const handleApplyCustomMath = () => {
    onUpdatePayout(calculatedTotal, cap, wear, sla);
    setIsCustomizing(false);
  };

  return (
    <div className="marble-card bg-[#14171D] border border-[#272A30] rounded-2xl p-4 space-y-3.5 select-none transition-all">
      {/* Policy Accordion Header */}
      <div className="border border-[#232732] rounded-xl overflow-hidden app-inner-bg bg-[#0D0F14] shadow-sm">
        <button
          onClick={() => setIsAccordionOpen(!isAccordionOpen)}
          className="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-[#161920] transition-colors"
        >
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span className="text-xs font-mono font-bold app-text-primary text-zinc-200 uppercase">
              RAG POLICY CITATION ({policyChunk.section})
            </span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <span className="text-[10px] font-mono font-semibold text-cyan-700 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-950/60 px-2.5 py-0.5 rounded-full border border-cyan-300 dark:border-cyan-800/60">
              IATA RES 780 VERIFIED
            </span>
            {isAccordionOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {isAccordionOpen && (
          <div className="px-3.5 py-3 border-t border-[#20242E] app-inner-bg bg-[#0A0C0F] space-y-2">
            <h4 className="text-xs font-mono font-bold text-cyan-700 dark:text-cyan-300">{policyChunk.title}</h4>
            <p className="text-xs font-mono app-text-primary text-zinc-800 dark:text-zinc-300 leading-relaxed app-inner-bg bg-[#11141B] p-3 rounded-xl border border-[#1E222D] italic shadow-inner">
              "{policyChunk.quote}"
            </p>
          </div>
        )}
      </div>

      {/* Math Breakdown Box */}
      <div className="border border-[#232732] rounded-xl p-3.5 app-inner-bg bg-[#0D0F14] space-y-3 font-mono">
        <div className="flex items-center justify-between pb-2 border-b border-[#20242E]">
          <div className="flex items-center gap-2 text-xs font-bold app-text-primary text-zinc-200 uppercase">
            <Calculator className="w-4 h-4 text-amber-500 dark:text-amber-400" />
            <span>INTERACTIVE PAYOUT MATH TREE</span>
          </div>
          <button
            onClick={() => setIsCustomizing(!isCustomizing)}
            className="flex items-center gap-1 text-[11px] text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 font-semibold transition-colors"
          >
            <Edit3 className="w-3 h-3" />
            <span>{isCustomizing ? "Cancel Edit" : "Customize Parameters"}</span>
          </button>
        </div>

        {/* Live Math Lines */}
        <div className="space-y-2 text-xs">
          {/* Cap Line */}
          <div className="flex items-center justify-between py-1.5 px-3 rounded-xl app-inner-bg bg-[#13161C] border border-[#20242D] shadow-sm">
            <span className="app-text-muted text-zinc-600 dark:text-zinc-400 font-medium">Base Policy Cap ({policyChunk.section}):</span>
            {isCustomizing ? (
              <div className="flex items-center gap-1">
                <span className="text-zinc-500">$</span>
                <input
                  type="number"
                  value={cap}
                  onChange={(e) => setCap(Number(e.target.value))}
                  className="w-20 bg-white dark:bg-[#1A1E27] border border-zinc-300 dark:border-[#303644] px-1.5 py-0.5 rounded text-zinc-900 dark:text-zinc-100 text-right text-xs"
                />
              </div>
            ) : (
              <span className="app-text-primary text-zinc-900 dark:text-zinc-200 font-bold">${cap.toFixed(2)}</span>
            )}
          </div>

          {/* Wear Line */}
          <div className="flex items-center justify-between py-1.5 px-3 rounded-xl app-inner-bg bg-[#13161C] border border-[#20242D] shadow-sm">
            <span className="text-amber-700 dark:text-amber-400 font-medium">- Pre-existing Wear / Baseline Scuff Adj:</span>
            {isCustomizing ? (
              <div className="flex items-center gap-1">
                <span className="text-amber-600 dark:text-amber-500">-$</span>
                <input
                  type="number"
                  value={wear}
                  onChange={(e) => setWear(Number(e.target.value))}
                  className="w-20 bg-white dark:bg-[#1A1E27] border border-zinc-300 dark:border-[#303644] px-1.5 py-0.5 rounded text-amber-700 dark:text-amber-300 text-right text-xs"
                />
              </div>
            ) : (
              <span className="text-amber-700 dark:text-amber-400 font-bold">-${wear.toFixed(2)}</span>
            )}
          </div>

          {/* SLA Line */}
          <div className="flex items-center justify-between py-1.5 px-3 rounded-xl app-inner-bg bg-[#13161C] border border-[#20242D] shadow-sm">
            <span className="text-red-700 dark:text-red-400 font-medium">- Late SLA Submission Penalty:</span>
            {isCustomizing ? (
              <div className="flex items-center gap-1">
                <span className="text-red-600 dark:text-red-500">-$</span>
                <input
                  type="number"
                  value={sla}
                  onChange={(e) => setSla(Number(e.target.value))}
                  className="w-20 bg-white dark:bg-[#1A1E27] border border-zinc-300 dark:border-[#303644] px-1.5 py-0.5 rounded text-red-700 dark:text-red-300 text-right text-xs"
                />
              </div>
            ) : (
              <span className="text-red-700 dark:text-red-400 font-bold">-${sla.toFixed(2)}</span>
            )}
          </div>

          <div className="border-t border-dashed border-zinc-300 dark:border-[#2A2F3D] my-1" />

          {/* Total Line */}
          <div className="flex items-center justify-between py-2 px-3.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-300 font-extrabold text-sm shadow-sm">
            <span className="font-extrabold">RECOMMENDED MAX PAYOUT:</span>
            <span className="text-emerald-700 dark:text-emerald-400 text-base font-black">${(isCustomizing ? calculatedTotal : recommendedPayout).toFixed(2)}</span>
          </div>
        </div>

        {isCustomizing && (
          <button
            onClick={handleApplyCustomMath}
            className="marble-btn marble-btn-primary w-full py-2 text-black font-extrabold text-xs flex items-center justify-center gap-2 mt-2"
          >
            Apply Custom Formula &amp; Update Payout (${calculatedTotal})
          </button>
        )}
      </div>
    </div>
  );
};
