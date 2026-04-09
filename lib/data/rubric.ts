/**
 * lib/data/rubric.ts — Driving Test Rubric Seed Data
 *
 * Generic 5-category driving rubric inspired by North American
 * road test scoring sheets. Each item maps to an official test criterion.
 *
 * In production:
 *   - Configurable per region (Ontario G2, UK, California DMV, etc.)
 *   - Stored in PostgreSQL, updated by admin panel
 *   - Instructor checks items off after each lesson
 */

import { deepFreeze } from "@/lib/utils";

export interface RubricItem {
  id: string;
  label: string;
  testCriteria: string; // Exact wording from the official test sheet
  weight: number;       // 1 = standard, 2 = critical (automatic fail on road test)
}

export interface RubricCategory {
  id: string;
  name: string;
  icon: string;          // Lucide icon name
  description: string;
  items: RubricItem[];
}

export const rubricCategories: RubricCategory[] = deepFreeze([
  {
    id: "cat-observations",
    name: "Observations & Awareness",
    icon: "Eye",
    description: "Proper mirror checks and visual scanning before and during manoeuvres",
    items: [
      {
        id: "obs-001",
        label: "Shoulder check before lane changes",
        testCriteria: "Driver checks mirrors AND performs shoulder check before initiating any lane change",
        weight: 2,
      },
      {
        id: "obs-002",
        label: "Mirror check every 5-8 seconds",
        testCriteria: "Driver regularly scans all mirrors at appropriate intervals while in motion",
        weight: 1,
      },
      {
        id: "obs-003",
        label: "Checks blind spots at intersections",
        testCriteria: "Driver scans left, right, and left again before proceeding through an intersection",
        weight: 2,
      },
      {
        id: "obs-004",
        label: "Checks over shoulder before reversing",
        testCriteria: "Driver turns head to look through rear window (not relying only on mirrors) before reversing",
        weight: 1,
      },
    ],
  },
  {
    id: "cat-speed",
    name: "Speed Control",
    icon: "Gauge",
    description: "Maintaining appropriate speeds for road conditions and posted limits",
    items: [
      {
        id: "spd-001",
        label: "Maintains posted speed limit",
        testCriteria: "Vehicle speed does not consistently exceed the posted limit by more than 10 km/h",
        weight: 2,
      },
      {
        id: "spd-002",
        label: "Reduces speed in school/pedestrian zones",
        testCriteria: "Driver reduces speed to required limit when entering school zones and crosswalks",
        weight: 2,
      },
      {
        id: "spd-003",
        label: "Adjusts speed for weather conditions",
        testCriteria: "Driver reduces speed during rain, poor visibility, or reduced road grip",
        weight: 1,
      },
      {
        id: "spd-004",
        label: "Smooth acceleration and deceleration",
        testCriteria: "No sudden acceleration or harsh braking except in emergency situations",
        weight: 1,
      },
    ],
  },
  {
    id: "cat-steering",
    name: "Steering & Vehicle Control",
    icon: "RotateCcw",
    description: "Smooth, accurate steering control and proper hand positioning",
    items: [
      {
        id: "str-001",
        label: "Keeps vehicle centred in lane",
        testCriteria: "Vehicle is maintained in the centre of the driving lane without drifting",
        weight: 2,
      },
      {
        id: "str-002",
        label: "Correct hand position on steering wheel",
        testCriteria: "Driver maintains hands at 9-and-3 or 10-and-2 position during normal driving",
        weight: 1,
      },
      {
        id: "str-003",
        label: "Smooth steering through curves",
        testCriteria: "Driver enters curves at appropriate speed and steers smoothly without over-correcting",
        weight: 1,
      },
      {
        id: "str-004",
        label: "Correct lane positioning for turns",
        testCriteria: "Driver approaches turns in the correct lane and positions vehicle for the turn",
        weight: 2,
      },
    ],
  },
  {
    id: "cat-intersections",
    name: "Intersections & Right of Way",
    icon: "GitMerge",
    description: "Proper handling of intersections, traffic signals, and right-of-way rules",
    items: [
      {
        id: "int-001",
        label: "Comes to a complete stop at stop signs",
        testCriteria: "Vehicle comes to a complete stop (wheels fully stopped) behind the stop line",
        weight: 2,
      },
      {
        id: "int-002",
        label: "Yields to pedestrians at crosswalks",
        testCriteria: "Driver yields and waits for pedestrians to fully clear the crosswalk",
        weight: 2,
      },
      {
        id: "int-003",
        label: "Correctly applies right-of-way at 4-way stops",
        testCriteria: "Driver correctly yields to the vehicle that arrived first, or to the right if simultaneous",
        weight: 2,
      },
      {
        id: "int-004",
        label: "Obeys traffic signals correctly",
        testCriteria: "Driver responds correctly to all traffic signal phases including yellow lights",
        weight: 2,
      },
      {
        id: "int-005",
        label: "Correct left-turn procedure at traffic lights",
        testCriteria: "Driver yields to oncoming traffic and only turns left when safe and permitted",
        weight: 2,
      },
    ],
  },
  {
    id: "cat-parking",
    name: "Parking & Reversing",
    icon: "ParkingSquare",
    description: "Parallel parking, reverse stall, and 3-point turn manoeuvres",
    items: [
      {
        id: "prk-001",
        label: "Parallel park within 30cm of curb",
        testCriteria: "Vehicle is parked within 30 cm (12 inches) of the curb without hitting it",
        weight: 1,
      },
      {
        id: "prk-002",
        label: "Reverse stall parking",
        testCriteria: "Vehicle is reversed into a stall cleanly, fully within the painted lines",
        weight: 1,
      },
      {
        id: "prk-003",
        label: "3-point turn (K-turn)",
        testCriteria: "Driver completes a 3-point turn safely, checking mirrors throughout",
        weight: 1,
      },
      {
        id: "prk-004",
        label: "Uphill & downhill parking with curb",
        testCriteria: "Driver turns wheels correctly and applies parking brake when parking on a hill",
        weight: 1,
      },
    ],
  },
]);

/** Get a flat list of all rubric items across all categories */
export function getAllRubricItems(): RubricItem[] {
  return rubricCategories.flatMap((cat) => cat.items);
}

/** Get the total number of rubric items */
export function getTotalRubricItems(): number {
  return getAllRubricItems().length;
}

/**
 * Single-pass stats calculation for a category.
 * Improves performance over multiple .filter() calls in the UI.
 */
export function computeCategoryStats(
  items: RubricItem[],
  rubricState: Record<string, any>
) {
  let passed = 0;
  let failed = 0;
  const total = items.length;

  for (const item of items) {
    const s = rubricState[item.id] || "pending";
    if (s === "pass") passed++;
    else if (s === "fail") failed++;
  }

  const pending = total - passed - failed;
  const percent = total > 0 ? Math.round((passed / total) * 100) : 0;

  return { passed, failed, pending, percent };
}
