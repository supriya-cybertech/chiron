import React from "react";
import { AuditEvent } from "../types";
import { History, CheckCircle2, QrCode, UserCheck, Bot, Clock } from "lucide-react";

interface AuditTrailProps {
  events: AuditEvent[];
}

export const AuditTrail: React.FC<AuditTrailProps> = ({ events }) => {
  const renderTypeIcon = (type: AuditEvent["type"]) => {
    switch (type) {
      case "scan":
        return <QrCode className="w-3.5 h-3.5 text-cyan-400 shrink-0" />;
      case "user":
        return <UserCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
      case "ai":
        return <Bot className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
      case "system":
      default:
        return <Clock className="w-3.5 h-3.5 text-zinc-400 shrink-0" />;
    }
  };

  return (
    <div className="marble-card bg-[#14171D] border border-[#272A30] rounded-2xl p-4 space-y-3 select-none transition-all">
      <div className="flex items-center justify-between pb-2 border-b border-[#232730]/80">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-cyan-500 dark:text-cyan-400" />
          <h3 className="text-xs font-mono font-bold tracking-wider app-text-primary text-zinc-200 uppercase">
            IMMUTABLE AUDIT TRAIL FEED
          </h3>
        </div>
        <span className="text-[10px] font-mono app-text-muted text-zinc-500">REAL-TIME TIMESTAMPED LEDGER</span>
      </div>

      {/* Timeline Feed */}
      <div className="relative pl-3 space-y-2.5 border-l border-[#272C38] font-mono text-xs">
        {events.map((evt, idx) => (
          <div key={evt.id || idx} className="relative group flex items-start gap-3">
            {/* Timeline Dot */}
            <div className="absolute -left-[18px] top-1 w-2.5 h-2.5 rounded-full bg-[#1F232C] border-2 border-cyan-400 group-hover:scale-125 transition-transform shadow-sm" />

            <div className="flex-1 app-inner-bg bg-[#0D0F13] border border-[#20242D] rounded-xl p-2.5 space-y-1 shadow-inner">
              <div className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5">
                  {renderTypeIcon(evt.type)}
                  <span className="font-bold text-zinc-200">{evt.event}</span>
                </div>
                <span className="text-[10px] text-zinc-500">{evt.timestamp}</span>
              </div>

              <div className="flex items-center justify-between text-[10px] text-zinc-400">
                <span>Actor: {evt.actor}</span>
                {evt.details && <span className="text-cyan-400 italic">{evt.details}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
