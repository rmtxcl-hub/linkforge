// Run-flow state — Phase 1. Frontend-side view-state types only; no field is
// asserted to match a real backend schema (backend is unfinished — see the
// plan's §7 "Remaining backend assumptions"). Types transcribed from the
// approved plan §3.1.

export type RunStage = "goal" | "search" | "validate" | "purchase" | "receipt";

export type RunStatus =
  | "idle"
  | "pending"
  | "running"
  | "completed"
  | "failed"
  | "recovery_required";

export type CandidateStatus = "queued" | "inspecting" | "compatible" | "rejected";

// USDC amounts are never a JS `number` (binary float has no exact decimal
// representation — unsafe for money). Represented as a decimal string.
export interface UsdcAmount {
  amount: string; // decimal string, e.g. "374.62"
  currency: "USDC";
}

export interface GoalState {
  rawObjective: string;
  sourceDevice?: string;
  requirementSummary?: string;
}

// Spending mandate (policy ceiling) is distinct from live wallet balance.
export interface SpendingMandate {
  maxSpend: UsdcAmount;
  allowedCategories: string[];
  autonomousMode: boolean;
}

export interface WalletBalance {
  // Nullable: Phase 1 fixtures never fabricate a custody balance. Only
  // mandate.maxSpend ("400 USDC") is real fixture data; wallet.available
  // stays null until a real custody backend exists (plan §3.2 / §7).
  available: UsdcAmount | null;
}

export interface TopologyNode {
  id: string;
  label: string;
  kind: "source" | "candidate" | "display" | "unknown";
  state: "idle" | "searching" | "connected" | "rejected";
}

export interface Candidate {
  id: string;
  name: string;
  imageUrl?: string;
  price?: UsdcAmount;
  status: CandidateStatus;
  rejectionReason?: string;
  technicalEvidence?: Record<string, string>;
}

export interface PolicyCheck {
  id: string;
  label: string;
  state: "pending" | "passed" | "failed";
}

export interface BomLineItem {
  id: string;
  name: string;
  partId?: string;
  price: UsdcAmount;
}

export interface BillOfMaterials {
  items: BomLineItem[];
  fees: { label: string; value: UsdcAmount }[];
  total: UsdcAmount;
}

export interface ReceiptState {
  // null until backend confirms — never fabricated. Fixture UI renders any
  // null field here as "Awaiting real backend result".
  orderId: string | null;
  receiptId: string | null;
  totalPaid: UsdcAmount | null;
  solanaSignature: string | null;
  auditEventCount?: number;
}

export interface ActivityLogEntry {
  timestamp: string;
  level: "info" | "ok" | "warn" | "error" | "run";
  message: string;
}

export interface RunState {
  runId: string;
  stage: RunStage;
  status: RunStatus;
  goal: GoalState;
  mandate: SpendingMandate;
  wallet: WalletBalance;
  topology: TopologyNode[];
  candidates: Candidate[];
  policyChecks: PolicyCheck[];
  bom?: BillOfMaterials;
  receipt?: ReceiptState;
  activityLog: ActivityLogEntry[];
}

// Start Autonomous Run gating (plan §3.1 / §6 step 9): the run can only be
// started from idle, and once running, "New Run" must be hidden/disabled and
// no Confirm/Approve/Checkout/Purchase control may render anywhere.
export function canStartRun(status: RunStatus): boolean {
  return status === "idle";
}

export function isRunActive(status: RunStatus): boolean {
  return status === "pending" || status === "running";
}

// New Run visibility (hardening pass): deliberately narrower than
// `!isRunActive`. Until the backend provides an explicit safe_to_retry
// field, the safest rule is an allowlist of the two states known not to
// have money in flight — not a denylist of the states known to be unsafe.
// `failed` and `recovery_required` are excluded on purpose: a failed or
// unresolved run may still have funds in an unknown state, and starting a
// new autonomous spend on top of that is never safe to offer by default.
export function canShowNewRun(status: RunStatus): boolean {
  return status === "idle" || status === "completed";
}
