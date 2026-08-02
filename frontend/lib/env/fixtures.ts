// Server-only fixture gate (hardening requirement A3). Deliberately NOT
// prefixed NEXT_PUBLIC_ — Next.js only inlines NEXT_PUBLIC_* into the
// client bundle, so an unprefixed var is readable in Server Components
// only, never shipped to the browser. Read exactly once per call, exact
// string comparison — "true" or nothing else enables fixtures.
export function fixturesEnabled(): boolean {
  return process.env.ENABLE_DESIGN_FIXTURES === "true";
}
