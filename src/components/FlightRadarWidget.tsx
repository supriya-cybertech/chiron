import React, { useState, useEffect } from "react";
import { Plane, Compass, Gauge, Wind, Radio, Navigation, Crosshair, AlertCircle, ChevronDown, ChevronUp } from "lucide-react";

interface RadarFlight {
  id: string;
  flightNo: string;
  aircraft: string;
  origin: string;
  destination: string;
  altitude: string;
  speed: string;
  status: "IN FLIGHT" | "FINAL APPROACH" | "TAXING" | "GATE ARRIVED";
  angle: number; // radius angle in degrees
  distance: number; // percentage from center (20-80)
  hasClaim: boolean;
  passengerName?: string;
}

const mockRadarFlights: RadarFlight[] = [
  {
    id: "f1",
    flightNo: "BA-289",
    aircraft: "Airbus A350-1000",
    origin: "LHR",
    destination: "JFK",
    altitude: "36,000 FT",
    speed: "490 KTS",
    status: "IN FLIGHT",
    angle: 45,
    distance: 65,
    hasClaim: true,
    passengerName: "Lord Arthur Vance",
  },
  {
    id: "f2",
    flightNo: "AA-100",
    aircraft: "Boeing 777-300ER",
    origin: "JFK",
    destination: "LHR",
    altitude: "12,000 FT",
    speed: "290 KTS",
    status: "FINAL APPROACH",
    angle: 190,
    distance: 35,
    hasClaim: true,
    passengerName: "Elena Rostova",
  },
  {
    id: "f3",
    flightNo: "VS-003",
    aircraft: "Boeing 787-9 Dreamliner",
    origin: "LHR",
    destination: "LAX",
    altitude: "38,000 FT",
    speed: "510 KTS",
    status: "IN FLIGHT",
    angle: 310,
    distance: 75,
    hasClaim: true,
    passengerName: "Capt. Marcus Sterling",
  },
  {
    id: "f4",
    flightNo: "LH-400",
    aircraft: "Airbus A320neo",
    origin: "FRA",
    destination: "LHR",
    altitude: "4,500 FT",
    speed: "210 KTS",
    status: "FINAL APPROACH",
    angle: 120,
    distance: 25,
    hasClaim: true,
    passengerName: "Dr. Kenji Sato",
  },
  {
    id: "f5",
    flightNo: "EK-001",
    aircraft: "Airbus A380-800",
    origin: "DXB",
    destination: "LHR",
    altitude: "0 FT",
    speed: "15 KTS",
    status: "GATE ARRIVED",
    angle: 260,
    distance: 18,
    hasClaim: false,
  },
];

