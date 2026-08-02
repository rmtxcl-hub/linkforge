import { defineConfig } from "@playwright/test";

// Main e2e suite — fixture-development mode (next dev, ENABLE_DESIGN_FIXTURES
// forced on for the server this config launches). Chromium only, per the
// hardening pass's bounded scope. See playwright.fixture-isolation.config.ts
// for the separate production-mode negative check (fixtures OFF).
//
// The five projects are the exact width×height pairs manually verified
// during the original Kill Test — kept as independent projects (not
// Playwright device presets) because they're deliberately non-proportional
// pairs, not real device emulations.
const VIEWPORTS = {
  "390x844": { width: 390, height: 844 },
  "390x667": { width: 390, height: 667 },
  "768x1024": { width: 768, height: 1024 },
  "1100x800": { width: 1100, height: 800 },
  "1440x900": { width: 1440, height: 900 },
} as const;

export default defineConfig({
  testDir: "./tests",
  testIgnore: ["**/fixture-isolation.spec.ts"],
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
  },
  projects: Object.entries(VIEWPORTS).map(([name, viewport]) => ({
    name,
    use: { viewport },
  })),
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000/run/design-fixture",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
    env: { ENABLE_DESIGN_FIXTURES: "true" },
  },
});
