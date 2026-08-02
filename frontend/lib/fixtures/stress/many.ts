import type {
  ActivityLogEntry,
  Candidate,
  CandidateStatus,
  PolicyCheck,
  RunState,
} from "@/lib/state/runState";
import { FIXTURE_RUN_ID, sharedGoal, sharedMandate, sharedWallet } from "../shared";

// Stress scenario: large collections — 20 candidates, 10 policy checks
// (including failures), 100 activity-log entries — to exercise the
// candidate rail's internal scroll and the activity log's max-height
// scroll under real volume rather than the 2-3 items every base fixture
// uses (hardening requirement B3).

const CANDIDATE_STATUSES: CandidateStatus[] = ["queued", "inspecting", "compatible", "rejected"];

const candidates: Candidate[] = Array.from({ length: 20 }, (_, i) => {
  const status = CANDIDATE_STATUSES[i % CANDIDATE_STATUSES.length];
  return {
    id: `stress-candidate-${i + 1}`,
    name: `Stress Test Dock Model ${i + 1}`,
    price: { amount: (99 + i * 17.5).toFixed(2), currency: "USDC" },
    status,
    rejectionReason: status === "rejected" ? `Rejected for stress-test reason ${i + 1}.` : undefined,
  };
});

const policyChecks: PolicyCheck[] = Array.from({ length: 10 }, (_, i) => ({
  id: `stress-check-${i + 1}`,
  label: `Policy Check ${i + 1}`,
  state: i % 3 === 0 ? "failed" : i % 3 === 1 ? "pending" : "passed",
}));

const LEVELS: ActivityLogEntry["level"][] = ["info", "ok", "warn", "error", "run"];

const activityLog: ActivityLogEntry[] = Array.from({ length: 100 }, (_, i) => ({
  timestamp: `14:${String(i % 60).padStart(2, "0")}:${String((i * 3) % 60).padStart(2, "0")}`,
  level: LEVELS[i % LEVELS.length],
  message: `Stress-test log entry ${i + 1} of 100.`,
}));

export const manyFixture: RunState = {
  runId: FIXTURE_RUN_ID,
  stage: "search",
  status: "running",
  goal: sharedGoal,
  mandate: sharedMandate,
  wallet: sharedWallet,
  topology: [{ id: "source", label: "MacBook Air M3", kind: "source", state: "searching" }],
  candidates,
  policyChecks,
  activityLog,
};
