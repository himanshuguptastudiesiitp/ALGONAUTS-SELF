import { NextResponse } from "next/server";
import { seed } from "@/lib/admin/store";
import { trafficViolations } from "@/data/traffic-laws";
import { quizQuestions } from "@/data/quiz-questions";
import { goodSamaritanData } from "@/data/good-samaritan";

interface StoredViolation {
  id: string; name: string; section: string; description: string;
  baseFine: number; maxFine?: number; oldFine: number; repeatFine?: number;
  stateFines: Record<string, { amount: number; maxAmount?: number; notes?: string }>;
  imprisonment: { applicable: boolean; maxDuration?: string; repeatOffenceOnly?: boolean; notes?: string };
  vehicleTypes: string[]; category: string; severity: string;
  keywords: string[]; compoundable?: boolean; licenseSuspension?: boolean;
  vehicleImpound?: boolean; pointsDeducted?: number; communityService?: boolean;
  notes?: string; updatedAt: string;
}

interface StoredQuiz {
  id: string; question: string; options: { id: string; text: string }[];
  correctAnswer: string; explanation: string; section: string;
  difficulty: string; category: string; updatedAt: string;
}

export async function POST() {
  const violations: StoredViolation[] = trafficViolations.map((v) => ({
    id: v.id, name: v.name, section: v.section, description: v.description,
    baseFine: v.baseFine, maxFine: v.maxFine, oldFine: v.oldFine, repeatFine: v.repeatFine,
    stateFines: v.stateFines as Record<string, { amount: number; maxAmount?: number; notes?: string }>,
    imprisonment: v.imprisonment, vehicleTypes: v.vehicleTypes,
    category: v.category, severity: v.severity, keywords: v.keywords,
    compoundable: true, licenseSuspension: v.licenseSuspension,
    vehicleImpound: v.vehicleImpound, pointsDeducted: v.pointsDeducted,
    communityService: v.communityService, notes: v.notes,
    updatedAt: new Date().toISOString(),
  }));

  const quizzes: StoredQuiz[] = quizQuestions.map((q) => ({
    id: q.id, question: q.question, options: q.options,
    correctAnswer: q.correctAnswer, explanation: q.explanation,
    section: q.sectionReference || "", difficulty: q.difficulty, category: q.category,
    updatedAt: new Date().toISOString(),
  }));

  const knowledge = [
    {
      id: "general-intro", title: "Welcome to DriveLegal AI",
      keywords: ["help", "hello", "hi", "what can you do"],
      answer: goodSamaritanData.overview.introduction,
      sections: [], citations: [],
      updatedAt: new Date().toISOString(),
    },
  ];

  seed("violations", violations);
  seed("quiz", quizzes);
  seed("knowledge", knowledge);

  return NextResponse.json({
    seeded: { violations: violations.length, quiz: quizzes.length, knowledge: knowledge.length },
  });
}
