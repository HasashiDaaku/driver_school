"use client";

import { motion } from "framer-motion";

interface ProgressHeaderProps {
  percentage: number;
  lessonsCompleted: number;
  totalLessons: number;
  studentName: string;
}

/**
 * ProgressHeader — Student Dashboard
 *
 * Feature 2: State-Rubric Readiness Tracker
 *
 * Displays an animated SVG ring showing overall test readiness
 * as a percentage of rubric items marked "pass".
 */
export default function ProgressHeader({
  percentage,
  lessonsCompleted,
  totalLessons,
  studentName,
}: ProgressHeaderProps) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const readinessLabel =
    percentage >= 80
      ? "Test Ready!"
      : percentage >= 50
      ? "Good Progress"
      : "Just Getting Started";

  const readinessColor =
    percentage >= 80
      ? "#22C55E"
      : percentage >= 50
      ? "#F59E0B"
      : "#FF6B2C";

  return (
    <div className="glass-card border border-white/8 p-6 relative overflow-hidden group hover:shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition-all duration-300">
      {/* Absolute top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-brand-orange/60 to-transparent group-hover:via-brand-orange transition-all duration-300" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 relative z-10">
        {/* Animated SVG ring */}
        <div className="relative flex-shrink-0">
          {/* Pulse ring animation behind SVG */}
          <div 
            className="absolute inset-[10px] rounded-full pulse-ring pointer-events-none border-2"
            style={{ borderColor: readinessColor }}
          />
          
          <svg width="130" height="130" viewBox="0 0 130 130" className="-rotate-90">
            {/* Background track */}
            <circle
              cx="65"
              cy="65"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="10"
            />
            {/* Progress arc */}
            <motion.circle
              cx="65"
              cy="65"
              r={radius}
              fill="none"
              stroke={readinessColor}
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{ filter: `drop-shadow(0 0 4px ${readinessColor}40)` }}
            />
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              className="text-2xl font-black text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {percentage}%
            </motion.span>
            <span className="text-gray-500 text-[10px] font-semibold text-center leading-tight px-1 tracking-wide">
              Readiness
            </span>
          </div>
        </div>

        {/* Text content */}
        <div className="flex-1 w-full">
          <div className="text-sm text-gray-400 mb-1">Welcome back,</div>
          <h1 className="text-white font-black text-2xl mb-1.5">{studentName}</h1>
          <div
            className="inline-flex items-center gap-1.5 text-xs font-semibold mb-5 px-3 py-1 rounded-full border shadow-sm"
            style={{
              color: readinessColor,
              backgroundColor: `${readinessColor}12`,
              borderColor: `${readinessColor}25`,
            }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: readinessColor, boxShadow: `0 0 6px ${readinessColor}` }}
            />
            {readinessLabel}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-xl bg-white/4 border border-white/5">
              <div className="text-gray-400 text-xs mb-1">Lessons Completed</div>
              <div className="text-white font-black text-lg">
                {lessonsCompleted} <span className="text-gray-500 text-sm">/ {totalLessons}</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full mt-2 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-brand-orange to-brand-orange-light rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(lessonsCompleted / totalLessons) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/4 border border-white/5 flex flex-col justify-center">
              <div className="text-gray-400 text-xs mb-1">Skills Assessed</div>
              <div className="text-white font-black text-lg">
                {percentage}% <span className="text-gray-500 text-sm">passing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
