import React from "react";
import { RiskLevel, EvidenceItem } from "../types";
import { AlertTriangle, Search, User, Clock, Camera, CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";

interface RiskGaugeProps {
  score: number; // 0-100
  riskLevel: RiskLevel;
  evidenceList: EvidenceItem[];
}

export const RiskGauge: React.FC<RiskGaugeProps> = ({ score, riskLevel, evidenceList }) => {
  // Gauge color parameters
  const getColor = () => {
    if (riskLevel === "HIGH") {
      return {
        text: "text-red-400",
        border: "border-red-500/50",
        bg: "bg-red-950/40",
        stroke: "#EF4444",
        glow: "shadow-[0_0_20px_rgba(239,68,68,0.3)]",
        badge: "bg-red-500/20 text-red-300 border-red-500/50",
        label: "HIGH FRAUD RISK",
      };
    }
    if (riskLevel === "MEDIUM") {
      return {
        text: "text-amber-400",
        border: "border-amber-500/50",
        bg: "bg-amber-950/40",
        stroke: "#F59E0B",
        glow: "shadow-[0_0_20px_rgba(245,158,11,0.25)]",
        badge: "bg-amber-500/20 text-amber-300 border-amber-500/50",
        label: "MEDIUM RISK AUDIT",
      };
    }
    return {
      text: "text-emerald-400",
      border: "border-emerald-500/50",
      bg: "bg-emerald-950/40",
      stroke: "#10B981",
      glow: "shadow-[0_0_20px_rgba(16,185,129,0.25)]",
      badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/50",
      label: "LOW RISK (CLEAN)",
    };
  };

  const theme = getColor();
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const renderIcon = (iconName: string, severity: "red" | "yellow" | "green") => {
    const colorClass =
      severity === "red"
        ? "text-red-400"
        : severity === "yellow"
        ? "text-amber-400"
        : "text-emerald-400";

    switch (iconName) {
      case "alert":
        return <AlertTriangle className={`w-4 h-4 ${colorClass} shrink-0`} />;
      case "search":
        return <Search className={`w-4 h-4 ${colorClass} shrink-0`} />;
      case "user":
        return <User className={`w-4 h-4 ${colorClass} shrink-0`} />;
      case "clock":
        return <Clock className={`w-4 h-4 ${colorClass} shrink-0`} />;
      case "camera":
        return <Camera className={`w-4 h-4 ${colorClass} shrink-0`} />;
      case "check":
      default:
        return <CheckCircle2 className={`w-4 h-4 ${colorClass} shrink-0`} />;
    }
  };

  return (
    <div className="marble-card bg-[#14171D] border border-[#272A30] rounded-2xl p-4 space-y-4 select-none transition-all">
      {/* Title Header */}
      <div className="flex items-center justify-between pb-2 border-b border-[#232730]/80">
        <div className="flex items-center gap-2">
          {riskLevel === "HIGH" ? (
            <ShieldAlert className="w-4 h-4 text-red-400 animate-pulse" />
          ) : (
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          )}
          <h3 className="text-xs font-mono font-bold tracking-wider app-text-primary text-zinc-200 uppercase">
            FRAUD RISK INTELLIGENCE ENGINE
          </h3>
        </div>
        <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border uppercase shadow-sm ${theme.badge}`}>
          {theme.label}
        </span>
      </div>

      {/* Grid: Dial Gauge on Left, Evidence List on Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Dial Gauge SVG (4 cols) */}
        <div className="md:col-span-4 flex flex-col items-center justify-center p-3 rounded-xl app-inner-bg bg-[#0D0F13] border border-[#20242D] relative shadow-inner">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background Ring */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="text-[#1A1E26]"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
              />
              {/* Animated Score Progress Ring */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke={theme.stroke}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            {/* Center Score Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className={`text-2xl font-mono font-extrabold tracking-tight ${theme.text}`}>
                {score}
              </span>
              <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider">
                / 100 RISK
              </span>
            </div>
          </div>

          <span className="mt-2 text-[10px] font-mono text-zinc-400 uppercase tracking-widest text-center">
            AI AUDIT SCORE
          </span>
        </div>

        {/* Evidence Breakdown List (8 cols) */}
        <div className="md:col-span-8 space-y-2">
          <h4 className="text-[11px] font-mono font-semibold text-zinc-300 uppercase tracking-wider">
            EVIDENCE BREAKDOWN AUDIT FLAGS:
          </h4>
          <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
            {evidenceList.map((item) => (
              <div
                key={item.id}
                className={`p-2 rounded-md border flex items-start gap-2.5 transition-all text-xs font-mono ${
                  item.severity === "red"
                    ? "bg-red-950/30 border-red-900/50 text-red-200"
                    : item.severity === "yellow"
                    ? "bg-amber-950/30 border-amber-900/50 text-amber-200"
                    : "bg-emerald-950/20 border-emerald-900/40 text-emerald-200"
                }`}
              >
                {renderIcon(item.icon, item.severity)}
                <div className="space-y-0.5">
                  <span className="font-bold block text-[11px]">{item.title}</span>
                  <p className="text-[11px] text-zinc-300 leading-snug">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
