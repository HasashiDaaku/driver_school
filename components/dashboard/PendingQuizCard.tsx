"use client";

import { BookOpen, ChevronRight, Zap } from "lucide-react";
import { Quiz } from "@/lib/data/quizzes";

interface PendingQuizCardProps {
  quiz: Quiz;
  onStart: () => void;
}

/**
 * PendingQuizCard — Feature 5: Practical/Theory Sync
 *
 * Notification card shown when an instructor has flagged a topic
 * in the student's rubric as needing improvement. The TheorySyncModule
 * would push this card to the dashboard automatically.
 */
export default function PendingQuizCard({ quiz, onStart }: PendingQuizCardProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-brand-orange/30 bg-brand-orange/5">
      {/* Orange accent stripe */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-orange rounded-l-xl" />

      <div className="flex items-start gap-4 p-5 pl-6">
        <div className="w-10 h-10 rounded-xl bg-brand-orange/15 border border-brand-orange/30 flex items-center justify-center flex-shrink-0">
          <Zap className="w-5 h-5 text-brand-orange" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-brand-orange text-xs font-bold uppercase tracking-wider">
              Theory Sync
            </span>
            <span className="text-[10px] bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded-full font-semibold">
              Flagged by instructor
            </span>
          </div>
          <p className="text-white font-bold text-sm mb-1">{quiz.topic}</p>
          <p className="text-gray-400 text-xs leading-relaxed mb-3">
            {quiz.description}
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={onStart}
              className="btn-primary flex items-center gap-1.5 text-xs py-2 px-4"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Start Quiz ({quiz.questions.length} questions)
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <span className="text-gray-500 text-xs">~2 min to complete</span>
          </div>
        </div>
      </div>
    </div>
  );
}
