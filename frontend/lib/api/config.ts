// Backend integration boundary — config. See lib/api/README (types.ts / client.ts)
// for why nothing outside lib/api may know about backend request/response shapes.

export function getApiBaseUrl(): string | null {
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? null;
}
