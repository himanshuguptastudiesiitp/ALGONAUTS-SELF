// ====== DriveLegal AI — Challan Calculator Engine ======
import type { ChallanInput, ChallanResult, ChallanViolation, Violation } from "@/types";
import { violations } from "@/data/traffic-laws";

function getFineAmount(stateFine: unknown, baseFine: number): number {
  if (typeof stateFine === "object" && stateFine !== null && "amount" in stateFine) {
    return (stateFine as { amount: number }).amount;
  }
  return typeof stateFine === "number" ? stateFine : baseFine;
}

/**
 * Calculate challan (fine) for given violations
 * Implements: state-specific fines, repeat offense multipliers, compound violations
 */
export function calculateChallan(input: ChallanInput): ChallanResult {
  const challanViolations: ChallanViolation[] = [];
  let totalFine = 0;
  let totalWithRepeat = 0;

  for (const violationId of input.violationIds) {
    const violation = violations.find((v) => v.id === violationId);
    if (!violation) continue;

    const stateFine = getFineAmount(violation.stateFines[input.stateCode], violation.baseFine);

    const repeatMultiplier = input.isRepeatOffense ? Math.min(input.repeatCount + 1, 3) : 1;
    const repeatFine = input.isRepeatOffense
      ? violation.repeatFine ?? stateFine * 2
      : stateFine;

    const appliedFine = input.isRepeatOffense ? repeatFine * Math.min(repeatMultiplier, 2) : stateFine;

    const challanViolation: ChallanViolation = {
      violationId: violation.id,
      violationName: violation.name,
      section: violation.section,
      baseFine: violation.baseFine,
      stateFine,
      repeatFine: violation.repeatFine,
      appliedFine,
      imprisonment: violation.imprisonment.applicable ? violation.imprisonment : null,
    };

    challanViolations.push(challanViolation);
    totalFine += stateFine;
    totalWithRepeat += appliedFine;
  }

  // Generate compliance guidance
  const complianceGuidance = generateComplianceGuidance(challanViolations);
  const appealInfo = generateAppealInfo(input.stateCode);

  return {
    violations: challanViolations,
    totalFine,
    totalWithRepeat: input.isRepeatOffense ? totalWithRepeat : totalFine,
    state: input.stateCode,
    applicableLaw: "Motor Vehicles Act, 1988 (Amended 2019)",
    complianceGuidance,
    appealInfo,
    generatedAt: new Date().toISOString(),
  };
}

/**
 * Search violations by keyword
 */
export function searchViolations(query: string): Violation[] {
  const normalizedQuery = query.toLowerCase().trim();
  if (!normalizedQuery) return violations;

  return violations.filter((v) => {
    const searchableText = [
      v.name,
      v.description,
      v.section,
      v.category,
      ...v.keywords,
    ]
      .join(" ")
      .toLowerCase();
    return searchableText.includes(normalizedQuery);
  });
}

/**
 * Get violations by category
 */
export function getViolationsByCategory(category: string): Violation[] {
  return violations.filter((v) => v.category === category);
}

/**
 * Get violation by ID
 */
export function getViolationById(id: string): Violation | undefined {
  return violations.find((v) => v.id === id);
}

/**
 * Format currency in Indian numbering system
 */
export function formatIndianCurrency(amount: number): string {
  const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
  return formatter.format(amount);
}

/**
 * Get fine comparison across states for a violation
 */
export function getStateFineComparison(violationId: string): Record<string, number> {
  const violation = violations.find((v) => v.id === violationId);
  if (!violation) return {};
  const result: Record<string, number> = { base: violation.baseFine };
  for (const [code, fine] of Object.entries(violation.stateFines)) {
    result[code] = fine ? fine.amount : violation.baseFine;
  }
  return result;
}

// Internal helpers
function generateComplianceGuidance(violations: ChallanViolation[]): string[] {
  const guidance: string[] = [];

  guidance.push("Pay the challan within 60 days to avoid additional penalties.");
  guidance.push("You can pay online at echallan.parivahan.gov.in or at the nearest RTO.");

  const hasImprisonment = violations.some((v) => v.imprisonment?.applicable);
  if (hasImprisonment) {
    guidance.push(
      "⚠️ Some violations carry imprisonment. Consult a legal professional."
    );
  }

  guidance.push(
    "Keep a copy of the payment receipt. It serves as proof of compliance."
  );
  guidance.push(
    "You have the right to appeal any challan within 30 days at the jurisdictional court."
  );

  return guidance;
}

function generateAppealInfo(stateCode: string): string {
  return `You may file an appeal before the jurisdictional magistrate court within 30 days of receiving the challan. Visit your nearest Regional Transport Office (RTO) in ${stateCode.toUpperCase()} for assistance. Online appeals can be filed at parivahan.gov.in for select states.`;
}
