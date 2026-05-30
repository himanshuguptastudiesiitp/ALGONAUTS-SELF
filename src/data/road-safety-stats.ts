// ============================================================================
// DriveLegal AI — Road Safety Statistics & Dashboard Data
// Sources: MoRTH Annual Reports, NCRB data (approximations for 2023-2024)
// ============================================================================

// ---------------------------------------------------------------------------
// Types & Interfaces
// ---------------------------------------------------------------------------

export interface NationalStats {
  year: number;
  totalAccidents: number;
  totalDeaths: number;
  totalInjured: number;
  accidentsPerLakhPopulation: number;
  deathsPerLakhPopulation: number;
  accidentsPerTenThousandVehicles: number;
}

export interface StateAccidentData {
  stateCode: string;
  stateName: string;
  totalAccidents: number;
  deaths: number;
  injured: number;
  /** Percentage share of national accidents */
  nationalSharePercent: number;
}

export interface CauseBreakdown {
  cause: string;
  percentage: number;
  accidents: number;
  deaths: number;
  description: string;
  icon: string;
}

export interface VehicleTypeBreakdown {
  vehicleType: string;
  involvementPercent: number;
  accidents: number;
  deaths: number;
  icon: string;
}

export interface TimeOfDayPattern {
  timeSlot: string;
  /** 24-hour format start */
  startHour: number;
  /** 24-hour format end */
  endHour: number;
  accidentPercent: number;
  accidents: number;
  riskLevel: 'low' | 'moderate' | 'high' | 'very-high';
}

export interface AgeGroupData {
  ageGroup: string;
  percentage: number;
  deaths: number;
}

export interface TrendDataPoint {
  year: number;
  totalAccidents: number;
  totalDeaths: number;
  totalInjured: number;
}

