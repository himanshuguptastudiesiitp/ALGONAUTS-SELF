import { NextResponse } from "next/server";
import { getAll } from "@/lib/admin/store";
import type { StoredViolation } from "../violations/route";
import type { StoredQuiz } from "../quiz/route";

export async function GET() {
  const violations = getAll<StoredViolation>("violations");
  const quizzes = getAll<StoredQuiz>("quiz");

  return NextResponse.json({
    violations: violations.length,
    quiz: quizzes.length,
  });
}
