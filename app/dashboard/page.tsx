"use client";

import { useDashboardStore } from "@/store/dashboardStore";
import { rubricCategories } from "@/lib/data/rubric";
import { getQuizById } from "@/lib/data/quizzes";
import ProgressHeader from "@/components/dashboard/ProgressHeader";
import RubricSection from "@/components/dashboard/RubricSection";
import PendingQuizCard from "@/components/dashboard/PendingQuizCard";
import QuizModal from "@/components/dashboard/QuizModal";
import UpcomingLesson from "@/components/dashboard/UpcomingLesson";
import type { Metadata } from "next";

export default function DashboardPage() {
  const {
    progress,
    readinessPercent,
    activeQuiz,
    setActiveQuiz,
    markQuizComplete,
  } = useDashboardStore();

  const pendingQuiz = progress.activeQuizTopic
    ? getQuizById(progress.activeQuizTopic)
    : null;

  function handleStartQuiz() {
    if (pendingQuiz) setActiveQuiz(pendingQuiz);
  }

  function handleQuizComplete(score: number) {
    if (activeQuiz) markQuizComplete(activeQuiz.id);
  }

  return (
    <div className="relative section-padding bg-brand-dark min-h-screen overflow-hidden noise-bg">
      {/* Ambient top-left corner light */}
      <div 
        className="absolute top-0 left-0 w-96 h-96 pointer-events-none"
        style={{ 
          position: "absolute",
          background: "radial-gradient(circle at top left, rgba(255,107,44,0.1), transparent 70%)", 
          filter: "blur(40px)" 
        }} 
        aria-hidden="true"
      />
      {/* Ambient bottom-right glow */}
      <div 
        className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{ 
          position: "absolute",
          background: "radial-gradient(circle at bottom right, rgba(59,130,246,0.04), transparent 70%)", 
          filter: "blur(60px)" 
        }} 
        aria-hidden="true"
      />

      <div className="container-max relative z-10">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">
            My <span className="text-gradient">Dashboard</span>
          </h1>
          <p className="text-gray-400 text-base">
            Track your progress toward test readiness.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* Progress ring */}
            <ProgressHeader
              percentage={readinessPercent}
              lessonsCompleted={progress.lessonsCompleted}
              totalLessons={progress.totalLessons}
              studentName={progress.firstName}
            />

            {/* Theory Sync — pending quiz notification */}
            {pendingQuiz && !progress.completedQuizzes.includes(pendingQuiz.id) && (
              <PendingQuizCard quiz={pendingQuiz} onStart={handleStartQuiz} />
            )}

            {/* Rubric categories */}
            <div>
              <h2 className="text-white font-bold text-base mb-3">
                Skills Assessment
              </h2>
              <div className="flex flex-col gap-3">
                {rubricCategories.map((category) => (
                  <RubricSection
                    key={category.id}
                    category={category}
                    rubricState={progress.rubricState}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            <UpcomingLesson progress={progress} />

            {/* Legend card */}
            <div className="relative glass-card border border-white/10 p-5 rounded-xl overflow-hidden shadow-md">
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent absolute top-0 left-0" />
              <h3 className="text-white font-semibold text-sm mb-3">Legend</h3>
              <div className="flex flex-col gap-2 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-brand-green" />
                  Pass — skill confirmed by instructor
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  Fail — needs improvement
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gray-500" />
                  Pending — not yet assessed
                </div>
                <div className="flex items-center gap-2 mt-1 pt-2 border-t border-white/10">
                  <span className="text-[10px] bg-red-500/20 text-red-300 border border-red-500/30 px-1.5 rounded-full font-semibold">
                    Critical
                  </span>
                  Automatic fail on road test if failed
                </div>
              </div>
            </div>

            {/* Package info */}
            <div className="relative glass-card border border-white/10 p-5 rounded-xl overflow-hidden shadow-md">
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent absolute top-0 left-0" />
              <h3 className="text-white font-semibold text-sm mb-2">Your Package</h3>
              <p className="text-brand-orange font-bold text-base">{progress.packageName}</p>
              <p className="text-gray-400 text-xs mt-1">
                {progress.lessonsCompleted} of {progress.totalLessons} lessons used
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quiz modal */}
      {activeQuiz && (
        <QuizModal
          quiz={activeQuiz}
          isOpen={true}
          onClose={() => setActiveQuiz(null)}
          onComplete={handleQuizComplete}
        />
      )}
    </div>
  );
}
