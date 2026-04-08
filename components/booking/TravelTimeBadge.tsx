"use client";

import { cn } from "@/lib/utils";

interface TravelTimeBadgeProps {
  minutes: number;
  isMocked?: boolean;
  className?: string;
}

/**
 * TravelTimeBadge — Feature 1: Dynamic Travel-Time Scheduling
 *
 * Displays the calculated travel buffer applied to the booking slot grid.
 * Slots within this buffer from the previous student's lesson are greyed out.
 */
export default function TravelTimeBadge({
  minutes,
  isMocked = false,
  className,
}: TravelTimeBadgeProps) {
  if (minutes === 0) return null;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/30 rounded-xl px-4 py-2.5",
        className
      )}
    >
      <div className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
      <div>
        <p className="text-brand-orange text-xs font-semibold">
          ~{minutes} min travel buffer applied
        </p>
        <p className="text-gray-400 text-[11px] leading-tight">
          {isMocked
            ? "Mock calculation — slots before this buffer are unavailable"
            : "Based on Google Maps routing from previous student's drop-off"}
        </p>
      </div>
    </div>
  );
}
