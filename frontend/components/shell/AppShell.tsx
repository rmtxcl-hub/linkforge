import type { ReactNode } from "react";
import type { RunState, RunStatus } from "@/lib/state/runState";
import { TopNav } from "./TopNav";
import { StatusFooter } from "./StatusFooter";
import { StageIndicator, STAGE_LABEL } from "./StageIndicator";

const STATUS_LABEL: Record<RunStatus, string> = {
  idle: "ready to start",
  pending: "starting",
  running: "in progress",
  completed: "completed",
  failed: "failed",
  recovery_required: "needs review",
};

// Fluid width, centered, max-width 1440px (DESIGN.md Responsive
// Implementation Contract) — the Stitch mockups' fixed 1440px/390px body
// frames are Stitch export artifacts, not layout intent, and are not
// reproduced here (plan §5).
export function AppShell({ runState, children }: { runState: RunState; children: ReactNode }) {
  const stageLabel = STAGE_LABEL[runState.stage];
  const statusLabel = STATUS_LABEL[runState.status];

  return (
    <div className="flex min-h-screen w-full min-w-0 flex-col">
      {/* Exactly one meaningful page-level h1 (hardening requirement A6).
          Visually hidden because the visible "LinkForge" brand mark in
          TopNav already anchors the page for sighted users; screen reader
          users still get a real, stage-specific heading. */}
      <h1 className="sr-only">
        LinkForge autonomous procurement run — {stageLabel} stage, {statusLabel}
      </h1>
      {/* Announces stage/status changes on client-side navigation (Start
          Autonomous Run / New Run use next/link, which re-renders this
          text without a full page reload) without inventing any live
          backend push — this only reflects whatever RunState the server
          already rendered. */}
      <div aria-live="polite" className="sr-only">
        Stage: {stageLabel}. Status: {statusLabel}.
      </div>
      <TopNav runState={runState} />
      <div className="border-b border-outline-variant px-margin-mobile py-sm xl:hidden">
        <StageIndicator currentStage={runState.stage} />
      </div>
      <main className="mx-auto flex w-full max-w-[1440px] min-w-0 flex-1 flex-col gap-lg px-margin-mobile py-lg md:px-margin-desktop">
        {children}
      </main>
      <StatusFooter runState={runState} />
    </div>
  );
}
