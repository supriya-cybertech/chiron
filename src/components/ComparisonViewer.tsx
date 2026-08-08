import React, { useState } from "react";
import { BoundingBox } from "../types";
import { Sliders, Columns, Layers, ZoomIn, Eye, Sparkles, Maximize2, ShieldAlert } from "lucide-react";

interface ComparisonViewerProps {
  preFlightScanUrl: string;
  postFlightUploadUrl: string;
  damageBoundingBox: BoundingBox;
  bagTagId: string;
  beltArrivalTimestamp: string;
  claimSubmittedTime: string;
}

export const ComparisonViewer: React.FC<ComparisonViewerProps> = ({
  preFlightScanUrl,
  postFlightUploadUrl,
  damageBoundingBox,
  bagTagId,
  beltArrivalTimestamp,
  claimSubmittedTime,
}) => {
  const [viewMode, setViewMode] = useState<"side-by-side" | "split-slider" | "overlay">("side-by-side");
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage
  const [showBoundingBox, setShowBoundingBox] = useState<boolean>(true);
  const [overlayOpacity, setOverlayOpacity] = useState<number>(50);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  return (
    <div className="marble-card bg-[#14171D] border border-[#272A30] rounded-2xl p-4 space-y-3 select-none transition-all">
      {/* Header Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#232730]/80">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
          <h3 className="text-xs font-mono font-bold tracking-wider app-text-primary text-zinc-200 uppercase">
            VISUAL INSPECTION MODULE
          </h3>
          <span className="text-[10px] font-mono app-text-muted text-zinc-400 app-inner-bg bg-[#1D212A] px-2.5 py-0.5 rounded-full border border-[#2D3340] shadow-sm">
            AI STRUCTURAL COMPARISON
          </span>
        </div>

        {/* Mode Toggles */}
        <div className="flex items-center gap-1 app-inner-bg bg-[#0D0F13] p-1 rounded-xl border border-[#222630] text-xs font-mono shadow-inner">
          <button
            onClick={() => setViewMode("side-by-side")}
            className={`marble-btn px-2.5 py-1 text-xs ${
              viewMode === "side-by-side"
                ? "marble-btn-primary"
                : ""
            }`}
          >
            <Columns className="w-3.5 h-3.5 mr-1 inline" />
            <span>Side-by-Side</span>
          </button>

          <button
            onClick={() => setViewMode("split-slider")}
            className={`marble-btn px-2.5 py-1 text-xs ${
              viewMode === "split-slider"
                ? "marble-btn-primary"
                : ""
            }`}
          >
            <Sliders className="w-3.5 h-3.5 mr-1 inline" />
            <span>Split Slider</span>
          </button>

          <button
            onClick={() => setViewMode("overlay")}
            className={`marble-btn px-2.5 py-1 text-xs ${
              viewMode === "overlay"
                ? "marble-btn-primary"
                : ""
            }`}
          >
            <Layers className="w-3.5 h-3.5 mr-1 inline" />
            <span>Ghost Overlay</span>
          </button>
        </div>

        {/* AI Bounding Box & Fullscreen Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowBoundingBox(!showBoundingBox)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono border transition-all ${
              showBoundingBox
                ? "bg-red-950/60 text-red-300 border-red-700/60 shadow-[0_0_8px_rgba(239,68,68,0.2)]"
                : "bg-[#181B22] text-zinc-400 border-[#2A2E38] hover:text-zinc-200"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>Damage Box ({Math.round(damageBoundingBox.confidence * 100)}%)</span>
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 bg-[#181B22] hover:bg-[#222732] text-zinc-300 border border-[#2A2E38] rounded transition-colors"
            title="Expand Fullscreen"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Viewer Canvas */}
      <div className="relative w-full rounded-lg bg-[#08090C] border border-[#232730] overflow-hidden min-h-[300px]">
        {/* VIEW MODE 1: SIDE-BY-SIDE */}
        {viewMode === "side-by-side" && (
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#232730]">
            {/* Left: Pre-Flight Origin Scan */}
            <div className="relative group min-h-[260px] bg-black/40 flex flex-col justify-between p-3">
              <div className="absolute top-3 left-3 z-10 bg-black/80 backdrop-blur-md border border-cyan-500/40 px-2.5 py-1 rounded font-mono text-[11px] text-cyan-300 shadow-md">
                <span>PRE-FLIGHT SCAN (CHECK-IN)</span>
                <span className="block text-[9px] text-zinc-400">Belt 4 Camera • {beltArrivalTimestamp}</span>
              </div>

              <div className="relative w-full h-[240px] flex items-center justify-center overflow-hidden rounded">
                <img
                  src={preFlightScanUrl}
                  alt="Pre-Flight Baggage Scan"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Crosshair Overlay */}
                <div className="absolute inset-0 border border-cyan-500/20 pointer-events-none grid grid-cols-3 grid-rows-3">
                  <div className="border-r border-b border-cyan-500/10" />
                  <div className="border-r border-b border-cyan-500/10" />
                  <div className="border-b border-cyan-500/10" />
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-black/60 p-1.5 rounded border border-[#20242D]">
                <span>BARCODE: #{bagTagId}</span>
                <span className="text-emerald-400">INTACT SEAL VERIFIED</span>
              </div>
            </div>

            {/* Right: Post-Flight Upload with Damage Bounding Box */}
            <div className="relative group min-h-[260px] bg-black/40 flex flex-col justify-between p-3">
              <div className="absolute top-3 left-3 z-10 bg-black/80 backdrop-blur-md border border-red-500/40 px-2.5 py-1 rounded font-mono text-[11px] text-red-300 shadow-md">
                <span>POST-FLIGHT UPLOAD (PASSENGER)</span>
                <span className="block text-[9px] text-zinc-400">Submitted at {claimSubmittedTime}</span>
              </div>

              <div className="relative w-full h-[240px] flex items-center justify-center overflow-hidden rounded">
                <img
                  src={postFlightUploadUrl}
                  alt="Post-Flight Passenger Damage Upload"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* AI Bounding Box Overlay */}
                {showBoundingBox && (
                  <div
                    className="absolute border-2 border-red-500 bg-red-500/20 rounded shadow-[0_0_15px_rgba(239,68,68,0.5)] transition-all animate-pulse"
                    style={{
                      left: `${damageBoundingBox.x}%`,
                      top: `${damageBoundingBox.y}%`,
                      width: `${damageBoundingBox.width}%`,
                      height: `${damageBoundingBox.height}%`,
                    }}
                  >
                    <div className="absolute -top-6 left-0 bg-red-600 text-white font-mono text-[10px] px-2 py-0.5 rounded shadow font-bold whitespace-nowrap flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3" />
                      <span>
                        {damageBoundingBox.label} ({Math.round(damageBoundingBox.confidence * 100)}%)
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-black/60 p-1.5 rounded border border-[#20242D]">
                <span>CAMERA: iPhone 15 Pro EXIF</span>
                <span className="text-red-400 font-bold">STRUCTURAL DAMAGE DETECTED</span>
              </div>
            </div>
          </div>
        )}

        {/* VIEW MODE 2: SPLIT SLIDER */}
        {viewMode === "split-slider" && (
          <div className="relative w-full h-[320px] overflow-hidden select-none">
            {/* Background: Post-Flight Photo */}
            <img
              src={postFlightUploadUrl}
              alt="Post Flight"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Foreground Clipped Image: Pre-Flight Photo */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.8)] z-10"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={preFlightScanUrl}
                alt="Pre Flight"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: "100%", height: "100%" }}
              />
              <div className="absolute top-3 left-3 bg-cyan-950/90 border border-cyan-500/50 text-cyan-300 font-mono text-[10px] px-2 py-1 rounded">
                PRE-FLIGHT SCAN ({sliderPosition}%)
              </div>
            </div>

            <div className="absolute top-3 right-3 z-20 bg-red-950/90 border border-red-500/50 text-red-300 font-mono text-[10px] px-2 py-1 rounded">
              POST-FLIGHT DAMAGE
            </div>

            {/* Range slider input overlay */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            />

            {/* Slider Handle Graphic */}
            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-cyan-400 text-black border-2 border-white shadow-xl flex items-center justify-center pointer-events-none z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <Sliders className="w-4 h-4" />
            </div>
          </div>
        )}

        {/* VIEW MODE 3: OVERLAY DIFFERENCE */}
        {viewMode === "overlay" && (
          <div className="relative w-full h-[320px] overflow-hidden">
            {/* Base Image */}
            <img
              src={preFlightScanUrl}
              alt="Pre Flight Base"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Overlay Image with Opacity */}
            <img
              src={postFlightUploadUrl}
              alt="Post Flight Overlay"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover mix-blend-difference"
              style={{ opacity: overlayOpacity / 100 }}
            />

            <div className="absolute bottom-3 left-3 right-3 z-20 bg-black/80 backdrop-blur border border-[#2A2E38] p-2 rounded flex items-center gap-3">
              <span className="text-xs font-mono text-zinc-300">Overlay Opacity:</span>
              <input
                type="range"
                min="0"
                max="100"
                value={overlayOpacity}
                onChange={(e) => setOverlayOpacity(Number(e.target.value))}
                className="flex-1 accent-cyan-400 cursor-pointer"
              />
              <span className="text-xs font-mono text-cyan-400 font-bold">{overlayOpacity}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Modal Fullscreen View */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 dark:bg-slate-950/95 backdrop-blur-xl p-4 sm:p-6 flex flex-col justify-between fullscreen-modal text-white">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
              <h2 className="text-xs sm:text-sm font-mono font-extrabold uppercase tracking-wide text-slate-100">
                HIGH RESOLUTION INSPECTION ZOOM — TAG #{bagTagId}
              </h2>
            </div>
            <button
              onClick={() => setIsFullscreen(false)}
              className="marble-btn px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs flex items-center gap-1.5 border border-red-400/50 shadow-lg cursor-pointer"
            >
              Close Fullscreen
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 my-4 min-h-0 overflow-y-auto">
            <div className="relative border border-slate-700/80 rounded-2xl overflow-hidden bg-slate-900/90 flex flex-col justify-center items-center p-2 min-h-[240px] md:min-h-0">
              <img src={preFlightScanUrl} alt="Preflight" className="max-w-full max-h-full object-contain rounded-xl" />
              <div className="absolute top-3 left-3 bg-slate-950/90 text-cyan-300 border border-cyan-500/50 font-mono text-xs px-3 py-1 rounded-full shadow-lg font-bold">
                Pre-Flight Origin Check-In Scan
              </div>
            </div>
            <div className="relative border border-slate-700/80 rounded-2xl overflow-hidden bg-slate-900/90 flex flex-col justify-center items-center p-2 min-h-[240px] md:min-h-0">
              <img src={postFlightUploadUrl} alt="Postflight" className="max-w-full max-h-full object-contain rounded-xl" />
              <div className="absolute top-3 left-3 bg-slate-950/90 text-red-300 border border-red-500/50 font-mono text-xs px-3 py-1 rounded-full shadow-lg font-bold">
                Post-Flight Passenger Upload (Damage Highlight)
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
