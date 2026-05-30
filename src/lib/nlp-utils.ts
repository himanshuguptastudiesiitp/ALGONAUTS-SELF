// ─── Section ↔ Violation Cross-Reference ───────────────────────

const SECTION_VIOLATION_MAP: Record<string, string[]> = {
  "3": ["no license"],
  "39": ["no registration"],
  "113": ["overloading"],
  "128": ["triple riding"],
  "129": ["no helmet"],
  "134": ["accident procedure", "hit and run"],
  "134a": ["accident procedure", "good samaritan"],
  "146": ["no insurance"],
  "161": ["hit and run", "accident compensation"],
  "177": ["general penalty"],
  "181": ["no license"],
  "183": ["overspeeding"],
  "184": ["rash driving", "mobile phone", "wrong side", "signal jumping", "lane cutting", "tailgating"],
  "185": ["drunk driving"],
  "188": ["racing"],
  "190": ["puc", "tinted glass", "driving without headlights", "high beam", "fog lights"],
  "191": ["number plate"],
  "194": ["overloading", "seat belt"],
  "194a": ["overloading"],
  "194b": ["seat belt"],
  "194c": ["not giving way to emergency vehicle"],
  "194d": ["not giving way to emergency vehicle"],
  "194e": ["not giving way to emergency vehicle"],
  "196": ["no insurance"],
  "199": ["minor driving"],
  "203": ["license suspension"],
  "204": ["minor driving"],
};

const SECTION_NUMBERS = new Set(Object.keys(SECTION_VIOLATION_MAP));

// ─── Expanded Synonym Maps ─────────────────────────────────────

