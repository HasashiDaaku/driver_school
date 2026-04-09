/**
 * store/dashboardStore.ts — Student Dashboard Zustand Store
 *
 * Manages rubric progress state and active theory quiz for the
 * student dashboard at /dashboard.
 *
 * Used by:
 *   - app/dashboard/page.tsx
 *   - components/dashboard/RubricSection.tsx
 *   - components/dashboard/RubricItem.tsx
 *   - components/dashboard/PendingQuizCard.tsx
 *   - components/dashboard/QuizModal.tsx
 */

import { create } from "zustand";
import { Quiz } from "@/lib/data/quizzes";
import { useInstructorStore } from "./instructorStore";
import { mockStudentProgress, RubricItemState, StudentProgress } from "@/lib/data/studentProgress";
import { getTotalRubricItems } from "@/lib/data/rubric";
import { calcPercentage } from "@/lib/utils";

interface DashboardStore {
  /** Full student progress object (seeded from mock data) */
  progress: StudentProgress;

  /** Currently open quiz in QuizModal, null if no quiz is active */
  activeQuiz: Quiz | null;

  // ─── Derived values (compute from progress) ──────────────────────────

  /** Overall test readiness percentage (0-100) */
  readinessPercent: number;

  // ─── Actions ─────────────────────────────────────────────────────────

  /** Update a single rubric item's state (pass/fail/pending) */
  setRubricState: (itemId: string, state: RubricItemState) => void;

  /** Open a quiz modal */
  setActiveQuiz: (quiz: Quiz | null) => void;

  /** Mark quiz as completed and clear the activeQuizTopic */
  markQuizComplete: (quizId: string) => void;
}

function computeReadiness(progress: StudentProgress): number {
  const total = getTotalRubricItems();
  const passed = Object.values(progress.rubricState).filter(
    (s) => s === "pass"
  ).length;
  return calcPercentage(passed, total);
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  progress: mockStudentProgress,
  activeQuiz: null,
  readinessPercent: computeReadiness(mockStudentProgress),

  setRubricState: (itemId, state) =>
    set((current) => {
      const updatedProgress = {
        ...current.progress,
        rubricState: {
          ...current.progress.rubricState,
          [itemId]: state,
        },
      };
      return {
        progress: updatedProgress,
        readinessPercent: computeReadiness(updatedProgress),
      };
    }),

  setActiveQuiz: (quiz) => {
    // Optimization: Ensure conflicting global UI states are cleared
    if (quiz) {
      useInstructorStore.getState().setVideoModalOpen(false);
    }
    set({ activeQuiz: quiz });
  },

  markQuizComplete: (quizId) =>
    set((current) => ({
      progress: {
        ...current.progress,
        activeQuizTopic: null,
        completedQuizzes: [...current.progress.completedQuizzes, quizId],
      },
      activeQuiz: null,
    })),
}));

/**
 * Atomic Action Hook
 * Returns persistent references to dashboard actions.
 */
export const useDashboardActions = () => {
  const setRubricState = useDashboardStore((s) => s.setRubricState);
  const setActiveQuiz = useDashboardStore((s) => s.setActiveQuiz);
  const markQuizComplete = useDashboardStore((s) => s.markQuizComplete);

  return {
    setRubricState,
    setActiveQuiz,
    markQuizComplete,
  };
};
