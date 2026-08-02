import type { RunState } from "@/lib/state/runState";
import { FIXTURE_RUN_ID, sharedGoal, sharedMandate, sharedWallet } from "./shared";

export const goalStageFixture: RunState = {
  runId: FIXTURE_RUN_ID,
  stage: "goal",
  status: "idle",
  goal: sharedGoal,
  mandate: sharedMandate,
  wallet: sharedWallet,
  topology: [{ id: "source", label: "MacBook Air M3", kind: "source", state: "idle" }],
  candidates: [],
  policyChecks: [],
  activityLog: [],
};
