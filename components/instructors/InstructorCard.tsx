"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Play, Clock, Award } from "lucide-react";
import { Instructor } from "@/lib/data/instructors";
import StyleTag from "./StyleTag";
import { useInstructorStore } from "@/store/instructorStore";

interface InstructorCardProps {
  instructor: Instructor;
}

export default function InstructorCard({ instructor }: InstructorCardProps) {
  const { setSelectedInstructor, setVideoModalOpen } = useInstructorStore();

  function handleVideoClick(e: React.MouseEvent) {
    e.preventDefault();
    setSelectedInstructor(instructor);
    setVideoModalOpen(true);
  }

  // Pass rate gets a color depending on value
  const passRateColor =
    instructor.passRate >= 95
      ? "text-brand-green"
      : instructor.passRate >= 90
      ? "text-brand-amber"
      : "text-gray-400";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <div
        className="relative rounded-2xl border border-white/8 overflow-hidden transition-all duration-300
          hover:border-brand-orange/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,107,44,0.1)] hover:-translate-y-1.5"
        style={{ background: "rgba(30,36,54,0.85)", backdropFilter: "blur(16px)" }}
      >
        {/* Top orange accent strip */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-brand-orange/60 to-transparent group-hover:via-brand-orange transition-all duration-300" />

        {/* Card header */}
        <div className="relative p-5 pb-0">
          <div className="flex items-start gap-4">
            {/* Avatar with ring */}
            <div className="relative flex-shrink-0">
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-black text-xl
                  border-2 border-white/15 group-hover:border-brand-orange/50 transition-all duration-300
                  shadow-lg"
                style={{ backgroundColor: instructor.avatarBg }}
              >
                {instructor.avatarInitials}
              </div>
              {/* Video play button overlay */}
              <button
                onClick={handleVideoClick}
                className="absolute -bottom-1.5 -right-1.5 w-7 h-7 bg-brand-orange rounded-full flex items-center justify-center
                  hover:bg-brand-orange-light transition-all duration-200
                  shadow-[0_2px_10px_rgba(255,107,44,0.5)]"
                aria-label={`Play ${instructor.firstName}'s intro video`}
              >
                <Play className="w-3 h-3 text-white fill-white" />
              </button>
            </div>

            {/* Name + rating */}
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-bold text-base truncate">
                {instructor.name}
              </h3>
              <p className="text-gray-400 text-xs mb-2 truncate leading-relaxed">
                {instructor.title}
              </p>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(instructor.rating)
                        ? "text-brand-amber fill-brand-amber"
                        : "text-gray-600"
                    }`}
                  />
                ))}
                <span className="text-white text-xs font-semibold ml-1">
                  {instructor.rating}
                </span>
                <span className="text-gray-500 text-xs">
                  ({instructor.reviewCount})
                </span>
              </div>
            </div>
          </div>

          {/* Video intro button */}
          <button
            onClick={handleVideoClick}
            className="mt-3.5 w-full flex items-center gap-2 bg-white/5 hover:bg-brand-orange/10
              border border-white/8 hover:border-brand-orange/30
              rounded-lg px-3 py-2 text-xs text-gray-400 hover:text-brand-orange
              transition-all duration-200"
          >
            <Play className="w-3 h-3 text-brand-orange" />
            <span>Watch 15-sec intro</span>
          </button>
        </div>

        {/* Tags */}
        <div className="px-5 pt-4 flex flex-wrap gap-1.5">
          {instructor.tags.map((tag) => (
            <StyleTag key={tag} label={tag} />
          ))}
        </div>

        {/* Stats + CTA */}
        <div className="p-5 pt-4">
          {/* Stats row */}
          <div className="flex items-center justify-between text-xs mb-4 pb-3.5 border-b border-white/8">
            <div className="flex items-center gap-1.5 text-gray-500">
              <Clock className="w-3.5 h-3.5" />
              <span>{instructor.yearsExperience} yrs exp.</span>
            </div>
            <div className={`flex items-center gap-1 font-semibold ${passRateColor}`}>
              <Award className="w-3.5 h-3.5" />
              <span>{instructor.passRate}% pass rate</span>
            </div>
            <span className="text-gray-500">{instructor.lessonsTaught.toLocaleString()} lessons</span>
          </div>

          {/* CTA buttons */}
          <div className="flex gap-2.5">
            <Link
              href={`/instructors/${instructor.id}`}
              className="flex-1 text-center bg-white/8 hover:bg-white/14 border border-white/10 hover:border-white/20
                text-white text-xs font-medium rounded-xl py-2.5 transition-all duration-200"
            >
              View Profile
            </Link>
            <Link
              href={`/book?instructor=${instructor.id}`}
              className="flex-1 text-center btn-primary text-xs py-2.5 rounded-xl"
            >
              Book with {instructor.firstName}
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
