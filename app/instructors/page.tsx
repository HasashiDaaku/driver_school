"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Filter, X } from "lucide-react";
import { instructors, TeachingStyleTag } from "@/lib/data/instructors";
import InstructorCard from "@/components/instructors/InstructorCard";
import VideoModal from "@/components/instructors/VideoModal";
import { useInstructorStore } from "@/store/instructorStore";

const allTags: TeachingStyleTag[] = [
  "Calm & Patient",
  "Strict & Test-Focused",
  "Great for High-Anxiety Drivers",
  "Fun & Encouraging",
  "Expert Parallel Parking",
  "Highway Specialist",
  "Teen-Friendly",
  "Senior-Friendly",
];

export default function InstructorsPage() {
  const { activeFilters, toggleFilter, clearFilters, videoModalOpen, setVideoModalOpen, selectedInstructor } =
    useInstructorStore();

  const filtered =
    activeFilters.length === 0
      ? instructors
      : instructors.filter((i) =>
          activeFilters.some((f) => i.tags.includes(f))
        );

  return (
    <div className="section-padding bg-brand-dark min-h-screen">
      <div className="container-max">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Find your <span className="text-gradient">perfect instructor</span>
          </h1>
          <p className="text-gray-400 text-base max-w-xl">
            Every instructor has a unique teaching style. Filter by what matters to you.
          </p>
        </div>

        {/* Filter bar */}
        <div className="mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-gray-400 text-sm mr-2">
              <Filter className="w-4 h-4" />
              <span>Filter:</span>
            </div>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleFilter(tag)}
                className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-150 ${
                  activeFilters.includes(tag)
                    ? "bg-brand-orange border-brand-orange text-white"
                    : "bg-white/5 border-white/15 text-gray-300 hover:border-brand-orange/40 hover:text-white"
                }`}
              >
                {tag}
              </button>
            ))}
            {activeFilters.length > 0 && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors ml-1"
              >
                <X className="w-3.5 h-3.5" /> Clear
              </button>
            )}
          </div>
          <p className="mt-3 text-gray-500 text-xs">
            Showing {filtered.length} of {instructors.length} instructors
          </p>
        </div>

        {/* Grid */}
        <AnimatePresence mode="popLayout">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((instructor) => (
              <InstructorCard key={instructor.id} instructor={instructor} />
            ))}
          </div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg font-semibold mb-1">No instructors match your filters</p>
            <p className="text-sm">Try removing some filters to see more results</p>
          </div>
        )}
      </div>

      {/* Video Modal */}
      {selectedInstructor && (
        <VideoModal
          isOpen={videoModalOpen}
          onClose={() => setVideoModalOpen(false)}
          instructor={selectedInstructor}
        />
      )}
    </div>
  );
}
