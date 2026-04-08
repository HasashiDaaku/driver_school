/**
 * mockGoogleMaps.ts
 *
 * Mock implementation of the Google Maps Distance Matrix API.
 * Used when NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is not set or is a placeholder.
 *
 * Strategy: uses a simple pseudo-random but deterministic heuristic
 * based on the combined character codes of both addresses to produce
 * a plausible travel time between 5 and 35 minutes.
 *
 * This ensures:
 *   - Same address pair → same result (consistent UI)
 *   - Different address pairs → different results (realistic feel)
 */

export interface TravelTimeResult {
  durationMinutes: number;
  distanceKm: number;
  isMocked: boolean;
}

/**
 * Computes a mock travel time between two addresses.
 *
 * @param origin - The starting address (previous student's drop-off)
 * @param destination - The destination address (new student's pickup)
 * @returns Promise<TravelTimeResult> with mocked travel metrics
 */
export async function mockCalculateTravelTime(
  origin: string,
  destination: string
): Promise<TravelTimeResult> {
  // Simulate network latency (200-600ms)
  await new Promise((resolve) =>
    setTimeout(resolve, 200 + Math.random() * 400)
  );

  // Deterministic hash of address pair
  const combined = origin + destination;
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash * 31 + combined.charCodeAt(i)) & 0xffffffff;
  }

  const absHash = Math.abs(hash);
  const durationMinutes = 5 + (absHash % 31); // 5–35 minutes
  const distanceKm = parseFloat((durationMinutes * 0.6 + Math.random() * 2).toFixed(1));

  return {
    durationMinutes,
    distanceKm,
    isMocked: true,
  };
}
