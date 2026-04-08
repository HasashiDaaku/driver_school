"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronRight, ChevronLeft } from "lucide-react";
import { instructors } from "@/lib/data/instructors";
import { useBookingStore } from "@/store/bookingStore";
import StyleTag from "@/components/instructors/StyleTag";

interface StepInstructorSelectProps {
  onNext: () => void;
  onBack: () => void;
}

/**
 * StepInstructorSelect — Booking Wizard Step 2
 *
 * Presents condensed instructor cards for selection.
 * Pre-selects instructor from URL param ?instructor=id if present.
 */
export default function StepInstructorSelect({ onNext, onBack }: StepInstructorSelectProps) {
  const { selectedInstructorId, setSelectedInstructor } = useBookingStore();

  function handleSelect(id: string) {
    setSelectedInstructor(id);
  }

  function handleNext() {
    if (!selectedInstructorId) return;
    onNext();
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-white font-bold text-xl mb-1">Choose your instructor</h2>
        <p className="text-gray-400 text-sm">
          Select the instructor you'd like to book with. Each has a unique teaching style.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-6">
        {instructors.map((instructor) => {
          const isSelected = selectedInstructorId === instructor.id;
          return (
            <motion.button
              key={instructor.id}
              onClick={() => handleSelect(instructor.id)}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "border-brand-orange bg-brand-orange/[0.08] shadow-[0_8px_24px_rgba(245,166,35,0.08)]"
                  : "border-white/8 bg-brand-slate/20 hover:border-white/20 hover:bg-brand-slate/30"
              }`}
            >
              <div className="flex items-start gap-3 mb-3">
                {/* Selection indicator */}
                <div
                  className={`mt-0.5 w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                    isSelected ? "border-brand-orange bg-brand-orange" : "border-gray-500"
                  }`}
                >
                  {isSelected && (
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </div>

                {/* Avatar */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ backgroundColor: instructor.avatarBg }}
                >
                  {instructor.avatarInitials}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm truncate">{instructor.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="w-3 h-3 text-brand-amber fill-brand-amber" />
                    <span className="text-brand-amber text-xs font-semibold">{instructor.rating}</span>
                    <span className="text-brand-green text-xs ml-1">· {instructor.passRate}% pass</span>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mt-1">
                {instructor.tags.slice(0, 2).map((tag) => (
                  <StyleTag key={tag} label={tag} size="sm" />
                ))}
              </div>
            </motion.button>
          );
        })}
      </div>


      <div className="flex gap-3">
        <button onClick={onBack} className="btn-ghost flex items-center gap-1.5">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedInstructorId}
          className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
