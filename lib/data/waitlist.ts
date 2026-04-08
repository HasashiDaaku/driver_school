/**
 * lib/data/waitlist.ts — Cancellation Waitlist Seed Data
 *
 * Mock recently-cancelled slots that are now available.
 * In production, these would be created automatically when a student cancels.
 * The CancellationWaitlistModule would push SMS notifications via Twilio.
 */

export interface OpenSlot {
  id: string;
  date: string;           // ISO date string
  timeSlot: string;       // 24h format ("14:00")
  instructorId: string;
  cancelledAt: string;    // ISO timestamp — when the cancellation occurred
  /** Waitlisted contacts (in production: DB records with contact info) */
  waitlistCount: number;  // How many people are already waiting
}

export interface WaitlistEntry {
  id: string;
  slotId: string;
  name: string;
  contact: string;        // Phone or email
  method: "sms" | "email";
  joinedAt: string;       // ISO timestamp
}

export const openSlots: OpenSlot[] = [
  {
    id: "slot-001",
    date: "2026-03-24",
    timeSlot: "10:00",
    instructorId: "instructor-001", // Marcus Chen
    cancelledAt: "2026-03-19T18:32:00Z",
    waitlistCount: 3,
  },
  {
    id: "slot-002",
    date: "2026-03-25",
    timeSlot: "16:00",
    instructorId: "instructor-002", // Sofia Patel
    cancelledAt: "2026-03-19T21:15:00Z",
    waitlistCount: 1,
  },
  {
    id: "slot-003",
    date: "2026-03-26",
    timeSlot: "11:00",
    instructorId: "instructor-003", // Jamie Torres
    cancelledAt: "2026-03-20T08:05:00Z",
    waitlistCount: 0, // Fresh cancellation — be the first on the waitlist!
  },
];

/** Mock in-memory waitlist (replaces database in this iteration) */
export const mockWaitlistEntries: WaitlistEntry[] = [];

/** Add an entry to the mock waitlist */
export function addToWaitlist(entry: Omit<WaitlistEntry, "id" | "joinedAt">): WaitlistEntry {
  const newEntry: WaitlistEntry = {
    ...entry,
    id: `wl-${Date.now()}`,
    joinedAt: new Date().toISOString(),
  };
  mockWaitlistEntries.push(newEntry);
  return newEntry;
}

/** Get slot by ID */
export function getSlotById(id: string): OpenSlot | undefined {
  return openSlots.find((s) => s.id === id);
}
