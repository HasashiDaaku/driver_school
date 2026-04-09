/**
 * lib/data/instructors.ts — Instructor Seed Data
 *
 * 4 fantasy instructors for Apex Drive Academy with rich profile data.
 * In production, this would be fetched from PostgreSQL via Prisma.
 */

import { deepFreeze } from "@/lib/utils";

export type TeachingStyleTag =
  | "Calm & Patient"
  | "Strict & Test-Focused"
  | "Great for High-Anxiety Drivers"
  | "Fun & Encouraging"
  | "Expert Parallel Parking"
  | "Highway Specialist"
  | "Teen-Friendly"
  | "Senior-Friendly";

export interface Instructor {
  id: string;
  name: string;
  firstName: string;
  title: string;
  bio: string;
  rating: number;
  reviewCount: number;
  yearsExperience: number;
  tags: TeachingStyleTag[];
  availability: string[];
  /** Placeholder — in production, replace with Mux/Cloudinary video URL */
  videoUrl: string | null;
  avatarInitials: string;
  avatarBg: string;
  specialties: string[];
  lessonsTaught: number;
  passRate: number; // percentage
}

export const instructors: Instructor[] = deepFreeze([
  {
    id: "instructor-001",
    name: "Marcus Chen",
    firstName: "Marcus",
    title: "Senior Driving Instructor",
    bio: "Marcus has been teaching safe driving for over 12 years across 3 cities. Formerly a professional driving coach for commercial fleets, he brings precision and calm to every lesson. He has a remarkable ability to put anxious drivers at ease instantly.",
    rating: 4.9,
    reviewCount: 312,
    yearsExperience: 12,
    tags: ["Calm & Patient", "Great for High-Anxiety Drivers", "Highway Specialist"],
    availability: ["Mon AM", "Mon PM", "Tue AM", "Wed AM", "Thu PM", "Fri AM"],
    videoUrl: null, // "https://stream.mux.com/placeholder-marcus.m3u8"
    avatarInitials: "MC",
    avatarBg: "#3B82F6",
    specialties: ["Highway driving", "Merging & lane changes", "Anxiety management techniques"],
    lessonsTaught: 1842,
    passRate: 94,
  },
  {
    id: "instructor-002",
    name: "Sofia Patel",
    firstName: "Sofia",
    title: "Certified Driving Instructor & Test Examiner",
    bio: "As a former DMV test examiner, Sofia knows exactly what examiners look for. She runs each lesson against the official scoring sheet, so there are zero surprises on test day. She's strict, fair, and has an extraordinary pass rate.",
    rating: 4.8,
    reviewCount: 241,
    yearsExperience: 9,
    tags: ["Strict & Test-Focused", "Expert Parallel Parking"],
    availability: ["Tue AM", "Tue PM", "Wed PM", "Thu AM", "Sat AM", "Sat PM"],
    videoUrl: null,
    avatarInitials: "SP",
    avatarBg: "#8B5CF6",
    specialties: ["Test preparation", "Parallel parking", "Reverse manoeuvres", "Scoring sheet criteria"],
    lessonsTaught: 1204,
    passRate: 97,
  },
  {
    id: "instructor-003",
    name: "Jamie Torres",
    firstName: "Jamie",
    title: "Youth & Teen Specialist",
    bio: "Jamie is the most popular instructor for first-time teen drivers. Energetic, patient, and gifted at making new drivers laugh while they learn. Zero judgment, maximum encouragement. If you're a teenager terrified of getting behind the wheel, Jamie is your person.",
    rating: 4.9,
    reviewCount: 408,
    yearsExperience: 7,
    tags: ["Fun & Encouraging", "Teen-Friendly", "Calm & Patient"],
    availability: ["Mon PM", "Wed AM", "Wed PM", "Thu AM", "Fri PM", "Sat AM"],
    videoUrl: null,
    avatarInitials: "JT",
    avatarBg: "#F59E0B",
    specialties: ["First-time drivers", "Teen confidence building", "City driving", "School zones"],
    lessonsTaught: 987,
    passRate: 91,
  },
  {
    id: "instructor-004",
    name: "Diane Kowalski",
    firstName: "Diane",
    title: "Mature Driver & Senior Specialist",
    bio: "With a background in occupational therapy, Diane can assess and adapt her teaching to each student's physical and cognitive needs. She specialises in mature drivers returning to the road, students with physical challenges, and senior drivers seeking a refresher.",
    rating: 4.7,
    reviewCount: 176,
    yearsExperience: 15,
    tags: ["Senior-Friendly", "Calm & Patient", "Great for High-Anxiety Drivers"],
    availability: ["Mon AM", "Tue AM", "Thu AM", "Thu PM", "Fri AM"],
    videoUrl: null,
    avatarInitials: "DK",
    avatarBg: "#10B981",
    specialties: ["Mature & returning drivers", "Adaptive equipment", "Confidence rebuilding", "Rural driving"],
    lessonsTaught: 2104,
    passRate: 89,
  },
]);

/** Lookup helper: get instructor by ID */
export function getInstructorById(id: string): Instructor | undefined {
  return instructors.find((i) => i.id === id);
}
