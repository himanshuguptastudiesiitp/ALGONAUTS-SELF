// ====== DriveLegal AI — TypeScript Type Definitions ======

// Violation & Law Types
export interface StateFine {
  amount: number;
  maxAmount?: number;
  notes?: string;
}

export interface AppealProcess {
  authority: string;
  timeLimit: string;
  documentsRequired: string[];
  procedure: string;
}

export interface Imprisonment {
  applicable: boolean;
  maxDuration?: string;
  repeatOffenceOnly?: boolean;
  notes?: string;
}

export interface Violation {
  id: string;
  name: string;
  nameHi?: string;
  section: string;
  description: string;
  descriptionSimple?: string;
  baseFine: number;
  maxFine?: number;
  oldFine: number;
  repeatFine?: number;
  category: ViolationCategory;
  severity: Severity;
  imprisonment: Imprisonment;
  stateFines: Partial<Record<StateCode, StateFine>>;
  vehicleTypes: VehicleType[];
  appealProcess: AppealProcess;
  keywords: string[];
  pointsDeducted?: number;
  vehicleImpound?: boolean;
  licenseSuspension?: boolean;
  communityService?: boolean;
  notes?: string;
  compoundable?: boolean;
}

export type ViolationCategory =
  | "licensing"
  | "safety"
  | "driving-behaviour"
  | "vehicle-compliance"
  | "documentation"
  | "passenger-safety"
  | "environmental"
  | "juvenile";

export type VehicleType =
  | "two-wheeler"
  | "three-wheeler"
  | "car"
  | "taxi"
  | "bus"
  | "truck"
  | "commercial"
  | "all";

export type Severity = "low" | "medium" | "high" | "critical";

export type StateCode =
  | "DL"
  | "MH"
  | "KA"
  | "TN"
  | "BR"
  | "UP"
  | "GJ";

// State & Geo Types
export interface StateInfo {
  code: string;
  name: string;
  nameHi: string;
  capital: string;
  rtaName: string;
  helpline: string;
  emergencyNo: string;
  centerLat: number;
  centerLng: number;
  districts: District[];
}

export interface District {
  name: string;
  nameHi: string;
  lat: number;
  lng: number;
  rtOffice: string;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  state: string | null;
  district: string | null;
  accuracy: number;
}

// Challan Types
export interface ChallanInput {
  vehicleType: string;
  violationIds: string[];
  stateCode: StateCode;
  isRepeatOffense: boolean;
  repeatCount: number;
}

export interface ChallanResult {
  violations: ChallanViolation[];
  totalFine: number;
  totalWithRepeat: number;
  state: string;
  applicableLaw: string;
  complianceGuidance: string[];
  appealInfo: string;
  generatedAt: string;
}

export interface ChallanViolation {
  violationId: string;
  violationName: string;
  section: string;
  baseFine: number;
  stateFine: number;
  repeatFine: number | undefined;
  appliedFine: number;
  imprisonment: Imprisonment | null;
}

// Safety Score Types
export interface SafetyScore {
  complianceScore: number;
  drivingScore: number;
  awarenessScore: number;
  compositeScore: number;
  grade: "A+" | "A" | "B" | "C" | "D" | "F";
  trend: "up" | "down" | "stable";
  lastUpdated: string;
}

// Chat Types
export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  citations?: Citation[];
  timestamp: string;
}

export interface Citation {
  section: string;
  title: string;
  source: string;
}

// Quiz Types
export interface QuizQuestion {
  id: string;
  question: string;
  questionHi: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  section: string;
  difficulty: "easy" | "medium" | "hard";
  category: ViolationCategory;
}

// Emergency / SOS Types
export interface EmergencyContact {
  name: string;
  number: string;
  type: "police" | "ambulance" | "fire" | "helpline" | "hospital";
  icon: string;
}

export interface AccidentStep {
  step: number;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  icon: string;
}

// Dashboard Stats Types
export interface RoadSafetyStat {
  label: string;
  value: number;
  unit: string;
  change: number;
  changeType: "increase" | "decrease";
  icon: string;
}

export interface TrendData {
  year: number;
  accidents: number;
  fatalities: number;
  injuries: number;
}

// User Types
export interface UserProfile {
  id: string;
  name: string;
  state: string;
  district: string;
  language: string;
  vehicles: Vehicle[];
  safetyScore: SafetyScore;
  challans: SavedChallan[];
}

export interface Vehicle {
  id: string;
  registrationNo: string;
  type: VehicleType;
  make: string;
  model: string;
  year: number;
}

export interface SavedChallan {
  id: string;
  challanResult: ChallanResult;
  status: "pending" | "paid" | "appealed" | "dismissed";
  createdAt: string;
  paidAt: string | null;
}

// Translation Types
export interface TranslationStrings {
  nav: Record<string, string>;
  dashboard: Record<string, string>;
  challan: Record<string, string>;
  laws: Record<string, string>;
  chat: Record<string, string>;
  sos: Record<string, string>;
  learn: Record<string, string>;
  vault: Record<string, string>;
  common: Record<string, string>;
}
