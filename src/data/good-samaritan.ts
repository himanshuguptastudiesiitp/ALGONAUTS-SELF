// ============================================================================
// DriveLegal AI — Good Samaritan Law Data
// Motor Vehicles (Amendment) Act, 2019 — Section 134A
// ============================================================================

// ---------------------------------------------------------------------------
// Types & Interfaces
// ---------------------------------------------------------------------------

export interface LegalProvision {
  /** Provision ID */
  id: string;
  /** Short title */
  title: string;
  /** Section reference */
  section: string;
  /** Detailed text of the provision */
  text: string;
  /** Key takeaway in simple language */
  simpleSummary: string;
}

export interface Protection {
  /** Protection ID */
  id: string;
  /** Protection title */
  title: string;
  /** Icon for UI display */
  icon: string;
  /** Detailed description */
  description: string;
  /** Legal basis / reference */
  legalBasis: string;
}

export interface EmergencyStep {
  /** Step number */
  step: number;
  /** Step title */
  title: string;
  /** Step description */
  description: string;
  /** Icon */
  icon: string;
  /** Important warnings or cautions */
  caution?: string;
  /** Dos and Don'ts */
  dos?: string[];
  donts?: string[];
}

export interface EmergencyContact {
  /** Service name */
  name: string;
  /** Phone number */
  number: string;
  /** Description */
  description: string;
  /** Icon */
  icon: string;
  /** Whether this is a toll-free number */
  tollFree: boolean;
  /** Available 24/7? */
  available24x7: boolean;
}

export interface FAQ {
  /** Question */
  question: string;
  /** Answer */
  answer: string;
}

