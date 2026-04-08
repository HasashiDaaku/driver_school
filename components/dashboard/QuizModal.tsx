"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, XCircle, ChevronRight, Trophy } from "lucide-react";
import { Quiz } from "@/lib/data/quizzes";

interface QuizModalProps {
  quiz: Quiz;
  isOpen: boolean;
  onClose: () => void;
  onComplete: (score: number) => void;
}

/**
 * QuizModal — Feature 5: Practical/Theory Sync
 *
 * 5-question quiz modal with:
 *   - One question at a time view
 *   - Immediate answer feedback with explanation
 *   - Progress bar
 *   - Score summary screen
 */
export default function QuizModal({ quiz, isOpen, onClose, onComplete }: QuizModalProps) {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showResult, setShowResult] = useState(false);

  const currentQ = quiz.questions[questionIdx];
  const isAnswered = selected !== null;
  const isLast = questionIdx === quiz.questions.length - 1;
  const score = answers.filter(Boolean).length;

  function handleSelect(idx: number) {
    if (isAnswered) return;
    setSelected(idx);
  }

  function handleNext() {
    if (selected === null) return;
    const correct = selected === currentQ.correct;
    const newAnswers = [...answers, correct];
    setAnswers(newAnswers);

    if (isLast) {
      setShowResult(true);
    } else {
      setQuestionIdx((q) => q + 1);
      setSelected(null);
    }
  }

  function handleComplete() {
    onComplete(score);
    // Reset state
    setQuestionIdx(0);
    setSelected(null);
    setAnswers([]);
    setShowResult(false);
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 28, stiffness: 380 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glass-card border border-white/20 w-full max-w-lg max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-start justify-between p-5 pb-3">
                <div>
                  <div className="text-brand-orange text-xs font-bold uppercase tracking-wider mb-1">
                    Theory Sync Quiz
                  </div>
                  <h3 className="text-white font-bold text-base">{quiz.topic}</h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {!showResult ? (
                <>
                  {/* Progress bar */}
                  <div className="px-5 pb-4">
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5">
                      <span>Question {questionIdx + 1} of {quiz.questions.length}</span>
                      <span>{answers.filter(Boolean).length} correct so far</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-brand-orange rounded-full"
                        animate={{ width: `${((questionIdx) / quiz.questions.length) * 100}%` }}
                        transition={{ duration: 0.4 }}
                      />
                    </div>
                  </div>

                  {/* Question */}
                  <div className="px-5 pb-4">
                    <p className="text-white font-semibold text-sm leading-relaxed mb-5">
                      {currentQ.q}
                    </p>

                    <div className="flex flex-col gap-2.5">
                      {currentQ.options.map((option, idx) => {
                        const isCorrect = idx === currentQ.correct;
                        const isChosen = selected === idx;
                        const isWrong = isAnswered && isChosen && !isCorrect;
                        const showCorrect = isAnswered && isCorrect;

                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelect(idx)}
                            disabled={isAnswered}
                            className={`text-left p-3.5 rounded-xl border text-sm transition-all duration-200 relative ${
                              showCorrect
                                ? "border-brand-green bg-brand-green/10 text-brand-green"
                                : isWrong
                                ? "border-red-400 bg-red-400/10 text-red-300"
                                : isChosen
                                ? "border-brand-orange bg-brand-orange/10 text-white"
                                : "border-white/15 text-gray-300 hover:border-white/25 hover:text-white"
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                                showCorrect ? "border-brand-green" : isWrong ? "border-red-400" : "border-current opacity-50"
                              }`}>
                                {showCorrect && <CheckCircle className="w-3.5 h-3.5" />}
                                {isWrong && <XCircle className="w-3.5 h-3.5" />}
                              </div>
                              {option}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    {isAnswered && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 bg-brand-slate/60 border border-white/10 rounded-xl p-4"
                      >
                        <p className="text-xs font-semibold text-gray-300 mb-1">Explanation:</p>
                        <p className="text-gray-400 text-xs leading-relaxed">{currentQ.explanation}</p>
                      </motion.div>
                    )}
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      onClick={handleNext}
                      disabled={!isAnswered}
                      className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {isLast ? "See Results" : "Next Question"}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                /* Results screen */
                <div className="p-5 text-center">
                  <div className="w-16 h-16 rounded-full bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center mx-auto mb-4">
                    <Trophy className={`w-7 h-7 ${score >= 4 ? "text-brand-amber" : "text-brand-orange"}`} />
                  </div>
                  <h3 className="text-white font-black text-2xl mb-1">
                    {score} / {quiz.questions.length}
                  </h3>
                  <p className="text-gray-400 text-sm mb-1">
                    {score >= 4 ? "Excellent work! 🎉" : score >= 3 ? "Good effort! Keep reviewing." : "Keep practicing — you'll get there!"}
                  </p>
                  <p className="text-gray-500 text-xs mb-6">
                    Quiz completed. This topic has been marked as reviewed.
                  </p>
                  <button onClick={handleComplete} className="btn-primary w-full">
                    Done
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
