export type RiskLevel = "LOW" | "MEDIUM" | "HIGH";
export type ClaimStatus = "Pending Manager Review" | "Approved" | "Modified" | "Rejected";
export type PassengerTier = "Economy Class" | "Business Class" | "Gold Elite" | "First Class" | "Platinum STAR";

export interface BoundingBox {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // percentage 0-100
  height: number; // percentage 0-100
  label: string;
  confidence: number;
}

export interface EvidenceItem {
  id: string;
  icon: "alert" | "search" | "user" | "clock" | "camera" | "check";
  title: string;
  detail: string;
  severity: "red" | "yellow" | "green";
}

export interface PolicyChunk {
  section: string;
  title: string;
  quote: string;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  event: string;
  actor: string;
  type: "system" | "scan" | "user" | "ai";
  details?: string;
}

export interface Claim {
  id: string;
  passengerName: string;
  passengerTier: PassengerTier;
  pnr: string;
  flightNo: string;
  origin: string;
  destination: string;
  bagTagId: string;
  bagType: string;
  bagColor: string;
  claimSubmittedTime: string;
  beltArrivalTimestamp: string;
  minutesPostArrival: number;
  slaThresholdMinutes: number;
  slaRemainingSeconds: number; // live countdown
  fraudScore: number; // 0-100
  riskLevel: RiskLevel;
  status: ClaimStatus;
  approvedAmount: number | null;
  recommendedPayout: number;
  basePolicyCap: number;
  wearDeduction: number;
  slaDeduction: number;
  damageDescription: string;
  damageType: "Caster Wheel" | "Hard Shell Crack" | "Zipper Rupture" | "Handle Snap" | "Fabric Tear" | "Water Damage";
  preFlightScanUrl: string;
  postFlightUploadUrl: string;
  damageBoundingBox: BoundingBox;
  evidenceList: EvidenceItem[];
  policyChunk: PolicyChunk;
  auditTrail: AuditEvent[];
  emailDraft: string;
  bankingPayloadNote: string;
  auditNote: string;
}

export type FilterOption = "all" | "high-risk" | "sla-urgent" | "pending" | "gold-tier";
