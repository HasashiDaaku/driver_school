/**
 * store/waitlistStore.ts — Waitlist Zustand Store
 *
 * Manages the set of slots the current user has joined the waitlist for,
 * and which slots they have claimed.
 *
 * Used by:
 *   - app/waitlist/page.tsx
 *   - components/waitlist/OpenSlotCard.tsx
 *   - components/waitlist/WaitlistJoinForm.tsx
 */

import { create } from "zustand";

interface WaitlistStore {
  /** Set of slot IDs the user has joined the waitlist for */
  joinedSlots: Set<string>;

  /** Set of slot IDs the user has claimed */
  claimedSlots: Set<string>;

  /** ID of the slot whose join form is currently open */
  activeFormSlotId: string | null;

  // ─── Actions ─────────────────────────────────────────────────────────

  joinWaitlist: (slotId: string) => void;
  claimSlot: (slotId: string) => void;
  setActiveFormSlotId: (id: string | null) => void;
}

export const useWaitlistStore = create<WaitlistStore>((set) => ({
  joinedSlots: new Set(),
  claimedSlots: new Set(),
  activeFormSlotId: null,

  joinWaitlist: (slotId) =>
    set((state) => ({
      joinedSlots: new Set([...state.joinedSlots, slotId]),
      activeFormSlotId: null,
    })),

  claimSlot: (slotId) =>
    set((state) => ({
      claimedSlots: new Set([...state.claimedSlots, slotId]),
    })),

  setActiveFormSlotId: (id) => set({ activeFormSlotId: id }),
}));

/**
 * Atomic Action Hook
 * Returns persistent references to waitlist actions.
 */
export const useWaitlistActions = () => {
  const joinWaitlist = useWaitlistStore((s) => s.joinWaitlist);
  const claimSlot = useWaitlistStore((s) => s.claimSlot);
  const setActiveFormSlotId = useWaitlistStore((s) => s.setActiveFormSlotId);

  return {
    joinWaitlist,
    claimSlot,
    setActiveFormSlotId,
  };
};