const VIOLATION_SYNONYMS: Record<string, string[]> = {
  "drunk driving": [
    "drunk", "drinking", "alcohol", "drunken", "drink driving", "dui", "dwi",
    "intoxicated", "bac", "blood alcohol", "drunken driving", "drink and drive",
    "impaired driving", "drink-driving", "over limit", "whisky", "beer", "wine",
    "sharab", "daaru", "madira", "sharab", "darling", "nasha", "pi kar",
    "drunk and drive", "alcohol limit", "breathalyzer", "breath analyzer",
  ],
  "no helmet": [
    "helmet", "without helmet", "no helmet", "headgear", "protective headgear",
    "crash helmet", "bike helmet", "two wheeler helmet", "pillion helmet",
    "without headgear", "topi", "helmet law", "helmet fine", "safety helmet",
    "helmet compulsory", "tope", "helmet nhi pehna", "bina helmet",
  ],
  "overspeeding": [
    "speed", "speeding", "overspeed", "over speed", "fast driving",
    "speed limit", "excessive speed", "speed violation", "speeding fine",
    "speed challan", "speed camera", "speed radar", "speed breaker",
    "raftar", "tez", "tez driving", "limit se zyada speed",
    "overspeeding fine", "speeding ticket",
  ],
  "no license": [
    "license", "licence", "driving license", "without license", "no license",
    "dl", "driving licence", "unlicensed", "no dl", "without licence",
    "driving without license", "unlicensed driving", "license fine",
    "learners", "learner license", "driving licence", "fake license",
    "expired license", "license expired", "no valid license",
    "bina license", "bina driving license", "license nhi hai",
  ],
  "no insurance": [
    "insurance", "no insurance", "without insurance", "bima", "uninsured",
    "third party", "third-party", "vehicle insurance", "motor insurance",
    "no policy", "without insurance cover", "insurance expired",
    "no third party", "bima nhi hai", "bina insurance",
    "insurance claim", "accident claim", "third party claim",
  ],
  "seat belt": [
    "seat belt", "seatbelt", "safety belt", "belt", "no seat belt",
    "without seat belt", "not wearing belt", "belt fine",
    "seat belt compulsory", "seat belt fine",
  ],
  "mobile phone": [
    "mobile", "phone", "cell phone", "smartphone", "mobile phone",
    "phone while driving", "driving and phone", "handheld",
    "using phone while driving", "calling while driving", "mobile use",
    "phone driving", "mobile driving", "handsfree", "bluetooth",
    "selfie while driving", "texting while driving",
  ],
  "rash driving": [
    "rash", "rash driving", "dangerous driving", "reckless", "careless driving",
    "negligent driving", "reckless driving", "zigzag", "rashly",
    "rash driving fine", "dangerous driving jail",
    "without care", "driver ne gadi reckless chala raha tha",
  ],
  "racing": [
    "racing", "street racing", "race", "drag race", "drag racing",
    "race competition", "speed race", "illegal race",
    "racing fine", "street racing penalty", "race kar raha",
  ],
  "signal jumping": [
    "signal", "red light", "traffic signal", "signal jump", "signal jumping",
    "red light jump", "breaking signal", "traffic light", "red light fine",
    "stop line", "zebra crossing signal", "jump kiya signal",
    "red light violation", "signal todna",
  ],
  "wrong side": [
    "wrong side", "wrong side driving", "wrong way", "one way",
    "one-way", "wrong direction", "opposite direction",
    "ult side", "ulta", "wrong side challan", "wrong side fine",
    "ghar ki taraf", "unauthorized side",
  ],
  "overloading": [
    "overload", "overloading", "over crowded", "overcrowding",
    "extra passenger", "excess load", "over weight", "extra people",
    "overloaded vehicle", "over weight challan",
    "zyada load", "extra bhari", "zayada passenger",
  ],
  "triple riding": [
    "triple", "triple ride", "triple riding", "triple seat",
    "bike three", "two wheeler three", "three people on bike",
    "teen person", "teen sawar", "triple seat bike",
  ],
  "puc": [
    "puc", "pollution", "pollution certificate", "pollution check",
    "emission", "puc certificate", "polution", "puc check",
    "pollution under control", "puc expired", "puc renewal",
    "puc karana hai", "puc kahan milega", "emission test",
  ],
  "number plate": [
    "number plate", "no number plate", "license plate", "registration plate",
    "without plate", "fancy number", "hsrp", "number plate colour",
    "high security plate", "number plate rule", "registration number",
    "number plate cover", "modified number plate",
  ],
  "minor driving": [
    "minor", "minor driving", "child driving", "underage", "under age",
    "juvenile", "under 18", "teen driving", "bacha driving",
    "bachche ka driving", "minor driver", "minor ka driving",
    "under 18 driving", "bacha gadi chala raha hai",
  ],
  "tinted glass": [
    "tinted", "tinted glass", "window film", "tinted windows",
    "dark glass", "sun film", "black film", "tint",
    "tinted glass fine", "tinted windows penalty", "privacy glass",
    "kaanch kaala", "dark kaanch", "tinted challan",
  ],
  "unnecessary honking": [
    "horn", "honking", "no horn", "unnecessary honking", "silent zone",
    "silent zone horn", "no honking", "horn prohibited",
    "pressure horn", "musical horn", "loud horn", "harsh horn",
    "honk mat karo", "horn fine", "honking challan",
    "silence zone", "hospital zone horn",
  ],
  "parking violation": [
    "parking", "no parking", "parking violation", "wrong parking",
    "illegal parking", "parking fine", "parking challan",
    "double parking", "parking ticket", "car parked wrong",
    "no parking zone", "gadi khadi hai galat jagah",
    "parking nhi karna", "tow away", "towing",
  ],
  "tailgating": [
    "tailgate", "tailgating", "following too close", "distance",
    "safe distance", "close driving", "bumper to bumper",
    "pichhe gadi", "close follow", "following distance",
  ],
  "improper overtaking": [
    "overtake", "overtaking", "over take", "cutting",
    "wrong overtaking", "left overtake", "overtaking from left",
    "dangerous overtaking", "aage nikalna", "side se nikalna",
    "wrong side overtake", "cutting lane",
  ],
  "lane cutting": [
    "lane cutting", "lane change", "lane discipline",
    "lane driving", "wrong lane", "middle lane",
    "fast lane", "slow lane", "left lane rule",
    "lane ko follow karna", "lane line cross",
  ],
  "no indicators": [
    "indicator", "indicators", "turn signal", "no indicator",
    "without indicator", "signal nahi diya", "blinker",
    "indicator use", "turn diya nahi", "bina indicator ke",
  ],
  "emergency vehicle": [
    "ambulance", "fire truck", "emergency vehicle", "way to ambulance",
    "give way", "not giving way", "emergency lane",
    "ambulance ko rasta", "ambulance ko side karna",
  ],
  "no registration": [
    "registration", "no registration", "unregistered", "not registered",
    "without registration", "registration expired", "rc expired",
    "registration fine", "temporary registration", "new vehicle registration",
    "registration nhi hai", "rc nhi hai",
  ],
  "expired documents": [
    "expired", "expiry", "renewal", "renew",
    "expired license", "expired registration", "expired puc",
    "expired insurance", "renewal process", "license renewal",
    "renew karana hai", "expire ho gaya",
  ],
  "hit and run": [
    "hit and run", "hit & run", "hit run", "accident run away",
    "bhaag gaya", "accident ke baad bhagna", "leaving accident scene",
    "escape after accident", "vehicle hit and run",
    "marte hain bhagna", "durghatna ke baad bhagna",
  ],
  "driving without headlights": [
    "headlight", "headlights", "no headlight", "without headlight",
    "light nahi jalaya", "bina light", "driving without light",
    "headlight use", "dip beam", "low beam",
  ],
  "high beam": [
    "high beam", "bright light", "dazzling", "dippers",
    "bright headlight", "high beam misuse", "high beam in city",
    "blind kiya", "bright light oncoming", "full light",
    "hige beam", "roshni zyada", "tej roshni",
  ],
  "fog lights": [
    "fog light", "fog lamp", "extra light", "auxiliary light",
    "fog lights misuse", "led bar", "extra lights vehicle",
    "modified lights", "fog light use in city",
  ],
  "modified silencer": [
    "silencer", "exhaust", "modified exhaust", "loud exhaust",
    "pressure horn", "modified horn", "noise pollution",
    "silencer change", "loud pipe", "patakha exhaust",
    "jboor exhaust", "loud silencer fine",
  ],
  "school bus": [
    "school bus", "school van", "school vehicle",
    "school bus safety", "school bus rules", "school transport",
    "school bus colour", "speed governor school bus",
    "bacho ki bus", "school van rule",
  ],
  "pedestrian crossing": [
    "pedestrian", "zebra crossing", "footpath", "crosswalk",
    "pedestrian right of way", "zebra line", "zebra crossing stop",
    "pedestrian walk", "pedestrian safety", "zebra crossing rule",
    "pedestrian ko rasta", "footpath pe gadi",
  ],
  "no u turn": [
    "u turn", "u-turn", "no u-turn", "illegal u turn",
    "u turn prohibited", "turn prohibited",
    "uturn karna", "ghumna mana hai",
  ],
  "toll violation": [
    "toll", "toll tax", "fastag", "fast tag", "toll violation",
    "toll jump", "toll gate", "toll payment",
    "fastag recharge", "fastag fine", "toll skip",
    "toll road", "toll plaza", "fastag khatam",
  ],
  "child safety": [
    "child", "children", "infant", "baby in car",
    "child seat", "car seat", "child restraint",
    "bacha car mein", "bachche ki safety", "rear seat child",
    "children under 14", "baby car seat",
  ],
  "vehicle theft": [
    "stolen", "theft", "stolen vehicle", "vehicle theft",
    "car stolen", "bike stolen", "gadi chori",
    "stolen vehicle report", "stolen vehicle complaint",
    "chori ho gayi", "theft report",
  ],
  "fake documents": [
    "fake", "fake license", "fake document", "forged",
    "duplicate document", "fraud", "fake rc",
    "fake insurance", "forged document",
    "jali document", "nakli driving license",
  ],
  "vehicle scrappage": [
    "scrap", "scrappage", "scrapping", "old vehicle",
    "vehicle scrappage policy", "scrapping policy",
    "scrap yard", "old car scrap", "purani gadi scrap",
    "vehicle scrap value", "registration scrap",
  ],
  "ev rules": [
    "electric vehicle", "ev", "electric car", "electric bike",
    "ev rules", "ev registration", "green plate",
    "electric vehicle subsidy", "fame subsidy",
    "electric scooter", "electric rickshaw",
    "e rickshaw", "ev scrappage",
  ],
  "interstate transfer": [
    "interstate", "inter state", "transfer to other state",
    "nrc", "no objection certificate", "transfer to another state",
    "vehicle shift", "duusre state shift", "state transfer vehicle",
    "interstate transfer", "nrc certificate",
  ],
  "general penalty": [
    "challan", "fine", "penalty", "traffic fine",
    "challan kaise pay karein", "e challan check",
    "challan check online", "challan status",
    "pending challan", "unpaid challan", "late fee challan",
    "challan bharna", "challan dispute",
  ],
};

