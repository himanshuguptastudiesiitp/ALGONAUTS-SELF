// ============================================================================
// DriveLegal AI — States, Districts & Transport Authority Mappings
// Covers: Delhi, Maharashtra, Karnataka, Tamil Nadu, Bihar, UP, Gujarat
// ============================================================================

// ---------------------------------------------------------------------------
// Types & Interfaces
// ---------------------------------------------------------------------------

export interface District {
  /** District code (uppercase abbreviation) */
  code: string;
  /** Full district name */
  name: string;
  /** RTO office name / location */
  rtoOffice: string;
  /** RTO code prefix used on number plates (e.g. DL-01) */
  rtoCode: string;
}

export interface EmergencyContacts {
  police: string;
  ambulance: string;
  fire: string;
  trafficHelpline: string;
  womenHelpline: string;
  roadsideAssistance?: string;
  accidentInfoLine?: string;
}

export interface StateData {
  /** ISO-style state code */
  code: string;
  /** Full state name */
  name: string;
  /** State capital */
  capital: string;
  /** Name of the State Transport Authority */
  transportAuthority: string;
  /** URL to the state transport department website */
  transportWebsite: string;
  /** E-challan portal URL (if available) */
  eChallanPortal?: string;
  /** Major districts (3-5) */
  districts: District[];
  /** Emergency contact numbers */
  emergencyContacts: EmergencyContacts;
  /** Approximate geographic centre (for geo-detection) */
  centerCoordinates: { lat: number; lng: number };
  /** Approximate bounding box for quick containment checks */
  boundingBox?: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  /** Languages commonly spoken */
  languages: string[];
  /** Driving side (always left in India, but included for completeness) */
  drivingSide: 'left';
  /** Additional notes */
  notes?: string;
}

// ---------------------------------------------------------------------------
// State Data
// ---------------------------------------------------------------------------

