import type { TopologyNode } from "@/lib/state/runState";

const STATE_DOT: Record<TopologyNode["state"], string> = {
  idle: "bg-outline/40",
  searching: "bg-primary",
  connected: "bg-secondary",
  rejected: "bg-tertiary-container",
};

const STATE_LABEL: Record<TopologyNode["state"], string> = {
  idle: "Idle",
  searching: "Searching",
  connected: "Connected",
  rejected: "Rejected",
};

const KIND_LABEL: Record<TopologyNode["kind"], string> = {
  source: "Source node",
  candidate: "Candidate",
  display: "Display",
  unknown: "Node",
};

// One component, four visual states (idle / searching / validating /
// final), driven entirely by each node's `state` — not four separate
// components (plan §2). Rendered as a responsive vertical list rather than
// the Stitch references' fixed-canvas SVG diagrams, which is what produced
// the clipping documented in plan §5.
export function TopologyPanel({ nodes }: { nodes: TopologyNode[] }) {
  return (
    <section className="w-full min-w-0 rounded-xl border border-outline-variant bg-surface-container-low p-lg">
      <h2 className="mb-md text-label-caps uppercase tracking-widest text-outline">Topology</h2>
      <ol className="relative flex flex-col gap-lg pl-lg">
        <div
          className="absolute top-1 bottom-1 left-[7px] w-px bg-outline-variant"
          aria-hidden
        />
        {nodes.map((node) => (
          <li key={node.id} className="relative flex min-w-0 flex-col gap-xs">
            <span
              className={`absolute top-1 -left-[21px] h-3 w-3 rounded-full ring-4 ring-surface-container-low ${STATE_DOT[node.state]}`}
              aria-hidden
            />
            <span className="text-label-caps uppercase tracking-widest text-outline">
              {KIND_LABEL[node.kind]}
            </span>
            <span className="truncate font-mono text-data-mono text-on-surface">
              {node.label}
            </span>
            <span className="text-body-sm text-outline">{STATE_LABEL[node.state]}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
