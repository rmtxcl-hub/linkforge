import { defineConfig } from "@playwright/test";

// Separate, production-mode negative check (hardening requirement C10 /
// A3): builds and starts the app WITHOUT setting ENABLE_DESIGN_FIXTURES,
// then verifies /run/design-fixture returns notFound. Kept as its own
// config (not a project in the main suite) because it needs a real
// production build+start rather than `next dev`, and deliberately does
// NOT set the fixture flag — the opposite of every other test run.
export default defineConfig({
  testDir: "./tests",
  testMatch: ["fixture-isolation.spec.ts"],
  fullyParallel: false,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3000",
  },
  webServer: {
    command: "npm run build && npm run start",
    // port (not url): every route in this app either redirects into the
    // fixture-isolation guard or 404s when the flag is unset (by design —
    // that's exactly what this config tests), so a URL-based readiness
    // check that follows redirects/expects a 2xx never resolves and just
    // times out even though the server is running correctly. Checking
    // the port only confirms the socket is listening.
    port: 3000,
    reuseExistingServer: false,
    timeout: 180_000,
    // ENABLE_DESIGN_FIXTURES intentionally NOT set here — absent, not "false".
  },
});
