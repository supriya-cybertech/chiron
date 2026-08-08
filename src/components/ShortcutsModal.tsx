import React from "react";
import { Command, X } from "lucide-react";

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: "A", description: "Approve Payout (Green Primary Action)" },
    { key: "E", description: "Edit Amount (Inline Amount Customizer)" },
    { key: "R", description: "Reject Claim (Red Danger Action)" },
    { key: "J / Down", description: "Navigate to Next Claim in Queue" },
    { key: "K / Up", description: "Navigate to Previous Claim in Queue" },
    { key: "S", description: "Toggle Image Comparison View Mode" },
    { key: "?", description: "Toggle Keyboard Shortcuts Help Modal" },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 font-mono select-none">
      <div className="marble-card w-full max-w-md bg-[#0F1116] border border-[#272A30] rounded-2xl shadow-2xl overflow-hidden p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[#20242E]/80 pb-3">
          <div className="flex items-center gap-2 text-cyan-500 dark:text-cyan-400">
            <Command className="w-5 h-5" />
            <h3 className="text-sm font-extrabold app-text-primary text-white uppercase tracking-wider">
              GROUND MANAGER KEYBOARD SHORTCUTS
            </h3>
          </div>
          <button onClick={onClose} className="marble-btn p-1.5 text-zinc-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2 text-xs">
          {shortcuts.map((sc, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-2.5 rounded-xl app-inner-bg bg-[#14171E] border border-[#232732] shadow-sm"
            >
              <span className="app-text-secondary text-zinc-300 font-medium">{sc.description}</span>
              <kbd className="px-2.5 py-1 rounded-lg bg-[#1F2430] border border-cyan-500/40 text-cyan-500 dark:text-cyan-300 font-extrabold text-xs shadow-inner">
                [{sc.key}]
              </kbd>
            </div>
          ))}
        </div>

        <div className="pt-2 text-center text-[11px] app-text-muted text-zinc-500">
          Designed for rapid, low-latency desk operation in high-traffic airport terminals.
        </div>
      </div>
    </div>
  );
};