const STATE_SYNONYMS: Record<string, string[]> = {
  delhi: ["delhi", "dilli", "nct", "new delhi", "ncr", "delhi ncr"],
  maharashtra: ["maharashtra", "mumbai", "pune", "nagpur", "thane", "nashik", "aurangabad", "solapur", "navi mumbai"],
  karnataka: ["karnataka", "bangalore", "bengaluru", "mysore", "mysuru", "mangalore", "hubli", "belgaum"],
  "tamil nadu": ["tamil nadu", "tamilnadu", "chennai", "madras", "coimbatore", "madurai", "trichy", "salem"],
  bihar: ["bihar", "patna", "gaya", "muzaffarpur", "bhagalpur"],
  gujarat: ["gujarat", "ahmedabad", "surat", "vadodara", "baroda", "rajkot", "gandhinagar"],
  "uttar pradesh": ["uttar pradesh", "up", "noida", "lucknow", "ghaziabad", "kanpur", "agra", "varanasi", "meerut"],
  rajasthan: ["rajasthan", "jaipur", "jodhpur", "udaipur", "kota", "ajmer"],
  "west bengal": ["west bengal", "kolkata", "calcutta", "howrah", "durgapur"],
  kerala: ["kerala", "kochi", "trivandrum", "thiruvananthapuram", "kozhikode", "calicut"],
  punjab: ["punjab", "chandigarh", "amritsar", "ludhiana", "jalandhar"],
  haryana: ["haryana", "gurugram", "gurgaon", "faridabad", "panipat", "ambala"],
  "andhra pradesh": ["andhra pradesh", "andhra", "visakhapatnam", "vizag", "vijayawada", "guntur"],
  telangana: ["telangana", "hyderabad", "secunderabad", "warangal"],
  "madhya pradesh": ["madhya pradesh", "mp", "bhopal", "indore", "gwalior", "jabalpur"],
  odisha: ["odisha", "orissa", "bhubaneswar", "cuttack", "puri"],
  assam: ["assam", "guwahati", "dispur"],
  jharkhand: ["jharkhand", "ranchi", "jamshedpur", "dhanbad"],
  goa: ["goa", "panaji", "panjim", "margao"],
};

