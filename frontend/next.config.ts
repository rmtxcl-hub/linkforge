import type { NextConfig } from "next";

// Baseline production headers (hardening requirement A4). Conservative,
// verified-safe additions only — none of these alter Next.js's own
// hydration/script behavior, unlike a CSP would.
//
// CSP is deliberately NOT included here. Next.js's App Router injects
// inline bootstrap scripts for hydration; shipping a CSP that's safe for
// that (nonce-based, wired through middleware) needs verification against
// an actual production build before it can be trusted not to break
// hydration. That verification hasn't been done in this pass — see
// TESTING.md "CSP: deferred" for the reasoning and what's needed to add it
// later.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
