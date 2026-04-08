import { Calendar, Clock, User } from "lucide-react";
import { getInstructorById } from "@/lib/data/instructors";
import { formatDate, formatTime } from "@/lib/utils";
import { StudentProgress } from "@/lib/data/studentProgress";

interface UpcomingLessonProps {
  progress: StudentProgress;
}

export default function UpcomingLesson({ progress }: UpcomingLessonProps) {
  const instructor = getInstructorById(progress.nextLessonInstructorId);

  return (
    <div className="relative glass-card border border-white/8 p-5 overflow-hidden group hover:border-brand-orange/20 transition-all duration-300">
      {/* Subtle glow background accent */}
      <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-orange/5 rounded-full blur-xl pointer-events-none group-hover:bg-brand-orange/10 transition-all duration-300" />
      <h3 className="text-white font-bold text-sm mb-4">Next Lesson</h3>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand-orange/10 flex items-center justify-center flex-shrink-0">
            <Calendar className="w-4 h-4 text-brand-orange" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">
              {formatDate(progress.nextLessonDate)}
            </p>
            <p className="text-gray-400 text-xs">Lesson date</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand-orange/10 flex items-center justify-center flex-shrink-0">
            <Clock className="w-4 h-4 text-brand-orange" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">
              {formatTime(progress.nextLessonTime)}
            </p>
            <p className="text-gray-400 text-xs">Start time</p>
          </div>
        </div>
        {instructor && (
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
              style={{ backgroundColor: instructor.avatarBg }}
            >
              {instructor.avatarInitials}
            </div>
            <div>
              <p className="text-white text-sm font-semibold">{instructor.name}</p>
              <p className="text-gray-400 text-xs">{instructor.title}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
