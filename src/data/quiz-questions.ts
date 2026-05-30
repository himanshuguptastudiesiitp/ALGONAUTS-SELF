// ============================================================================
// DriveLegal AI — Traffic Law Quiz Questions
// For the Learn mode / Gamification feature
// ============================================================================

// ---------------------------------------------------------------------------
// Types & Interfaces
// ---------------------------------------------------------------------------

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface QuizOption {
  /** Option identifier (a, b, c, d) */
  id: 'a' | 'b' | 'c' | 'd';
  /** Option text */
  text: string;
}

export interface QuizQuestion {
  /** Unique question ID */
  id: string;
  /** The question text */
  question: string;
  /** Four options */
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
  /** Correct answer ID */
  correctAnswer: 'a' | 'b' | 'c' | 'd';
  /** Explanation shown after answering */
  explanation: string;
  /** MV Act section reference (if applicable) */
  sectionReference?: string;
  /** Difficulty level */
  difficulty: Difficulty;
  /** Category / topic */
  category: string;
  /** Points awarded for correct answer */
  points: number;
  /** Hint (shown if the user requests one) */
  hint?: string;
}

// ---------------------------------------------------------------------------
// Quiz Questions (20 questions)
// ---------------------------------------------------------------------------

export const quizQuestions: QuizQuestion[] = [
  // ── EASY ────────────────────────────────────────────────────────────
  {
    id: 'q1',
    question: 'What is the minimum fine for driving without a valid driving licence under the amended Motor Vehicles Act?',
    options: [
      { id: 'a', text: '₹500' },
      { id: 'b', text: '₹1,000' },
      { id: 'c', text: '₹5,000' },
      { id: 'd', text: '₹10,000' },
    ],
    correctAnswer: 'c',
    explanation: 'Under Section 181 of the MV Act (as amended in 2019), the fine for driving without a valid licence has been increased from ₹500 to ₹5,000.',
    sectionReference: 'Section 181',
    difficulty: 'easy',
    category: 'Licensing',
    points: 10,
    hint: 'The 2019 amendment increased most fines by 5x or more.',
  },
  {
    id: 'q2',
    question: 'What is the fine for riding a two-wheeler without wearing a helmet?',
    options: [
      { id: 'a', text: '₹100' },
      { id: 'b', text: '₹500' },
      { id: 'c', text: '₹1,000' },
      { id: 'd', text: '₹2,000' },
    ],
    correctAnswer: 'c',
    explanation: 'The fine for not wearing a helmet is ₹1,000 under the amended MV Act. Additionally, the driving licence can be suspended for 3 months.',
    sectionReference: 'Section 188',
    difficulty: 'easy',
    category: 'Safety',
    points: 10,
    hint: 'The old fine was only ₹100.',
  },
  {
    id: 'q3',
    question: 'What is the legal blood alcohol content (BAC) limit for drivers in India?',
    options: [
      { id: 'a', text: '0 mg per 100 ml' },
      { id: 'b', text: '30 mg per 100 ml' },
      { id: 'c', text: '50 mg per 100 ml' },
      { id: 'd', text: '80 mg per 100 ml' },
    ],
    correctAnswer: 'b',
    explanation: 'In India, the legal BAC limit is 30 mg of alcohol per 100 ml of blood (0.03%). This is lower than many Western countries (which allow 0.05% or 0.08%).',
    sectionReference: 'Section 185',
    difficulty: 'easy',
    category: 'Drunk Driving',
    points: 10,
    hint: 'India has one of the strictest BAC limits in the world.',
  },
  {
    id: 'q4',
    question: 'Which side of the road should you drive on in India?',
    options: [
      { id: 'a', text: 'Right side' },
      { id: 'b', text: 'Left side' },
      { id: 'c', text: 'Either side' },
      { id: 'd', text: 'Centre of the road' },
    ],
    correctAnswer: 'b',
    explanation: 'India follows left-hand traffic (LHT). Vehicles must drive on the left side of the road. This was inherited from British colonial rule.',
    difficulty: 'easy',
    category: 'General Rules',
    points: 10,
  },
  {
    id: 'q5',
    question: 'What is the minimum age to obtain a driving licence for a motor vehicle (without gear) in India?',
    options: [
      { id: 'a', text: '14 years' },
      { id: 'b', text: '16 years' },
      { id: 'c', text: '18 years' },
      { id: 'd', text: '21 years' },
    ],
    correctAnswer: 'b',
    explanation: 'The minimum age to obtain a driving licence for a gearless motor vehicle (up to 50cc) is 16 years. For vehicles with gear, the minimum age is 18 years.',
    sectionReference: 'Section 4',
    difficulty: 'easy',
    category: 'Licensing',
    points: 10,
    hint: 'The age differs for geared vs gearless vehicles.',
  },

  // ── MEDIUM ──────────────────────────────────────────────────────────
  {
    id: 'q6',
    question: 'What is the fine for a first-time drunk driving offence under the 2019 amended MV Act?',
    options: [
      { id: 'a', text: '₹2,000' },
      { id: 'b', text: '₹5,000' },
      { id: 'c', text: '₹10,000' },
      { id: 'd', text: '₹15,000' },
    ],
    correctAnswer: 'c',
    explanation: 'The fine for first-time drunk driving is ₹10,000 (up from ₹2,000 under the old Act). It also carries imprisonment of up to 6 months. Repeat offence attracts ₹15,000 and up to 2 years imprisonment.',
    sectionReference: 'Section 185',
    difficulty: 'medium',
    category: 'Drunk Driving',
    points: 20,
  },
  {
    id: 'q7',
    question: 'Under the Good Samaritan Law (Section 134A), which of the following protections is provided to a bystander who helps an accident victim?',
    options: [
      { id: 'a', text: 'Cash reward of ₹5,000 from the government' },
      { id: 'b', text: 'Free vehicle insurance for one year' },
      { id: 'c', text: 'Protection from civil or criminal liability' },
      { id: 'd', text: 'Free legal representation in all cases' },
    ],
    correctAnswer: 'c',
    explanation: 'The Good Samaritan Law (Section 134A of the MV Act) protects any person who renders emergency assistance to a road accident victim from any civil or criminal liability. They cannot be compelled to disclose their identity and hospitals must provide immediate treatment.',
    sectionReference: 'Section 134A',
    difficulty: 'medium',
    category: 'Good Samaritan Law',
    points: 20,
  },
  {
    id: 'q8',
    question: 'What is the maximum punishment for juvenile driving offences under the amended MV Act?',
    options: [
      { id: 'a', text: '₹5,000 fine only' },
      { id: 'b', text: '₹25,000 fine + 3 years imprisonment for guardian' },
      { id: 'c', text: '₹10,000 fine + 1 year imprisonment' },
      { id: 'd', text: '₹50,000 fine only' },
    ],
    correctAnswer: 'b',
    explanation: 'Under Section 182, if a juvenile drives a vehicle, the guardian/owner faces a fine of ₹25,000 and imprisonment of up to 3 years. The vehicle registration may also be cancelled for 12 months.',
    sectionReference: 'Section 182',
    difficulty: 'medium',
    category: 'Juvenile Laws',
    points: 20,
  },
  {
    id: 'q9',
    question: 'What is the fine for not giving way to an emergency vehicle (ambulance, fire engine)?',
    options: [
      { id: 'a', text: '₹1,000' },
      { id: 'b', text: '₹5,000' },
      { id: 'c', text: '₹10,000' },
      { id: 'd', text: '₹2,000' },
    ],
    correctAnswer: 'c',
    explanation: 'Under Section 194E (introduced in 2019), the fine for not giving way to an emergency vehicle is ₹10,000. This is a new provision that did not exist in the 1988 Act.',
    sectionReference: 'Section 194E',
    difficulty: 'medium',
    category: 'Traffic Rules',
    points: 20,
  },
  {
    id: 'q10',
    question: 'What does PUC stand for in the context of vehicle compliance?',
    options: [
      { id: 'a', text: 'Public Utility Certificate' },
      { id: 'b', text: 'Pollution Under Control' },
      { id: 'c', text: 'Permit for Urban Commuting' },
      { id: 'd', text: 'Passenger Usage Certificate' },
    ],
    correctAnswer: 'b',
    explanation: 'PUC stands for Pollution Under Control. Every motor vehicle must carry a valid PUC certificate that confirms the vehicle\'s emissions are within prescribed limits. The fine for not having a PUC is ₹10,000.',
    sectionReference: 'Section 190(2)',
    difficulty: 'medium',
    category: 'Documentation',
    points: 20,
  },
  {
    id: 'q11',
    question: 'How much additional fine is charged per extra tonne when a goods vehicle is found overloaded?',
    options: [
      { id: 'a', text: '₹500 per extra tonne' },
      { id: 'b', text: '₹1,000 per extra tonne' },
      { id: 'c', text: '₹2,000 per extra tonne' },
      { id: 'd', text: '₹5,000 per extra tonne' },
    ],
    correctAnswer: 'c',
    explanation: 'Under Section 194, the base fine for overloading is ₹20,000, plus ₹2,000 for every extra tonne (or part thereof). The old fine was ₹2,000 plus ₹1,000 per extra tonne.',
    sectionReference: 'Section 194',
    difficulty: 'medium',
    category: 'Vehicle Compliance',
    points: 20,
  },
  {
    id: 'q12',
    question: 'Which section of the Motor Vehicles Act deals with hit-and-run accidents?',
    options: [
      { id: 'a', text: 'Section 177' },
      { id: 'b', text: 'Section 134' },
      { id: 'c', text: 'Section 185' },
      { id: 'd', text: 'Section 196' },
    ],
    correctAnswer: 'b',
    explanation: 'Section 134 of the MV Act mandates the duty of the driver to stop, render assistance, and report the accident to the nearest police station. Failure to do so is a serious offence with fines up to ₹50,000 and imprisonment.',
    sectionReference: 'Section 134',
    difficulty: 'medium',
    category: 'Accident Laws',
    points: 20,
  },

  // ── HARD ────────────────────────────────────────────────────────────
  {
    id: 'q13',
    question: 'Under the Motor Vehicles Amendment Act 2019, what is the compensation amount from the Motor Vehicle Accident Fund for hit-and-run death cases?',
    options: [
      { id: 'a', text: '₹25,000' },
      { id: 'b', text: '₹50,000' },
      { id: 'c', text: '₹2,00,000' },
      { id: 'd', text: '₹5,00,000' },
    ],
    correctAnswer: 'c',
    explanation: 'Under the 2019 amendment, a Motor Vehicle Accident Fund was established. It provides ₹2,00,000 (₹2 lakh) compensation for death in hit-and-run cases and ₹50,000 for grievous injury.',
    sectionReference: 'Section 161',
    difficulty: 'hard',
    category: 'Compensation',
    points: 30,
    hint: 'The 2019 amendment established a special fund for accident victims.',
  },
  {
    id: 'q14',
    question: 'What is the penalty for a vehicle manufacturer who fails to comply with motor vehicle safety standards under the amended Act?',
    options: [
      { id: 'a', text: '₹1 lakh' },
      { id: 'b', text: '₹10 lakh' },
      { id: 'c', text: '₹100 crore' },
      { id: 'd', text: '₹500 crore' },
    ],
    correctAnswer: 'c',
    explanation: 'Under the 2019 amendment, manufacturers can face a penalty of up to ₹100 crore for failing to comply with safety standards. Additionally, the government can order a recall of defective vehicles.',
    sectionReference: 'Section 182A-182B',
    difficulty: 'hard',
    category: 'Manufacturer Liability',
    points: 30,
    hint: 'The 2019 Act introduced vehicle recall provisions for the first time.',
  },
  {
    id: 'q15',
    question: 'Which of the following is NOT a valid ground for suspension of a driving licence?',
    options: [
      { id: 'a', text: 'Exceeding the speed limit by more than 20 km/h' },
      { id: 'b', text: 'Having an unpaid parking fine' },
      { id: 'c', text: 'Accumulating too many traffic violation points' },
      { id: 'd', text: 'Being convicted of drunk driving' },
    ],
    correctAnswer: 'b',
    explanation: 'An unpaid parking fine alone is not a ground for licence suspension. However, the licence can be suspended for overspeeding, drunk driving, accumulation of violation points, dangerous driving, and other serious offences under Section 19 of the MV Act.',
    sectionReference: 'Section 19',
    difficulty: 'hard',
    category: 'Licensing',
    points: 30,
  },
  {
    id: 'q16',
    question: 'A hospital refuses to treat a road accident victim brought in by a Good Samaritan. Under which section can the hospital be penalised?',
    options: [
      { id: 'a', text: 'Section 134A of the MV Act' },
      { id: 'b', text: 'Section 357C of the CrPC' },
      { id: 'c', text: 'Both (a) and (b)' },
      { id: 'd', text: 'Neither — hospitals have discretion' },
    ],
    correctAnswer: 'c',
    explanation: 'Both Section 134A of the MV Act (Good Samaritan provisions) and Section 357C of the Code of Criminal Procedure mandate that hospitals provide immediate first aid and stabilisation to accident victims regardless of medico-legal formalities or payment.',
    sectionReference: 'Section 134A + CrPC 357C',
    difficulty: 'hard',
    category: 'Good Samaritan Law',
    points: 30,
  },
  {
    id: 'q17',
    question: 'Under the 2019 MV Act amendment, what is the maximum imprisonment for causing death by dangerous driving?',
    options: [
      { id: 'a', text: 'Up to 2 years' },
      { id: 'b', text: 'Up to 5 years' },
      { id: 'c', text: 'Up to 7 years' },
      { id: 'd', text: 'Up to 10 years' },
    ],
    correctAnswer: 'c',
    explanation: 'Section 304A IPC (read with Section 184 of MV Act) provides for imprisonment up to 7 years for causing death by rash or negligent driving. The 2019 MV Act also increased the fine to ₹5,000 (first offence) and ₹10,000 (repeat).',
    sectionReference: 'Section 184 + IPC 304A',
    difficulty: 'hard',
    category: 'Criminal Liability',
    points: 30,
    hint: 'This involves IPC provisions in addition to the MV Act.',
  },
  {
    id: 'q18',
    question: 'What is the validity period of a Pollution Under Control (PUC) certificate for a petrol vehicle?',
    options: [
      { id: 'a', text: '3 months' },
      { id: 'b', text: '6 months' },
      { id: 'c', text: '1 year' },
      { id: 'd', text: '2 years' },
    ],
    correctAnswer: 'b',
    explanation: 'A PUC certificate is valid for 6 months for petrol vehicles and 1 year for new vehicles (within the first year of registration). After that, it must be renewed every 6 months.',
    sectionReference: 'Rule 115',
    difficulty: 'hard',
    category: 'Documentation',
    points: 30,
  },
  {
    id: 'q19',
    question: 'Under the amended MV Act, what is the fine for an aggregator (like Uber/Ola) that violates licensing conditions?',
    options: [
      { id: 'a', text: '₹5,000' },
      { id: 'b', text: '₹25,000' },
      { id: 'c', text: '₹1,00,000' },
      { id: 'd', text: '₹25,00,000 (₹25 lakh)' },
    ],
    correctAnswer: 'c',
    explanation: 'Under Section 93 of the amended MV Act, aggregators (ride-hailing platforms) that violate licensing conditions can be fined up to ₹1,00,000. This is a new provision introduced in 2019 to regulate app-based taxi services.',
    sectionReference: 'Section 93',
    difficulty: 'hard',
    category: 'Commercial Transport',
    points: 30,
  },
  {
    id: 'q20',
    question: 'What is the "Golden Hour" in the context of road accident emergency response?',
    options: [
      { id: 'a', text: 'The first 15 minutes after an accident' },
      { id: 'b', text: 'The first 60 minutes after a traumatic injury' },
      { id: 'c', text: 'The time between sunrise and 7 AM' },
      { id: 'd', text: 'The time window to report an accident to police' },
    ],
    correctAnswer: 'b',
    explanation: 'The "Golden Hour" refers to the first 60 minutes after a traumatic injury, during which prompt medical treatment can significantly improve survival outcomes. The MV Act 2019 emphasises cashless treatment during this period at any hospital, public or private.',
    sectionReference: 'Section 134A',
    difficulty: 'hard',
    category: 'Emergency Response',
    points: 30,
    hint: 'This concept is central to the Good Samaritan Law provisions.',
  },
];

