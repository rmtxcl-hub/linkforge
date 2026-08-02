"use client";

import Link from "next/link";

// Route-level error boundary (hardening requirement A5). This only ever
// fires for a UI rendering error — it has no knowledge of run/payment
// state and must never be repurposed to imply one. `reset()` re-renders
// the segment; it is NOT a payment retry action and must never become one.
export default function ErrorBoundary({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-md bg-background px-margin-mobile py-2xl text-center text-on-background">
      <h1 className="text-headline-lg font-bold">Something went wrong</h1>
      <p className="max-w-md text-body-md text-outline">
        This page couldn&apos;t be displayed. This is a display error only —
        it does not mean a payment succeeded or failed.
      </p>
      <div className="mt-md flex items-center gap-md">
        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-primary px-md py-sm text-body-sm font-medium text-on-primary transition-opacity hover:opacity-90"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-lg border border-outline-variant px-md py-sm text-body-sm font-medium text-on-background transition-colors hover:bg-surface-container-low"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
