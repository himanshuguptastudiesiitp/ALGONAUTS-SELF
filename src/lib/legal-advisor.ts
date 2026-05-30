import knowledgeBase, { type KnowledgeEntry } from "./legal-knowledge";
import type { Citation } from "@/types";
import {
  parseQuery,
  buildContext,
  type ParsedQuery,
  type ConversationContext,
  type ExtractedEntities,
  tokenize,
  normalizeText,
  levenshteinDistance,
} from "./nlp-utils";

// ─── Scoring Engine ────────────────────────────────────────────

function getWordFrequency(words: string[]): Map<string, number> {
  const freq = new Map<string, number>();
  for (const w of words) {
    freq.set(w, (freq.get(w) || 0) + 1);
  }
  return freq;
}

function cosineSimilarity(
  queryTokens: string[],
  entryTokens: string[]
): number {
  const qFreq = getWordFrequency(queryTokens);
  const eFreq = getWordFrequency(entryTokens);
  const allWords = new Set([...qFreq.keys(), ...eFreq.keys()]);
  let dotProduct = 0, qMag = 0, eMag = 0;

  for (const word of allWords) {
    const qv = qFreq.get(word) || 0;
    const ev = eFreq.get(word) || 0;
    dotProduct += qv * ev;
    qMag += qv * qv;
    eMag += ev * ev;
  }

  return (qMag === 0 || eMag === 0) ? 0 : dotProduct / (Math.sqrt(qMag) * Math.sqrt(eMag));
}

function sectionScore(parsed: ParsedQuery, entry: KnowledgeEntry): number {
  if (!parsed.entities.section) return 0;
  const sec = parsed.entities.section;
  return entry.sections.some((s) => {
    const sLower = s.toLowerCase();
    return sLower === sec || sLower.endsWith(sec) || sec.endsWith(sLower);
  }) ? 60 : 0;
}

function entityRelevanceScore(
  parsed: ParsedQuery,
  entry: KnowledgeEntry
): {
  total: number;
  violationMatched: boolean;
  stateMatched: boolean;
} {
  const { entities } = parsed;
  const entryText = (entry.answer + " " + entry.keywords.join(" ")).toLowerCase();
  let total = 0;
  let violationMatched = false;
  let stateMatched = false;

  // Violation match using synonym expansion
  if (entities.violation) {
    const violationKeywords = entities.violation.toLowerCase().split(/\s+/);
    for (const kw of violationKeywords) {
      if (entryText.includes(kw)) {
        total += 15;
        violationMatched = true;
      }
    }
  }

  // State match
  if (entities.state) {
    const stateLower = entities.state.toLowerCase();
    if (entryText.includes(stateLower)) {
      total += 20;
      stateMatched = true;
    }
  }

  // Vehicle type match
  if (entities.vehicleType) {
    const vtLower = entities.vehicleType.toLowerCase();
    if (entryText.includes(vtLower)) {
      total += 10;
    }
  }

  return { total, violationMatched, stateMatched };
}

function ngramScore(parsed: ParsedQuery, entry: KnowledgeEntry): number {
  const query = parsed.normalized;
  let score = 0;

  for (const kw of entry.keywords) {
    const kwLower = kw.toLowerCase();
    if (query.includes(kwLower)) {
      score += kwLower.split(/\s+/).length * 8;
    }
  }

  return score;
}

function fuzzyKeywordScore(parsed: ParsedQuery, entry: KnowledgeEntry): number {
  let score = 0;
  for (const qt of parsed.tokens) {
    for (const kw of entry.keywords) {
      const kwLower = kw.toLowerCase();
      if (kwLower.includes(qt) || qt.includes(kwLower)) {
        score += 3;
      } else if (levenshteinDistance(qt, kwLower) <= Math.max(1, Math.floor(kwLower.length / 3))) {
        score += 2;
      }
    }
  }
  return score;
}

// ─── Response Generator ─────────────────────────────────────────

function extractRelevantSection(
  answer: string,
  entities: ExtractedEntities,
  context: ConversationContext | null
): string | null {
  if (!entities.state && !context?.lastState) return null;
  const state = entities.state || context?.lastState;
  if (!state) return null;

  const lines = answer.split("\n");
  let inStateSection = false;
  const stateLines: string[] = [];

  for (const line of lines) {
    if (/^###?\s+State/i.test(line) || /^\*\*State/i.test(line)) {
      inStateSection = true;
      stateLines.push(line);
      continue;
    }
    if (inStateSection) {
      if (/^###?\s+/.test(line) && !/^###?\s+State/i.test(line)) {
        break;
      }
      stateLines.push(line);
    }
  }

  if (stateLines.length > 1) {
    const stateSpecific = stateLines.filter((l) =>
      l.toLowerCase().includes(state.toLowerCase())
    );
    if (stateSpecific.length > 0) {
      return stateSpecific.join("\n");
    }
    return stateLines.join("\n");
  }

  const stateLines2: string[] = [];
  let recording = false;
  for (const line of lines) {
    if (line.toLowerCase().includes(`**${state.charAt(0).toUpperCase() + state.slice(1)}**`) ||
        line.toLowerCase().includes(state.toLowerCase())) {
      recording = true;
    }
    if (recording) {
      stateLines2.push(line);
      if (/^$/.test(line) && stateLines2.length > 3) break;
    }
  }

  return stateLines2.length > 0 ? stateLines2.join("\n") : null;
}

