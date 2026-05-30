import type { ChatMessage, Citation } from "@/types";
import { getChatResponse } from "./gemini";
import { getLegalAdvice as getLocalAdvice } from "./legal-advisor";

export interface EngineResponse {
  answer: string;
  citations: Citation[];
  source: "gemini" | "local";
}

const WELCOME_MESSAGE = `## Welcome to DriveLegal AI!

I'm your **AI Legal Advisor** powered by **Gemini 2.0 Flash** — your expert on Indian traffic laws and motor vehicle regulations.

**I can help you with:**
• **Traffic violations & fines** — Exact penalties for any offense under the Motor Vehicles Act
• **Section-by-section law** — Understand MV Act sections in plain language
• **State-specific rules** — How laws differ across Bihar, Delhi, Karnataka, Maharashtra, and more
• **Driving licenses & registration** — Procedures, requirements, renewals
• **Challan & appeals** — How to pay, dispute, or appeal a traffic challan
• **Accident procedures** — Step-by-step guide after a road accident
• **Road safety** — Practical safety tips for Indian roads

**Try asking me:**
- *"What's the fine for drunk driving in Bihar?"*
- *"Penalty for not wearing a helmet?"*
- *"Speed limits on Indian highways"*
- *"How to get a driving license?"*
- *"What to do after an accident?"*

> ⚖️ Based on the **Motor Vehicles Act, 1988 (Amended 2019)**. Cross-check critical details with a legal professional for your specific case.`;

function isSimpleQuery(text: string): boolean {
  const n = text.toLowerCase().trim();
  return /^(hi|hello|hey|namaste|namaskar|good\s*(morning|afternoon|evening)|help|what can you do|who are you|thanks|thank you|bye|goodbye)$/i.test(n);
}

export async function getAIResponse(
  query: string,
  history?: { role: string; content: string }[]
): Promise<EngineResponse> {
  if (isSimpleQuery(query)) {
    return {
      answer: WELCOME_MESSAGE,
      citations: [],
      source: "local",
    };
  }

  try {
    const geminiHistory: ChatMessage[] = (history || [])
      .filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-10)
      .map((m) => ({
        id: "hist-" + Math.random().toString(36).slice(2, 8),
        role: m.role as "user" | "assistant",
        content: m.content,
        timestamp: new Date().toISOString(),
      }));

    const response = await getChatResponse(query, geminiHistory);
    return { ...response, source: "gemini" };
  } catch {
    const localResponse = getLocalAdvice(query, history);
    return { ...localResponse, source: "local" };
  }
}
