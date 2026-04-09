/**
 * lib/data/studentProgress.ts — Student Progress Seed Data
 *
 * Mock student profile and rubric completion state.
 * In production, this is fetched per authenticated user from PostgreSQL.
 */

import { deepFreeze } from "@/lib/utils";

export type RubricItemState = "pass" | "fail" | "pending";

export interface StudentProgress {
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  lessonsCompleted: number;
  totalLessons: number;
  nextLessonDate: string;   // ISO date string
  nextLessonTime: string;   // "14:00"
  nextLessonInstructorId: string;
  packageName: string;
  rubricState: Record<string, RubricItemState>;
  activeQuizTopic: string | null; // quiz id from quizzes.ts, null if none pending
  completedQuizzes: string[];
}

export const mockStudentProgress: StudentProgress = deepFreeze({
  studentId: "student-001",
  firstName: "Alex",
  lastName: "Morgan",
  email: "alex.morgan@example.com",
  lessonsCompleted: 5,
  totalLessons: 10,
  nextLessonDate: "2026-03-25",
  nextLessonTime: "14:00",
  nextLessonInstructorId: "instructor-001",
  packageName: "Standard Package",
  activeQuizTopic: "quiz-intersections", // Instructor flagged this after last lesson
  completedQuizzes: ["quiz-speed"],
  rubricState: {
    // Observations & Awareness
    "obs-001": "pass",
    "obs-002": "pass",
    "obs-003": "fail",   // ← Instructor noted this as a struggle
    "obs-004": "pending",

    // Speed Control
    "spd-001": "pass",
    "spd-002": "pass",
    "spd-003": "pass",
    "spd-004": "pending",

    // Steering & Vehicle Control
    "str-001": "pass",
    "str-002": "pass",
    "str-003": "pending",
    "str-004": "pending",

    // Intersections & Right of Way
    "int-001": "pass",
    "int-002": "pending",
    "int-003": "fail",   // ← Also flagged: right of way at 4-way stops
    "int-004": "pending",
    "int-005": "pending",

    // Parking & Reversing
    "prk-001": "pending",
    "prk-002": "pending",
    "prk-003": "pending",
    "prk-004": "pending",
  },
});