export const states: StateData[] = [
  // ── Delhi (NCT) ────────────────────────────────────────────────────
  {
    code: 'DL',
    name: 'Delhi',
    capital: 'New Delhi',
    transportAuthority: 'Transport Department, Government of NCT of Delhi',
    transportWebsite: 'https://transport.delhi.gov.in',
    eChallanPortal: 'https://echallan.parivahan.gov.in',
    districts: [
      { code: 'DL-CENTRAL', name: 'Central Delhi', rtoOffice: 'RTO Sarai Kale Khan', rtoCode: 'DL-01' },
      { code: 'DL-SOUTH', name: 'South Delhi', rtoOffice: 'RTO Lajpat Nagar', rtoCode: 'DL-02' },
      { code: 'DL-EAST', name: 'East Delhi', rtoOffice: 'RTO Shakarpur', rtoCode: 'DL-03' },
      { code: 'DL-NORTH', name: 'North Delhi', rtoOffice: 'RTO Rohini', rtoCode: 'DL-04' },
      { code: 'DL-WEST', name: 'West Delhi', rtoOffice: 'RTO Janakpuri', rtoCode: 'DL-05' },
    ],
    emergencyContacts: {
      police: '100',
      ambulance: '102',
      fire: '101',
      trafficHelpline: '1095',
      womenHelpline: '1091',
      roadsideAssistance: '1800-599-0999',
      accidentInfoLine: '1073',
    },
    centerCoordinates: { lat: 28.6139, lng: 77.2090 },
    boundingBox: { north: 28.8835, south: 28.4041, east: 77.3476, west: 76.8387 },
    languages: ['Hindi', 'English', 'Punjabi', 'Urdu'],
    drivingSide: 'left',
    notes: 'Delhi Traffic Police actively uses CCTV and AI-based e-challan systems. Odd-even vehicle rationing may be enforced during high-pollution periods.',
  },

  // ── Maharashtra ────────────────────────────────────────────────────
  {
    code: 'MH',
    name: 'Maharashtra',
    capital: 'Mumbai',
    transportAuthority: 'Maharashtra State Road Transport Corporation (MSRTC) / Transport Commissioner, Maharashtra',
    transportWebsite: 'https://transport.maharashtra.gov.in',
    eChallanPortal: 'https://echallan.parivahan.gov.in',
    districts: [
      { code: 'MH-MUM', name: 'Mumbai', rtoOffice: 'RTO Tardeo', rtoCode: 'MH-01' },
      { code: 'MH-PUN', name: 'Pune', rtoOffice: 'RTO Pune', rtoCode: 'MH-12' },
      { code: 'MH-NAG', name: 'Nagpur', rtoOffice: 'RTO Nagpur', rtoCode: 'MH-31' },
      { code: 'MH-NAS', name: 'Nashik', rtoOffice: 'RTO Nashik', rtoCode: 'MH-15' },
      { code: 'MH-THN', name: 'Thane', rtoOffice: 'RTO Thane', rtoCode: 'MH-04' },
    ],
    emergencyContacts: {
      police: '100',
      ambulance: '108',
      fire: '101',
      trafficHelpline: '103',
      womenHelpline: '1091',
      roadsideAssistance: '1800-233-4444',
    },
    centerCoordinates: { lat: 19.7515, lng: 75.7139 },
    boundingBox: { north: 22.0285, south: 15.6015, east: 80.8900, west: 72.6000 },
    languages: ['Marathi', 'Hindi', 'English'],
    drivingSide: 'left',
    notes: 'Mumbai Traffic Police uses the "Mumbai Traffic Police" app for reporting violations. Pune has dedicated traffic warden system.',
  },

  // ── Karnataka ──────────────────────────────────────────────────────
  {
    code: 'KA',
    name: 'Karnataka',
    capital: 'Bengaluru',
    transportAuthority: 'Transport Department, Government of Karnataka',
    transportWebsite: 'https://transport.karnataka.gov.in',
    eChallanPortal: 'https://kaveri.karnataka.gov.in',
    districts: [
      { code: 'KA-BLR', name: 'Bengaluru Urban', rtoOffice: 'RTO Koramangala', rtoCode: 'KA-01' },
      { code: 'KA-MYS', name: 'Mysuru', rtoOffice: 'RTO Mysuru', rtoCode: 'KA-09' },
      { code: 'KA-MNG', name: 'Mangaluru (Dakshina Kannada)', rtoOffice: 'RTO Mangaluru', rtoCode: 'KA-19' },
      { code: 'KA-HUB', name: 'Hubballi-Dharwad', rtoOffice: 'RTO Hubballi', rtoCode: 'KA-25' },
      { code: 'KA-BEL', name: 'Belagavi', rtoOffice: 'RTO Belagavi', rtoCode: 'KA-22' },
    ],
    emergencyContacts: {
      police: '100',
      ambulance: '108',
      fire: '101',
      trafficHelpline: '103',
      womenHelpline: '1091',
      roadsideAssistance: '1800-425-0010',
    },
    centerCoordinates: { lat: 15.3173, lng: 75.7139 },
    boundingBox: { north: 18.4535, south: 11.5931, east: 78.5880, west: 74.0500 },
    languages: ['Kannada', 'English', 'Hindi'],
    drivingSide: 'left',
    notes: 'Karnataka has slightly lower fines for helmet and seatbelt violations compared to Delhi. Bengaluru uses ITMS (Intelligent Traffic Management System).',
  },

  // ── Tamil Nadu ─────────────────────────────────────────────────────
  {
    code: 'TN',
    name: 'Tamil Nadu',
    capital: 'Chennai',
    transportAuthority: 'Transport Department, Government of Tamil Nadu',
    transportWebsite: 'https://tnsta.gov.in',
    eChallanPortal: 'https://echallan.parivahan.gov.in',
    districts: [
      { code: 'TN-CHE', name: 'Chennai', rtoOffice: 'RTO Chennai Central', rtoCode: 'TN-01' },
      { code: 'TN-CBE', name: 'Coimbatore', rtoOffice: 'RTO Coimbatore', rtoCode: 'TN-37' },
      { code: 'TN-MDU', name: 'Madurai', rtoOffice: 'RTO Madurai', rtoCode: 'TN-58' },
      { code: 'TN-TRI', name: 'Tiruchirappalli', rtoOffice: 'RTO Tiruchirappalli', rtoCode: 'TN-45' },
      { code: 'TN-SLM', name: 'Salem', rtoOffice: 'RTO Salem', rtoCode: 'TN-30' },
    ],
    emergencyContacts: {
      police: '100',
      ambulance: '108',
      fire: '101',
      trafficHelpline: '103',
      womenHelpline: '1091',
      roadsideAssistance: '1800-425-1515',
    },
    centerCoordinates: { lat: 11.1271, lng: 78.6569 },
    boundingBox: { north: 13.5646, south: 8.0689, east: 80.3475, west: 76.2300 },
    languages: ['Tamil', 'English'],
    drivingSide: 'left',
    notes: 'Tamil Nadu was one of the states that initially resisted implementing the 2019 MV Act amendments, with some fines kept at lower levels.',
  },

  // ── Bihar ──────────────────────────────────────────────────────────
  {
    code: 'BR',
    name: 'Bihar',
    capital: 'Patna',
    transportAuthority: 'Transport Department, Government of Bihar',
    transportWebsite: 'https://transport.bihar.gov.in',
    eChallanPortal: 'https://echallan.parivahan.gov.in',
    districts: [
      { code: 'BR-PAT', name: 'Patna', rtoOffice: 'RTO Patna', rtoCode: 'BR-01' },
      { code: 'BR-GAY', name: 'Gaya', rtoOffice: 'RTO Gaya', rtoCode: 'BR-06' },
      { code: 'BR-MUZ', name: 'Muzaffarpur', rtoOffice: 'RTO Muzaffarpur', rtoCode: 'BR-09' },
      { code: 'BR-BHP', name: 'Bhagalpur', rtoOffice: 'RTO Bhagalpur', rtoCode: 'BR-11' },
      { code: 'BR-DRB', name: 'Darbhanga', rtoOffice: 'RTO Darbhanga', rtoCode: 'BR-16' },
    ],
    emergencyContacts: {
      police: '100',
      ambulance: '108',
      fire: '101',
      trafficHelpline: '103',
      womenHelpline: '1091',
    },
    centerCoordinates: { lat: 25.0961, lng: 85.3131 },
    boundingBox: { north: 27.5210, south: 24.2834, east: 88.1748, west: 83.3272 },
    languages: ['Hindi', 'Maithili', 'Bhojpuri', 'Urdu'],
    drivingSide: 'left',
    notes: 'Bihar enforces the central MV Act fines without significant state-level modifications.',
  },

  // ── Uttar Pradesh ──────────────────────────────────────────────────
  {
    code: 'UP',
    name: 'Uttar Pradesh',
    capital: 'Lucknow',
    transportAuthority: 'Transport Department, Government of Uttar Pradesh',
    transportWebsite: 'https://uptransport.upsdc.gov.in',
    eChallanPortal: 'https://echallan.parivahan.gov.in',
    districts: [
      { code: 'UP-LKO', name: 'Lucknow', rtoOffice: 'RTO Lucknow', rtoCode: 'UP-32' },
      { code: 'UP-NDA', name: 'Noida (Gautam Buddh Nagar)', rtoOffice: 'RTO Noida', rtoCode: 'UP-15' },
      { code: 'UP-AGR', name: 'Agra', rtoOffice: 'RTO Agra', rtoCode: 'UP-80' },
      { code: 'UP-VNS', name: 'Varanasi', rtoOffice: 'RTO Varanasi', rtoCode: 'UP-65' },
      { code: 'UP-KNP', name: 'Kanpur', rtoOffice: 'RTO Kanpur', rtoCode: 'UP-78' },
    ],
    emergencyContacts: {
      police: '100',
      ambulance: '108',
      fire: '101',
      trafficHelpline: '1073',
      womenHelpline: '1090',
      roadsideAssistance: '1800-180-5555',
    },
    centerCoordinates: { lat: 26.8467, lng: 80.9462 },
    boundingBox: { north: 30.4087, south: 23.8693, east: 84.6345, west: 77.0864 },
    languages: ['Hindi', 'Urdu', 'English'],
    drivingSide: 'left',
    notes: 'UP has the highest number of road accidents in India. Yamuna Expressway has strict speed enforcement with ANPR cameras.',
  },

  // ── Gujarat ────────────────────────────────────────────────────────
  {
    code: 'GJ',
    name: 'Gujarat',
    capital: 'Gandhinagar',
    transportAuthority: 'Transport Commissioner, Government of Gujarat',
    transportWebsite: 'https://rtogujarat.gov.in',
    eChallanPortal: 'https://echallan.parivahan.gov.in',
    districts: [
      { code: 'GJ-AHD', name: 'Ahmedabad', rtoOffice: 'RTO Ahmedabad', rtoCode: 'GJ-01' },
      { code: 'GJ-SRT', name: 'Surat', rtoOffice: 'RTO Surat', rtoCode: 'GJ-05' },
      { code: 'GJ-VAD', name: 'Vadodara', rtoOffice: 'RTO Vadodara', rtoCode: 'GJ-06' },
      { code: 'GJ-RAJ', name: 'Rajkot', rtoOffice: 'RTO Rajkot', rtoCode: 'GJ-03' },
      { code: 'GJ-GNR', name: 'Gandhinagar', rtoOffice: 'RTO Gandhinagar', rtoCode: 'GJ-18' },
    ],
    emergencyContacts: {
      police: '100',
      ambulance: '108',
      fire: '101',
      trafficHelpline: '103',
      womenHelpline: '1091',
      roadsideAssistance: '1800-233-1818',
    },
    centerCoordinates: { lat: 22.2587, lng: 71.1924 },
    boundingBox: { north: 24.7124, south: 20.1259, east: 74.4772, west: 68.1624 },
    languages: ['Gujarati', 'Hindi', 'English'],
    drivingSide: 'left',
    notes: 'Gujarat is a dry / prohibition state — drunk driving attracts additional penalties under the Gujarat Prohibition Act. Some helmet/seatbelt fines are lower than the central Act.',
  },
];

