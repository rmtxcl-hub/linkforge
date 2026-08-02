# Testing — LinkForge frontend (Phase 1, fixture-only)

## Prerequisites

- Node.js + npm (already required for `npm run dev`/`build`)
- Playwright's Chromium browser binary — one-time install:

  ```powershell
  npm run test:e2e:install
  ```

## Fixture isolation: `ENABLE_DESIGN_FIXTURES`

`/run/design-fixture` (and everything under it — `?stage=`, `?scenario=`)
only renders when the server-only env var `ENABLE_DESIGN_FIXTURES` is
**exactly** the string `true`. It is intentionally **not** prefixed
`NEXT_PUBLIC_` — Next.js only inlines `NEXT_PUBLIC_*` vars into the client
bundle, so this stays server-only and can never leak into the browser
bundle. Without it, the route returns `notFound()` regardless of `runId`.

- **Local dev** (unchanged workflow, just needs the flag set):

  ```powershell
  $env:ENABLE_DESIGN_FIXTURES = 'true'
  npm run dev
  ```

- **Playwright's main e2e suite** sets this automatically — see
  `playwright.config.ts`'s `webServer.env`. You do not need to set it
  yourself to run `npm run test:e2e`.

- **The production fixture-isolation check** (`npm run test:fixture-guard`)
  deliberately does **not** set it — that's the whole point of that check
  (see below).

## Commands

```powershell
npm run lint                # ESLint
npm run build                # production build (also type-checks tests/)
npm run test:e2e:install     # one-time: install Chromium for Playwright
npm run test:e2e             # main suite: 5 viewports x ~11 test files, ~55-90s
npm run test:fixture-guard   # separate: production-build negative check, ~10-20s
```

## What each Playwright config does

- **`playwright.config.ts`** (`npm run test:e2e`) — launches `next dev`
  with `ENABLE_DESIGN_FIXTURES=true`, runs the full suite across five
  fixed viewport projects (390x844, 390x667, 768x1024, 1100x800,
  1440x900), Chromium only. This is the suite you run during normal
  development.

- **`playwright.fixture-isolation.config.ts`** (`npm run test:fixture-guard`)
  — builds and starts the app in **production mode** with
  `ENABLE_DESIGN_FIXTURES` **absent** (not set to `false` — genuinely
  unset, the real-world default), then asserts `/run/design-fixture`
  returns `notFound()`. This is what proves the guard fails closed by
  default rather than needing to be explicitly disabled. Its webServer
  readiness check uses `port: 3000` rather than a URL — every route in
  this app either redirects into the guard or 404s when the flag is
  unset by design, so a URL-based readiness probe that expects a 2xx
  response would never resolve.

## Reproducing the five viewports manually

The five Playwright projects are exact width×height pairs (not
proportional device presets), matching what was manually verified during
the original Kill Test:

| Project | Width | Height |
|---|---|---|
| `390x844` | 390 | 844 |
| `390x667` | 390 | 667 |
| `768x1024` | 768 | 1024 |
| `1100x800` | 1100 | 800 |
| `1440x900` | 1440 | 900 |

To reproduce one manually in a real browser: open DevTools' device
toolbar (Ctrl+Shift+M in Chrome) and enter the exact width/height as a
custom size — do not use a device preset, since none of these pairs are
proportional to a real device's aspect ratio.

## Stress scenarios (`?scenario=`)

Reachable only through the guarded route, independent of `?stage=` (which
still applies on top — it picks which stage's view of the scenario's data
renders):

```
/run/design-fixture?scenario=long-content&stage=validate
/run/design-fixture?scenario=empty&stage=search
/run/design-fixture?scenario=many&stage=search
/run/design-fixture?scenario=recovery&stage=receipt
```

## Generated artifacts (gitignored, not committed)

- `/test-results/`
- `/playwright-report/`
- `/blob-report/`
- `/playwright/.cache/`

No screenshots, videos, traces, or HTML reports from this suite are
committed. Playwright's browser binaries themselves install to a
user-level cache directory (`~/AppData/Local/ms-playwright` on Windows),
not into the repo.

## Deferred: Content-Security-Policy

`next.config.ts` ships `X-Content-Type-Options`, `Referrer-Policy`,
`X-Frame-Options`, and a conservative `Permissions-Policy`, plus
`poweredByHeader: false`. It deliberately does **not** ship a CSP.
Next.js's App Router injects inline bootstrap scripts for hydration; a
CSP that's safe for that needs either `'unsafe-inline'` (which defeats
most of the point of a script-src policy) or a nonce wired through
middleware into every response — and that needs verification against a
real production build before it can be trusted not to break hydration.
That verification wasn't done in this pass. Adding CSP later should:

1. Use a nonce-based `script-src`, generated per-request in middleware.
2. Be verified against `npm run build && npm run start` — check the
   browser console for CSP violation errors, not just that the page
   visually renders.
3. Get its own Playwright check (e.g. asserting zero
   `securitypolicyviolation` events on each stage) before being trusted
   as a regression gate.

## Skipped: `app/loading.tsx`

Not added in this pass. Phase 1's fixture reads (`lib/fixtures/*`) are
synchronous — there's no real async boundary for a loading UI to cover
yet, since `stageFixtures[stage]`/`stressFixtures[scenario]` resolve
instantly. Revisit once real `fetch()` calls exist behind the run route.