export const FlightRadarWidget: React.FC = () => {
  const [selectedFlight, setSelectedFlight] = useState<RadarFlight>(mockRadarFlights[0]);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [radarAngle, setRadarAngle] = useState<number>(0);

  // Radar sweep animation tick
  useEffect(() => {
    const interval = setInterval(() => {
      setRadarAngle((prev) => (prev + 3) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0c0f14] border border-[#1e2632] rounded-xl overflow-hidden shadow-2xl font-mono text-zinc-100 select-none">
      {/* Top Header Bar */}
      <div className="bg-[#12161f] border-b border-[#232b38] px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="absolute w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-75" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-cyan-400 tracking-wider uppercase flex items-center gap-1.5">
              <Plane className="w-3.5 h-3.5 text-cyan-400" />
              LHR AIRSPACE LIVE RADAR &amp; FLIGHT TELEMETRY
            </span>
            <span className="bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-[10px] px-2 py-0.5 rounded font-bold">
              ATC 118.500 MHz
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="hidden sm:flex items-center gap-2 text-zinc-400 bg-[#080a0e] px-2.5 py-1 rounded border border-[#1c222e]">
            <Wind className="w-3.5 h-3.5 text-amber-400" />
            <span>WIND 260° @ 14 KTS</span>
          </div>
          <div className="hidden md:flex items-center gap-2 text-zinc-400 bg-[#080a0e] px-2.5 py-1 rounded border border-[#1c222e]">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>RWY 27L / 09R</span>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 hover:bg-[#1e2533] text-zinc-400 hover:text-white rounded transition-colors"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 grid grid-cols-1 lg:grid-cols-3 gap-4 bg-[#090b0e]">
          {/* COLUMN 1: ANIMATED RADAR SCOPE (Plane animations & sweep) */}
          <div className="lg:col-span-2 relative bg-[#05070a] border border-[#1b222e] rounded-xl p-4 flex flex-col items-center justify-center min-h-[280px] overflow-hidden">
            {/* Airport Terminal Crosshair Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(#15202b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

            {/* Radar Circular Scope */}
            <div className="relative w-[230px] h-[230px] sm:w-[260px] sm:h-[260px] rounded-full border border-emerald-500/30 bg-[#03080d] flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.1)]">
              {/* Concentric Radar Distance Rings */}
              <div className="absolute w-[80%] h-[80%] rounded-full border border-emerald-500/20 pointer-events-none" />
              <div className="absolute w-[50%] h-[50%] rounded-full border border-emerald-500/20 pointer-events-none" />
              <div className="absolute w-[20%] h-[20%] rounded-full border border-emerald-500/20 pointer-events-none" />

              {/* Crosshair Lines */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-full h-[1px] bg-emerald-500/20" />
                <div className="h-full w-[1px] bg-emerald-500/20 absolute" />
              </div>

              {/* Heathrow Airport Center Marker */}
              <div className="absolute z-20 flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_10px_#22d3ee] animate-pulse" />
                <span className="text-[9px] font-bold text-cyan-300 mt-0.5 bg-black/80 px-1 rounded">LHR T2</span>
              </div>

              {/* Rotating Radar Sweep Line */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none z-10"
                style={{
                  background: `conic-gradient(from ${radarAngle}deg at 50% 50%, rgba(16, 185, 129, 0.35) 0deg, rgba(16, 185, 129, 0) 60deg)`,
                }}
              />

              {/* Aircraft Radar Blips & Plane Icons */}
              {mockRadarFlights.map((flight) => {
                // Calculate X, Y position on radar circle
                const rad = (flight.angle * Math.PI) / 180;
                const r = (flight.distance / 100) * 110; // max radius pixels approx
                const x = Math.cos(rad) * r;
                const y = Math.sin(rad) * r;

                const isSelected = selectedFlight.id === flight.id;

                return (
                  <div
                    key={flight.id}
                    onClick={() => setSelectedFlight(flight)}
                    className="absolute z-30 cursor-pointer group transition-transform duration-300 hover:scale-125"
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                    }}
                  >
                    {/* Blip Dot and Rotating Plane */}
                    <div className="relative flex items-center justify-center">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                          isSelected
                            ? "bg-cyan-500 text-black shadow-[0_0_12px_#06b6d4] scale-110"
                            : flight.hasClaim
                            ? "bg-amber-500/30 text-amber-300 border border-amber-400"
                            : "bg-emerald-500/30 text-emerald-300 border border-emerald-400"
                        }`}
                      >
                        <Plane
                          className="w-3 h-3 transition-transform"
                          style={{ transform: `rotate(${flight.angle + 45}deg)` }}
                        />
                      </div>

                      {/* Flight Tag Callout */}
                      <div className="absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap bg-black/90 border border-[#232d3d] text-[10px] px-1.5 py-0.5 rounded shadow-lg flex flex-col gap-0.5 pointer-events-none">
                        <div className="flex items-center gap-1 font-bold text-cyan-300">
                          <span>{flight.flightNo}</span>
                          {flight.hasClaim && <span className="text-[9px] text-amber-400 font-extrabold">[CLAIM]</span>}
                        </div>
                        <span className="text-[8px] text-zinc-400">{flight.altitude}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Airport Runway Centerline Visual Ticker */}
            <div className="w-full mt-3 pt-2 border-t border-[#1b222e] flex items-center justify-between text-[11px] text-zinc-400 overflow-hidden">
              <div className="flex items-center gap-2">
                <span className="text-amber-400 font-bold">RUNWAY 27L LIGHTS:</span>
                <span className="flex items-center gap-1 text-emerald-400 font-mono text-[10px]">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  ACTIVE APPROACH CLEARANCE
                </span>
              </div>
              <div className="flex items-center gap-1 text-xs text-cyan-300 font-bold">
                <span>INBOUND TRAFFIC: 14 AIRCRAFT</span>
              </div>
            </div>
          </div>

          {/* COLUMN 2: COCKPIT / PILOT DISPATCH TELEMETRY PANEL */}
          <div className="bg-[#07090d] border border-[#1b222e] rounded-xl p-3.5 flex flex-col justify-between space-y-3">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between border-b border-[#1f2838] pb-2">
                <div className="flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-bold text-zinc-200 uppercase">
                    AIRCRAFT TELEMETRY DATA
                  </span>
                </div>
                <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-700/60 px-2 py-0.5 rounded">
                  {selectedFlight.flightNo}
                </span>
              </div>

              {/* Selected Flight Card Details */}
              <div className="bg-[#11151e] border border-[#232c3d] rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Aircraft Model:</span>
                  <span className="font-bold text-cyan-300">{selectedFlight.aircraft}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Flight Route:</span>
                  <span className="font-extrabold text-amber-300 flex items-center gap-1">
                    {selectedFlight.origin}
                    <Plane className="w-3 h-3 text-cyan-400 rotate-90 inline" />
                    {selectedFlight.destination}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Altitude / Speed:</span>
                  <span className="font-mono text-emerald-400 font-bold">
                    {selectedFlight.altitude} • {selectedFlight.speed}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Flight Status:</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 text-[10px] font-bold">
                    {selectedFlight.status}
                  </span>
                </div>
                {selectedFlight.passengerName && (
                  <div className="pt-1 border-t border-[#1e2736] flex items-center justify-between text-[11px]">
                    <span className="text-zinc-400">Claim Passenger:</span>
                    <span className="text-cyan-300 font-bold">{selectedFlight.passengerName}</span>
                  </div>
                )}
              </div>

              {/* Pilot Instrument HUD Quick Readout */}
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="bg-[#0d1118] border border-[#202938] rounded p-2 flex flex-col items-center">
                  <span className="text-zinc-500">AIRSPEED</span>
                  <span className="text-sm font-extrabold text-cyan-400">{selectedFlight.speed}</span>
                </div>
                <div className="bg-[#0d1118] border border-[#202938] rounded p-2 flex flex-col items-center">
                  <span className="text-zinc-500">ALTITUDE</span>
                  <span className="text-sm font-extrabold text-emerald-400">{selectedFlight.altitude}</span>
                </div>
              </div>
            </div>

            {/* Quick Pilot Selector Tabs */}
            <div className="space-y-1.5 pt-2 border-t border-[#1b222e]">
              <span className="text-[10px] text-zinc-500 uppercase font-bold">Inbound Flight Queue:</span>
              <div className="flex items-center gap-1 overflow-x-auto pb-1">
                {mockRadarFlights.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFlight(f)}
                    className={`px-2 py-1 rounded text-[10px] font-bold transition-all whitespace-nowrap ${
                      selectedFlight.id === f.id
                        ? "bg-cyan-500 text-black"
                        : "bg-[#131720] text-zinc-400 hover:text-white border border-[#232b3a]"
                    }`}
                  >
                    ✈ {f.flightNo}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
