import type { RunStage, RunState } from "@/lib/state/runState";
import { goalStageFixture } from "./goalStage";
import { searchStageFixture } from "./searchStage";
import { validateStageFixture } from "./validateStage";
import { purchaseStageFixture } from "./purchaseStage";
import { receiptStageFixture } from "./receiptStage";

export const stageFixtures: Record<RunStage, RunState> = {
  goal: goalStageFixture,
  search: searchStageFixture,
  validate: validateStageFixture,
  purchase: purchaseStageFixture,
  receipt: receiptStageFixture,
};

export const runStageOrder: RunStage[] = ["goal", "search", "validate", "purchase", "receipt"];

export function isRunStage(value: string): value is RunStage {
  return (runStageOrder as string[]).includes(value);
}
