import { NextRequest, NextResponse } from "next/server";
import { getAll, create } from "@/lib/admin/store";

export interface StoredQuiz {
  id: string; question: string;
  options: { id: string; text: string }[];
  correctAnswer: string; explanation: string; section: string;
  difficulty: string; category: string; updatedAt: string;
}

export async function GET() {
  return NextResponse.json(getAll<StoredQuiz>("quiz"));
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const item = create<StoredQuiz>("quiz", { ...body, updatedAt: new Date().toISOString() });
  return NextResponse.json(item, { status: 201 });
}
