import Link from "next/link";
import type { RunState } from "@/lib/state/runState";
import { canShowNewRun } from "@/lib/state/runState";
import { StageIndicator } from "./StageIndicator";
import { FixtureBadge } from "@/components/shared/FixtureBadge";
import { UsdcValue } from "@/components/shared/MonoValue";

export function TopNav({ runState }: { runState: RunState }) {
  // Allowlist (idle | completed), not a denylist of `isRunActive` — see
  // canShowNewRun's doc comment. Hidden for pending, running, failed, and
  // recovery_required.
  const showNewRun = canShowNewRun(runState.status);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-outline-variant bg-background">
      {/* flex-wrap (not a fixed h-16 / shrink-0-vs-flex-1 fight): below the
          width where the right cluster fits beside the logo, it drops to its
          own line instead of either side collapsing/overlapping. A prior
          version used shrink-0 on the right cluster with flex-1 min-w-0 on
          the left, which let the logo's box shrink to ~0 while its
          non-shrinking text still painted at full width — overlapping the
          badge next to it at narrow widths. Confirmed via a real 390px
          browser window during the Kill Test. */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-md gap-y-sm px-margin-mobile py-sm md:px-margin-desktop">
        <div className="flex items-center gap-md">
          <span className="text-headline-md font-bold text-on-background">LinkForge</span>
          {/* Only shown >=1280px, where it's been verified to have room
              alongside the right-hand cluster without squeezing into its own
              internal scrollbar (plan §5: no clipping reproduced from the
              Stitch references). Below that, AppShell renders the full-width
              strip under the header instead. */}
          <div className="hidden min-w-0 xl:block">
            <StageIndicator currentStage={runState.stage} />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-sm md:gap-md">
          <FixtureBadge />
          <div className="flex flex-col items-end rounded-sm border border-outline-variant px-sm py-xs leading-tight">
            <span className="text-[9px] uppercase tracking-widest text-outline">
              Spending mandate
            </span>
            <UsdcValue value={runState.mandate.maxSpend} />
          </div>
          {showNewRun && (
            <Link
              href={`/run/${runState.runId}?stage=goal`}
              className="rounded-lg bg-primary px-md py-sm text-body-sm font-medium text-on-primary transition-opacity hover:opacity-90"
            >
              New Run
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