// ---------------------------------------------------------------------------
// Helper Functions
// ---------------------------------------------------------------------------

/** Get state data by code */
export function getStateByCode(code: string): StateData | undefined {
  return states.find((s) => s.code === code.toUpperCase());
}

/** Get state data by name (case-insensitive) */
export function getStateByName(name: string): StateData | undefined {
  const n = name.toLowerCase().trim();
  return states.find((s) => s.name.toLowerCase() === n);
}

/** Get all districts for a state */
export function getDistrictsForState(stateCode: string): District[] {
  const state = getStateByCode(stateCode);
  return state ? state.districts : [];
}

/** Find the nearest state to given coordinates (simple Euclidean distance) */
export function getNearestState(lat: number, lng: number): StateData | null {
  if (states.length === 0) return null;
  let nearest = states[0];
  let minDist = Number.MAX_VALUE;
  for (const state of states) {
    const dLat = state.centerCoordinates.lat - lat;
    const dLng = state.centerCoordinates.lng - lng;
    const dist = dLat * dLat + dLng * dLng;
    if (dist < minDist) {
      minDist = dist;
      nearest = state;
    }
  }
  return nearest;
}

/** Get all state codes */
export function getAllStateCodes(): string[] {
  return states.map((s) => s.code);
}

/** Get all state names */
export function getAllStateNames(): string[] {
  return states.map((s) => s.name);
}
