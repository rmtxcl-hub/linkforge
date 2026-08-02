import type { RunState } from "@/lib/state/runState";
import { MonoValue } from "@/components/shared/MonoValue";

export function StatusFooter({ runState }: { runState: RunState }) {
  return (
    <footer className="w-full border-t border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex min-w-0 max-w-[1440px] flex-wrap items-center justify-between gap-sm px-margin-mobile py-sm text-[10px] uppercase tracking-widest text-outline md:px-margin-desktop">
        <span className="shrink-0">LinkForge Autonomous Protocol</span>
        <div className="flex min-w-0 flex-wrap items-center gap-lg">
          <span className="shrink-0">
            Run: <MonoValue className="text-outline">{runState.runId}</MonoValue>
          </span>
        </div>
      </div>
    </footer>
  );
}
