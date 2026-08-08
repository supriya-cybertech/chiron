import React from "react";
import { BookOpen, Command, AlertTriangle, RefreshCw, Plane, Shield, Clock, Sun, Moon } from "lucide-react";

interface HeaderBarProps {
  onOpenRAG: () => void;
  onOpenShortcuts: () => void;
  onSimulateClaim: () => void;
  highRiskCount: number;
  urgentSlaCount: number;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  onOpenRAG,
  onOpenShortcuts,
  onSimulateClaim,
  highRiskCount,
  urgentSlaCount,
  theme,
  onToggleTheme,
}) => {
  return (
    <header className="px-3 pt-3 pb-1 sticky top-0 z-40 select-none">
      <div className="glass-nav-bar flex flex-col overflow-hidden transition-all duration-300">
        {/* Airport Operations Status Bar */}
        <div className="glass-sub-nav px-4 py-1.5 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-cyan-400 font-bold">
            <Plane className="w-3.5 h-3.5 text-cyan-400 -rotate-45" />
            <span className="uppercase tracking-wider">LHR BAGGAGE RECLAIM DESK 07</span>
          </div>
          <span className="text-zinc-500">•</span>
          <div className="flex items-center gap-2 app-text-secondary text-zinc-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI VISION & AUTOMATED PAYOUT SYSTEM ACTIVE</span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-4 text-[10px]">
          <span className="app-text-muted text-zinc-400">ICAO BAGGAGE COMPLIANCE: <strong className="text-emerald-500 dark:text-emerald-400">100% VERIFIED</strong></span>
          <span className="text-zinc-500">•</span>
          <span className="text-cyan-600 dark:text-cyan-300">AUTOMATED REFUND GATEWAY: <strong className="text-cyan-500 dark:text-cyan-400">CONNECTED</strong></span>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="h-14 px-4 flex items-center justify-between">
        {/* Left: App Title */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]">
            <Shield className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-wider text-base app-text-primary text-white uppercase font-mono">
                CHIRON
              </span>
              <span className="text-[10px] uppercase tracking-widest font-mono font-semibold px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 shadow-sm">
                DAMAGE AUTOMATION
              </span>
            </div>
            <p className="text-[11px] app-text-muted text-zinc-400 font-mono">
              Instant baggage damage verification for automated, friction-free compensation.
            </p>
          </div>
        </div>

        {/* Middle: Quick Status Alerts */}
        <div className="hidden lg:flex items-center gap-3 font-mono text-xs">
          {highRiskCount > 0 && (
            <div className="flex items-center gap-2 bg-red-950/40 border border-red-800/50 text-red-300 px-3 py-1 rounded-full shadow-sm">
              <AlertTriangle className="w-3.5 h-3.5 text-red-400 animate-bounce" />
              <span>{highRiskCount} FRAUD ALERTS</span>
            </div>
          )}

          {urgentSlaCount > 0 && (
            <div className="flex items-center gap-2 bg-amber-950/40 border border-amber-800/50 text-amber-300 px-3 py-1 rounded-full shadow-sm">
              <Clock className="w-3.5 h-3.5 text-amber-400 animate-spin" />
              <span>{urgentSlaCount} SLA URGENT (&lt;10m)</span>
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Switcher Floating Marble Button */}
          <button
            onClick={onToggleTheme}
            className="marble-btn flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium"
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">LIGHT MODE</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline">DARK MODE</span>
              </>
            )}
          </button>

          <button
            onClick={onSimulateClaim}
            className="marble-btn flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium"
            title="Simulate Inbound Baggage Claim"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
            <span className="hidden sm:inline">SIMULATE CLAIM</span>
          </button>

          <button
            onClick={onOpenRAG}
            className="marble-btn marble-btn-primary flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">POLICY MANUAL</span>
          </button>

          <button
            onClick={onOpenShortcuts}
            className="marble-btn flex items-center gap-1 px-2.5 py-1.5 text-xs font-mono"
            title="Keyboard Shortcuts ([?])"
          >
            <Command className="w-3.5 h-3.5" />
            <span>[?]</span>
          </button>
        </div>
      </div>
    </div>
  </header>
  );
};

