import Link from "next/link";

// Dark-theme-compatible 404 (hardening requirement A5). Rendered whenever
// a route calls notFound() — including the fixture-isolation guard in
// app/run/[runId]/page.tsx — so this must stay generic and never claim
// anything about run/payment state.
export default function NotFound() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-md bg-background px-margin-mobile py-2xl text-center text-on-background">
      <h1 className="text-headline-lg font-bold">Page not found</h1>
      <p className="max-w-md text-body-md text-outline">
        Nothing exists at this address.
      </p>
      <Link
        href="/"
        className="mt-md rounded-lg bg-primary px-md py-sm text-body-sm font-medium text-on-primary transition-opacity hover:opacity-90"
      >
        Return home
      </Link>
    </main>
  );
}
