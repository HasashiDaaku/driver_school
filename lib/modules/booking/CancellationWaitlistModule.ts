import { SystemModule } from "../SystemModule";

/**
 * CancellationWaitlistModule — Leaf (Booking Engine)
 *
 * Feature 6: Automated Cancellation Sniping (Waitlist)
 * Listens for lesson cancellations and pushes notifications
 * to waitlisted students via SMS.
 *
 * Dependencies:
 *   - lib/api/twilio.ts (sendSMS)
 *   - lib/data/waitlist.ts (open slot seed data)
 *   - store/waitlistStore.ts (joined slots state)
 *
 * Real integration: Twilio SMS API + WebSockets/SSE for real-time push
 */
export class CancellationWaitlistModule implements SystemModule {
  name = "Automated Cancellation Waitlist";

  activate(): void {
    if (process.env.NODE_ENV === "development") {
      console.log(
        `  ✅ [Module] ${this.name} — listening for cancellation events (mock mode)`
      );
    }
  }
}