const VEHICLE_SYNONYMS: Record<string, string[]> = {
  "two-wheeler": [
    "bike", "motorcycle", "scooter", "two wheeler", "2 wheeler", "two-wheeler",
    "moped", "cycle", "splendor", "activa", "passion", "bullet", "royal enfield",
    "super bike", "scooty", "motor cycle",
  ],
  car: [
    "car", "hatchback", "sedan", "suv", "lmv", "light motor vehicle",
    "jeep", "wagon", "wagonr", "swift", "i20", "dzire", "fortuner",
    "creta", "scorpio", "thar", "mini car",
  ],
  truck: [
    "truck", "heavy vehicle", "hmv", "lorry", "heavy motor vehicle",
    "goods carrier", "truck driver", "transporter", "tata truck",
    "ashok leyland", "container", "trailer", "dumper",
  ],
  bus: [
    "bus", "passenger vehicle", "transport vehicle", "commercial vehicle",
    "school bus", "volvo bus", "mini bus", "tempo traveller",
  ],
  auto: [
    "auto", "rickshaw", "auto rickshaw", "three wheeler", "3 wheeler",
    "autorickshaw", "tempo", "tuk tuk",
  ],
  tractor: [
    "tractor", "farm vehicle", "agricultural vehicle", "trolley",
    "tractor trolley",
  ],
  e_rickshaw: [
    "e rickshaw", "e-rickshaw", "electric rickshaw", "battery rickshaw",
    "electric auto",
  ],
};

