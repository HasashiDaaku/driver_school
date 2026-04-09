/**
 * store/instructorStore.ts — Instructor Zustand Store
 *
 * Manages instructor filtering and selection state for the
 * /instructors directory page and booking wizard step 2.
 *
 * Used by:
 *   - app/instructors/page.tsx
 *   - components/instructors/InstructorCard.tsx
 *   - components/booking/StepInstructorSelect.tsx
 */

import { create } from "zustand";
import { Instructor, TeachingStyleTag } from "@/lib/data/instructors";

interface InstructorStore {
  /** The instructor currently being viewed (profile page or booking step) */
  selectedInstructor: Instructor | null;

  /** Active tag filters on the directory page */
  activeFilters: TeachingStyleTag[];

  /** Whether the video modal is open */
  videoModalOpen: boolean;

  /** Set the selected instructor */
  setSelectedInstructor: (instructor: Instructor | null) => void;

  /** Toggle a teaching style tag filter on/off */
  toggleFilter: (tag: TeachingStyleTag) => void;

  /** Clear all active filters */
  clearFilters: () => void;

  /** Open/close the video modal */
  setVideoModalOpen: (open: boolean) => void;
}

export const useInstructorStore = create<InstructorStore>((set) => ({
  selectedInstructor: null,
  activeFilters: [],
  videoModalOpen: false,

  setSelectedInstructor: (instructor) =>
    set({ selectedInstructor: instructor }),

  toggleFilter: (tag) =>
    set((state) => ({
      activeFilters: state.activeFilters.includes(tag)
        ? state.activeFilters.filter((f) => f !== tag)
        : [...state.activeFilters, tag],
    })),

  clearFilters: () => set({ activeFilters: [] }),

  setVideoModalOpen: (open) => set({ videoModalOpen: open }),
}));

/**
 * Atomic Action Hook
 * Returns persistent references to instructor actions.
 */
export const useInstructorActions = () => {
  const setSelectedInstructor = useInstructorStore((s) => s.setSelectedInstructor);
  const toggleFilter = useInstructorStore((s) => s.toggleFilter);
  const clearFilters = useInstructorStore((s) => s.clearFilters);
  const setVideoModalOpen = useInstructorStore((s) => s.setVideoModalOpen);

  return {
    setSelectedInstructor,
    toggleFilter,
    clearFilters,
    setVideoModalOpen,
  };
};
