// ============================================================================
// DriveLegal AI — Comprehensive Traffic Violation Database
// Motor Vehicles (Amendment) Act, 2019 + State-wise variations
// ============================================================================

// ---------------------------------------------------------------------------
// Types & Interfaces
// ---------------------------------------------------------------------------

export type VehicleType =
  | 'two-wheeler'
  | 'three-wheeler'
  | 'car'
  | 'taxi'
  | 'bus'
  | 'truck'
  | 'commercial'
  | 'all';

export type ViolationCategory =
  | 'licensing'
  | 'safety'
  | 'driving-behaviour'
  | 'vehicle-compliance'
  | 'documentation'
  | 'passenger-safety'
  | 'environmental'
  | 'juvenile';

export type Severity = 'low' | 'medium' | 'high' | 'critical';

export type StateCode =
  | 'DL'
  | 'MH'
  | 'KA'
  | 'TN'
  | 'BR'
  | 'UP'
  | 'GJ';

export interface StateFine {
  /** Fine amount in ₹ */
  amount: number;
  /** Optional upper range for variable fines */
  maxAmount?: number;
  /** Any state-specific notes */
  notes?: string;
}

export interface AppealProcess {
  /** Where to file the appeal */
  authority: string;
  /** Time limit for filing the appeal */
  timeLimit: string;
  /** Documents required */
  documentsRequired: string[];
  /** General procedure description */
  procedure: string;
}

export interface Imprisonment {
  /** Whether imprisonment is applicable */
  applicable: boolean;
  /** Maximum duration description */
  maxDuration?: string;
  /** Is this for repeat offence only? */
  repeatOffenceOnly?: boolean;
  /** Additional notes */
  notes?: string;
}

export interface TrafficViolation {
  /** Unique identifier */
  id: string;
  /** Human-readable name */
  name: string;
  /** MV Act section reference */
  section: string;
  /** Detailed description of the offence */
  description: string;
  /** Base / minimum fine under central Act (₹) */
  baseFine: number;
  /** Maximum fine under central Act (₹), if range */
  maxFine?: number;
  /** Old fine amount under 1988 Act (₹) */
  oldFine: number;
  /** Fine for repeat offence (₹), if different */
  repeatFine?: number;
  /** State-wise fine overrides */
  stateFines: Partial<Record<StateCode, StateFine>>;
  /** Imprisonment details */
  imprisonment: Imprisonment;
  /** Vehicle types this violation applies to */
  vehicleTypes: VehicleType[];
  /** Appeal information */
  appealProcess: AppealProcess;
  /** Category grouping */
  category: ViolationCategory;
  /** Severity level */
  severity: Severity;
  /** Search keywords (English) */
  keywords: string[];
  /** License points deducted (where applicable) */
  pointsDeducted?: number;
  /** Whether the vehicle can be impounded for this offence */
  vehicleImpound?: boolean;
  /** Whether the license can be suspended/cancelled */
  licenseSuspension?: boolean;
  /** Community service applicable */
  communityService?: boolean;
  /** Additional notes */
  notes?: string;
}

// ---------------------------------------------------------------------------
// Default Appeal Process (common across most violations)
// ---------------------------------------------------------------------------

const defaultAppeal: AppealProcess = {
  authority: 'District Transport Officer / Regional Transport Authority',
  timeLimit: '30 days from date of challan',
  documentsRequired: [
    'Copy of the challan / e-challan receipt',
    'Driving licence (original + photocopy)',
    'Vehicle registration certificate (RC)',
    'Insurance certificate',
    'Identity proof (Aadhaar / Voter ID)',
    'Any supporting evidence (dashcam footage, photographs)',
  ],
  procedure:
    'File a written appeal / representation before the competent authority within the prescribed time limit. Attend the hearing on the scheduled date with all documents. The authority may reduce, waive, or uphold the fine.',
};

// ---------------------------------------------------------------------------
// Violation Database (25 entries)
// ---------------------------------------------------------------------------

