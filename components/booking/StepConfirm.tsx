"use client";

import { CheckCircle, MapPin, User, Clock, ChevronLeft, Calendar } from "lucide-react";
import { useBookingStore } from "@/store/bookingStore";
import { getInstructorById } from "@/lib/data/instructors";
import { formatDate, formatTime } from "@/lib/utils";

interface StepConfirmProps {
  onBack: () => void;
}

/**
 * StepConfirm — Booking Wizard Step 4
 * Displays a summary of the booking and confirms it on button press.
 */
export default function StepConfirm({ onBack }: StepConfirmProps) {
  const {
    pickupAddress,
    selectedInstructorId,
    selectedSlot,
    selectedDate,
    travelTimeMinutes,
    confirmBooking,
    isConfirmed,
  } = useBookingStore();

  const instructor = selectedInstructorId
    ? getInstructorById(selectedInstructorId)
    : null;

  if (isConfirmed) {
    return (
      <div className="max-w-lg mx-auto text-center py-10">
        <div className="w-20 h-20 rounded-full bg-brand-green/20 border border-brand-green/40 flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="w-10 h-10 text-brand-green" />
        </div>
        <h2 className="text-white font-black text-2xl mb-2">Lesson Booked! 🎉</h2>
        <p className="text-gray-400 text-base mb-6 max-w-sm mx-auto">
          Your lesson has been confirmed. You'll receive a confirmation shortly.
        </p>
        <div className="glass-card border border-white/10 p-5 text-left mb-6">
          <div className="flex flex-col gap-2.5 text-sm">
            <div className="flex items-center gap-2 text-gray-300">
              <Calendar className="w-4 h-4 text-brand-orange" />
              <span>{selectedDate ? formatDate(selectedDate) : ""} at {selectedSlot ? formatTime(selectedSlot) : ""}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <User className="w-4 h-4 text-brand-orange" />
              <span>{instructor?.name}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <MapPin className="w-4 h-4 text-brand-orange" />
              <span>{pickupAddress}</span>
            </div>
          </div>
        </div>
        <a href="/dashboard" className="btn-primary inline-flex items-center gap-2">
          View My Dashboard
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <h2 className="text-white font-bold text-xl mb-1">Confirm your booking</h2>
        <p className="text-gray-400 text-sm">Review the details below before confirming.</p>
      </div>

      <div className="glass-card border border-white/10 p-5 mb-5">
        <h3 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-4">Booking Summary</h3>
        <div className="flex flex-col gap-4">
          {[
            {
              icon: Calendar,
              label: "Date & Time",
              value: selectedDate
                ? `${formatDate(selectedDate)} at ${selectedSlot ? formatTime(selectedSlot) : ""}`
                : "—",
            },
            {
              icon: User,
              label: "Instructor",
              value: instructor?.name ?? "—",
              sub: instructor?.title,
            },
            {
              icon: MapPin,
              label: "Pickup Address",
              value: pickupAddress || "—",
            },
            {
              icon: Clock,
              label: "Travel Buffer Applied",
              value: travelTimeMinutes > 0 ? `~${travelTimeMinutes} minutes` : "None needed",
            },
          ].map(({ icon: Icon, label, value, sub }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon className="w-4 h-4 text-brand-orange" />
              </div>
              <div>
                <p className="text-gray-400 text-xs">{label}</p>
                <p className="text-white text-sm font-semibold">{value}</p>
                {sub && <p className="text-gray-500 text-xs">{sub}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="btn-ghost flex items-center gap-1.5">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={confirmBooking}
          className="btn-primary flex-1 flex items-center justify-center gap-2"
        >
          <CheckCircle className="w-4 h-4" />
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