// ---------------------------------------------------------------------------
// Helper Functions
// ---------------------------------------------------------------------------

/** Get questions by difficulty level */
export function getQuestionsByDifficulty(difficulty: Difficulty): QuizQuestion[] {
  return quizQuestions.filter((q) => q.difficulty === difficulty);
}

/** Get questions by category */
export function getQuestionsByCategory(category: string): QuizQuestion[] {
  return quizQuestions.filter(
    (q) => q.category.toLowerCase() === category.toLowerCase(),
  );
}

/** Get a random set of N questions, optionally filtered by difficulty */
export function getRandomQuestions(
  count: number,
  difficulty?: Difficulty,
): QuizQuestion[] {
  const pool = difficulty
    ? quizQuestions.filter((q) => q.difficulty === difficulty)
    : [...quizQuestions];
  const shuffled = pool.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

/** Get all unique categories */
export function getQuizCategories(): string[] {
  return [...new Set(quizQuestions.map((q) => q.category))];
}

/** Calculate score from answers */
export function calculateScore(
  answers: Record<string, 'a' | 'b' | 'c' | 'd'>,
): { correct: number; total: number; score: number; maxScore: number } {
  let correct = 0;
  let score = 0;
  let maxScore = 0;
  const total = Object.keys(answers).length;
  for (const [questionId, answer] of Object.entries(answers)) {
    const question = quizQuestions.find((q) => q.id === questionId);
    if (question) {
      maxScore += question.points;
      if (question.correctAnswer === answer) {
        correct++;
        score += question.points;
      }
    }
  }
  return { correct, total, score, maxScore };
}
