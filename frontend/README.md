# LinkForge Frontend

Next.js (App Router) + TypeScript (strict) + Tailwind CSS v4, npm.

## Status: Phase 1 — fixture-only

This is the **first implementation pass** described in the project plan: a
responsive, five-state static UI for the `Goal → Search → Validate →
Purchase → Receipt` flow, rendered entirely from local fixture data.

- **No backend is connected.** `lib/api/*` is a stubbed boundary
  (`NEXT_PUBLIC_API_BASE_URL`-driven) with no live calls wired in.
- **No auth, wallet linking, custody, deposits/withdrawals, order history, or
  admin area** exist yet — those are Phase 2+, structurally reserved (see
  route/folder layout below) but not built.
- Every screen renders a **`DESIGN_FIXTURE`** badge in the top nav.
- Nothing is fabricated: the receipt stage's order ID, receipt ID, total
  paid, and Solana signature are all `null` in fixture data and render as
  literal text — **"Awaiting real backend result"** — never a placeholder
  value.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start    # serve the production build
npm run lint
```

`npm run dev` redirects `/` to `/run/design-fixture` (the one fixture run
that exists in Phase 1) — but that route only renders when the server-only
`ENABLE_DESIGN_FIXTURES=true` env var is set (hardening pass; see
`TESTING.md`). Without it, `/run/design-fixture` returns `notFound()` —
this is deliberate, not a bug: it's what keeps fixture content from ever
reaching a real deployment by accident. For local dev:

```powershell
$env:ENABLE_DESIGN_FIXTURES = 'true'
npm run dev
```

See `TESTING.md` for the full Playwright regression suite (lint/build/e2e
commands, the five-viewport matrix, and the production isolation check).

## Inspecting all five states

The five stage fixtures (`lib/fixtures/*Stage.ts`) are viewed via a
`?stage=` query parameter on the fixture run route — this is a **Phase 1
dev/QA aid only**, not part of the product UI (the in-app stage indicator is
intentionally non-interactive, per the flow contract):

```
/run/design-fixture?stage=goal       (default)
/run/design-fixture?stage=search
/run/design-fixture?stage=validate
/run/design-fixture?stage=purchase
/run/design-fixture?stage=receipt
```

The only real in-product interaction is **Start Autonomous Run** on the goal
stage, which advances to the `search` fixture. Once a run is "running"
(search/validate/purchase fixtures), `New Run` is hidden and no
Confirm/Approve/Checkout/Purchase control renders anywhere — by design.

Any `runId` other than `design-fixture` 404s: there's no backend, so no
other run can genuinely exist yet.

## Structure

```
app/
  layout.tsx, page.tsx, globals.css   — root shell, design tokens, redirect stub
  run/[runId]/page.tsx                — the five-state flow (Phase 1)
components/                            — shell, goal, topology, candidates,
                                          activity, purchase, receipt, shared
lib/
  state/runState.ts                    — RunState + related types (Phase 1)
  fixtures/                             — one RunState snapshot per stage
  api/{types,client,config}.ts          — backend boundary, stubbed
```

`app/(auth)/`, `app/account/`, `app/admin/`, and their `lib/state/*State.ts`
counterparts (auth, wallet linking, custody, deposits, withdrawals, order
history) are reserved placements for Phase 2 — see the project plan for the
full route/state layout — and are intentionally absent from this pass.

## Design tokens

All colors, spacing, radii, and type scale come from the **repo-root
`DESIGN.md`** YAML front matter, transcribed into `app/globals.css` as a
Tailwind v4 `@theme` block. Do not source values from
`references/stitch/**/code.html` or the stale nested
`references/stitch/linkforge_structural_minimalist/DESIGN.md` instead.

## Responsive verification

Responsive behavior (fluid width, `min-width: 0` on flex/grid children, no
fixed pixel frames, internal-only horizontal scroll on rails) was manually
verified at 390×844, 390×667, 768×1024, 1100×800, and 1440×900 in a real
browser, and is now regression-tested automatically by the Playwright
suite at those same five viewports — see `TESTING.md`.
