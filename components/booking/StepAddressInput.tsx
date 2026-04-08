"use client";

import { useState } from "react";
import { MapPin, ChevronRight } from "lucide-react";
import { useBookingStore } from "@/store/bookingStore";

interface StepAddressInputProps {
  onNext: () => void;
}

/**
 * StepAddressInput — Booking Wizard Step 1
 *
 * Collects the student's pickup address.
 * This address is passed to calculateTravelTime() in StepTimeSlotPicker
 * to calculate the required buffer from the previous student's drop-off.
 */
export default function StepAddressInput({ onNext }: StepAddressInputProps) {
  const { pickupAddress, setPickupAddress } = useBookingStore();
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (pickupAddress.trim().length < 10) {
      setError("Please enter a full street address (min. 10 characters)");
      return;
    }
    setError("");
    onNext();
  }

  const suggestions = [
    "100 King Street West, Toronto, ON",
    "1 Bloor Street East, Toronto, ON",
    "500 College Street, Toronto, ON",
  ];

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-5 h-5 text-brand-orange" />
          </div>
          <div>
            <h2 className="text-white font-bold text-xl">Your pickup address</h2>
            <p className="text-gray-400 text-sm">
              We'll calculate travel time from the nearest previous lesson
            </p>
          </div>
        </div>

        {/* Feature callout */}
        <div className="bg-brand-orange/[0.03] backdrop-blur-md border border-brand-orange/15 rounded-xl p-4 mb-6 shadow-[0_0_24px_rgba(245,166,35,0.03)]">
          <p className="text-gray-300 text-sm leading-relaxed">
            <span className="text-brand-orange font-semibold">⚡ Smart Scheduling: </span>
            Once you enter your address, our system checks your instructor's previous lesson location and automatically greys out any slots that don't give enough travel time. No more late instructors.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="pickup-address" className="block text-sm font-medium text-gray-300 mb-2">
            Pickup Address
          </label>
          <input
            id="pickup-address"
            type="text"
            value={pickupAddress}
            onChange={(e) => {
              setPickupAddress(e.target.value);
              if (error) setError("");
            }}
            placeholder="Enter your full street address..."
            className={`w-full bg-brand-slate/60 backdrop-blur-md border rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm
              focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange focus:shadow-[0_0_16px_rgba(245,166,35,0.12)] transition-all
              ${error ? "border-red-500 focus:ring-red-500/30" : "border-white/12"}`}
          />
          {error && (
            <p className="text-red-400 text-xs mt-1.5">{error}</p>
          )}
        </div>

        {/* Quick suggestions */}
        <div>
          <p className="text-gray-500 text-xs mb-2">Quick fill (demo addresses):</p>
          <div className="flex flex-col gap-1.5">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setPickupAddress(s)}
                className="text-left text-xs text-gray-400 hover:text-brand-orange transition-colors py-1 px-2 rounded hover:bg-brand-orange/5"
              >
                📍 {s}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="btn-primary flex items-center justify-center gap-2 mt-2"
        >
          Continue
          <ChevronRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