const QUESTION_WORDS: Record<string, string[]> = {
  fine: [
    "fine", "penalty", "cost", "fee", "amount", "charge", "price", "pay",
    "rupees", "rs", "₹", "kitna fine", "kitna dena", "charge",
    "mujhe kitna bharna hoga", "kitna hai",
  ],
  imprisonment: [
    "jail", "prison", "imprisonment", "arrest", "custody", "sentence",
    "detention", "jail time", "parikh", "jail jana", "kya jail ho sakta hai",
    "saja", "khanika",
  ],
  procedure: [
    "how to", "how do i", "process", "steps", "procedure", "way to",
    "method", "kaise karein", "kaise", "tarika", "kya karna chahiye",
    "what to do", "what should i", "step by step",
  ],
  definition: [
    "what is", "what are", "define", "meaning", "explain", "tell me about",
    "what's", "kya hota hai", "kya hai", "matlab", "meaning of",
    "what does", "how does", "describe",
  ],
  comparison: [
    "difference", "vs", "versus", "compared", "better", "distinguish",
    "compare", "antar", "kya antar hai", "alag",
  ],
  legality: [
    "allowed", "legal", "illegal", "can i", "is it", "allowed hai",
    "kya allowed hai", "legal hai", "illegal hai", "kya kar sakte hain",
    "is it okay", "is it fine",
  ],
  state_variation: [
    "in ", "state", "city", "region", "mein", "mai", "mumbai", "delhi",
    "kolkata", "bangalore", "chennai", "hyderabad",
  ],
};

// ─── Text Processing ────────────────────────────────────────────

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
  "have", "has", "had", "do", "does", "did", "will", "would", "can", "could",
  "shall", "should", "may", "might", "must", "to", "of", "in", "for", "on",
  "with", "at", "by", "from", "as", "into", "through", "during", "before",
  "after", "above", "below", "between", "out", "off", "over", "under",
  "again", "further", "then", "once", "here", "there", "when", "where",
  "why", "how", "all", "any", "both", "each", "few", "more", "most",
  "other", "some", "such", "no", "nor", "not", "only", "own", "same",
  "so", "than", "too", "very", "and", "but", "or", "if", "because",
  "about", "up", "just", "also", "what", "which", "who", "whom", "this",
  "that", "these", "those", "am", "it", "its", "my", "your", "his", "her",
  "our", "their", "me", "him", "them", "please", "tell", "need", "know",
  "want", "like", "get", "give", "make", "take", "come", "go", "see",
  "find", "ask", "explain", "describe", "list", "show", "detail",
  "information", "regarding", "regarding", "thing", "things",
  "yeah", "yes", "no", "nahi", "haan", "ok", "okay", "kya",
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

export function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();
}

// ─── Levenshtein Distance ───────────────────────────────────────

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[m][n];
}

export function fuzzyMatch(word: string, target: string): boolean {
  const w = word.toLowerCase();
  const t = target.toLowerCase();
  if (w === t) return true;
  if (w.includes(t) || t.includes(w)) return true;
  return levenshteinDistance(w, t) <= Math.max(2, Math.floor(t.length / 3));
}

// ─── Entity Extraction ───────────────────────────────────────────

export interface ExtractedEntities {
  violation: string | null;
  section: string | null;
  state: string | null;
  vehicleType: string | null;
  offenseNumber: "first" | "repeat" | null;
  intent: string;
}

function extractSection(text: string): string | null {
  const match = text.match(/section\s*(\d{1,3}[a-z]?)/i);
  if (match) return match[1].toLowerCase();
  const bareMatch = text.match(/\b(1\d\d|2\d\d|3\d\d)\b/);
  if (bareMatch) return bareMatch[1];
  return null;
}

function extractOffenseNumber(text: string): "first" | "repeat" | null {
  const n = normalizeText(text);
  if (/\bfirst\b/.test(n) || /\b1st\b/.test(n)) return "first";
  if (/\brepeat\b/.test(n) || /\bsecond\b/.test(n) || /\b2nd\b/.test(n) || /\bsubsequent\b/.test(n)) return "repeat";
  return null;
}

