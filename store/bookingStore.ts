/**
 * store/bookingStore.ts — Booking Wizard Zustand Store
 *
 * Manages the state for the 4-step booking wizard on /book.
 */

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface BookingStore {
  /** Current wizard step (1-4) */
  step: 1 | 2 | 3 | 4;

  /** Student's pickup address (entered in step 1) */
  pickupAddress: string;

  /** Selected instructor ID (from step 2) */
  selectedInstructorId: string | null;

  /** Selected time slot — ISO date + time e.g. "2026-03-24T14:00" */
  selectedSlot: string | null;

  /** Selected date string e.g. "2026-03-24" */
  selectedDate: string | null;

  /** Calculated travel time in minutes (from previous drop-off to student pickup) */
  travelTimeMinutes: number;

  /** Whether travel time is currently being calculated */
  isCalculatingTravel: boolean;

  /** Whether booking has been confirmed */
  isConfirmed: boolean;

  // ─── Actions ───────────────────────────────────────────────────────────

  setStep: (step: 1 | 2 | 3 | 4) => void;
  nextStep: () => void;
  prevStep: () => void;

  setPickupAddress: (address: string) => void;
  setSelectedInstructor: (id: string) => void;
  setSelectedSlot: (slot: string, date: string) => void;
  setTravelTime: (minutes: number) => void;
  setIsCalculatingTravel: (loading: boolean) => void;
  confirmBooking: () => void;

  /** Internal flag to track when hydration from storage is complete */
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;

  /** Resets the entire wizard back to step 1 */
  reset: () => void;
}

const initialState = {
  step: 1 as const,
  pickupAddress: "",
  selectedInstructorId: null,
  selectedSlot: null,
  selectedDate: null,
  travelTimeMinutes: 0,
  isCalculatingTravel: false,
  isConfirmed: false,
  _hasHydrated: false,
};

export const useBookingStore = create<BookingStore>()(
  persist(
    (set) => ({
      ...initialState,

      setHasHydrated: (state: boolean) => set({ _hasHydrated: state }),

      setStep: (step: 1 | 2 | 3 | 4) => set({ step }),

      nextStep: () =>
        set((state) => ({
          step: Math.min(4, state.step + 1) as 1 | 2 | 3 | 4,
        })),

      prevStep: () =>
        set((state) => ({
          step: Math.max(1, state.step - 1) as 1 | 2 | 3 | 4,
        })),

      setPickupAddress: (address: string) => set({ pickupAddress: address }),

      setSelectedInstructor: (id: string) => set({ selectedInstructorId: id }),

      setSelectedSlot: (slot: string, date: string) =>
        set({ selectedSlot: slot, selectedDate: date }),

      setTravelTime: (minutes: number) => set({ travelTimeMinutes: minutes }),

      setIsCalculatingTravel: (loading: boolean) => set({ isCalculatingTravel: loading }),

      confirmBooking: () => set({ isConfirmed: true, step: 4 }),

      reset: () => set(initialState),
    }),
    {
      name: "apexdrive-booking-session",
      /**
       * Resilient Storage Factory
       * Prevents app initialization failures in restricted environments (e.g., Private Mode)
       */
      storage: createJSONStorage(() => {
        const noop = {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };

        if (typeof window === "undefined") return noop;

        try {
          return window.sessionStorage || noop;
        } catch (e) {
          console.warn("[Storage] SessionStorage restricted. Falling back to in-memory.");
          return noop;
        }
      }),
      onRehydrateStorage: (state) => {
        return (rehydratedState, error) => {
          if (!error && rehydratedState) {
            rehydratedState.setHasHydrated(true);
          }
        };
      },
    }
  )
);

/**
 * Atomic Action Hook
 * Returns persistent references to all booking actions.
 * Use this in components that ONLY trigger updates to avoid unnecessary re-renders.
 */
export const useBookingActions = () => {
  const nextStep = useBookingStore((s) => s.nextStep);
  const prevStep = useBookingStore((s) => s.prevStep);
  const setStep = useBookingStore((s) => s.setStep);
  const setPickupAddress = useBookingStore((s) => s.setPickupAddress);
  const setSelectedInstructor = useBookingStore((s) => s.setSelectedInstructor);
  const setSelectedSlot = useBookingStore((s) => s.setSelectedSlot);
  const setTravelTime = useBookingStore((s) => s.setTravelTime);
  const setIsCalculatingTravel = useBookingStore((s) => s.setIsCalculatingTravel);
  const confirmBooking = useBookingStore((s) => s.confirmBooking);
  const reset = useBookingStore((s) => s.reset);
  const setHasHydrated = useBookingStore((s) => s.setHasHydrated);

  return {
    nextStep,
    prevStep,
    setStep,
    setPickupAddress,
    setSelectedInstructor,
    setSelectedSlot,
    setTravelTime,
    setIsCalculatingTravel,
    confirmBooking,
    reset,
    setHasHydrated,
  };
};
