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

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const IS_MOCK =
  !API_KEY ||
  API_KEY === "YOUR_GOOGLE_MAPS_API_KEY_HERE" ||
  API_KEY.startsWith("YOUR_");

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
    return mockCalculateTravelTime(origin, destination);
  }

  // Real implementation placeholder — activate when API key is set
  // TODO: Replace with actual Distance Matrix API call
  // const response = await fetch(
  //   `https://maps.googleapis.com/maps/api/distancematrix/json?` +
  //   `origins=${encodeURIComponent(origin)}&destinations=${encodeURIComponent(destination)}` +
  //   `&mode=driving&key=${API_KEY}`
  // )
  // const data = await response.json()
  // const element = data.rows[0].elements[0]
  // return {
  //   durationMinutes: Math.ceil(element.duration.value / 60),
  //   distanceKm: parseFloat((element.distance.value / 1000).toFixed(1)),
  //   isMocked: false,
  // }

  // Until real call is wired up, fall through to mock
  return mockCalculateTravelTime(origin, destination);
}
