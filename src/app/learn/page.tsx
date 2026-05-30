"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Trophy,
  RotateCcw,
  Sparkles,
  Target,
  Flame,
  BookOpen,
} from "lucide-react";
import { quizQuestions } from "@/data/quiz-questions";

export default function LearnPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [difficulty, setDifficulty] = useState<"all" | "easy" | "medium" | "hard">("all");

  const filteredQuestions = useMemo(() => {
    if (difficulty === "all") return quizQuestions;
    return quizQuestions.filter((q) => q.difficulty === difficulty);
  }, [difficulty]);

  const currentQuestion = filteredQuestions[currentIndex];
  const totalQuestions = filteredQuestions.length;

  const handleAnswer = (answerId: string) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(answerId);
    setShowExplanation(true);
    setAnsweredCount((prev) => prev + 1);

    if (answerId === currentQuestion.correctAnswer) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex >= totalQuestions - 1) {
      setIsComplete(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setCorrectCount(0);
    setAnsweredCount(0);
    setIsComplete(false);
  };

  const scorePercentage = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  if (!currentQuestion && !isComplete) {
    return (
      <div className="text-center py-20">
        <GraduationCap className="w-12 h-12 text-surface-50/10 mx-auto mb-4" />
        <p className="text-surface-50/40">No questions available for this difficulty.</p>
        <button onClick={() => setDifficulty("all")} className="mt-4 btn-primary px-4 py-2 rounded-lg text-sm">
          Show All Questions
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-amber-400" />
          </div>
          Learn Traffic Rules
        </h1>
        <p className="text-sm text-surface-50/50 mt-1 ml-[52px]">
          Test your knowledge of Indian traffic laws
        </p>
      </motion.div>

      {/* Difficulty & Score Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-xl p-4"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {(["all", "easy", "medium", "hard"] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setDifficulty(d);
                    handleRestart();
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    difficulty === d
                      ? d === "easy"
                        ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                        : d === "medium"
                        ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                        : d === "hard"
                        ? "bg-danger-500/15 text-danger-400 border border-danger-500/30"
                        : "bg-primary-500/15 text-primary-400 border border-primary-500/30"
                      : "bg-surface-700/30 text-surface-50/50 border border-white/5"
                  }`}
                >
                  {d === "all" ? "All" : d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-emerald-400">
              <Target className="w-3.5 h-3.5" />
              {correctCount}/{answeredCount}
            </span>
            <span className="flex items-center gap-1 text-amber-400">
              <Flame className="w-3.5 h-3.5" />
              {scorePercentage}%
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-surface-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary-500 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <p className="text-[10px] text-surface-50/30 mt-1.5">
          Question {currentIndex + 1} of {totalQuestions}
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!isComplete ? (
          /* Question Card */
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="space-y-4"
          >
            <div className="glass rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  currentQuestion.difficulty === "easy"
                    ? "bg-emerald-500/15 text-emerald-400"
                    : currentQuestion.difficulty === "medium"
                    ? "bg-amber-500/15 text-amber-400"
                    : "bg-danger-500/15 text-danger-400"
                }`}>
                  {currentQuestion.difficulty.toUpperCase()}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-surface-700/50 text-surface-50/40">
                  {currentQuestion.sectionReference ?? "General"}
                </span>
              </div>
              <h2 className="font-display text-lg font-semibold leading-relaxed">
                {currentQuestion.question}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-2">
              {currentQuestion.options.map((option, i) => {
                const isSelected = selectedAnswer === option.id;
                const isCorrect = option.id === currentQuestion.correctAnswer;
                const showResult = selectedAnswer !== null;

                return (
                  <motion.button
                    key={option.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleAnswer(option.id)}
                    disabled={selectedAnswer !== null}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center gap-3 ${
                      showResult
                        ? isCorrect
                          ? "border-emerald-500/50 bg-emerald-500/10"
                          : isSelected
                          ? "border-danger-500/50 bg-danger-500/10"
                          : "border-white/5 bg-surface-700/20 opacity-50"
                        : "border-white/5 bg-surface-700/20 hover:bg-surface-700/40 hover:border-white/10"
                    }`}
                    id={`quiz-option-${i}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-sm font-bold ${
                        showResult
                          ? isCorrect
                            ? "bg-emerald-500 text-white"
                            : isSelected
                            ? "bg-danger-500 text-white"
                            : "bg-surface-700"
                          : "bg-surface-700"
                      }`}
                    >
                      {showResult ? (
                        isCorrect ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : isSelected ? (
                          <XCircle className="w-4 h-4" />
                        ) : (
                          String.fromCharCode(65 + i)
                        )
                      ) : (
                        String.fromCharCode(65 + i)
                      )}
                    </div>
                    <span className="text-sm">{option.text}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Explanation */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className={`rounded-xl p-4 ${
                    selectedAnswer === currentQuestion.correctAnswer
                      ? "bg-emerald-500/8 border border-emerald-500/15"
                      : "bg-danger-500/8 border border-danger-500/15"
                  }`}>
                    <div className="flex items-start gap-2">
                      <BookOpen className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium mb-1">
                          {selectedAnswer === currentQuestion.correctAnswer
                            ? "✅ Correct!"
                            : "❌ Incorrect"}
                        </p>
                        <p className="text-sm text-surface-50/60 leading-relaxed">
                          {currentQuestion.explanation}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleNext}
                    className="w-full mt-4 py-3 rounded-xl btn-primary text-sm font-semibold flex items-center justify-center gap-2"
                    id="next-question-btn"
                  >
                    {currentIndex >= totalQuestions - 1 ? (
                      <>
                        <Trophy className="w-4 h-4" />
                        See Results
                      </>
                    ) : (
                      <>
                        Next Question
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Results */
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="glass rounded-2xl p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 gradient-mesh opacity-20" />
              <div className="relative">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 10 }}
                >
                  <Trophy
                    className={`w-16 h-16 mx-auto mb-4 ${
                      scorePercentage >= 70
                        ? "text-amber-400"
                        : scorePercentage >= 50
                        ? "text-blue-400"
                        : "text-surface-50/30"
                    }`}
                  />
                </motion.div>
                <h2 className="font-display text-2xl font-bold mb-2">
                  {scorePercentage >= 90
                    ? "🎉 Outstanding!"
                    : scorePercentage >= 70
                    ? "👏 Great Job!"
                    : scorePercentage >= 50
                    ? "👍 Good Effort!"
                    : "📚 Keep Learning!"}
                </h2>
                <p className="text-5xl font-display font-bold gradient-text mb-2">
                  {scorePercentage}%
                </p>
                <p className="text-surface-50/50">
                  You got {correctCount} out of {answeredCount} questions correct
                </p>

                <div className="mt-6 flex items-center justify-center gap-3">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-sm text-surface-50/60">
                    +{scorePercentage >= 90 ? 10 : scorePercentage >= 70 ? 5 : 2} awareness score bonus
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleRestart}
              className="w-full py-3 rounded-xl btn-primary text-sm font-semibold flex items-center justify-center gap-2"
              id="restart-quiz-btn"
            >
              <RotateCcw className="w-4 h-4" />
              Try Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
