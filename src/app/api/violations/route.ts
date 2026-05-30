import { NextRequest, NextResponse } from "next/server";
import { getAll, create } from "@/lib/admin/store";

export interface StoredViolation {
  id: string; name: string; section: string; description: string;
  baseFine: number; maxFine?: number; oldFine: number; repeatFine?: number;
  stateFines: Record<string, { amount: number; maxAmount?: number; notes?: string }>;
  imprisonment: { applicable: boolean; maxDuration?: string; repeatOffenceOnly?: boolean; notes?: string };
  vehicleTypes: string[]; category: string; severity: string;
  keywords: string[]; compoundable?: boolean; licenseSuspension?: boolean;
  vehicleImpound?: boolean; pointsDeducted?: number; communityService?: boolean;
  notes?: string; updatedAt: string;
}

export async function GET() {
  return NextResponse.json(getAll<StoredViolation>("violations"));
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const item = create<StoredViolation>("violations", {
    ...body,
    updatedAt: new Date().toISOString(),
  });
  return NextResponse.json(item, { status: 201 });
}
