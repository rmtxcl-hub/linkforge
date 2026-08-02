"use client";

import { useState } from "react";

// Long technical identifiers may visually truncate only when a copy control
// exposes the full value (DESIGN.md Responsive Implementation Contract).
export function CopyableValue({
  value,
  truncated,
  label,
}: {
  value: string;
  truncated?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be denied by the browser; the value is still
      // visible/selectable on screen, so there is nothing further to do.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label ? `Copy ${label}` : "Copy value"}
      className="group inline-flex min-w-0 items-center gap-xs font-mono text-data-mono text-on-surface transition-colors hover:text-primary"
      title={value}
    >
      <span className="truncate">{truncated ?? value}</span>
      <span className="shrink-0 text-[10px] uppercase tracking-wide text-outline group-hover:text-primary">
        {copied ? "Copied" : "Copy"}
      </span>
    </button>
  );
}
