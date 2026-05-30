// ====== DriveLegal AI — Safety Score Calculator ======
import type { SafetyScore } from "@/types";

/**
 * Calculate composite safety score from individual scores
 */
export function calculateSafetyScore(
  complianceScore: number,
  drivingScore: number,
  awarenessScore: number
): SafetyScore {
  // Weighted composite: compliance 40%, driving 35%, awareness 25%
  const compositeScore = Math.round(
    complianceScore * 0.4 + drivingScore * 0.35 + awarenessScore * 0.25
  );

  return {
    complianceScore: clamp(complianceScore, 0, 100),
    drivingScore: clamp(drivingScore, 0, 100),
    awarenessScore: clamp(awarenessScore, 0, 100),
    compositeScore: clamp(compositeScore, 0, 100),
    grade: getGrade(compositeScore),
    trend: "stable",
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * Get letter grade from score
 */
function getGrade(score: number): SafetyScore["grade"] {
  if (score >= 95) return "A+";
  if (score >= 85) return "A";
  if (score >= 70) return "B";
  if (score >= 55) return "C";
  if (score >= 40) return "D";
  return "F";
}

/**
 * Get color for grade
 */
export function getGradeColor(grade: string): string {
  switch (grade) {
    case "A+":
    case "A":
      return "#10b981"; // emerald
    case "B":
      return "#3b82f6"; // blue
    case "C":
      return "#f59e0b"; // amber
    case "D":
      return "#ef4444"; // red
    case "F":
      return "#dc2626"; // dark red
    default:
      return "#6b7280"; // gray
  }
}

/**
 * Get score description
 */
export function getScoreDescription(score: number): string {
  if (score >= 90) return "Excellent! You're a model citizen on the road.";
  if (score >= 75) return "Good job! Keep following traffic rules.";
  if (score >= 60) return "Fair. Some areas need improvement.";
  if (score >= 40) return "Needs improvement. Review traffic rules.";
  return "Critical! Please take road safety seriously.";
}

/**
 * Calculate score impact from a violation
 */
export function getViolationImpact(severity: string): number {
  switch (severity) {
    case "critical":
      return -25;
    case "high":
      return -15;
    case "medium":
      return -10;
    case "low":
      return -5;
    default:
      return -5;
  }
}

/**
 * Calculate score improvement from quiz performance
 */
export function getQuizBonus(correctAnswers: number, totalQuestions: number): number {
  const percentage = (correctAnswers / totalQuestions) * 100;
  if (percentage >= 90) return 10;
  if (percentage >= 70) return 5;
  if (percentage >= 50) return 2;
  return 0;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Default safety score for new users
 */
export const defaultSafetyScore: SafetyScore = {
  complianceScore: 85,
  drivingScore: 78,
  awarenessScore: 45,
  compositeScore: 72,
  grade: "B",
  trend: "up",
  lastUpdated: new Date().toISOString(),
};
