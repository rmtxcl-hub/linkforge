import { getApiBaseUrl } from "./config";

// Backend integration boundary — the only module allowed to issue requests
// toward the LinkForge backend. Unused in Phase 1: all UI is driven by
// lib/fixtures/*, not by this client. Kept minimal on purpose so it has
// nothing to unwind once real endpoints are confirmed.

export class ApiNotConfiguredError extends Error {
  constructor() {
    super(
      "NEXT_PUBLIC_API_BASE_URL is not set — the backend integration is not wired up yet."
    );
    this.name = "ApiNotConfiguredError";
  }
}

export async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new ApiNotConfiguredError();
  }
  return fetch(`${baseUrl}${path}`, init);
}
