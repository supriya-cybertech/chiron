import React, { useState } from "react";
import { Claim, PassengerTier, RiskLevel } from "../types";
import { RefreshCw, X, ShieldAlert, Sparkles, CheckCircle2 } from "lucide-react";

interface SimulateClaimModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddClaim: (newClaim: Claim) => void;
}

export const SimulateClaimModal: React.FC<SimulateClaimModalProps> = ({
  isOpen,
  onClose,
  onAddClaim,
}) => {
  const [passengerName, setPassengerName] = useState("Vikram Malhotra");
  const [flightNo, setFlightNo] = useState("AI-302");
  const [route, setRoute] = useState("DEL -> LHR");
  const [bagType, setBagType] = useState("Rimowa Essential Trunk Plus");
  const [damageType, setDamageType] = useState<Claim["damageType"]>("Caster Wheel");
  const [tier, setTier] = useState<PassengerTier>("Gold Elite");
  const [riskLevel, setRiskLevel] = useState<RiskLevel>("HIGH");
  const [isScanning, setIsScanning] = useState(false);

  if (!isOpen) return null;

  const handleSimulate = () => {
    setIsScanning(true);

    setTimeout(() => {
      const randomIdNum = Math.floor(10000 + Math.random() * 90000);
      const claimId = `AI-${randomIdNum}`;
      const bagTag = `BG-${Math.floor(10000 + Math.random() * 90000)}`;
      const pnr = `PNR-${Math.floor(1000 + Math.random() * 9000)}X`;
      const fraudScore = riskLevel === "HIGH" ? 82 : riskLevel === "MEDIUM" ? 45 : 12;

      const [origin, destination] = route.split("->").map((s) => s.trim());

      const newClaim: Claim = {
        id: claimId,
        passengerName,
        passengerTier: tier,
        pnr,
        flightNo,
        origin: origin || "DEL",
        destination: destination || "LHR",
        bagTagId: bagTag,
        bagType,
        bagColor: "Satin Obsidian",
        claimSubmittedTime: new Date().toLocaleTimeString("en-US", { hour12: false }) + " IST",
        beltArrivalTimestamp: "14:10:00 IST",
        minutesPostArrival: riskLevel === "HIGH" ? 75 : 22,
        slaThresholdMinutes: 60,
        slaRemainingSeconds: riskLevel === "HIGH" ? 0 : 2280,
        fraudScore,
        riskLevel,
        status: "Pending Manager Review",
        approvedAmount: null,
        recommendedPayout: damageType === "Caster Wheel" ? 130 : 200,
        basePolicyCap: 150,
        wearDeduction: riskLevel === "HIGH" ? 20 : 0,
        slaDeduction: 0,
        damageDescription: `${damageType} fracture and severe exterior frame scuffing`,
        damageType,
        preFlightScanUrl: "/src/assets/images/preflight_belt_scan_1786007130170.jpg",
        postFlightUploadUrl: "/src/assets/images/postflight_damage_photo_1786007144570.jpg",
        damageBoundingBox: {
          x: 25,
          y: 45,
          width: 40,
          height: 35,
          label: `${damageType} Structural Defect`,
          confidence: 0.93,
        },
        evidenceList: [
          {
            id: "ev-sim1",
            icon: riskLevel === "HIGH" ? "alert" : "check",
            title: riskLevel === "HIGH" ? "SLA Expiry Flag" : "Valid Filing Window",
            detail: riskLevel === "HIGH" ? "Claim submitted 75 mins post arrival." : "Filed within 22 mins of belt clearance.",
            severity: riskLevel === "HIGH" ? "red" : "green",
          },
          {
            id: "ev-sim2",
            icon: "search",
            title: "Check-in Baseline Inspection",
            detail: "AI belt camera scan analyzed against check-in image vector.",
            severity: riskLevel === "HIGH" ? "red" : "green",
          },
        ],
        policyChunk: {
          section: "Section 4.2.1",
          title: "Caster Wheel & Handle Damage Policy",
          quote: "Capped at $150. Requires baseline proof of intact state at origin check-in scanner.",
        },
        auditTrail: [
          {
            id: "at-sim1",
            timestamp: new Date().toLocaleTimeString(),
            event: `Tag #${bagTag} Scanned at Baggage Belt`,
            actor: "Terminal 2 Optical Sorter",
            type: "scan",
          },
          {
            id: "at-sim2",
            timestamp: new Date().toLocaleTimeString(),
            event: "Chiron Fraud Audit Complete",
            actor: "LuggageShield Engine",
            type: "ai",
            details: `Calculated Fraud Score: ${fraudScore}/100`,
          },
        ],
        emailDraft: `Dear ${passengerName},\n\nRe: Baggage Claim #${claimId} (${flightNo}).\n\nYour claim for ${damageType} damage has been received and inspected against origin baseline scanner feeds under Section 4.2.1.\n\nApproved payout: $${
          damageType === "Caster Wheel" ? 130 : 200
        }.\n\nSincerely,\nGround Operations Manager`,
        bankingPayloadNote: `PAYOUT_REF_${claimId}_SIMULATED`,
        auditNote: `Simulated claim #${claimId} generated for desk review.`,
      };

      setIsScanning(false);
      onAddClaim(newClaim);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 font-mono select-none">
      <div className="marble-card w-full max-w-lg bg-[#0F1116] border border-[#272A30] rounded-2xl shadow-2xl overflow-hidden p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-[#20242E]/80 pb-3">
          <div className="flex items-center gap-2 text-cyan-500 dark:text-cyan-400">
            <RefreshCw className="w-5 h-5" />
            <h3 className="text-sm font-extrabold app-text-primary text-white uppercase tracking-wider">
              SIMULATE INBOUND BAGGAGE CLAIM
            </h3>
          </div>
          <button onClick={onClose} className="marble-btn p-1.5 text-zinc-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {isScanning ? (
          <div className="p-8 text-center space-y-3 app-inner-bg bg-[#0A0C0E] rounded-xl border border-cyan-500/40 text-cyan-500 dark:text-cyan-400 shadow-inner">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto text-cyan-500 dark:text-cyan-400" />
            <p className="font-bold text-sm">SCANNING BAGGAGE BELT BARCODE &amp; EXIF METADATA...</p>
            <p className="text-xs app-text-muted text-zinc-400">Running Chiron Fraud Score Intelligence Engine...</p>
          </div>
        ) : (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="app-text-muted text-zinc-400 block mb-1">Passenger Name:</label>
                <input
                  type="text"
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  className="w-full app-inner-bg bg-[#151820] border border-[#2B303C] rounded-xl px-3 py-1.5 app-text-primary text-zinc-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="app-text-muted text-zinc-400 block mb-1">Flight No &amp; Route:</label>
                <input
                  type="text"
                  value={`${flightNo} (${route})`}
                  onChange={(e) => setFlightNo(e.target.value)}
                  className="w-full app-inner-bg bg-[#151820] border border-[#2B303C] rounded-xl px-3 py-1.5 app-text-primary text-zinc-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="app-text-muted text-zinc-400 block mb-1">Bag Model / Type:</label>
                <input
                  type="text"
                  value={bagType}
                  onChange={(e) => setBagType(e.target.value)}
                  className="w-full app-inner-bg bg-[#151820] border border-[#2B303C] rounded-xl px-3 py-1.5 app-text-primary text-zinc-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="app-text-muted text-zinc-400 block mb-1">Damage Category:</label>
                <select
                  value={damageType}
                  onChange={(e) => setDamageType(e.target.value as any)}
                  className="w-full app-inner-bg bg-[#151820] border border-[#2B303C] rounded-xl px-3 py-1.5 app-text-primary text-zinc-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                >
                  <option value="Caster Wheel">Caster Wheel Fracture</option>
                  <option value="Hard Shell Crack">Hard Shell Crack</option>
                  <option value="Zipper Rupture">Zipper Rupture</option>
                  <option value="Handle Snap">Handle Snap</option>
                  <option value="Fabric Tear">Fabric Tear</option>
                  <option value="Water Damage">Water Exposure</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="app-text-muted text-zinc-400 block mb-1">Passenger Tier:</label>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value as any)}
                  className="w-full app-inner-bg bg-[#151820] border border-[#2B303C] rounded-xl px-3 py-1.5 app-text-primary text-zinc-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                >
                  <option value="Economy Class">Economy Class</option>
                  <option value="Gold Elite">Gold Elite</option>
                  <option value="First Class">First Class</option>
                  <option value="Platinum STAR">Platinum STAR</option>
                </select>
              </div>

              <div>
                <label className="app-text-muted text-zinc-400 block mb-1">Risk Profile:</label>
                <select
                  value={riskLevel}
                  onChange={(e) => setRiskLevel(e.target.value as any)}
                  className="w-full app-inner-bg bg-[#151820] border border-[#2B303C] rounded-xl px-3 py-1.5 app-text-primary text-zinc-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                >
                  <option value="HIGH">High Fraud Risk (Red - Late &amp; Baseline Mismatch)</option>
                  <option value="MEDIUM">Medium Risk (Yellow - SLA Warning)</option>
                  <option value="LOW">Low Risk (Green - Clean Scan)</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleSimulate}
              className="marble-btn marble-btn-primary w-full py-2.5 text-black font-extrabold flex items-center justify-center gap-2 mt-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>INJECT CLAIM INTO QUEUE</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
