import type { PolicyCheck } from "@/lib/state/runState";

const STATE_LABEL: Record<PolicyCheck["state"], string> = {
  pending: "Pending",
  passed: "Passed",
  failed: "Failed",
};

const STATE_STYLE: Record<PolicyCheck["state"], string> = {
  pending: "text-outline",
  passed: "text-secondary",
  failed: "text-tertiary-container",
};

export function PolicyChecklist({ checks }: { checks: PolicyCheck[] }) {
  return (
    <section className="flex w-full min-w-0 flex-col gap-sm rounded-xl border border-outline-variant bg-surface-container-low p-lg">
      <h2 className="text-label-caps uppercase tracking-widest text-outline">Policy checks</h2>
      {checks.length === 0 ? (
        <p className="text-body-sm text-outline">No policy checks available yet.</p>
      ) : (
        <ul className="flex flex-col gap-xs">
          {checks.map((check) => (
            <li
              key={check.id}
              className="flex min-w-0 items-center justify-between gap-md border-b border-outline-variant/30 py-sm last:border-b-0"
            >
              <span className="min-w-0 truncate text-body-sm text-on-surface-variant">
                {check.label}
              </span>
              <span
                className={`shrink-0 font-mono text-xs font-bold uppercase tracking-wide ${STATE_STYLE[check.state]}`}
              >
                {STATE_LABEL[check.state]}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
