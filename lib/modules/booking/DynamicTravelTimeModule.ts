import { SystemModule } from "../SystemModule";

/**
 * DynamicTravelTimeModule — Leaf (Booking Engine)
 *
 * Feature 1: Dynamic Travel-Time Scheduling
 * Calculates driving distance from the previous student's drop-off
 * and adjusts available booking slots accordingly.
 *
 * Dependencies:
 *   - lib/api/googleMaps.ts (calculateTravelTime)
 *   - lib/mockGoogleMaps.ts (fallback when API key not set)
 *   - store/bookingStore.ts (travelTimeMinutes state)
 *
 * Real integration: Google Maps Distance Matrix API
 */
export class DynamicTravelTimeModule implements SystemModule {
  name = "Dynamic Travel-Time Scheduling";

  activate(): void {
    if (process.env.NODE_ENV === "development") {
      console.log(
        `  ✅ [Module] ${this.name} — geo-calculations initialized (mock mode)`
      );
    }
  }
}
