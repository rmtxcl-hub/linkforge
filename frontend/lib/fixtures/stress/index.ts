import type { RunState } from "@/lib/state/runState";
import { longContentFixture } from "./longContent";
import { emptyFixture } from "./empty";
import { manyFixture } from "./many";
import { recoveryFixture } from "./recovery";

export type RunScenario = "long-content" | "empty" | "many" | "recovery";

// Full RunState per scenario, independent of stage — app/run/[runId]/page.tsx
// applies ?stage= on top of whichever scenario is selected (same override
// mechanism the base fixtures already use), so e.g.
// ?scenario=long-content&stage=receipt and ?scenario=long-content&stage=validate
// both view the same long-content dataset from different stage angles.
export const stressFixtures: Record<RunScenario, RunState> = {
  "long-content": longContentFixture,
  empty: emptyFixture,
  many: manyFixture,
  recovery: recoveryFixture,
};

const runScenarios: RunScenario[] = ["long-content", "empty", "many", "recovery"];

export function isRunScenario(value: string): value is RunScenario {
  return (runScenarios as string[]).includes(value);
}
