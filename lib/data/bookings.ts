/**
 * lib/data/bookings.ts — Existing Bookings Seed Data
 *
 * Mock bookings that already exist in the calendar.
 * Used by StepTimeSlotPicker to:
 *   1. Grey out booked time slots
 *   2. Calculate travel time from the previous student's drop-off
 *      to the new student's pickup address
 *
 * In production, this would be fetched from PostgreSQL via Prisma.
 */

export interface ExistingBooking {
  id: string;
  date: string;           // ISO date string (YYYY-MM-DD)
  timeSlot: string;       // 24h format ("09:00")
  instructorId: string;
  dropOffAddress: string; // Previous student's drop-off location
  pickupAddress: string;  // Previous student's pickup location
  durationMinutes: number;
  studentName: string;    // For display purposes (first name only)
}

// Note: dates are set relative to current date in a real system.
// These are hardcoded for demo — update dates to match your demo day.
export const existingBookings: ExistingBooking[] = [
  // Marcus Chen's existing lessons
  {
    id: "booking-001",
    date: "2026-03-24",
    timeSlot: "09:00",
    instructorId: "instructor-001",
    pickupAddress: "120 King Street West, Toronto, ON",
    dropOffAddress: "18 Queens Quay East, Toronto, ON",
    durationMinutes: 60,
    studentName: "Alex",
  },
  {
    id: "booking-002",
    date: "2026-03-24",
    timeSlot: "11:00",
    instructorId: "instructor-001",
    pickupAddress: "400 Yonge Street, Toronto, ON",
    dropOffAddress: "75 Bloor Street West, Toronto, ON",
    durationMinutes: 60,
    studentName: "Jordan",
  },
  {
    id: "booking-003",
    date: "2026-03-25",
    timeSlot: "09:00",
    instructorId: "instructor-001",
    pickupAddress: "200 Front Street West, Toronto, ON",
    dropOffAddress: "340 College Street, Toronto, ON",
    durationMinutes: 60,
    studentName: "Riley",
  },

  // Sofia Patel's existing lessons
  {
    id: "booking-004",
    date: "2026-03-25",
    timeSlot: "10:00",
    instructorId: "instructor-002",
    pickupAddress: "1 Yonge Street, Toronto, ON",
    dropOffAddress: "250 University Avenue, Toronto, ON",
    durationMinutes: 60,
    studentName: "Priya",
  },
  {
    id: "booking-005",
    date: "2026-03-25",
    timeSlot: "14:00",
    instructorId: "instructor-002",
    pickupAddress: "500 Spadina Avenue, Toronto, ON",
    dropOffAddress: "90 Eglinton Avenue West, Toronto, ON",
    durationMinutes: 60,
    studentName: "Sam",
  },

  // Jamie Torres' existing lessons
  {
    id: "booking-006",
    date: "2026-03-24",
    timeSlot: "14:00",
    instructorId: "instructor-003",
    pickupAddress: "33 Bay Street, Toronto, ON",
    dropOffAddress: "1000 Dundas Street West, Toronto, ON",
    durationMinutes: 60,
    studentName: "Tyler",
  },
  {
    id: "booking-007",
    date: "2026-03-26",
    timeSlot: "09:00",
    instructorId: "instructor-003",
    pickupAddress: "2 Carlton Street, Toronto, ON",
    dropOffAddress: "444 Lawrence Avenue, Toronto, ON",
    durationMinutes: 60,
    studentName: "Zoe",
  },
];

/**
 * Returns all bookings for a given instructor on a given date.
 */
export function getBookingsForDay(
  instructorId: string,
  date: string
): ExistingBooking[] {
  return existingBookings.filter(
    (b) => b.instructorId === instructorId && b.date === date
  );
}

/**
 * Returns the last booking for an instructor before a given time slot on a date.
 * Used to calculate required travel buffer before the new student's lesson.
 */
export function getPreviousBooking(
  instructorId: string,
  date: string,
  targetTimeSlot: string
): ExistingBooking | undefined {
  const dayBookings = getBookingsForDay(instructorId, date)
    .filter((b) => b.timeSlot < targetTimeSlot)
    .sort((a, b) => b.timeSlot.localeCompare(a.timeSlot));

  return dayBookings[0];
}
