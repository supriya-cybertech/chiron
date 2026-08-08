import { Claim } from "../types";

export const INITIAL_CLAIMS: Claim[] = [
  {
    id: "LX-88301",
    passengerName: "Aarav Vance",
    passengerTier: "Gold Elite",
    pnr: "LX-9982A",
    flightNo: "LX-302",
    origin: "DEL",
    destination: "LHR",
    bagTagId: "BG-99201",
    bagType: "Rimowa Hybrid Spinner 28\"",
    bagColor: "Matte Obsidian Black",
    claimSubmittedTime: "15:22:04 IST",
    beltArrivalTimestamp: "14:10:00 IST",
    minutesPostArrival: 78,
    slaThresholdMinutes: 60,
    slaRemainingSeconds: 0,
    fraudScore: 85,
    riskLevel: "HIGH",
    status: "Pending Manager Review",
    approvedAmount: null,
    recommendedPayout: 130,
    basePolicyCap: 150,
    wearDeduction: 20,
    slaDeduction: 0,
    damageDescription: "Broken front-left caster wheel housing & severe lower frame scuffs",
    damageType: "Caster Wheel",
    preFlightScanUrl: "/src/assets/images/preflight_belt_scan_1786007130170.jpg",
    postFlightUploadUrl: "/src/assets/images/postflight_damage_photo_1786007144570.jpg",
    damageBoundingBox: {
      x: 32,
      y: 58,
      width: 36,
      height: 32,
      label: "Caster Wheel Fracture & Scuffing",
      confidence: 0.94,
    },
    evidenceList: [
      {
        id: "ev-1",
        icon: "alert",
        title: "SLA Filing Violation",
        detail: "Claim submitted 78 mins post belt arrival (Exceeds 60-min mandatory SLA threshold by 18m).",
        severity: "red",
      },
      {
        id: "ev-2",
        icon: "search",
        title: "Baseline Scan Mismatch",
        detail: "Pre-existing scuff marks detected on check-in scan at DEL terminal (82% structural match).",
        severity: "red",
      },
      {
        id: "ev-3",
        icon: "user",
        title: "Serial Claim Frequency Flag",
        detail: "Passenger logged 3 baggage claims in past 90 days across Star Alliance network.",
        severity: "yellow",
      },
      {
        id: "ev-4",
        icon: "camera",
        title: "EXIF Location & Timestamp Check",
        detail: "Photo captured at LHR Baggage Reclaim Area 4. EXIF timestamp valid (15:19:12 IST).",
        severity: "green",
      },
    ],
    policyChunk: {
      section: "Section 4.2.1",
      title: "Caster Wheel & Handle Damage Policy Limit",
      quote: "Maximum compensation for external caster wheels, spinner assemblies, or handle grips is capped at $150.00. Requires baseline check-in proof of intact state. Pre-existing wear is subject to a 10-25% structural deduction.",
    },
    auditTrail: [
      {
        id: "at-1",
        timestamp: "14:10:00 IST",
        event: "Baggage Tag #BG-99201 Scanned at Belt 4",
        actor: "LHR Automated Sorting System",
        type: "scan",
      },
      {
        id: "at-2",
        timestamp: "15:22:00 IST",
        event: "Claim Submitted via Passenger Mobile App",
        actor: "Aarav Vance (Passenger)",
        type: "user",
      },
      {
        id: "at-3",
        timestamp: "15:22:04 IST",
        event: "Chiron Audit Complete — High Fraud Score (85/100)",
        actor: "LuggageShield AI Engine",
        type: "ai",
        details: "Triggered SLA Violation (+35 pts) & Pre-flight Baseline Mismatch (+50 pts)",
      },
      {
        id: "at-4",
        timestamp: "15:22:05 IST",
        event: "Queued for Ground Service Manager Review",
        actor: "Chiron System Router",
        type: "system",
      },
    ],
    emailDraft: `Dear Aarav Vance,

Thank you for contacting Ground Operations regarding Baggage Claim #LX-88301 for Flight LX-302 (DEL -> LHR).

Following a thorough automated and manager inspection of baggage tag #BG-99201 against our check-in baseline scanner records, we have evaluated your claim for caster wheel damage under Airline Policy Section 4.2.1.

In accordance with Section 4.2.1 (Caster Wheel & Handle Damage Limit, capped at $150.00), an adjustment of -$20.00 has been applied for pre-existing baseline scuffs detected during origin scan. A final approved payout of $130.00 has been authorized for direct transfer to your registered account.

Please confirm receipt of this notice or contact our baggage desk if you have further inquiries.

Sincerely,
Ground Operations Manager
Chiron LuggageShield Terminal Engine`,
    bankingPayloadNote: "PAYOUT_REF_LX-88301_AMT_130.00_CASTER_WHEEL_PARTIAL",
    auditNote: "Reviewed baseline check-in scan vs post-flight upload. Pre-existing wear verified. Approved reduced compensation of $130 per Section 4.2.1.",
  },
  {
    id: "BA-44920",
    passengerName: "Elena Rostova",
    passengerTier: "First Class",
    pnr: "BA-8831F",
    flightNo: "BA-142",
    origin: "JFK",
    destination: "LHR",
    bagTagId: "BG-88102",
    bagType: "Samsonite Pro-DLX 5 Spinner",
    bagColor: "Midnight Navy Blue",
    claimSubmittedTime: "16:48:10 GMT",
    beltArrivalTimestamp: "16:30:00 GMT",
    minutesPostArrival: 18,
    slaThresholdMinutes: 60,
    slaRemainingSeconds: 2520, // 42 mins
    fraudScore: 12,
    riskLevel: "LOW",
    status: "Pending Manager Review",
    approvedAmount: null,
    recommendedPayout: 280,
    basePolicyCap: 280,
    wearDeduction: 0,
    slaDeduction: 0,
    damageDescription: "Burst primary expansion zipper track and burst fabric seam",
    damageType: "Zipper Rupture",
    preFlightScanUrl: "/src/assets/images/preflight_belt_scan_1786007130170.jpg",
    postFlightUploadUrl: "/src/assets/images/postflight_damage_photo_1786007144570.jpg",
    damageBoundingBox: {
      x: 20,
      y: 40,
      width: 60,
      height: 25,
      label: "Ruptured Zipper Track",
      confidence: 0.98,
    },
    evidenceList: [
      {
        id: "ev-b1",
        icon: "check",
        title: "Timely SLA Submission",
        detail: "Submitted 18 mins after baggage belt arrival (Well within 60-min window).",
        severity: "green",
      },
      {
        id: "ev-b2",
        icon: "search",
        title: "Pristine Origin Scan",
        detail: "JFK Check-in high-resolution scan confirms unbroken zipper teeth and intact fabric.",
        severity: "green",
      },
      {
        id: "ev-b3",
        icon: "user",
        title: "Verified First Class Member",
        detail: "Frequent Flyer Tier: First Class (140,000 miles). Zero historical claims.",
        severity: "green",
      },
    ],
    policyChunk: {
      section: "Section 3.1.4",
      title: "Expansion Zipper & Enclosure Structural Failure",
      quote: "Maximum allowable reimbursement for operational zipper track rupture or severe seam blowout during automated belt conveyance is capped at $280.00 for verified pristine check-in baseline items.",
    },
    auditTrail: [
      {
        id: "at-b1",
        timestamp: "16:30:00 GMT",
        event: "Bag Tag #BG-88102 Unloaded at LHR Belt 2",
        actor: "LHR Ramp Crew",
        type: "scan",
      },
      {
        id: "at-b2",
        timestamp: "16:48:10 GMT",
        event: "Claim Submitted at First Class Service Counter",
        actor: "Elena Rostova (Passenger)",
        type: "user",
      },
      {
        id: "at-b3",
        timestamp: "16:48:12 GMT",
        event: "Chiron Audit Complete — Low Fraud Score (12/100)",
        actor: "LuggageShield AI Engine",
        type: "ai",
      },
    ],
    emailDraft: `Dear Elena Rostova,

We sincerely apologize for the inconvenience caused by the zipper failure on your baggage tag #BG-88102 for Flight BA-142 (JFK -> LHR).

As a valued First Class guest, your claim has been processed with priority under Section 3.1.4. Based on our JFK origin baseline inspection, your bag was checked in pristine condition.

We are pleased to approve the full maximum reimbursement of $280.00. The funds have been queued for immediate credit to your account.

Warm regards,
Ground Operations Manager
Chiron LuggageShield Terminal Engine`,
    bankingPayloadNote: "PAYOUT_REF_BA-44920_AMT_280.00_FULL_REIMBURSEMENT_VIP",
    auditNote: "Pristine check-in scan verified. Approved full $280 payout per Section 3.1.4.",
  },
  {
    id: "EK-10294",
    passengerName: "Marcus Vance",
    passengerTier: "Economy Class",
    pnr: "EK-7729C",
    flightNo: "EK-201",
    origin: "DXB",
    destination: "JFK",
    bagTagId: "BG-77319",
    bagType: "Tumi Alpha 3 Expandable",
    bagColor: "Charcoal Grey",
    claimSubmittedTime: "11:45:00 EST",
    beltArrivalTimestamp: "11:00:00 EST",
    minutesPostArrival: 45,
    slaThresholdMinutes: 60,
    slaRemainingSeconds: 900, // 15 mins
    fraudScore: 54,
    riskLevel: "MEDIUM",
    status: "Pending Manager Review",
    approvedAmount: null,
    recommendedPayout: 187,
    basePolicyCap: 220,
    wearDeduction: 33,
    slaDeduction: 0,
    damageDescription: "Telescoping handle snap and top handle leather grip detachment",
    damageType: "Handle Snap",
    preFlightScanUrl: "/src/assets/images/preflight_belt_scan_1786007130170.jpg",
    postFlightUploadUrl: "/src/assets/images/postflight_damage_photo_1786007144570.jpg",
    damageBoundingBox: {
      x: 15,
      y: 10,
      width: 70,
      height: 35,
      label: "Snapping Telescoping Handle",
      confidence: 0.89,
    },
    evidenceList: [
      {
        id: "ev-c1",
        icon: "clock",
        title: "Tight SLA Window",
        detail: "Submitted 45 mins post arrival (15 minutes remaining before SLA expiry penalty).",
        severity: "yellow",
      },
      {
        id: "ev-c2",
        icon: "search",
        title: "Hairline Stress at Origin",
        detail: "DXB scanner detected 45% probability hairline stress fracture on handle stalk.",
        severity: "yellow",
      },
      {
        id: "ev-c3",
        icon: "user",
        title: "Single Prior Claim",
        detail: "1 previous claim filed in October 2024 (Resolved & Closed).",
        severity: "green",
      },
    ],
    policyChunk: {
      section: "Section 4.2.2",
      title: "Telescoping & Structural Handle Assemblies",
      quote: "Base compensation cap for snapped telescoping handles is $220.00. A standard 15% depreciation reduction ($33.00) applies to luggage items with documented origin handle fatigue.",
    },
    auditTrail: [
      {
        id: "at-c1",
        timestamp: "11:00:00 EST",
        event: "Belt Unloading Complete JFK Terminal 4",
        actor: "JFK Ramp Operations",
        type: "scan",
      },
      {
        id: "at-c2",
        timestamp: "11:45:00 EST",
        event: "Claim Logged at Kiosk",
        actor: "Marcus Vance",
        type: "user",
      },
    ],
    emailDraft: `Dear Marcus Vance,

Thank you for bringing Baggage Claim #EK-10294 (Flight EK-201 DXB -> JFK) to our attention regarding telescoping handle damage on bag #BG-77319.

Under Airline Policy Section 4.2.2 (Telescoping Handle Assemblies), compensation is capped at $220.00. In accordance with origin DXB stress detection records, a 15% wear adjustment (-$33.00) has been calculated.

We have approved a net payout of $187.00. Please review details below.

Sincerely,
Ground Service Desk
Chiron Terminal Engine`,
    bankingPayloadNote: "PAYOUT_REF_EK-10294_AMT_187.00_HANDLE_ASSEMBLY",
    auditNote: "Applied 15% depreciation for origin stress fatigue. Approved $187.00.",
  },
  {
    id: "SQ-77382",
    passengerName: "Lin Wei",
    passengerTier: "Platinum STAR",
    pnr: "SQ-1102P",
    flightNo: "SQ-322",
    origin: "SIN",
    destination: "LHR",
    bagTagId: "BG-44910",
    bagType: "Delsey Paris Chatelet Hard Trunk",
    bagColor: "Champagne Cream",
    claimSubmittedTime: "08:32:00 BST",
    beltArrivalTimestamp: "08:15:00 BST",
    minutesPostArrival: 17,
    slaThresholdMinutes: 60,
    slaRemainingSeconds: 2580,
    fraudScore: 18,
    riskLevel: "LOW",
    status: "Pending Manager Review",
    approvedAmount: null,
    recommendedPayout: 200,
    basePolicyCap: 200,
    wearDeduction: 0,
    slaDeduction: 0,
    damageDescription: "Missing leather accent corner trim and dented corner guard",
    damageType: "Fabric Tear",
    preFlightScanUrl: "/src/assets/images/preflight_belt_scan_1786007130170.jpg",
    postFlightUploadUrl: "/src/assets/images/postflight_damage_photo_1786007144570.jpg",
    damageBoundingBox: {
      x: 65,
      y: 15,
      width: 28,
      height: 30,
      label: "Corner Guard Impact Dent",
      confidence: 0.96,
    },
    evidenceList: [
      {
        id: "ev-d1",
        icon: "check",
        title: "Fast Claim Submission",
        detail: "Submitted within 17 mins of arrival at LHR Terminal 2.",
        severity: "green",
      },
      {
        id: "ev-d2",
        icon: "camera",
        title: "Impact Event Matched",
        detail: "Carousel turn 3 optical sensor recorded high-velocity corner impact at 08:21 BST.",
        severity: "green",
      },
      {
        id: "ev-d3",
        icon: "user",
        title: "Platinum STAR Tenure",
        detail: "12-year Platinum tier member with zero fraud flags.",
        severity: "green",
      },
    ],
    policyChunk: {
      section: "Section 5.1",
      title: "Hard Shell Corner Guards & Decorative Trim",
      quote: "Impact damage to hard shell corner caps or leather trim during automated sorter transit is eligible for up to $200.00 compensation or express repair authorization.",
    },
    auditTrail: [
      {
        id: "at-d1",
        timestamp: "08:15:00 BST",
        event: "Belt Conveyance Started",
        actor: "LHR T2 Sorter",
        type: "scan",
      },
      {
        id: "at-d2",
        timestamp: "08:32:00 BST",
        event: "VIP Counter Claim Submission",
        actor: "Lin Wei",
        type: "user",
      },
    ],
    emailDraft: `Dear Lin Wei,

We apologize for the corner guard impact damage on your Delsey Paris trunk (Tag #BG-44910, Flight SQ-322).

As a Platinum STAR member, your claim has been fully validated against conveyor optical logs at LHR T2. We are pleased to authorize the full $200.00 policy maximum under Section 5.1.

Thank you for your continued loyalty.

Warm regards,
Chiron Ground Operations`,
    bankingPayloadNote: "PAYOUT_REF_SQ-77382_AMT_200.00_PLATINUM_EXPRESS",
    auditNote: "Carousel impact logs matched. Approved full $200 payout.",
  },
  {
    id: "LH-90211",
    passengerName: "Karl Schmidt",
    passengerTier: "Economy Class",
    pnr: "LH-4001B",
    flightNo: "LH-454",
    origin: "FRA",
    destination: "SFO",
    bagTagId: "BG-11094",
    bagType: "American Tourister Soundbox 30\"",
    bagColor: "Electric Yellow",
    claimSubmittedTime: "14:40:00 PST",
    beltArrivalTimestamp: "13:00:00 PST",
    minutesPostArrival: 100,
    slaThresholdMinutes: 60,
    slaRemainingSeconds: 0,
    fraudScore: 92,
    riskLevel: "HIGH",
    status: "Pending Manager Review",
    approvedAmount: null,
    recommendedPayout: 0,
    basePolicyCap: 250,
    wearDeduction: 250,
    slaDeduction: 0,
    damageDescription: "Deep vertical hard shell fracture along main luggage hinge",
    damageType: "Hard Shell Crack",
    preFlightScanUrl: "/src/assets/images/preflight_belt_scan_1786007130170.jpg",
    postFlightUploadUrl: "/src/assets/images/postflight_damage_photo_1786007144570.jpg",
    damageBoundingBox: {
      x: 40,
      y: 10,
      width: 20,
      height: 80,
      label: "Hinge Fracture (Pre-Existing Match)",
      confidence: 0.99,
    },
    evidenceList: [
      {
        id: "ev-e1",
        icon: "alert",
        title: "Extreme SLA Expiry (100 mins)",
        detail: "Claim filed 100 mins post-arrival (Exceeds mandatory 60m SLA limit by 40 mins).",
        severity: "red",
      },
      {
        id: "ev-e2",
        icon: "search",
        title: "Pre-Flight Fracture Detection",
        detail: "FRA origin check-in high-resolution scan flagged pre-existing vertical crack (91% structural match).",
        severity: "red",
      },
      {
        id: "ev-e3",
        icon: "camera",
        title: "Photo EXIF Timestamp Tampering",
        detail: "EXIF data shows damage photo was taken 3 days PRIOR to flight departure.",
        severity: "red",
      },
      {
        id: "ev-e4",
        icon: "user",
        title: "Duplicate Cross-Carrier Filing",
        detail: "Identical image fingerprint submitted to Lufthansa Frankfurt desk 14 days ago.",
        severity: "red",
      },
    ],
    policyChunk: {
      section: "Section 1.3",
      title: "Exclusion of Pre-Existing Damage & Late Submissions",
      quote: "Claims submitted beyond 60 minutes post belt availability without documented ramp incident reports, or involving pre-existing check-in structural fractures, are ineligible for payout.",
    },
    auditTrail: [
      {
        id: "at-e1",
        timestamp: "13:00:00 PST",
        event: "Baggage Belt Clearance SFO Terminal 1",
        actor: "SFO Conveyance System",
        type: "scan",
      },
      {
        id: "at-e2",
        timestamp: "14:40:00 PST",
        event: "Claim Submitted via Web Portal",
        actor: "Karl Schmidt",
        type: "user",
      },
      {
        id: "at-e3",
        timestamp: "14:40:02 PST",
        event: "CRITICAL FRAUD FLAG TRIGGERED — Score 92/100",
        actor: "Chiron Engine",
        type: "ai",
        details: "Pre-flight fracture match + EXIF timestamp mismatch + Duplicate image hash",
      },
    ],
    emailDraft: `Dear Karl Schmidt,

Re: Baggage Claim #LH-90211 (Flight LH-454, FRA -> SFO) for Bag Tag #BG-11094.

Following a comprehensive audit by Ground Operations and Chiron LuggageShield, we must inform you that your claim for hard shell fracture reimbursement has been DENIED.

Reasons for rejection under Airline Policy Section 1.3:
1. Origin FRA baseline scanner verification confirmed pre-existing structural fracture prior to flight departure.
2. Photo metadata audit identified timestamp discrepancies and duplicate image submission across carrier networks.
3. Claim was filed 100 minutes post belt availability, exceeding the 60-minute limit.

This decision is final under Section 1.3.

Sincerely,
Ground Operations Audit Team
Chiron Terminal Engine`,
    bankingPayloadNote: "REJECTED_CLAIM_LH-90211_FRAUD_SCORE_92_NO_PAYOUT",
    auditNote: "Denied claim due to pre-existing crack, bad EXIF data, and duplicate image upload. Recommended payout $0.",
  },
  {
    id: "DL-33104",
    passengerName: "Sarah Jenkins",
    passengerTier: "Business Class",
    pnr: "DL-8812D",
    flightNo: "DL-108",
    origin: "ATL",
    destination: "CDG",
    bagTagId: "BG-55102",
    bagType: "Away Larger Carry-On",
    bagColor: "Forest Green",
    claimSubmittedTime: "10:10:00 CET",
    beltArrivalTimestamp: "09:30:00 CET",
    minutesPostArrival: 40,
    slaThresholdMinutes: 60,
    slaRemainingSeconds: 1200,
    fraudScore: 48,
    riskLevel: "MEDIUM",
    status: "Pending Manager Review",
    approvedAmount: null,
    recommendedPayout: 300,
    basePolicyCap: 350,
    wearDeduction: 50,
    slaDeduction: 0,
    damageDescription: "Severe water moisture penetration & saturated clothing due to tarmac rain delay",
    damageType: "Water Damage",
    preFlightScanUrl: "/src/assets/images/preflight_belt_scan_1786007130170.jpg",
    postFlightUploadUrl: "/src/assets/images/postflight_damage_photo_1786007144570.jpg",
    damageBoundingBox: {
      x: 10,
      y: 10,
      width: 80,
      height: 80,
      label: "Saturated Fabric Moisture Area",
      confidence: 0.91,
    },
    evidenceList: [
      {
        id: "ev-f1",
        icon: "check",
        title: "Tarmac Weather Event Logged",
        detail: "ATL Ramp Operations logged 45mm heavy thunderstorm downpour during baggage staging.",
        severity: "green",
      },
      {
        id: "ev-f2",
        icon: "clock",
        title: "Valid SLA Filing",
        detail: "Submitted 40 mins post arrival at Paris CDG Terminal 2E.",
        severity: "green",
      },
      {
        id: "ev-f3",
        icon: "search",
        title: "Partial Itemization Unverified",
        detail: "Passenger claims $400 contents value; 1 receipt missing for designer jacket.",
        severity: "yellow",
      },
    ],
    policyChunk: {
      section: "Section 6.2",
      title: "Water Penetration & Operational Tarmac Delays",
      quote: "Direct rain water intrusion during tarmac holds is eligible for up to $350.00 laundry & contents reimbursement. Itemized receipts are required for individual items exceeding $100.00.",
    },
    auditTrail: [
      {
        id: "at-f1",
        timestamp: "09:30:00 CET",
        event: "Bag Unloaded at CDG T2E",
        actor: "CDG Ground Crew",
        type: "scan",
      },
      {
        id: "at-f2",
        timestamp: "10:10:00 CET",
        event: "Claim Submitted at Service Counter",
        actor: "Sarah Jenkins",
        type: "user",
      },
    ],
    emailDraft: `Dear Sarah Jenkins,

We regret the inconvenience caused by water exposure to bag #BG-55102 during tarmac weather delays on Flight DL-108 (ATL -> CDG).

Under Section 6.2 (Water Exposure Cap $350.00), we have approved a payout of $300.00 for garment cleaning and contents reimbursement.

Please find remittance details attached.

Warm regards,
CDG Ground Desk
Chiron Engine`,
    bankingPayloadNote: "PAYOUT_REF_DL-33104_AMT_300.00_WATER_DAMAGE",
    auditNote: "Tarmac storm confirmed in ramp logs. Adjusted -$50 for unreceipted item. Approved $300.",
  },
];