export interface GoodSamaritanData {
  /** Law overview */
  overview: {
    title: string;
    introduction: string;
    enactedDate: string;
    effectiveDate: string;
    amendment: string;
  };
  /** Legal provisions */
  provisions: LegalProvision[];
  /** Key protections */
  protections: Protection[];
  /** Step-by-step accident response guide */
  accidentResponseGuide: EmergencyStep[];
  /** Emergency contacts */
  emergencyContacts: EmergencyContact[];
  /** Hospital obligations */
  hospitalObligations: string[];
  /** Police obligations */
  policeObligations: string[];
  /** Frequently asked questions */
  faqs: FAQ[];
  /** Relevant Supreme Court guidelines */
  supremeCourtGuidelines: string[];
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

export const goodSamaritanData: GoodSamaritanData = {
  overview: {
    title: 'Good Samaritan Law — Section 134A, Motor Vehicles Act',
    introduction:
      'The Good Samaritan Law protects individuals who voluntarily help road accident victims from legal hassles. Enacted to encourage bystander assistance, it ensures that anyone who helps an injured person is not subjected to civil or criminal liability, is not forced to reveal their identity, and is not compelled to appear as a witness. The law also mandates that hospitals provide immediate cashless treatment during the "Golden Hour".',
    enactedDate: '2019-08-09',
    effectiveDate: '2019-09-01',
    amendment: 'Motor Vehicles (Amendment) Act, 2019 — Section 134A',
  },

  provisions: [
    {
      id: 'prov-1',
      title: 'Protection from Liability',
      section: 'Section 134A(1)',
      text: 'A Good Samaritan shall not be liable for any civil or criminal action for any injury to or death of the victim of an accident, caused due to the Good Samaritan\'s negligence in acting or failing to act while rendering emergency medical or non-medical care or assistance.',
      simpleSummary: 'You cannot be sued or prosecuted for trying to help an accident victim, even if things don\'t go perfectly.',
    },
    {
      id: 'prov-2',
      title: 'Right to Anonymity',
      section: 'Section 134A(2)',
      text: 'A Good Samaritan who has informed the police or emergency services about a road accident victim shall not be compelled to disclose his/her name, identity, address or any personal details.',
      simpleSummary: 'You have the right to remain anonymous. No one can force you to reveal your identity.',
    },
    {
      id: 'prov-3',
      title: 'No Detention by Police',
      section: 'Section 134A(3)',
      text: 'No police officer or any other person shall compel a Good Samaritan to reveal his/her name, identity or personal details for the purposes of investigation or any other purpose.',
      simpleSummary: 'The police cannot detain you, interrogate you, or force you to give personal information just because you helped an accident victim.',
    },
    {
      id: 'prov-4',
      title: 'No Compulsory Court Appearance',
      section: 'Section 134A(4)',
      text: 'If a Good Samaritan voluntarily chooses to become a witness in the case, the examination-in-chief shall be recorded on the same day. Cross-examination shall not be permitted on more than one occasion. Video conferencing for testimony shall be permitted.',
      simpleSummary: 'You cannot be forced to appear in court. If you volunteer, your testimony is taken quickly and conveniently, including via video call.',
    },
    {
      id: 'prov-5',
      title: 'Mandatory Hospital Treatment',
      section: 'Section 134A read with Section 162',
      text: 'All hospitals, whether public or private, shall provide immediate medical treatment to road accident victims brought during the "Golden Hour" without insisting on medico-legal formalities or upfront payment.',
      simpleSummary: 'Every hospital MUST treat accident victims immediately — no paperwork, no advance payment required during the Golden Hour.',
    },
  ],

  protections: [
    {
      id: 'protect-1',
      title: 'Legal Immunity',
      icon: '🛡️',
      description:
        'Complete protection from civil and criminal liability. You cannot be sued or arrested for providing assistance to a road accident victim, even if the outcome is adverse.',
      legalBasis: 'Section 134A(1), MV Act 2019',
    },
    {
      id: 'protect-2',
      title: 'Right to Anonymity',
      icon: '🕶️',
      description:
        'Your personal identity is protected. No authority — police, hospital, or insurance company — can compel you to reveal your name, address, or any identifying information.',
      legalBasis: 'Section 134A(2)-(3), MV Act 2019',
    },
    {
      id: 'protect-3',
      title: 'No Police Harassment',
      icon: '👮',
      description:
        'The police cannot detain, question, or harass you for helping an accident victim. You have the right to leave after providing assistance.',
      legalBasis: 'Section 134A(3), MV Act 2019; Supreme Court guidelines in Savelife Foundation v. Union of India',
    },
    {
      id: 'protect-4',
      title: 'No Court Compulsion',
      icon: '⚖️',
      description:
        'You cannot be compelled to appear as a witness in court. If you voluntarily offer testimony, accommodations like video conferencing and single-day examination are mandated.',
      legalBasis: 'Section 134A(4), MV Act 2019',
    },
    {
      id: 'protect-5',
      title: 'Cashless Treatment',
      icon: '🏥',
      description:
        'The accident victim is entitled to cashless treatment during the Golden Hour (first 60 minutes) at any hospital — public or private. The hospital cannot refuse or demand payment.',
      legalBasis: 'Section 162, MV Act 2019; Supreme Court Order in Pt. Parmanand Katara v. Union of India',
    },
    {
      id: 'protect-6',
      title: 'Reward & Recognition',
      icon: '🏆',
      description:
        'The Central and State Governments may provide financial incentives, awards, or certificates of appreciation to Good Samaritans who save lives.',
      legalBasis: 'Section 134A (enabling provision), MV Act 2019',
    },
  ],

  accidentResponseGuide: [
    {
      step: 1,
      title: 'Ensure Your Safety First',
      description:
        'Before approaching the accident scene, make sure it is safe for you. Check for oncoming traffic, fire, fuel leaks, or other hazards. Park your vehicle safely to the side with hazard lights on.',
      icon: '⚠️',
      caution: 'Do NOT put yourself in danger. If the scene is unsafe (fire, high-speed traffic), call emergency services first.',
      dos: [
        'Turn on your hazard lights',
        'Park away from the accident zone',
        'Stay alert for oncoming traffic',
      ],
      donts: [
        'Do NOT run into the middle of a highway',
        'Do NOT approach if there is fire or smoke',
      ],
    },
    {
      step: 2,
      title: 'Call Emergency Services',
      description:
        'Immediately call 112 (universal emergency number) or 108 (ambulance). Provide the exact location, number of injured persons, and nature of injuries if visible.',
      icon: '📞',
      dos: [
        'Call 112 or 108 immediately',
        'Share the exact location (use Google Maps if needed)',
        'Mention the number of victims and severity',
        'Stay on the line until instructed otherwise',
      ],
      donts: [
        'Do NOT delay calling for help',
        'Do NOT assume someone else has already called',
      ],
    },
    {
      step: 3,
      title: 'Provide Basic First Aid (If Trained)',
      description:
        "If you have first-aid knowledge, provide basic assistance: control bleeding with a clean cloth, keep the victim's airway clear, and keep them warm. Do NOT move the victim unless absolutely necessary (risk of spinal injury).",
      icon: '🩹',
      caution: 'If you are not trained, simply keep the victim comfortable and wait for medical help. Your presence and emotional support matter.',
      dos: [
        'Apply pressure to stop bleeding using a clean cloth',
        "Keep the victim's head slightly elevated if conscious",
        'Keep the victim warm with a blanket or clothing',
        'Talk to the victim to keep them conscious',
      ],
      donts: [
        'Do NOT move the victim unnecessarily (risk of spinal injury)',
        'Do NOT give water to an unconscious person',
        'Do NOT remove a helmet from a motorcyclist',
        'Do NOT try to set broken bones',
      ],
    },
    {
      step: 4,
      title: 'Transport to Nearest Hospital',
      description:
        'If the ambulance is delayed and the victim needs urgent care, transport them to the nearest hospital. Under the Good Samaritan Law, any hospital MUST provide immediate treatment. You cannot be turned away.',
      icon: '🚗',
      dos: [
        'Take the victim to the nearest hospital (not the best hospital — the nearest one)',
        'Support the victim\'s head and neck during transport',
        'Drive carefully — do not cause a second accident',
      ],
      donts: [
        'Do NOT waste time choosing a hospital — go to the nearest one',
        'Do NOT leave the victim alone in the vehicle',
      ],
    },
    {
      step: 5,
      title: 'Inform the Hospital',
      description:
        'At the hospital, inform the staff that this is a road accident case. Under Section 134A and Section 162 of the MV Act, the hospital is legally obligated to provide immediate cashless treatment during the Golden Hour without demanding any paperwork or payment.',
      icon: '🏥',
      dos: [
        'State clearly: "This is a road accident victim — Golden Hour treatment is required"',
        'Provide whatever information you know about the accident',
        'You may leave after handing over the victim to the hospital',
      ],
      donts: [
        'Do NOT let the hospital refuse treatment or demand advance payment',
        'Do NOT feel obligated to pay for the victim\'s treatment',
      ],
    },
    {
      step: 6,
      title: 'Exercise Your Rights',
      description:
        'You have the RIGHT to remain anonymous. You do NOT need to provide your name, phone number, address, or any personal details to the hospital or police. You can simply leave after ensuring the victim is being treated.',
      icon: '🛡️',
      dos: [
        'Know your rights — you are protected under Section 134A',
        'You may voluntarily provide details, but it is your choice',
        'Leave if you feel uncomfortable or if the police try to detain you',
      ],
      donts: [
        'Do NOT feel pressured to give personal details',
        'Do NOT sign any documents you are not comfortable with',
        'Do NOT let anyone intimidate you for helping',
      ],
    },
  ],

  emergencyContacts: [
    {
      name: 'Universal Emergency Number',
      number: '112',
      description: 'Single emergency number for police, ambulance, and fire. Works across India.',
      icon: '🆘',
      tollFree: true,
      available24x7: true,
    },
    {
      name: 'Ambulance / Emergency Medical Services',
      number: '108',
      description: 'Government ambulance service available in most states. Free of charge.',
      icon: '🚑',
      tollFree: true,
      available24x7: true,
    },
    {
      name: 'Police',
      number: '100',
      description: 'Police emergency helpline for immediate assistance.',
      icon: '👮',
      tollFree: true,
      available24x7: true,
    },
    {
      name: 'Fire Services',
      number: '101',
      description: 'Fire emergency services for fire, explosion, or chemical hazards.',
      icon: '🚒',
      tollFree: true,
      available24x7: true,
    },
    {
      name: 'Ambulance (Alternate)',
      number: '102',
      description: 'Alternate ambulance number operated by NHM (National Health Mission).',
      icon: '🏥',
      tollFree: true,
      available24x7: true,
    },
    {
      name: 'Road Accident Emergency (MoRTH)',
      number: '1073',
      description: 'Ministry of Road Transport & Highways accident information helpline.',
      icon: '🛣️',
      tollFree: true,
      available24x7: true,
    },
    {
      name: 'Women Helpline',
      number: '1091',
      description: 'Women\'s emergency helpline for safety-related issues.',
      icon: '👩',
      tollFree: true,
      available24x7: true,
    },
    {
      name: 'Child Helpline',
      number: '1098',
      description: 'Emergency helpline for children in distress.',
      icon: '👶',
      tollFree: true,
      available24x7: true,
    },
    {
      name: 'National Highway Toll-Free',
      number: '1033',
      description: 'NHAI toll-free number for highway-related issues and emergencies.',
      icon: '🛤️',
      tollFree: true,
      available24x7: true,
    },
  ],

  hospitalObligations: [
    'Every hospital — public or private — MUST provide immediate emergency medical treatment to road accident victims.',
    'No hospital can refuse treatment or demand advance payment during the Golden Hour.',
    'Medico-legal formalities (FIR, MLC) should NOT delay treatment.',
    'Hospitals must inform the nearest police station about the accident within a reasonable time.',
    'Hospitals that refuse to treat accident victims can face action under Section 357C of the CrPC and Section 134A of the MV Act.',
    'Cashless treatment during the Golden Hour is reimbursed by the Motor Vehicle Accident Fund or state health insurance schemes.',
    'Hospitals must display information about the Good Samaritan Law prominently.',
  ],

  policeObligations: [
    'Police shall NOT compel a Good Samaritan to disclose personal information.',
    'Police shall NOT detain or harass a Good Samaritan at the police station.',
    'Police shall record the statement of a Good Samaritan witness at a time and place convenient to the witness.',
    'Police shall ensure that a Good Samaritan is examined as a witness on the same day as far as possible.',
    'Police shall facilitate video conferencing for court testimony if the witness requests it.',
    "Police shall register the accident as an FIR promptly and not delay investigation waiting for the Good Samaritan's identity.",
    'Any police officer who violates these obligations is subject to departmental action.',
  ],

  faqs: [
    {
      question: 'What if the accident victim dies despite my help? Can I be blamed?',
      answer: 'No. Under Section 134A, you are protected from any civil or criminal liability. Even if the victim dies, you cannot be held responsible for trying to help.',
    },
    {
      question: "Can the hospital charge me for the victim's treatment?",
      answer: 'No. You are not legally obligated to pay for the victim\'s treatment. The hospital is required to provide cashless treatment during the Golden Hour. Costs are borne by the Motor Vehicle Accident Fund or government schemes.',
    },
    {
      question: 'What if the police try to detain me at the station?',
      answer: 'This is illegal under Section 134A. You have the right to leave. If the police try to detain you, remind them of the Good Samaritan Law and note the officer\'s name and badge number for a complaint.',
    },
    {
      question: 'Do I need to be a doctor or have medical training to help?',
      answer: 'No. The Good Samaritan Law applies to everyone. You can help by calling emergency services, providing comfort, or transporting the victim to a hospital. You do not need medical training.',
    },
    {
      question: 'What is the "Golden Hour"?',
      answer: 'The Golden Hour is the first 60 minutes after a traumatic injury. Prompt medical treatment during this period can significantly improve survival outcomes. The MV Act mandates cashless treatment during this time.',
    },
    {
      question: 'Am I required to wait at the hospital until the police arrive?',
      answer: 'No. You can leave once the victim has been admitted and is receiving treatment. You are not required to wait for the police or give any statement.',
    },
    {
      question: 'What if the hospital refuses to treat the victim?',
      answer: 'This is illegal. File a complaint with the Chief Medical Officer (CMO) of the district, the State Health Department, and the police. The hospital can face action under Section 357C of the CrPC.',
    },
    {
      question: 'Can I get a reward for helping?',
      answer: 'While there is no mandatory reward, many state governments have introduced financial incentives (₹2,000 to ₹5,000) and certificates of appreciation for Good Samaritans who help save lives.',
    },
  ],

  supremeCourtGuidelines: [
    'Savelife Foundation v. Union of India (2016): The Supreme Court issued comprehensive guidelines for the protection of Good Samaritans, which were later codified in the 2019 MV Act amendment.',
    'Pt. Parmanand Katara v. Union of India (1989): The Supreme Court held that every doctor and hospital is duty-bound to provide medical assistance to accident victims, and medico-legal formalities should not obstruct treatment.',
    'The Supreme Court directed all states to implement a Standard Operating Procedure (SOP) for the treatment of road accident victims and protection of Good Samaritans.',
    'State governments were directed to sensitise police personnel about the rights of Good Samaritans through training programmes.',
  ],
};

export const accidentSteps = goodSamaritanData.accidentResponseGuide;
export const emergencyContacts = goodSamaritanData.emergencyContacts;