function determineIntent(text: string): string {
  const n = normalizeText(text);
  const scores: Record<string, number> = {};

  for (const [intent, words] of Object.entries(QUESTION_WORDS)) {
    scores[intent] = 0;
    for (const w of words) {
      const idx = n.indexOf(w);
      if (idx >= 0) {
        scores[intent] += w.length;
        if (idx === 0) scores[intent] += 3;
      }
    }
  }

  let best = "general";
  let bestScore = 0;
  for (const [intent, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }

  if (bestScore === 0) {
    if (/\b(?:what|how|why|when|where|which)\b/.test(n) || /\bkya\b/.test(n) || /\bkaise\b/.test(n)) {
      return "definition";
    }
    if (/\b(?:can|is it|allowed|legal|okay|fine)\b/.test(n)) {
      return "legality";
    }
  }

  return best;
}

export function extractEntities(text: string): ExtractedEntities {
  const n = normalizeText(text);

  // Extract section number first — highest priority
  const section: string | null = extractSection(text);

  // Extract violation using fuzzy matching across all synonyms
  let violation: string | null = null;
  let bestViolationScore = 0;

  for (const [violationName, synonyms] of Object.entries(VIOLATION_SYNONYMS)) {
    let score = 0;
    for (const syn of synonyms) {
      if (n.includes(syn)) {
        score += syn.length;
      } else {
        // Try fuzzy word-level matching
        const synTokens = syn.split(" ");
        const nTokens = n.split(" ");
        let fuzzyHits = 0;
        for (const st of synTokens) {
          if (st.length < 3) continue;
          for (const nt of nTokens) {
            if (nt.length < 3) continue;
            if (fuzzyMatch(st, nt)) {
              fuzzyHits++;
              break;
            }
          }
        }
        if (synTokens.length > 0) {
          score += (fuzzyHits / synTokens.length) * (syn.length * 0.5);
        }
      }
    }
    if (score > bestViolationScore) {
      bestViolationScore = score;
      violation = violationName;
    }
  }

  // If no violation found by synonym, try section number lookup
  if (!violation && section && SECTION_NUMBERS.has(section)) {
    const mapped = SECTION_VIOLATION_MAP[section];
    if (mapped && mapped.length > 0) {
      violation = mapped[0];
      // Also try to match with context from query text
    }
  }

  // Extract state
  let state: string | null = null;
  let bestStateScore = 0;
  for (const [stateName, synonyms] of Object.entries(STATE_SYNONYMS)) {
    let score = 0;
    for (const syn of synonyms) {
      if (n.includes(syn)) {
        score += syn.length;
      } else {
        const sTokens = syn.split(" ");
        const nTokens = n.split(" ");
        for (const st of sTokens) {
          if (st.length < 3) continue;
          for (const nt of nTokens) {
            if (nt.length < 3) continue;
            if (fuzzyMatch(st, nt)) {
              score += Math.min(st.length, nt.length) * 0.5;
              break;
            }
          }
        }
      }
    }
    if (score > bestStateScore) {
      bestStateScore = score;
      state = stateName;
    }
  }

  // Extract vehicle type
  let vehicleType: string | null = null;
  let bestVehicleScore = 0;
  for (const [vehicleName, synonyms] of Object.entries(VEHICLE_SYNONYMS)) {
    let score = 0;
    for (const syn of synonyms) {
      if (n.includes(syn)) {
        score += syn.length;
      }
    }
    if (score > bestVehicleScore) {
      bestVehicleScore = score;
      vehicleType = vehicleName;
    }
  }

  return {
    violation,
    section,
    state,
    vehicleType,
    offenseNumber: extractOffenseNumber(text),
    intent: determineIntent(text),
  };
}

// ─── Query Understanding ────────────────────────────────────────

export interface ParsedQuery {
  normalized: string;
  tokens: string[];
  entities: ExtractedEntities;
}

export function parseQuery(text: string): ParsedQuery {
  return {
    normalized: normalizeText(text),
    tokens: tokenize(text),
    entities: extractEntities(text),
  };
}

// ─── Context Manager ────────────────────────────────────────────

export interface ConversationContext {
  lastViolation: string | null;
  lastState: string | null;
  lastVehicleType: string | null;
  turnCount: number;
}

export function buildContext(
  prevContext: ConversationContext | null,
  currentEntities: ExtractedEntities
): ConversationContext {
  return {
    lastViolation: currentEntities.violation || prevContext?.lastViolation || null,
    lastState: currentEntities.state || prevContext?.lastState || null,
    lastVehicleType: currentEntities.vehicleType || prevContext?.lastVehicleType || null,
    turnCount: (prevContext?.turnCount || 0) + 1,
  };
}
