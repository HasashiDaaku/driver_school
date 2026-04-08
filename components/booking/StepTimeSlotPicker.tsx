"use client";

import { useEffect, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Loader2, Lock } from "lucide-react";
import { useBookingStore } from "@/store/bookingStore";
import { getBookingsForDay, getPreviousBooking } from "@/lib/data/bookings";
import { calculateTravelTime } from "@/lib/api/googleMaps";
import { getNextWeekdays, formatDate, formatTime } from "@/lib/utils";
import TravelTimeBadge from "./TravelTimeBadge";

interface StepTimeSlotPickerProps {
  onNext: () => void;
  onBack: () => void;
}

const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00",
  "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00",
];

/**
 * StepTimeSlotPicker — Booking Wizard Step 3
 *
 * Feature 1: Dynamic Travel-Time Scheduling
 *
 * Workflow:
 *   1. Show next 7 weekdays as tab selection
 *   2. For each slot on the selected day, check if the instructor has a
 *      previous lesson that ends close to that time
 *   3. If yes, call calculateTravelTime(prevDropOff, studentPickup) to
 *      determine required buffer minutes
 *   4. Grey out any time slot that falls within the travel buffer window
 */
export default function StepTimeSlotPicker({ onNext, onBack }: StepTimeSlotPickerProps) {
  const {
    selectedInstructorId,
    pickupAddress,
    selectedSlot,
    selectedDate,
    travelTimeMinutes,
    isCalculatingTravel,
    setSelectedSlot,
    setTravelTime,
    setIsCalculatingTravel,
  } = useBookingStore();

  const weekdays = getNextWeekdays(new Date(), 7);
  const [activeDateIdx, setActiveDateIdx] = useState(0);
  const [travelIsMocked, setTravelIsMocked] = useState(false);

  const activeDate = weekdays[activeDateIdx];
  const activeDateStr = activeDate.toISOString().split("T")[0];
  const bookedSlots = selectedInstructorId
    ? getBookingsForDay(selectedInstructorId, activeDateStr).map((b) => b.timeSlot)
    : [];

  // Calculate travel time from the previous lesson's drop-off to student pickup
  const computeTravel = useCallback(async () => {
    if (!selectedInstructorId || !pickupAddress) return;

    setIsCalculatingTravel(true);
    try {
      // Find the last booking of the day for this instructor
      const lastBooking = getPreviousBooking(selectedInstructorId, activeDateStr, "23:59");
      if (lastBooking) {
        const result = await calculateTravelTime(lastBooking.dropOffAddress, pickupAddress);
        setTravelTime(result.durationMinutes);
        setTravelIsMocked(result.isMocked);
      } else {
        setTravelTime(0);
      }
    } catch {
      setTravelTime(0);
    } finally {
      setIsCalculatingTravel(false);
    }
  }, [selectedInstructorId, pickupAddress, activeDateStr, setTravelTime, setIsCalculatingTravel]);

  useEffect(() => {
    computeTravel();
  }, [computeTravel]);

  function isSlotBlocked(slot: string): boolean {
    if (bookedSlots.includes(slot)) return true;
    if (travelTimeMinutes === 0) return false;

    // If there's a previous booking, block slots that fall within the travel buffer after it ends
    const lastBooked = getBookingsForDay(selectedInstructorId!, activeDateStr)
      .sort((a, b) => b.timeSlot.localeCompare(a.timeSlot))[0];
    if (!lastBooked) return false;

    const [lh, lm] = lastBooked.timeSlot.split(":").map(Number);
    const lastEndMinutes = lh * 60 + lm + lastBooked.durationMinutes;
    const bufferEndMinutes = lastEndMinutes + travelTimeMinutes;

    const [sh, sm] = slot.split(":").map(Number);
    const slotMinutes = sh * 60 + sm;

    return slotMinutes < bufferEndMinutes;
  }

  function handleSlotClick(slot: string) {
    if (isSlotBlocked(slot)) return;
    setSelectedSlot(slot, activeDateStr);
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-white font-bold text-xl mb-1">Pick your time slot</h2>
        <p className="text-gray-400 text-sm">
          Available slots are adjusted based on your instructor's travel time.
        </p>
      </div>

      {/* Travel time badge */}
      {isCalculatingTravel ? (
        <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
          <Loader2 className="w-4 h-4 animate-spin text-brand-orange" />
          Calculating travel time from previous student's location…
        </div>
      ) : travelTimeMinutes > 0 ? (
        <TravelTimeBadge
          minutes={travelTimeMinutes}
          isMocked={travelIsMocked}
          className="mb-4 w-full"
        />
      ) : null}

      {/* Day selector */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 mb-5 scrollbar-hide">
        {weekdays.map((day, idx) => {
          const dateStr = day.toISOString().split("T")[0];
          const isActive = idx === activeDateIdx;
          return (
            <button
              key={dateStr}
              onClick={() => setActiveDateIdx(idx)}
              className={`flex-shrink-0 flex flex-col items-center px-4 py-2.5 rounded-xl border text-center transition-all duration-150 min-w-[72px] ${
                isActive
                  ? "border-brand-orange bg-brand-orange/10 text-brand-orange"
                  : "border-white/10 text-gray-400 hover:border-white/20 hover:text-white"
              }`}
            >
              <span className="text-[10px] font-semibold uppercase">
                {day.toLocaleDateString("en-US", { weekday: "short" })}
              </span>
              <span className="text-lg font-black leading-tight">{day.getDate()}</span>
              <span className="text-[10px]">
                {day.toLocaleDateString("en-US", { month: "short" })}
              </span>
            </button>
          );
        })}
      </div>

      {/* Time slot grid */}
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 mb-6">
        {TIME_SLOTS.map((slot) => {
          const blocked = isSlotBlocked(slot);
          const booked = bookedSlots.includes(slot);
          const isSelected = selectedSlot === slot && selectedDate === activeDateStr;

          return (
            <button
              key={slot}
              onClick={() => handleSlotClick(slot)}
              disabled={blocked}
              className={`relative py-3 px-2 rounded-xl border text-xs font-semibold text-center transition-all duration-150 ${
                isSelected
                  ? "border-brand-orange bg-brand-orange text-white shadow-lg"
                  : blocked
                  ? "border-white/5 bg-white/5 text-gray-600 cursor-not-allowed"
                  : "border-white/15 text-gray-300 hover:border-brand-orange/40 hover:text-white hover:bg-brand-orange/5"
              }`}
              title={
                booked
                  ? "Already booked"
                  : blocked
                  ? `Blocked — travel buffer needed (~${travelTimeMinutes} min)`
                  : `Select ${formatTime(slot)}`
              }
            >
              {formatTime(slot)}
              {blocked && !booked && (
                <Lock className="w-2.5 h-2.5 mx-auto mt-0.5 opacity-50" />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 text-xs text-gray-500 mb-6">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-brand-orange" /> Selected
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded border border-white/15 bg-white/5" />
          <Lock className="w-2.5 h-2.5" /> Blocked (travel / booked)
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded border border-white/15" /> Available
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="btn-ghost flex items-center gap-1.5">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={onNext}
          disabled={!selectedSlot}
          className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
