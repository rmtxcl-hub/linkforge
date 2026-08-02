// Visible marker that the app is running on lib/fixtures data, not a real
// backend. Rendered once in the persistent AppShell (TopNav) so it covers
// every stage screen, per the plan's fixture-labeling rule.
export function FixtureBadge() {
  return (
    <span
      className="inline-flex items-center rounded-sm border border-tertiary-container/40 bg-tertiary-container/10 px-sm py-[2px] font-mono text-[10px] uppercase tracking-widest text-tertiary-container"
      title="This app is displaying fixture data — no backend is connected."
    >
      DESIGN_FIXTURE
    </span>
  );
}
