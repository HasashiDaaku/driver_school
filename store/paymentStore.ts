/**
 * store/paymentStore.ts — Packages & Split Payment Zustand Store
 *
 * Manages package selection and split payment configuration
 * for the /packages page.
 *
 * Used by:
 *   - app/packages/page.tsx
 *   - components/packages/PackageCard.tsx
 *   - components/packages/SplitPaymentModal.tsx
 *   - components/packages/PaymentLinkPreview.tsx
 */

import { create } from "zustand";
import { LessonPackage } from "@/lib/data/packages";
import { generateMockPaymentLink } from "@/lib/utils";

interface SplitConfig {
  depositAmount: number;       // in cents — what the student pays now
  partnerName: string;
  partnerContact: string;      // phone or email
  contactMethod: "sms" | "email";
}

interface PaymentStore {
  /** Package the student has selected */
  selectedPackage: LessonPackage | null;

  /** Whether the split payment modal is open */
  splitModalOpen: boolean;

  /** Split payment configuration (set by student in the modal) */
  splitConfig: SplitConfig | null;

  /** Generated mock payment link for the partner */
  generatedPaymentLink: string | null;

  /** Whether SMS was "sent" (mock) */
  smsSent: boolean;

  // ─── Actions ─────────────────────────────────────────────────────────

  selectPackage: (pkg: LessonPackage) => void;
  setSplitModalOpen: (open: boolean) => void;
  setSplitConfig: (config: SplitConfig) => void;
  generatePaymentLink: () => void;
  setSMSSent: (sent: boolean) => void;
  reset: () => void;
}

export const usePaymentStore = create<PaymentStore>((set, get) => ({
  selectedPackage: null,
  splitModalOpen: false,
  splitConfig: null,
  generatedPaymentLink: null,
  smsSent: false,

  selectPackage: (pkg) =>
    set({
      selectedPackage: pkg,
      splitModalOpen: true,
      splitConfig: null,
      generatedPaymentLink: null,
      smsSent: false,
    }),

  setSplitModalOpen: (open) => set({ splitModalOpen: open }),

  setSplitConfig: (config) => set({ splitConfig: config }),

  generatePaymentLink: () => {
    const { selectedPackage, splitConfig } = get();
    if (!selectedPackage || !splitConfig) return;
    const remainingAmount = selectedPackage.price - splitConfig.depositAmount;
    const link = generateMockPaymentLink(selectedPackage.id, remainingAmount);
    set({ generatedPaymentLink: link });
  },

  setSMSSent: (sent) => set({ smsSent: sent }),

  reset: () =>
    set({
      selectedPackage: null,
      splitModalOpen: false,
      splitConfig: null,
      generatedPaymentLink: null,
      smsSent: false,
    }),
}));
