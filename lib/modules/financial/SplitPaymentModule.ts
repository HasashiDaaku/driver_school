import { SystemModule } from "../SystemModule";

/**
 * SplitPaymentModule — Leaf (Financial System)
 *
 * Feature 3: Frictionless "Share-the-Bill" Payments
 * Allows a student to pay a deposit and generate a secure link
 * for a parent or co-payer to cover the remainder of the package cost.
 *
 * Dependencies:
 *   - lib/data/packages.ts (lesson packages with prices)
 *   - lib/api/twilio.ts (SMS delivery of payment link)
 *   - lib/utils.ts (generateMockPaymentLink)
 *   - store/paymentStore.ts (selectedPackage, splitConfig)
 *
 * Real integration: Stripe Connect, Twilio SMS
 */
export class SplitPaymentModule implements SystemModule {
  name = "Frictionless Split Payment";

  activate(): void {
    if (process.env.NODE_ENV === "development") {
      console.log(
        `  ✅ [Module] ${this.name} — payment splitting engine initialized (mock mode)`
      );
    }
  }
}
