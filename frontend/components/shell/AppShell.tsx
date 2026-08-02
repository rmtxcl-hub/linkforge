import type { ReactNode } from "react";
import type { RunState } from "@/lib/state/runState";
import { TopNav } from "./TopNav";
import { StatusFooter } from "./StatusFooter";
import { StageIndicator } from "./StageIndicator";

// Fluid width, centered, max-width 1440px (DESIGN.md Responsive
// Implementation Contract) — the Stitch mockups' fixed 1440px/390px body
// frames are Stitch export artifacts, not layout intent, and are not
// reproduced here (plan §5).
export function AppShell({ runState, children }: { runState: RunState; children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full min-w-0 flex-col">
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
