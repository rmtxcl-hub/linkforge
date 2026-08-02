import { notFound } from "next/navigation";
import { AppShell } from "@/components/shell/AppShell";
import { RunStageView } from "@/components/run/RunStageView";
import { stageFixtures, isRunStage } from "@/lib/fixtures";
import { FIXTURE_RUN_ID } from "@/lib/fixtures/shared";

// The Goal->Search->Validate->Purchase->Receipt flow — one continuous page,
// not five routes (DESIGN.md "LinkForge Flow Contract"). Phase 1 has no
// backend, so the only real run is the fixture run at /run/design-fixture;
// any other runId 404s rather than pretending a real run exists.
//
// The ?stage= query param is a Phase 1 QA/dev aid only (documented in the
// README) for inspecting all five fixture snapshots — it is not exposed as
// clickable UI (StageIndicator stays passive per the flow contract).
export default async function RunPage({
  params,
  searchParams,
}: {
  params: Promise<{ runId: string }>;
  searchParams: Promise<{ stage?: string }>;
}) {
  const { runId } = await params;
  if (runId !== FIXTURE_RUN_ID) {
    notFound();
  }

  const { stage } = await searchParams;
  const resolvedStage = stage && isRunStage(stage) ? stage : "goal";
  const runState = stageFixtures[resolvedStage];

  return (
    <AppShell runState={runState}>
      <RunStageView runState={runState} />
    </AppShell>
  );
}
