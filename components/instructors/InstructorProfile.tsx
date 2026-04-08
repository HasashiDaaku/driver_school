"use client";

import Link from "next/link";
import { Star, Clock, Award, BookOpen, ChevronLeft, Play } from "lucide-react";
import { Instructor } from "@/lib/data/instructors";
import StyleTag from "./StyleTag";
import { useInstructorStore } from "@/store/instructorStore";

interface InstructorProfileProps {
  instructor: Instructor;
}

export default function InstructorProfile({ instructor }: InstructorProfileProps) {
  const { setSelectedInstructor, setVideoModalOpen } = useInstructorStore();

  function handleVideoClick() {
    setSelectedInstructor(instructor);
    setVideoModalOpen(true);
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/instructors"
        className="inline-flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm mb-6"
      >
        <ChevronLeft className="w-4 h-4" /> Back to all instructors
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1 flex flex-col gap-5">
          {/* Avatar card */}
          <div className="glass-card border border-white/10 p-6 text-center">
            <div
              className="w-24 h-24 rounded-2xl flex items-center justify-center text-white font-black text-3xl mx-auto mb-4"
              style={{ backgroundColor: instructor.avatarBg }}
            >
              {instructor.avatarInitials}
            </div>
            <h1 className="text-white font-black text-xl mb-1">{instructor.name}</h1>
            <p className="text-gray-400 text-sm mb-3">{instructor.title}</p>
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(instructor.rating)
                      ? "text-brand-amber fill-brand-amber"
                      : "text-gray-600"
                  }`}
                />
              ))}
              <span className="text-white font-bold ml-1">{instructor.rating}</span>
              <span className="text-gray-400 text-sm">({instructor.reviewCount} reviews)</span>
            </div>

            <button
              onClick={handleVideoClick}
              className="w-full flex items-center justify-center gap-2 bg-brand-orange/10 border border-brand-orange/30 hover:bg-brand-orange/20 text-brand-orange rounded-xl px-4 py-3 text-sm font-semibold transition-colors mb-3"
            >
              <Play className="w-4 h-4 fill-brand-orange" />
              Watch Intro Video
            </button>

            <Link
              href={`/book?instructor=${instructor.id}`}
              className="btn-primary w-full text-center block text-sm"
            >
              Book a Lesson with {instructor.firstName}
            </Link>
          </div>

          {/* Quick stats */}
          <div className="glass-card border border-white/10 p-5">
            <h3 className="text-white font-semibold text-sm mb-4">Quick Stats</h3>
            <div className="flex flex-col gap-3">
              {[
                { icon: Clock, label: "Experience", value: `${instructor.yearsExperience} years` },
                { icon: BookOpen, label: "Lessons Taught", value: instructor.lessonsTaught.toLocaleString() },
                { icon: Award, label: "Pass Rate", value: `${instructor.passRate}%`, highlight: true },
              ].map(({ icon: Icon, label, value, highlight }) => (
                <div key={label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-400 text-sm">
                    <Icon className="w-4 h-4" />
                    {label}
                  </div>
                  <span className={`text-sm font-bold ${highlight ? "text-brand-green" : "text-white"}`}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="glass-card border border-white/10 p-5">
            <h3 className="text-white font-semibold text-sm mb-3">Availability</h3>
            <div className="flex flex-wrap gap-1.5">
              {instructor.availability.map((slot) => (
                <span
                  key={slot}
                  className="text-xs bg-white/10 text-gray-300 px-2.5 py-1 rounded-lg"
                >
                  {slot}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Bio */}
          <div className="glass-card border border-white/10 p-6">
            <h2 className="text-white font-bold text-base mb-3">About {instructor.firstName}</h2>
            <p className="text-gray-400 text-sm leading-relaxed">{instructor.bio}</p>
          </div>

          {/* Teaching style */}
          <div className="glass-card border border-white/10 p-6">
            <h2 className="text-white font-bold text-base mb-4">Teaching Style</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {instructor.tags.map((tag) => (
                <StyleTag key={tag} label={tag} size="md" />
              ))}
            </div>
          </div>

          {/* Specialties */}
          <div className="glass-card border border-white/10 p-6">
            <h2 className="text-white font-bold text-base mb-4">Specialties</h2>
            <ul className="flex flex-col gap-2">
              {instructor.specialties.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-gray-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-orange flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
