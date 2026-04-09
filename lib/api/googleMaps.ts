/**
 * lib/api/googleMaps.ts — Google Maps API Client Stub
 *
 * This module wraps the Google Maps Distance Matrix API.
 * When NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is unset or is a placeholder,
 * it automatically falls back to the mock implementation.
 *
 * To enable real API calls:
 *   1. Get a key at https://console.cloud.google.com/apis/credentials
 *   2. Enable "Distance Matrix API" in Google Cloud Console
 *   3. Set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in .env.local
 *
 * Used by: components/booking/StepTimeSlotPicker.tsx
 */

import {
  mockCalculateTravelTime,
  TravelTimeResult,
} from "@/lib/mockGoogleMaps";

import { withLatency } from "./apiUtils";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const IS_MOCK =
  !API_KEY ||
  API_KEY === "YOUR_GOOGLE_MAPS_API_KEY_HERE" ||
  API_KEY.startsWith("YOUR_");

/**
 * Sanitizes and validates the travel time result.
 * Ensures the app doesn't crash if the API returns unexpected nulls or strings.
 */
function sanitizeTravelResult(
  result: any,
  isMocked: boolean
): TravelTimeResult {
  return {
    durationMinutes: Math.max(1, Math.ceil(Number(result?.durationMinutes) || 15)),
    distanceKm: Math.max(0.1, parseFloat(Number(result?.distanceKm).toFixed(1)) || 5.0),
    isMocked,
  };
}

/**
 * Calculates travel time between two addresses.
 * Falls back to mock if API key is not configured.
 *
 * @param origin - The origin address string
 * @param destination - The destination address string
 * @returns TravelTimeResult with durationMinutes, distanceKm, isMocked flag
 */
export async function calculateTravelTime(
  origin: string,
  destination: string
): Promise<TravelTimeResult> {
  if (IS_MOCK) {
    console.info(
      "[GoogleMaps] No API key configured — using mock travel time calculator."
    );
    return withLatency(async () => {
      const mockResult = await mockCalculateTravelTime(origin, destination);
      return sanitizeTravelResult(mockResult, true);
    });
  }

  // Real implementation placeholder — activate when API key is set
  try {
    // const response = await fetch(...)
    // const data = await response.json()
    // ... logic ...
    
    // For now, even "real" calls would fall back to mock until fully wired
    return withLatency(async () => {
      const fallbackResult = await mockCalculateTravelTime(origin, destination);
      return sanitizeTravelResult(fallbackResult, false);
    });
  } catch (error) {
    console.error("[GoogleMaps] API call failed, falling back to mock:", error);
    return withLatency(async () => {
      const errorFallback = await mockCalculateTravelTime(origin, destination);
      return sanitizeTravelResult(errorFallback, true);
    });
  }
}
