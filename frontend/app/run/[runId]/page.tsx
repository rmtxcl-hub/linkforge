import { notFound } from "next/navigation";
import { AppShell } from "@/components/shell/AppShell";
import { RunStageView } from "@/components/run/RunStageView";
import { stageFixtures, isRunStage } from "@/lib/fixtures";
import { FIXTURE_RUN_ID } from "@/lib/fixtures/shared";
import { fixturesEnabled } from "@/lib/env/fixtures";
import { stressFixtures, isRunScenario } from "@/lib/fixtures/stress";

// The Goal->Search->Validate->Purchase->Receipt flow — one continuous page,
// not five routes (DESIGN.md "LinkForge Flow Contract"). Phase 1 has no
// backend, so the only real run is the fixture run at /run/design-fixture;
// any other runId 404s rather than pretending a real run exists.
//
// Fixture isolation (hardening requirement A3): this route only ever
// serves fixture data, and is only reachable at all when the server-only
// ENABLE_DESIGN_FIXTURES flag is exactly "true". Otherwise every request —
// including the exact fixture runId — 404s, regardless of environment.
//
// The ?stage= query param is a Phase 1 QA/dev aid only (documented in
// TESTING.md) for inspecting all five fixture snapshots — it is not
// exposed as clickable UI (StageIndicator stays passive per the flow
// contract).
//
// ?scenario= is a second, independent dev/QA aid (hardening requirement
// B) selecting a stress fixture (long-content/empty/many/recovery)
// instead of the five narrative per-stage fixtures. ?stage= still applies
// on top of it, exactly as it already does for the base fixtures — it
// just picks which stage's view of the *same* dataset renders.
export default async function RunPage({
  params,
  searchParams,
}: {
  params: Promise<{ runId: string }>;
  searchParams: Promise<{ stage?: string; scenario?: string }>;
}) {
  if (!fixturesEnabled()) {
    notFound();
  }

  const { runId } = await params;
  if (runId !== FIXTURE_RUN_ID) {
    notFound();
  }

  const { stage, scenario } = await searchParams;
  const baseState =
    scenario && isRunScenario(scenario) ? stressFixtures[scenario] : undefined;
  const resolvedStage = stage && isRunStage(stage) ? stage : (baseState?.stage ?? "goal");
  const runState = baseState
    ? { ...baseState, stage: resolvedStage }
    : stageFixtures[resolvedStage];

  return (
    <AppShell runState={runState}>
      <RunStageView runState={runState} />
    </AppShell>
  );
}