export interface RoadSafetyDashboard {
  /** Headline national statistics for the latest year */
  latestYear: NationalStats;
  /** Previous year for comparison */
  previousYear: NationalStats;
  /** Year-over-year change percentages */
  yoyChange: {
    accidents: number;
    deaths: number;
    injured: number;
  };
  /** State-wise accident data */
  stateWise: StateAccidentData[];
  /** Cause-wise breakdown */
  causeBreakdown: CauseBreakdown[];
  /** Vehicle type involvement */
  vehicleBreakdown: VehicleTypeBreakdown[];
  /** Time-of-day accident patterns */
  timePatterns: TimeOfDayPattern[];
  /** Age group of victims */
  ageGroups: AgeGroupData[];
  /** 5-year trend data */
  trend: TrendDataPoint[];
  /** Key facts for display */
  keyFacts: string[];
  /** Last updated date */
  lastUpdated: string;
  /** Data sources */
  sources: string[];
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

export const roadSafetyDashboard: RoadSafetyDashboard = {
  // ── Latest Year (2024 estimated) ────────────────────────────────────
  latestYear: {
    year: 2024,
    totalAccidents: 480200,
    totalDeaths: 178900,
    totalInjured: 510300,
    accidentsPerLakhPopulation: 33.1,
    deathsPerLakhPopulation: 12.3,
    accidentsPerTenThousandVehicles: 14.2,
  },

  // ── Previous Year (2023) ────────────────────────────────────────────
  previousYear: {
    year: 2023,
    totalAccidents: 461312,
    totalDeaths: 172000,
    totalInjured: 494000,
    accidentsPerLakhPopulation: 32.0,
    deathsPerLakhPopulation: 11.9,
    accidentsPerTenThousandVehicles: 14.8,
  },

  // ── Year-over-Year Change ───────────────────────────────────────────
  yoyChange: {
    accidents: 4.1,
    deaths: 4.0,
    injured: 3.3,
  },

  // ── State-wise Accident Data (Top 7 states in scope) ────────────────
  stateWise: [
    {
      stateCode: 'UP',
      stateName: 'Uttar Pradesh',
      totalAccidents: 42568,
      deaths: 23519,
      injured: 38945,
      nationalSharePercent: 8.9,
    },
    {
      stateCode: 'TN',
      stateName: 'Tamil Nadu',
      totalAccidents: 64105,
      deaths: 17943,
      injured: 68230,
      nationalSharePercent: 13.3,
    },
    {
      stateCode: 'MH',
      stateName: 'Maharashtra',
      totalAccidents: 37515,
      deaths: 14525,
      injured: 34180,
      nationalSharePercent: 7.8,
    },
    {
      stateCode: 'KA',
      stateName: 'Karnataka',
      totalAccidents: 43190,
      deaths: 12530,
      injured: 47820,
      nationalSharePercent: 9.0,
    },
    {
      stateCode: 'DL',
      stateName: 'Delhi',
      totalAccidents: 6450,
      deaths: 1680,
      injured: 6320,
      nationalSharePercent: 1.3,
    },
    {
      stateCode: 'GJ',
      stateName: 'Gujarat',
      totalAccidents: 19870,
      deaths: 9120,
      injured: 15630,
      nationalSharePercent: 4.1,
    },
    {
      stateCode: 'BR',
      stateName: 'Bihar',
      totalAccidents: 10820,
      deaths: 7340,
      injured: 9450,
      nationalSharePercent: 2.3,
    },
  ],

  // ── Cause-wise Breakdown ────────────────────────────────────────────
  causeBreakdown: [
    {
      cause: 'Overspeeding',
      percentage: 31.2,
      accidents: 149822,
      deaths: 64310,
      description: 'Driving above the prescribed speed limit is the single largest cause of road accidents in India.',
      icon: '⚡',
    },
    {
      cause: 'Dangerous / Rash Driving',
      percentage: 19.5,
      accidents: 93639,
      deaths: 35410,
      description: 'Includes zig-zag driving, abrupt lane changes, stunts, and aggressive driving behaviour.',
      icon: '🚗💨',
    },
    {
      cause: 'Drunk Driving',
      percentage: 4.8,
      accidents: 23050,
      deaths: 8750,
      description: 'Driving under the influence of alcohol or drugs remains a major killer, especially at night.',
      icon: '🍺',
    },
    {
      cause: 'Wrong Side Driving',
      percentage: 5.2,
      accidents: 24970,
      deaths: 9800,
      description: 'Driving on the wrong side of the road, particularly on highways and undivided roads.',
      icon: '↩️',
    },
    {
      cause: 'Red Light Jumping',
      percentage: 3.1,
      accidents: 14886,
      deaths: 3200,
      description: 'Ignoring traffic signals at intersections, causing T-bone and broadside collisions.',
      icon: '🚦',
    },
    {
      cause: 'Use of Mobile Phone',
      percentage: 2.4,
      accidents: 11525,
      deaths: 3100,
      description: 'Distracted driving due to phone calls, texting, or using apps while driving.',
      icon: '📱',
    },
    {
      cause: 'Non-use of Helmet',
      percentage: 7.3,
      accidents: 35055,
      deaths: 27450,
      description: 'Not wearing a helmet on a two-wheeler; contributes to high fatality rate among two-wheeler riders.',
      icon: '⛑️',
    },
    {
      cause: 'Non-use of Seatbelt',
      percentage: 3.6,
      accidents: 17287,
      deaths: 8200,
      description: 'Failure to wear seatbelts significantly increases fatality risk in four-wheeler accidents.',
      icon: '🪢',
    },
    {
      cause: 'Poor Road Infrastructure',
      percentage: 8.9,
      accidents: 42738,
      deaths: 16820,
      description: 'Potholes, lack of signage, inadequate lighting, and poor road design contribute to accidents.',
      icon: '🛣️',
    },
    {
      cause: 'Weather Conditions',
      percentage: 5.1,
      accidents: 24490,
      deaths: 7300,
      description: 'Fog, rain, waterlogging, and low visibility cause significant accidents, especially in winter.',
      icon: '🌧️',
    },
    {
      cause: 'Other Causes',
      percentage: 8.9,
      accidents: 42738,
      deaths: 7460,
      description: 'Includes tyre bursts, mechanical failure, animal crossings, pedestrian jay-walking, and fatigue.',
      icon: '⚠️',
    },
  ],

  // ── Vehicle Type Breakdown ──────────────────────────────────────────
  vehicleBreakdown: [
    {
      vehicleType: 'Two-Wheelers',
      involvementPercent: 36.5,
      accidents: 175273,
      deaths: 69240,
      icon: '🏍️',
    },
    {
      vehicleType: 'Cars / Jeeps / Taxis',
      involvementPercent: 22.4,
      accidents: 107565,
      deaths: 31150,
      icon: '🚗',
    },
    {
      vehicleType: 'Trucks / Lorries',
      involvementPercent: 18.0,
      accidents: 86436,
      deaths: 38200,
      icon: '🚛',
    },
    {
      vehicleType: 'Buses',
      involvementPercent: 7.3,
      accidents: 35055,
      deaths: 11340,
      icon: '🚌',
    },
    {
      vehicleType: 'Auto-Rickshaws',
      involvementPercent: 5.8,
      accidents: 27852,
      deaths: 6450,
      icon: '🛺',
    },
    {
      vehicleType: 'Pedestrians (victims)',
      involvementPercent: 6.2,
      accidents: 29772,
      deaths: 16800,
      icon: '🚶',
    },
    {
      vehicleType: 'Cyclists',
      involvementPercent: 2.5,
      accidents: 12005,
      deaths: 3600,
      icon: '🚲',
    },
    {
      vehicleType: 'Others',
      involvementPercent: 1.3,
      accidents: 6243,
      deaths: 2120,
      icon: '🚜',
    },
  ],

  // ── Time-of-Day Patterns ────────────────────────────────────────────
  timePatterns: [
    {
      timeSlot: 'Late Night (12 AM – 3 AM)',
      startHour: 0,
      endHour: 3,
      accidentPercent: 6.2,
      accidents: 29772,
      riskLevel: 'moderate',
    },
    {
      timeSlot: 'Early Morning (3 AM – 6 AM)',
      startHour: 3,
      endHour: 6,
      accidentPercent: 7.8,
      accidents: 37456,
      riskLevel: 'high',
    },
    {
      timeSlot: 'Morning (6 AM – 9 AM)',
      startHour: 6,
      endHour: 9,
      accidentPercent: 12.4,
      accidents: 59545,
      riskLevel: 'moderate',
    },
    {
      timeSlot: 'Late Morning (9 AM – 12 PM)',
      startHour: 9,
      endHour: 12,
      accidentPercent: 11.8,
      accidents: 56664,
      riskLevel: 'moderate',
    },
    {
      timeSlot: 'Afternoon (12 PM – 3 PM)',
      startHour: 12,
      endHour: 15,
      accidentPercent: 12.1,
      accidents: 58104,
      riskLevel: 'moderate',
    },
    {
      timeSlot: 'Evening (3 PM – 6 PM)',
      startHour: 15,
      endHour: 18,
      accidentPercent: 16.3,
      accidents: 78273,
      riskLevel: 'high',
    },
    {
      timeSlot: 'Peak Evening (6 PM – 9 PM)',
      startHour: 18,
      endHour: 21,
      accidentPercent: 20.1,
      accidents: 96520,
      riskLevel: 'very-high',
    },
    {
      timeSlot: 'Night (9 PM – 12 AM)',
      startHour: 21,
      endHour: 24,
      accidentPercent: 13.3,
      accidents: 63867,
      riskLevel: 'high',
    },
  ],

  // ── Age Group of Victims ────────────────────────────────────────────
  ageGroups: [
    { ageGroup: '0-14 years', percentage: 5.2, deaths: 9303 },
    { ageGroup: '15-17 years', percentage: 3.1, deaths: 5546 },
    { ageGroup: '18-25 years', percentage: 22.8, deaths: 40792 },
    { ageGroup: '26-35 years', percentage: 27.4, deaths: 49019 },
    { ageGroup: '36-45 years', percentage: 18.6, deaths: 33275 },
    { ageGroup: '46-55 years', percentage: 11.9, deaths: 21289 },
    { ageGroup: '56-65 years', percentage: 6.8, deaths: 12165 },
    { ageGroup: '65+ years', percentage: 4.2, deaths: 7511 },
  ],

  // ── 5-Year Trend Data ──────────────────────────────────────────────
  trend: [
    {
      year: 2020,
      totalAccidents: 366138,
      totalDeaths: 131714,
      totalInjured: 348279,
    },
    {
      year: 2021,
      totalAccidents: 412432,
      totalDeaths: 153972,
      totalInjured: 384448,
    },
    {
      year: 2022,
      totalAccidents: 461312,
      totalDeaths: 168491,
      totalInjured: 443366,
    },
    {
      year: 2023,
      totalAccidents: 461312,
      totalDeaths: 172000,
      totalInjured: 494000,
    },
    {
      year: 2024,
      totalAccidents: 480200,
      totalDeaths: 178900,
      totalInjured: 510300,
    },
  ],

  // ── Key Facts ──────────────────────────────────────────────────────
  keyFacts: [
    'India accounts for ~11% of global road accident deaths despite having only ~1% of the world\'s vehicles.',
    'On average, 490 people die every day in road accidents in India.',
    'Two-wheelers account for over 36% of all accident fatalities.',
    'The 18-35 age group accounts for over 50% of all road accident deaths.',
    'Overspeeding is the leading cause of accidents, responsible for 31% of all crashes.',
    'The peak accident window is 6 PM to 9 PM, accounting for 20% of daily accidents.',
    'Only 28% of two-wheeler riders in India consistently wear helmets.',
    'The economic loss due to road accidents is estimated at 3-5% of India\'s GDP annually.',
    'The 2019 Motor Vehicles Amendment Act increased penalties by 5x to 50x for various offences.',
    'India\'s road accident fatality rate is about 3x the global average.',
    'Hit-and-run cases account for approximately 18% of all road accident deaths.',
    'Pedestrians and cyclists together account for nearly 9% of all road accident victims.',
  ],

  lastUpdated: '2025-03-15',
  sources: [
    'Ministry of Road Transport and Highways (MoRTH) — Annual Report on Road Accidents in India',
    'National Crime Records Bureau (NCRB) — Accidental Deaths and Suicides in India',
    'World Health Organization (WHO) — Global Status Report on Road Safety',
    'Transport Research Wing, Government of India',
    'Save LIFE Foundation — Reports and Analysis',
  ],
};

// ---------------------------------------------------------------------------
// Summary Statistics (computed convenience exports)
// ---------------------------------------------------------------------------

export const summaryStats = {
  dailyAccidents: Math.round(roadSafetyDashboard.latestYear.totalAccidents / 365),
  dailyDeaths: Math.round(roadSafetyDashboard.latestYear.totalDeaths / 365),
  dailyInjured: Math.round(roadSafetyDashboard.latestYear.totalInjured / 365),
  hourlyDeaths: Math.round(roadSafetyDashboard.latestYear.totalDeaths / 365 / 24),
  topCause: roadSafetyDashboard.causeBreakdown[0].cause,
  topVehicleType: roadSafetyDashboard.vehicleBreakdown[0].vehicleType,
  peakDangerTime: roadSafetyDashboard.timePatterns.find(
    (t) => t.riskLevel === 'very-high',
  )?.timeSlot ?? 'Evening',
  mostAffectedAgeGroup: roadSafetyDashboard.ageGroups.reduce((a, b) =>
    a.percentage > b.percentage ? a : b,
  ).ageGroup,
};