export const trafficViolations: TrafficViolation[] = [
  // ── 1. General Offences ──────────────────────────────────────────────
  {
    id: 'general-offence',
    name: 'General Traffic Offence',
    section: 'Section 177',
    description:
      'Any general offence under the Motor Vehicles Act for which no specific penalty has been provided elsewhere. Covers minor traffic rule infractions.',
    baseFine: 500,
    maxFine: 1500,
    oldFine: 100,
    repeatFine: 1500,
    stateFines: {
      DL: { amount: 500, maxAmount: 1500 },
      MH: { amount: 500, maxAmount: 1500 },
      KA: { amount: 500, maxAmount: 1000 },
      TN: { amount: 500, maxAmount: 1500 },
      BR: { amount: 500, maxAmount: 1000 },
      UP: { amount: 500, maxAmount: 1000 },
      GJ: { amount: 500, maxAmount: 1000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'driving-behaviour',
    severity: 'low',
    keywords: ['general', 'minor', 'offence', 'traffic rule', 'violation'],
    vehicleImpound: false,
    licenseSuspension: false,
  },

  // ── 2. Travelling Without Ticket ─────────────────────────────────────
  {
    id: 'no-ticket',
    name: 'Travelling Without Ticket',
    section: 'Section 178',
    description:
      'Travelling in a public service vehicle (bus) without a valid ticket or pass, or refusing to purchase one upon demand by the conductor.',
    baseFine: 500,
    oldFine: 200,
    stateFines: {
      DL: { amount: 500 },
      MH: { amount: 500 },
      KA: { amount: 500 },
      TN: { amount: 500 },
      BR: { amount: 500 },
      UP: { amount: 500 },
      GJ: { amount: 500 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['bus'],
    appealProcess: defaultAppeal,
    category: 'passenger-safety',
    severity: 'low',
    keywords: ['ticket', 'bus', 'fare', 'public transport', 'conductor'],
    vehicleImpound: false,
    licenseSuspension: false,
  },

  // ── 3. Disobedience of Orders ────────────────────────────────────────
  {
    id: 'disobey-orders',
    name: 'Disobedience of Orders of Authorities',
    section: 'Section 179',
    description:
      'Refusing to comply with the lawful orders or directions of a police officer, traffic controller, or authorised officer in uniform regulating traffic.',
    baseFine: 2000,
    oldFine: 500,
    stateFines: {
      DL: { amount: 2000 },
      MH: { amount: 2000 },
      KA: { amount: 2000 },
      TN: { amount: 2000 },
      BR: { amount: 2000 },
      UP: { amount: 2000 },
      GJ: { amount: 2000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'driving-behaviour',
    severity: 'medium',
    keywords: [
      'disobey',
      'police',
      'authority',
      'traffic signal',
      'officer',
      'order',
    ],
    vehicleImpound: false,
    licenseSuspension: false,
  },

  // ── 4. Unauthorised Use of Vehicles ──────────────────────────────────
  {
    id: 'unauthorised-use',
    name: 'Unauthorised Use of Vehicle',
    section: 'Section 180',
    description:
      "Allowing or causing a motor vehicle to be used without the owner's authority, or using a vehicle without the permit required for that type of usage.",
    baseFine: 5000,
    oldFine: 1000,
    stateFines: {
      DL: { amount: 5000 },
      MH: { amount: 5000 },
      KA: { amount: 5000 },
      TN: { amount: 5000 },
      BR: { amount: 5000 },
      UP: { amount: 5000 },
      GJ: { amount: 5000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 3 months',
    },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'documentation',
    severity: 'high',
    keywords: ['unauthorised', 'stolen', 'without permission', 'permit'],
    vehicleImpound: true,
    licenseSuspension: true,
  },

  // ── 5. Driving Without Licence ───────────────────────────────────────
  {
    id: 'no-licence',
    name: 'Driving Without Valid Licence',
    section: 'Section 181',
    description:
      'Driving a motor vehicle on a public road without possessing a valid driving licence issued by the competent authority, or driving with an expired licence.',
    baseFine: 5000,
    oldFine: 500,
    stateFines: {
      DL: { amount: 5000 },
      MH: { amount: 5000 },
      KA: { amount: 5000 },
      TN: { amount: 5000 },
      BR: { amount: 5000 },
      UP: { amount: 5000 },
      GJ: { amount: 5000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'licensing',
    severity: 'high',
    keywords: [
      'licence',
      'license',
      'DL',
      'expired',
      'without licence',
      'no DL',
      'unlicensed',
    ],
    vehicleImpound: true,
    licenseSuspension: true,
  },

  // ── 6. Juvenile Driving ──────────────────────────────────────────────
  {
    id: 'juvenile-driving',
    name: 'Juvenile Driving (Under-age)',
    section: 'Section 182',
    description:
      'A person under the age of 18 driving a motor vehicle. The guardian / owner of the vehicle is held responsible. The registration of the vehicle may be cancelled.',
    baseFine: 25000,
    oldFine: 1000,
    stateFines: {
      DL: { amount: 25000 },
      MH: { amount: 25000 },
      KA: { amount: 25000 },
      TN: { amount: 25000 },
      BR: { amount: 25000 },
      UP: { amount: 25000 },
      GJ: { amount: 25000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 3 years (Guardian / Owner)',
      notes:
        'The guardian/owner is deemed guilty. Juvenile is tried under the Juvenile Justice Act. The vehicle registration may be cancelled.',
    },
    vehicleTypes: ['all'],
    appealProcess: {
      ...defaultAppeal,
      authority: 'Juvenile Justice Board / District Transport Officer',
    },
    category: 'juvenile',
    severity: 'critical',
    keywords: [
      'juvenile',
      'minor',
      'underage',
      'child',
      'under 18',
      'guardian',
      'parent',
    ],
    vehicleImpound: true,
    licenseSuspension: true,
    notes:
      'Vehicle registration can be cancelled for up to 12 months. Guardian may face imprisonment up to 3 years.',
  },

  // ── 7. Overspeeding ──────────────────────────────────────────────────
  {
    id: 'overspeeding',
    name: 'Overspeeding',
    section: 'Section 183',
    description:
      'Driving a motor vehicle at a speed exceeding the prescribed speed limit for the class of vehicle and the type of road.',
    baseFine: 1000,
    maxFine: 2000,
    oldFine: 400,
    repeatFine: 2000,
    stateFines: {
      DL: { amount: 2000, notes: 'Delhi enforces higher fines for repeat offences on Ring Road / expressways' },
      MH: { amount: 1500 },
      KA: { amount: 1000 },
      TN: { amount: 1000 },
      BR: { amount: 1000 },
      UP: { amount: 1000 },
      GJ: { amount: 1000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'driving-behaviour',
    severity: 'medium',
    keywords: [
      'speed',
      'overspeeding',
      'fast',
      'speed limit',
      'highway',
      'radar',
      'speed gun',
    ],
    pointsDeducted: 3,
    vehicleImpound: false,
    licenseSuspension: true,
  },

  // ── 8. Dangerous / Rash Driving ──────────────────────────────────────
  {
    id: 'dangerous-driving',
    name: 'Dangerous / Rash Driving',
    section: 'Section 184',
    description:
      'Driving a motor vehicle in a manner that is dangerous to the public, rash or negligent driving on a public road. Includes stunts, zig-zag driving, and racing.',
    baseFine: 5000,
    oldFine: 1000,
    repeatFine: 10000,
    stateFines: {
      DL: { amount: 5000 },
      MH: { amount: 5000 },
      KA: { amount: 5000 },
      TN: { amount: 5000 },
      BR: { amount: 5000 },
      UP: { amount: 5000 },
      GJ: { amount: 5000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 1 year (first offence); Up to 2 years (repeat)',
    },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'driving-behaviour',
    severity: 'critical',
    keywords: [
      'dangerous',
      'rash',
      'negligent',
      'stunt',
      'racing',
      'zig-zag',
      'reckless',
      'wheelie',
    ],
    pointsDeducted: 4,
    vehicleImpound: true,
    licenseSuspension: true,
  },

  // ── 9. Drunk Driving (First Offence) ─────────────────────────────────
  {
    id: 'drunk-driving-first',
    name: 'Drunk Driving (First Offence)',
    section: 'Section 185',
    description:
      'Driving a motor vehicle with blood alcohol content (BAC) exceeding 30 mg per 100 ml of blood. First-time offence under this section.',
    baseFine: 10000,
    oldFine: 2000,
    stateFines: {
      DL: { amount: 10000 },
      MH: { amount: 10000 },
      KA: { amount: 10000 },
      TN: { amount: 10000 },
      BR: { amount: 10000 },
      UP: { amount: 10000 },
      GJ: { amount: 10000, notes: 'Gujarat is a dry state — additional penalties under Gujarat Prohibition Act' },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 6 months',
    },
    vehicleTypes: ['all'],
    appealProcess: {
      ...defaultAppeal,
      authority: 'Judicial Magistrate First Class / Sessions Court',
      documentsRequired: [
        ...defaultAppeal.documentsRequired,
        'Blood/breath alcohol test report',
        'Medical certificate (if applicable)',
      ],
    },
    category: 'driving-behaviour',
    severity: 'critical',
    keywords: [
      'drunk',
      'alcohol',
      'DUI',
      'DWI',
      'intoxicated',
      'breathalyser',
      'BAC',
      'liquor',
    ],
    pointsDeducted: 4,
    vehicleImpound: true,
    licenseSuspension: true,
  },

  // ── 10. Drunk Driving (Repeat Offence) ───────────────────────────────
  {
    id: 'drunk-driving-repeat',
    name: 'Drunk Driving (Repeat Offence)',
    section: 'Section 185',
    description:
      'Second or subsequent offence of driving under the influence of alcohol or drugs within 3 years of a previous conviction under Section 185.',
    baseFine: 15000,
    oldFine: 3000,
    stateFines: {
      DL: { amount: 15000 },
      MH: { amount: 15000 },
      KA: { amount: 15000 },
      TN: { amount: 15000 },
      BR: { amount: 15000 },
      UP: { amount: 15000 },
      GJ: { amount: 15000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 2 years',
      repeatOffenceOnly: true,
    },
    vehicleTypes: ['all'],
    appealProcess: {
      ...defaultAppeal,
      authority: 'Sessions Court / High Court',
    },
    category: 'driving-behaviour',
    severity: 'critical',
    keywords: [
      'drunk',
      'repeat',
      'alcohol',
      'DUI',
      'second offence',
      'habitual',
    ],
    pointsDeducted: 4,
    vehicleImpound: true,
    licenseSuspension: true,
    notes: 'Licence can be permanently cancelled for habitual offenders.',
  },

  // ── 11. Driving When Mentally / Physically Unfit ─────────────────────
  {
    id: 'unfit-driving',
    name: 'Driving When Mentally / Physically Unfit',
    section: 'Section 186',
    description:
      'Driving a motor vehicle while suffering from a disease or disability that renders the person incapable of driving safely.',
    baseFine: 1000,
    oldFine: 200,
    stateFines: {
      DL: { amount: 1000 },
      MH: { amount: 1000 },
      KA: { amount: 1000 },
      TN: { amount: 1000 },
      BR: { amount: 1000 },
      UP: { amount: 1000 },
      GJ: { amount: 1000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'safety',
    severity: 'medium',
    keywords: ['unfit', 'disabled', 'mental', 'physical', 'medical'],
    vehicleImpound: false,
    licenseSuspension: true,
  },

  // ── 12. No Helmet (Two-Wheeler) ──────────────────────────────────────
  {
    id: 'no-helmet',
    name: 'Riding Without Helmet',
    section: 'Section 188 (Rule 138)',
    description:
      'Riding a two-wheeler (motorcycle / scooter) without wearing a protective helmet of the prescribed standard (ISI-marked). Applies to both rider and pillion.',
    baseFine: 1000,
    oldFine: 100,
    repeatFine: 1000,
    stateFines: {
      DL: { amount: 1000 },
      MH: { amount: 1000 },
      KA: { amount: 500 },
      TN: { amount: 1000 },
      BR: { amount: 1000 },
      UP: { amount: 1000 },
      GJ: { amount: 500 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['two-wheeler'],
    appealProcess: defaultAppeal,
    category: 'safety',
    severity: 'medium',
    keywords: ['helmet', 'head', 'two-wheeler', 'bike', 'ISI', 'pillion'],
    pointsDeducted: 1,
    vehicleImpound: false,
    licenseSuspension: true,
    notes: 'Licence can be suspended for 3 months. Only ISI-marked helmets are accepted.',
  },

  // ── 13. No Seatbelt ──────────────────────────────────────────────────
  {
    id: 'no-seatbelt',
    name: 'Driving Without Seatbelt',
    section: 'Section 188 (Rule 138)',
    description:
      'Driving or travelling in a four-wheeled motor vehicle without wearing the seatbelt. Applies to driver and all passengers.',
    baseFine: 1000,
    oldFine: 100,
    stateFines: {
      DL: { amount: 1000 },
      MH: { amount: 1000 },
      KA: { amount: 500 },
      TN: { amount: 1000 },
      BR: { amount: 1000 },
      UP: { amount: 1000 },
      GJ: { amount: 500 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['car', 'taxi', 'bus', 'truck', 'commercial'],
    appealProcess: defaultAppeal,
    category: 'safety',
    severity: 'medium',
    keywords: ['seatbelt', 'seat belt', 'belt', 'safety', 'car'],
    pointsDeducted: 1,
    vehicleImpound: false,
    licenseSuspension: false,
  },

  // ── 14. Using Mobile Phone While Driving ─────────────────────────────
  {
    id: 'mobile-phone',
    name: 'Using Mobile Phone While Driving',
    section: 'Section 184 (read with Rule 21)',
    description:
      'Using a hand-held mobile phone, texting, or engaging with any electronic device while driving a motor vehicle on a public road.',
    baseFine: 5000,
    oldFine: 1000,
    stateFines: {
      DL: { amount: 5000 },
      MH: { amount: 5000 },
      KA: { amount: 5000 },
      TN: { amount: 5000 },
      BR: { amount: 5000 },
      UP: { amount: 5000 },
      GJ: { amount: 5000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'driving-behaviour',
    severity: 'high',
    keywords: ['mobile', 'phone', 'cell', 'texting', 'call', 'distracted'],
    pointsDeducted: 2,
    vehicleImpound: false,
    licenseSuspension: false,
  },

  // ── 15. Signal Jumping / Red Light ───────────────────────────────────
  {
    id: 'signal-jumping',
    name: 'Jumping Red Light / Traffic Signal',
    section: 'Section 177 (read with Rule 119)',
    description:
      'Crossing or proceeding past a red traffic signal, stop sign, or other mandatory traffic control device without stopping.',
    baseFine: 1000,
    maxFine: 5000,
    oldFine: 100,
    stateFines: {
      DL: { amount: 1000, maxAmount: 5000 },
      MH: { amount: 200, maxAmount: 1000 },
      KA: { amount: 500 },
      TN: { amount: 500 },
      BR: { amount: 500 },
      UP: { amount: 500 },
      GJ: { amount: 500 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'driving-behaviour',
    severity: 'medium',
    keywords: [
      'signal',
      'red light',
      'traffic light',
      'jump',
      'stop sign',
      'intersection',
    ],
    pointsDeducted: 2,
    vehicleImpound: false,
    licenseSuspension: false,
  },

  // ── 16. Wrong-Side Driving ───────────────────────────────────────────
  {
    id: 'wrong-side',
    name: 'Driving on Wrong Side of Road',
    section: 'Section 184',
    description:
      'Driving a motor vehicle on the wrong side of the road or against the direction of traffic flow, endangering other road users.',
    baseFine: 5000,
    oldFine: 500,
    repeatFine: 10000,
    stateFines: {
      DL: { amount: 5000 },
      MH: { amount: 5000 },
      KA: { amount: 5000 },
      TN: { amount: 5000 },
      BR: { amount: 5000 },
      UP: { amount: 5000 },
      GJ: { amount: 5000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 6 months',
    },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'driving-behaviour',
    severity: 'critical',
    keywords: ['wrong side', 'opposite', 'one-way', 'contra-flow'],
    pointsDeducted: 4,
    vehicleImpound: true,
    licenseSuspension: true,
  },

  // ── 17. No Insurance (First Offence) ─────────────────────────────────
  {
    id: 'no-insurance-first',
    name: 'Driving Without Insurance (First Offence)',
    section: 'Section 196',
    description:
      'Using or allowing a motor vehicle to be used on a public road without a valid third-party insurance policy as mandated under the Motor Vehicles Act.',
    baseFine: 2000,
    oldFine: 1000,
    stateFines: {
      DL: { amount: 2000 },
      MH: { amount: 2000 },
      KA: { amount: 2000 },
      TN: { amount: 2000 },
      BR: { amount: 2000 },
      UP: { amount: 2000 },
      GJ: { amount: 2000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 3 months',
    },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'documentation',
    severity: 'high',
    keywords: [
      'insurance',
      'third-party',
      'policy',
      'uninsured',
      'expired insurance',
    ],
    vehicleImpound: true,
    licenseSuspension: false,
  },

  // ── 18. No Insurance (Repeat Offence) ────────────────────────────────
  {
    id: 'no-insurance-repeat',
    name: 'Driving Without Insurance (Repeat Offence)',
    section: 'Section 196',
    description:
      'Second or subsequent offence of driving without valid insurance within 3 years of a previous conviction.',
    baseFine: 4000,
    oldFine: 2000,
    stateFines: {
      DL: { amount: 4000 },
      MH: { amount: 4000 },
      KA: { amount: 4000 },
      TN: { amount: 4000 },
      BR: { amount: 4000 },
      UP: { amount: 4000 },
      GJ: { amount: 4000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 3 months',
    },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'documentation',
    severity: 'high',
    keywords: ['insurance', 'repeat', 'uninsured', 'second offence'],
    vehicleImpound: true,
    licenseSuspension: false,
  },

  // ── 19. Overloading (Goods Vehicle) ──────────────────────────────────
  {
    id: 'overloading-goods',
    name: 'Overloading (Goods Vehicle)',
    section: 'Section 194',
    description:
      'Loading a goods vehicle beyond its registered laden weight / permitted payload. Additional fine of ₹2,000 per extra tonne.',
    baseFine: 20000,
    oldFine: 2000,
    stateFines: {
      DL: { amount: 20000, notes: '+ ₹2,000 per extra tonne' },
      MH: { amount: 20000, notes: '+ ₹2,000 per extra tonne' },
      KA: { amount: 20000, notes: '+ ₹2,000 per extra tonne' },
      TN: { amount: 20000, notes: '+ ₹2,000 per extra tonne' },
      BR: { amount: 20000, notes: '+ ₹2,000 per extra tonne' },
      UP: { amount: 20000, notes: '+ ₹2,000 per extra tonne' },
      GJ: { amount: 20000, notes: '+ ₹2,000 per extra tonne' },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['truck', 'commercial'],
    appealProcess: defaultAppeal,
    category: 'vehicle-compliance',
    severity: 'high',
    keywords: [
      'overloading',
      'overweight',
      'goods',
      'truck',
      'payload',
      'tonne',
      'laden',
    ],
    vehicleImpound: true,
    licenseSuspension: false,
    notes: 'Vehicle is detained until excess load is removed.',
  },

  // ── 20. Overloading (Passengers) ─────────────────────────────────────
  {
    id: 'overloading-passengers',
    name: 'Overloading (Passengers)',
    section: 'Section 194A',
    description:
      'Carrying passengers in excess of the permitted seating capacity in any motor vehicle.',
    baseFine: 1000,
    oldFine: 200,
    stateFines: {
      DL: { amount: 1000, notes: '₹1,000 per extra passenger' },
      MH: { amount: 1000, notes: '₹1,000 per extra passenger' },
      KA: { amount: 1000, notes: '₹1,000 per extra passenger' },
      TN: { amount: 1000, notes: '₹1,000 per extra passenger' },
      BR: { amount: 1000 },
      UP: { amount: 1000 },
      GJ: { amount: 1000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'passenger-safety',
    severity: 'medium',
    keywords: ['overloading', 'passenger', 'excess', 'overcrowded', 'seating'],
    vehicleImpound: false,
    licenseSuspension: false,
  },

  // ── 21. No Registration / RC ─────────────────────────────────────────
  {
    id: 'no-registration',
    name: 'Driving Without Valid Registration (RC)',
    section: 'Section 192',
    description:
      'Driving a motor vehicle that is not registered, or whose registration has expired or been suspended / cancelled.',
    baseFine: 5000,
    oldFine: 1000,
    repeatFine: 10000,
    stateFines: {
      DL: { amount: 5000 },
      MH: { amount: 5000 },
      KA: { amount: 5000 },
      TN: { amount: 5000 },
      BR: { amount: 5000 },
      UP: { amount: 5000 },
      GJ: { amount: 5000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 1 year (repeat)',
      repeatOffenceOnly: true,
    },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'documentation',
    severity: 'high',
    keywords: [
      'registration',
      'RC',
      'unregistered',
      'expired RC',
      'number plate',
    ],
    vehicleImpound: true,
    licenseSuspension: false,
  },

  // ── 22. No PUC Certificate ───────────────────────────────────────────
  {
    id: 'no-puc',
    name: 'No Pollution Under Control (PUC) Certificate',
    section: 'Section 190(2)',
    description:
      'Operating a motor vehicle without a valid Pollution Under Control (PUC) certificate, or operating a vehicle that does not meet emission norms.',
    baseFine: 10000,
    oldFine: 1000,
    stateFines: {
      DL: { amount: 10000 },
      MH: { amount: 10000 },
      KA: { amount: 10000 },
      TN: { amount: 10000 },
      BR: { amount: 10000 },
      UP: { amount: 10000 },
      GJ: { amount: 10000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 6 months (repeat)',
      repeatOffenceOnly: true,
    },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'environmental',
    severity: 'medium',
    keywords: ['PUC', 'pollution', 'emission', 'smoke', 'environment', 'PUCC'],
    vehicleImpound: false,
    licenseSuspension: false,
  },

  // ── 23. No Permit (Commercial Vehicle) ───────────────────────────────
  {
    id: 'no-permit',
    name: 'Operating Without Valid Permit',
    section: 'Section 192A',
    description:
      'Operating a transport vehicle (taxi, bus, truck) without a valid route permit, national permit, or temporary permit issued by the State Transport Authority.',
    baseFine: 10000,
    oldFine: 5000,
    stateFines: {
      DL: { amount: 10000 },
      MH: { amount: 10000 },
      KA: { amount: 10000 },
      TN: { amount: 10000 },
      BR: { amount: 10000 },
      UP: { amount: 10000 },
      GJ: { amount: 10000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 1 year',
    },
    vehicleTypes: ['taxi', 'bus', 'truck', 'commercial', 'three-wheeler'],
    appealProcess: {
      ...defaultAppeal,
      authority: 'State Transport Authority / State Transport Appellate Tribunal',
    },
    category: 'documentation',
    severity: 'high',
    keywords: ['permit', 'route permit', 'commercial', 'transport'],
    vehicleImpound: true,
    licenseSuspension: false,
  },

  // ── 24. Hit and Run ──────────────────────────────────────────────────
  {
    id: 'hit-and-run',
    name: 'Hit and Run',
    section: 'Section 161 / Section 134',
    description:
      'Causing a road accident and failing to stop, report to the nearest police station, or render assistance to the injured. One of the most serious traffic offences.',
    baseFine: 50000,
    oldFine: 5000,
    repeatFine: 75000,
    stateFines: {
      DL: { amount: 50000 },
      MH: { amount: 50000 },
      KA: { amount: 50000 },
      TN: { amount: 50000 },
      BR: { amount: 50000 },
      UP: { amount: 50000 },
      GJ: { amount: 50000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 6 months (non-fatal); Up to 10 years (fatal, under IPC 304A)',
      notes:
        'If death is caused and the driver flees, charges under IPC Section 304A (causing death by negligence) may also apply.',
    },
    vehicleTypes: ['all'],
    appealProcess: {
      ...defaultAppeal,
      authority: 'Sessions Court / High Court',
      timeLimit: '30 days from charge sheet',
    },
    category: 'driving-behaviour',
    severity: 'critical',
    keywords: [
      'hit and run',
      'accident',
      'flee',
      'abscond',
      'escape',
      'fatal',
      'injury',
    ],
    pointsDeducted: 4,
    vehicleImpound: true,
    licenseSuspension: true,
    notes:
      'Compensation of ₹2,00,000 for death and ₹50,000 for grievous injury from Motor Vehicle Accident Fund.',
  },

  // ── 25. Racing / Speed Trial ─────────────────────────────────────────
  {
    id: 'racing',
    name: 'Racing / Unauthorised Speed Trial on Public Road',
    section: 'Section 189',
    description:
      'Participating in or organising an unauthorised motor vehicle race, speed trial, or rally on a public road without a valid permit.',
    baseFine: 5000,
    oldFine: 500,
    stateFines: {
      DL: { amount: 5000 },
      MH: { amount: 5000 },
      KA: { amount: 5000 },
      TN: { amount: 5000 },
      BR: { amount: 5000 },
      UP: { amount: 5000 },
      GJ: { amount: 5000 },
    },
    imprisonment: {
      applicable: true,
      maxDuration: 'Up to 1 year',
    },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'driving-behaviour',
    severity: 'critical',
    keywords: ['racing', 'speed trial', 'rally', 'drag race', 'competition'],
    pointsDeducted: 4,
    vehicleImpound: true,
    licenseSuspension: true,
  },

  // ── 26. Obstructing Emergency Vehicle ────────────────────────────────
  {
    id: 'obstructing-emergency',
    name: 'Obstructing Emergency Vehicle',
    section: 'Section 194E',
    description:
      'Failing to give way to an emergency vehicle (ambulance, fire engine, police vehicle) that has its siren / flasher on.',
    baseFine: 10000,
    oldFine: 0,
    stateFines: {
      DL: { amount: 10000 },
      MH: { amount: 10000 },
      KA: { amount: 10000 },
      TN: { amount: 10000 },
      BR: { amount: 10000 },
      UP: { amount: 10000 },
      GJ: { amount: 10000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'driving-behaviour',
    severity: 'high',
    keywords: [
      'ambulance',
      'fire engine',
      'emergency',
      'siren',
      'way',
      'block',
    ],
    pointsDeducted: 3,
    vehicleImpound: false,
    licenseSuspension: false,
    notes: 'Introduced in the 2019 Amendment Act. No equivalent in 1988 Act.',
  },

  // ── 27. Driving Without Fitness Certificate ──────────────────────────
  {
    id: 'no-fitness',
    name: 'Vehicle Without Valid Fitness Certificate',
    section: 'Section 192',
    description:
      'Operating a transport vehicle whose fitness certificate has expired or has not been renewed as prescribed.',
    baseFine: 5000,
    oldFine: 1000,
    stateFines: {
      DL: { amount: 5000 },
      MH: { amount: 5000 },
      KA: { amount: 5000 },
      TN: { amount: 5000 },
      BR: { amount: 5000 },
      UP: { amount: 5000 },
      GJ: { amount: 5000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['bus', 'truck', 'taxi', 'commercial', 'three-wheeler'],
    appealProcess: defaultAppeal,
    category: 'vehicle-compliance',
    severity: 'medium',
    keywords: ['fitness', 'certificate', 'transport', 'inspection', 'roadworthy'],
    vehicleImpound: true,
    licenseSuspension: false,
  },

  // ── 28. Number Plate Violation ───────────────────────────────────────
  {
    id: 'number-plate-violation',
    name: 'Improper / Missing Number Plate',
    section: 'Section 192',
    description:
      'Operating a vehicle with a missing, illegible, fancy, or non-standard number plate that does not conform to the HSRP (High Security Registration Plate) norms.',
    baseFine: 5000,
    oldFine: 500,
    stateFines: {
      DL: { amount: 5000 },
      MH: { amount: 5000 },
      KA: { amount: 5000 },
      TN: { amount: 5000 },
      BR: { amount: 5000 },
      UP: { amount: 5000 },
      GJ: { amount: 5000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'vehicle-compliance',
    severity: 'medium',
    keywords: [
      'number plate',
      'HSRP',
      'registration plate',
      'fancy number',
      'illegible',
    ],
    vehicleImpound: false,
    licenseSuspension: false,
  },

  // ── 29. Honking in Silence Zone ──────────────────────────────────────
  {
    id: 'honking-silence-zone',
    name: 'Unnecessary Honking / Honking in Silence Zone',
    section: 'Section 190(2)',
    description:
      'Using the horn unnecessarily, using a multi-toned or excessively loud horn, or honking in a designated silence zone (hospital, school, court).',
    baseFine: 1000,
    oldFine: 100,
    stateFines: {
      DL: { amount: 1000 },
      MH: { amount: 1000 },
      KA: { amount: 1000 },
      TN: { amount: 1000 },
      BR: { amount: 1000 },
      UP: { amount: 1000 },
      GJ: { amount: 1000 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'environmental',
    severity: 'low',
    keywords: ['horn', 'honking', 'noise', 'silence zone', 'hospital', 'school'],
    vehicleImpound: false,
    licenseSuspension: false,
  },

  // ── 30. Driving in No-Entry Zone ─────────────────────────────────────
  {
    id: 'no-entry',
    name: 'Entering No-Entry / Restricted Zone',
    section: 'Section 177',
    description:
      'Driving a motor vehicle into a no-entry zone, pedestrian-only area, or restricted zone during prohibited hours.',
    baseFine: 500,
    maxFine: 1500,
    oldFine: 100,
    stateFines: {
      DL: { amount: 500, maxAmount: 1500 },
      MH: { amount: 500, maxAmount: 1500 },
      KA: { amount: 500 },
      TN: { amount: 500 },
      BR: { amount: 500 },
      UP: { amount: 500 },
      GJ: { amount: 500 },
    },
    imprisonment: { applicable: false },
    vehicleTypes: ['all'],
    appealProcess: defaultAppeal,
    category: 'driving-behaviour',
    severity: 'low',
    keywords: ['no entry', 'restricted', 'prohibited', 'one way', 'pedestrian'],
    vehicleImpound: false,
    licenseSuspension: false,
  },
];

export const violations = trafficViolations;

// ---------------------------------------------------------------------------
// Helper Functions
// ---------------------------------------------------------------------------

/** Get a violation by its ID */
export function getViolationById(id: string): TrafficViolation | undefined {
  return trafficViolations.find((v) => v.id === id);
}

/** Get all violations in a given category */
export function getViolationsByCategory(
  category: ViolationCategory,
): TrafficViolation[] {
  return trafficViolations.filter((v) => v.category === category);
}

/** Get all violations applicable to a specific vehicle type */
export function getViolationsByVehicleType(
  vehicleType: VehicleType,
): TrafficViolation[] {
  return trafficViolations.filter(
    (v) => v.vehicleTypes.includes('all') || v.vehicleTypes.includes(vehicleType),
  );
}

/** Search violations by keyword (case-insensitive) */
export function searchViolations(query: string): TrafficViolation[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return trafficViolations.filter(
    (v) =>
      v.name.toLowerCase().includes(q) ||
      v.description.toLowerCase().includes(q) ||
      v.section.toLowerCase().includes(q) ||
      v.keywords.some((k) => k.toLowerCase().includes(q)),
  );
}

/** Get the fine amount for a violation in a specific state */
export function getFineForState(
  violationId: string,
  stateCode: StateCode,
): { amount: number; maxAmount?: number; notes?: string } | null {
  const violation = getViolationById(violationId);
  if (!violation) return null;
  const stateFine = violation.stateFines[stateCode];
  if (stateFine) return stateFine;
  return { amount: violation.baseFine, maxAmount: violation.maxFine };
}

/** Get all violations by severity */
export function getViolationsBySeverity(
  severity: Severity,
): TrafficViolation[] {
  return trafficViolations.filter((v) => v.severity === severity);
}

/** Get all unique categories */
export function getAllCategories(): ViolationCategory[] {
  return [...new Set(trafficViolations.map((v) => v.category))];
}
