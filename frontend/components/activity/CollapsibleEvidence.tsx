import type { ReactNode } from "react";

// Shared disclosure primitive for "Technical evidence" / "Activity details" /
// "Audit trail" — DESIGN.md requires these collapsed by default. Plain
// <details>/<summary> (as in every Stitch reference) needs no client JS and
// stays keyboard/AT accessible for free.
export function CollapsibleEvidence({
  label,
  defaultOpen = false,
  children,
}: {
  label: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <details
      className="group overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest"
      open={defaultOpen}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-md px-md py-sm [&::-webkit-details-marker]:hidden">
        <span className="text-label-caps uppercase tracking-widest text-outline">{label}</span>
        <span className="text-outline transition-transform group-open:rotate-180" aria-hidden>
          ▾
        </span>
      </summary>
      <div className="border-t border-outline-variant/40 px-md py-md">{children}</div>
    </details>
  );
}