function extractFineInfo(answer: string): string | null {
  const fineLines: string[] = [];
  const lines = answer.split("\n");
  let inFineSection = false;

  for (const line of lines) {
    const lower = line.toLowerCase();
    if (lower.includes("fine:") || lower.includes("penalt") || lower.includes("penalty:")) {
      inFineSection = true;
      fineLines.push(line);
      continue;
    }
    if (inFineSection) {
      if (/^##/.test(line)) break;
      if (lower.includes("imprisonment") || lower.includes("jail") || lower.includes("license")) {
        fineLines.push(line);
        continue;
      }
      if (/^$/.test(line) && fineLines.length > 3) break;
      fineLines.push(line);
    }
  }

  return fineLines.length > 0 ? fineLines.join("\n") : null;
}

function extractImprisonmentInfo(answer: string): string | null {
  const lines = answer.split("\n");
  return lines.filter((l) => l.toLowerCase().includes("imprisonment") || l.toLowerCase().includes("jail")).join("\n") || null;
}

function buildDynamicResponse(
  entry: KnowledgeEntry,
  parsed: ParsedQuery,
  context: ConversationContext | null
): string {
  const { entities } = parsed;
  const answer = entry.answer;
  let response = "";

  if (entry.id === "general-intro") {
    return answer;
  }

  // Fine-specific query
  if (entities.intent === "fine") {
    const fineInfo = extractFineInfo(answer);
    if (fineInfo) {
      response = `## ${entry.title}\n\n${fineInfo}`;
    } else {
      response = answer;
    }
  }
  // Imprisonment-specific query
  else if (entities.intent === "imprisonment") {
    const jailInfo = extractImprisonmentInfo(answer);
    if (jailInfo) {
      response = `## ${entry.title}\n\n**Imprisonment Details:**\n${jailInfo}`;
    } else {
      response = answer;
    }
  }
  // State-specific query
  else if (entities.intent === "state_variation" || entities.state) {
    const stateSection = extractRelevantSection(answer, entities, context);
    if (stateSection) {
      const stateName = entities.state || context?.lastState || "";
      response = `## ${entry.title}\n\n**Rules for ${stateName.charAt(0).toUpperCase() + stateName.slice(1)}:**\n\n${stateSection}\n\n---\n\n💡 **Full details for reference:**\n${answer}`;
    } else {
      response = answer;
    }
  }
  // Procedure query
  else if (entities.intent === "procedure") {
    const lines = answer.split("\n");
    const procLines = lines.filter((l) => /^\d+\.|^\*|\*\*|^[A-Z]/.test(l) || /step|procedure|process|how/i.test(l));
    if (procLines.length > 3) {
      response = `## ${entry.title}\n\n${procLines.join("\n")}`;
    } else {
      response = answer;
    }
  }
  // Comparison
  else if (entities.intent === "comparison" && !entities.violation) {
    response = answer + `\n\n---\n\n💡 **Tip:** If you want to compare two specific violations, try asking like:\n- *"What's the difference between drunk driving and rash driving?"*\n- *"Which has stricter penalty — no insurance or no license?"*`;
  }
  // First offense vs repeat
  else if (entities.offenseNumber === "first") {
    const lines = answer.split("\n");
    const firstLines = lines.filter((l) => !l.toLowerCase().includes("repeat"));
    response = `## ${entry.title}\n\n**First Offense Details:**\n${firstLines.join("\n")}`;
  }
  else if (entities.offenseNumber === "repeat") {
    const lines = answer.split("\n");
    const repeatStart = lines.findIndex((l) => l.toLowerCase().includes("repeat offense"));
    if (repeatStart >= 0) {
      response = `## ${entry.title}\n\n**Repeat Offense Details:**\n${lines.slice(repeatStart).join("\n")}`;
    } else {
      response = answer;
    }
  }
  else {
    response = answer;
  }

  // Add state context from previous conversation if available
  if (entities.state && !response.toLowerCase().includes(entities.state.toLowerCase())) {
    const stateSection = extractRelevantSection(answer, entities, context);
    if (stateSection) {
      response += `\n\n---\n\n**State-Specific Info for ${entities.state.charAt(0).toUpperCase() + entities.state.slice(1)}:**\n${stateSection}`;
    }
  }

  return response;
}

function buildFollowUpResponse(
  query: string,
  context: ConversationContext
): { answer: string; entry: KnowledgeEntry } | null {
  const nq = normalizeText(query);

  // "what about X" → implies same violation, different parameter
  if (/\bwhat about\b/.test(nq) || /\bhow about\b/.test(nq) || /\bin\s+\w+\s*$/.test(nq)) {
    const stateMatch = nq.match(/\bin\s+(\w+(?:\s+\w+)?)\s*$/);
    if (stateMatch && context.lastViolation) {
      const state = stateMatch[1];
      const entry = knowledgeBase.find((e) =>
        e.keywords.some((k) => k.toLowerCase().includes(context.lastViolation!))
      );
      if (entry) {
        const fakeParsed = parseQuery(`${context.lastViolation} in ${state}`);
        return {
          answer: buildDynamicResponse(entry, fakeParsed, context),
          entry,
        };
      }
    }
  }

  // "and [violation]?" — additional query
  for (const entry of knowledgeBase) {
    for (const kw of entry.keywords) {
      if (nq.includes(kw.toLowerCase())) {
        const fakeParsed = parseQuery(nq);
        return {
          answer: buildDynamicResponse(entry, fakeParsed, context),
          entry,
        };
      }
    }
  }

  return null;
}

// ─── Main Pipeline ──────────────────────────────────────────────

function findBestEntry(parsed: ParsedQuery, context: ConversationContext | null): {
  entry: KnowledgeEntry;
  score: number;
  violationMatched: boolean;
  stateMatched: boolean;
} {
  const { tokens, entities } = parsed;

  if (tokens.length === 0) {
    const intro = knowledgeBase.find((e) => e.id === "general-intro")!;
    return { entry: intro, score: 1, violationMatched: false, stateMatched: false };
  }

  let bestScore = -Infinity;
  let bestEntry = knowledgeBase.find((e) => e.id === "general-intro")!;
  let bestViolationMatched = false;
  let bestStateMatched = false;

  for (const entry of knowledgeBase) {
    const entryTokens = tokenize(entry.keywords.join(" "));
    let score = 0;

    // Section number match (highest priority)
    score += sectionScore(parsed, entry);

    // Entity relevance
    const entityScore = entityRelevanceScore(parsed, entry);
    score += entityScore.total;

    // Cosine similarity
    score += cosineSimilarity(tokens, entryTokens) * 20;

    // N-gram match
    score += ngramScore(parsed, entry);

    // Fuzzy keyword match (typo tolerance)
    score += fuzzyKeywordScore(parsed, entry);

    // Context boost — prefer the violation from previous turn
    if (context?.lastViolation && entityScore.violationMatched) {
      score += 5;
    }

    // Penalty for general-intro when specific entities were found
    if (entry.id === "general-intro" && (entities.violation || entities.section)) {
      score -= 20;
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
      bestViolationMatched = entityScore.violationMatched;
      bestStateMatched = entityScore.stateMatched;
    }
  }

  return {
    entry: bestEntry,
    score: bestScore,
    violationMatched: bestViolationMatched,
    stateMatched: bestStateMatched,
  };
}

// ─── Public API ─────────────────────────────────────────────────

export interface AdvisorResponse {
  answer: string;
  citations: Citation[];
  isSpecific: boolean;
}

const SHORT_FALLBACK = `I don't have specific information on that topic yet. I specialize in **Indian traffic laws** under the Motor Vehicles Act.

Here are some things I can help with:

• **Traffic violation penalties** — Drunk driving, helmet, overspeeding, etc.
• **License & registration** — How to get or renew them
• **State-specific rules** — How laws vary across India
• **Accident procedures** — What to do after a crash
• **Challan help** — How to pay or dispute a challan

**Try rephrasing your question** with specific terms like the violation name or section number.`;

let conversationContext: ConversationContext | null = null;

export function getLegalAdvice(
  query: string,
  history?: { role: string; content: string }[]
): AdvisorResponse {
  const parsed = parseQuery(query);

  // Try follow-up detection using conversation history
  if (history && history.length > 0 && conversationContext) {
    if (!parsed.entities.violation && !parsed.entities.section && conversationContext.lastViolation) {
      const followUp = buildFollowUpResponse(query, conversationContext);
      if (followUp) {
        conversationContext = buildContext(conversationContext, parsed.entities);
        return {
          answer: followUp.answer,
          citations: followUp.entry.citations,
          isSpecific: true,
        };
      }
    }
  }

  // Find the best matching entry
  const { entry, score, violationMatched, stateMatched } = findBestEntry(parsed, conversationContext);

  // Update context
  conversationContext = buildContext(conversationContext, parsed.entities);

  // Build response
  const isSpecific = score > 5 || violationMatched || stateMatched || !!parsed.entities.section;
  let answer: string;

  if (!isSpecific && entry.id === "general-intro") {
    answer = SHORT_FALLBACK;
  } else if (!isSpecific) {
    answer = `I found some information related to your question. Here's what I know:\n\n${entry.answer}\n\n---\n\n💡 **Not what you were looking for?** Try mentioning the specific violation name, section number, or your state.\n\n*Example:* *"What is the fine for drunk driving in Bihar?"*`;
  } else {
    answer = buildDynamicResponse(entry, parsed, conversationContext);
  }

  return { answer, citations: entry.citations, isSpecific };
}

/**
 * Reset conversation context (useful for new chat sessions)
 */
export function resetContext(): void {
  conversationContext = null;
}
