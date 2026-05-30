import type { Citation } from "@/types";

export interface KnowledgeEntry {
  id: string;
  keywords: string[];
  sections: string[];
  title: string;
  answer: string;
  citations: Citation[];
}

const knowledgeBase: KnowledgeEntry[] = [
  {
    id: "drunk-driving",
    keywords: [
      "drunk", "drinking", "alcohol", "drunken", "drink", "driving drunk",
      "dui", "dwi", "intoxicated", "bac", "blood alcohol", "liqour",
      "sharab", "darling", "185", "section 185", "drunken driving",
      "drink and drive", "impaired driving",
    ],
    sections: ["185", "203"],
    title: "Drunk Driving — Section 185, Motor Vehicles Act",
    answer: `## Drunk Driving — Section 185, Motor Vehicles Act\n\n**Blood Alcohol Limit:** 30 mg per 100 ml of blood\n\n**First Offense:**\n- Fine: **₹10,000**\n- Imprisonment: Up to **6 months**\n- License suspension: **6 months**\n\n**Repeat Offense (within 2 years):**\n- Fine: **₹15,000**\n- Imprisonment: Up to **2 years**\n- License can be permanently revoked\n\n**State Variations:**\n- **Bihar:** Strict enforcement under Bihar Prohibition and Excise Act — alcohol consumption itself is illegal, additional charges apply, immediate vehicle seizure\n- **Gujarat:** Complete prohibition state, alcohol possession is illegal\n- **Maharashtra:** ₹10,000 fine, mandatory court appearance\n- **Karnataka:** ₹10,000 fine, strict enforcement at checkpoints\n\n⚖️ This is a **non-compoundable offense** — you must appear in court. The police can arrest you without a warrant if they suspect drunk driving.\n\n🔬 **Testing:** Police can request a breathalyzer test. Refusal to submit can be used as evidence in court.`,
    citations: [
      { section: "Section 185", title: "Driving by a drunken person", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
      { section: "Section 203", title: "Power to suspend driving license", source: "Motor Vehicles Act, 1988" },
      { section: "Section 204", title: "Offenses by juveniles", source: "Motor Vehicles Act, 1988" },
    ],
  },
  {
    id: "helmet",
    keywords: [
      "helmet", "no helmet", "without helmet", "headgear", "protective headgear",
      "two wheeler", "two-wheeler", "bike helmet", "129", "section 129",
      "helmet law", "helmet rule", "crash helmet", "isi helmet", "pillion",
    ],
    sections: ["129"],
    title: "No Helmet — Section 129, Motor Vehicles Act",
    answer: `## No Helmet — Section 129, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹1,000** (increased from ₹100 under 2019 Amendment)\n- License suspension: **3 months** for repeated offenses\n\n**Rules:**\n- Helmet must be **ISI certified** (IS 4151 standard)\n- **Both rider AND pillion** (passenger) must wear helmets\n- Chin strap must be **fastened** properly\n- Applies to all two-wheeler riders on any road\n\n**State Variations:**\n- **Delhi:** ₹1,000 — strict enforcement via traffic cameras with AI detection\n- **Karnataka:** ₹500 (reduced from central rate)\n- **Tamil Nadu:** ₹1,000 with compounding option\n- **Maharashtra:** ₹1,000, mandatory for children above 4 years\n\n📊 **Why it matters:** Two-wheeler riders account for **44.5% of all road fatalities** in India. Wearing a helmet reduces the risk of death by **42%** (WHO data).`,
    citations: [
      { section: "Section 129", title: "Wearing of protective headgear", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "overspeeding",
    keywords: [
      "speed", "speeding", "overspeed", "overspeeding", "fast", "over speed",
      "speed limit", "speed limits", "excessive speed", "183", "section 183",
      "speed violation", "speeding fine", "raftar", "tez",
    ],
    sections: ["183"],
    title: "Overspeeding — Section 183, Motor Vehicles Act",
    answer: `## Overspeeding — Section 183, Motor Vehicles Act\n\n**Penalties (2019 Amendment):**\n- Light Motor Vehicle (LMV): **₹1,000** (first), **₹2,000** (repeat)\n- Medium/Heavy Vehicle: **₹2,000** (first), **₹4,000** (repeat)\n\n**Speed Limits in India:**\n| Road Type | Cars | Two-wheelers | Trucks/Buses |\n|-----------|------|-------------|---------------|\n| Expressway | 120 km/h | 80 km/h | 80 km/h |\n| National Highway | 100 km/h | 80 km/h | 80 km/h |\n| State Highway | 80 km/h | 60 km/h | 60 km/h |\n| City Roads | 50 km/h | 40 km/h | 40 km/h |\n\n📡 **Enforcement:** E-challan cameras automatically detect speed violations using radar and AI. Challans are sent to your registered mobile number via SMS.\n\n⚠️ Overspeeding is the **#1 cause of road accidents** in India, responsible for **68.1% of all road deaths** (2023 NCRB data).`,
    citations: [
      { section: "Section 183", title: "Driving at excessive speed", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
      { section: "Rule 118", title: "Speed limits", source: "Central Motor Vehicle Rules, 1989" },
    ],
  },
  {
    id: "no-license",
    keywords: [
      "license", "licence", "driving license", "without license", "no license",
      "dl", "driving licence", "unlicensed", "181", "section 181",
      "no dl", "license fine", "driving without license", "unlicensed driving",
    ],
    sections: ["181", "3"],
    title: "Driving Without License — Section 181, Motor Vehicles Act",
    answer: `## Driving Without License — Section 181, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹5,000** (increased from ₹500 under 2019 Amendment)\n- Vehicle can be **impounded** at the scene\n- You may be **prosecuted** and required to appear in court\n\n**Types of Driving Licenses:**\n1. **Learner's License (LL)** — Valid for 6 months, must display 'L' sign and be accompanied by a qualified supervisor\n2. **Permanent DL** — Valid for 20 years or until age 50 (whichever is earlier)\n3. **International Driving Permit (IDP)** — For driving abroad, valid for 1 year\n\n**How to get a DL:**\n1. Apply on **parivahan.gov.in** or **mParivahan app**\n2. Book a slot at your nearest RTO\n3. Pass written (online) + practical driving test\n4. Minimum age: **16** (gearless scooter), **18** (with gear), **20** (commercial)\n\n⚠️ **If caught without license:** You must produce a valid license within 7 days at the designated police station or RTO, or the full penalty applies with potential prosecution.`,
    citations: [
      { section: "Section 181", title: "Driving without a valid license", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
      { section: "Section 3", title: "Necessity for driving license", source: "Motor Vehicles Act, 1988" },
      { section: "Section 7", title: "Grant of learner's license", source: "Motor Vehicles Act, 1988" },
    ],
  },
  {
    id: "no-insurance",
    keywords: [
      "insurance", "no insurance", "without insurance", "bima", "196",
      "section 196", "uninsured", "third party", "third-party",
      "vehicle insurance", "motor insurance", "no policy",
    ],
    sections: ["196", "146"],
    title: "Driving Without Insurance — Section 196, Motor Vehicles Act",
    answer: `## Driving Without Insurance — Section 196, Motor Vehicles Act\n\n**Penalties:**\n- **First Offense:** ₹2,000 fine and/or 3 months imprisonment\n- **Repeat Offense:** ₹4,000 fine and/or 3 months imprisonment\n\n**Mandatory Insurance:**\n- **Third-party insurance** is legally mandatory for ALL vehicles in India\n- Driving without it is a **criminal offense** — not just a traffic violation\n\n**Types of Motor Insurance:**\n1. **Third-Party (TP)** — Mandatory by law, covers damage to others\n2. **Comprehensive** — Covers own vehicle damage + third party\n3. **Own Damage (OD)** — Only covers damage to your vehicle\n\n**How to check insurance status:** Visit **vahan.parivahan.gov.in** → Enter vehicle registration number → View insurance details\n\n⚠️ **Without insurance:** You are personally liable for ALL damages in an accident, which could run into **lakhs of rupees**. Hospitals can refuse cashless treatment.`,
    citations: [
      { section: "Section 196", title: "Using vehicle without insurance", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
      { section: "Section 146", title: "Requirements of insurance policies", source: "Motor Vehicles Act, 1988" },
    ],
  },
  {
    id: "seat-belt",
    keywords: [
      "seat belt", "seatbelt", "belt", "safety belt", "not wearing seat belt",
      "no seat belt", "194", "section 194", "seat belt fine",
    ],
    sections: ["194"],
    title: "No Seat Belt — Section 194, Motor Vehicles Act",
    answer: `## No Seat Belt — Section 194, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹1,000** (increased under 2019 Amendment)\n- Applies to **driver AND front seat passenger**\n\n**Rules:**\n- Seat belts are mandatory for all occupants in the front seats\n- In cars manufactured after 2019, rear seat belts are also mandatory\n- Children under 14 must be in the rear seat with proper restraints\n\n📊 Wearing a seat belt reduces the risk of death by **45-50%** in the front seat and **25-75%** in the rear seat.\n\n⚖️ In some states like **Delhi** and **Maharashtra**, a challan can be issued through traffic cameras for seat belt violations.`,
    citations: [
      { section: "Section 194", title: "Use of safety belts", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
      { section: "Rule 125", title: "Safety belts", source: "Central Motor Vehicle Rules, 1989" },
    ],
  },
  {
    id: "mobile-phone",
    keywords: [
      "mobile", "phone", "cell phone", "smartphone", "mobile phone",
      "phone while driving", "driving and phone", "calling while driving",
      "184", "section 184", "handheld", "driving with phone",
    ],
    sections: ["184"],
    title: "Using Mobile Phone While Driving — Section 184, Motor Vehicles Act",
    answer: `## Using Mobile Phone While Driving — Section 184, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹5,000** (increased under 2019 Amendment)\n- License suspension for **3 months**\n\n**Rules:**\n- Using a **handheld** mobile phone while driving is strictly prohibited\n- Using **earphones/headphones** in both ears while driving is also prohibited\n- Only hands-free devices are permitted (Bluetooth, speakerphone)\n- Using a phone at a **red light** also counts as an offense\n\n**Does NOT apply to:**\n- Using phone for **navigation** if mounted on a holder (do not touch while driving)\n- Emergency calls when safely **pulled over**\n\n📊 Using a phone while driving increases crash risk by **4x** — comparable to drunk driving.`,
    citations: [
      { section: "Section 184", title: "Driving dangerously", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "rash-driving",
    keywords: [
      "rash", "rash driving", "dangerous driving", "reckless", "184",
      "section 184", "careless", "negligent", "reckless driving",
    ],
    sections: ["184"],
    title: "Rash & Dangerous Driving — Section 184, Motor Vehicles Act",
    answer: `## Rash & Dangerous Driving — Section 184, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹5,000** (first offense)\n- Imprisonment: Up to **1 year**\n- Fine: **₹10,000** (repeat offense)\n- Imprisonment: Up to **2 years** (repeat)\n\n**Examples of rash driving:**\n- Overtaking dangerously\n- Zigzag driving or lane-cutting\n- Driving at excessive speed in traffic\n- Ignoring traffic signals\n- Driving on the wrong side\n- Street racing\n\n⚖️ This is a **cognizable offense** — police can arrest without a warrant. If the rash driving causes death, charges may be upgraded to **Section 304A (causing death by negligence)** with up to **2 years imprisonment**.`,
    citations: [
      { section: "Section 184", title: "Driving dangerously", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
      { section: "Section 304A", title: "Causing death by negligence", source: "Indian Penal Code" },
    ],
  },
  {
    id: "racing",
    keywords: [
      "racing", "street racing", "race", "racing competition", "speed race",
      "188", "section 188", "drag race", "drag racing", "illegal race",
    ],
    sections: ["188"],
    title: "Racing & Speed Trials — Section 188, Motor Vehicles Act",
    answer: `## Racing & Speed Trials — Section 188, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹5,000**\n- Imprisonment: Up to **1 month**\n- License suspension\n- Vehicle can be **impounded**\n\n**Rules:**\n- Organizing or participating in unauthorized races on public roads is illegal\n- Even watching/spectating can lead to police action\n- Only sanctioned events on closed circuits with proper permissions are allowed\n\n**Recent enforcement:** In **Delhi NCR** and **Bangalore**, police have formed special task forces to crack down on street racing, with vehicle seizure and criminal prosecution.`,
    citations: [
      { section: "Section 188", title: "Racing and speed trials", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "overloading",
    keywords: [
      "overload", "overloading", "over crowded", "overcrowding", "extra passenger",
      "load", "over weight", "excess load", "113", "194",
    ],
    sections: ["113", "194"],
    title: "Vehicle Overloading — Section 113 & 194, Motor Vehicles Act",
    answer: `## Vehicle Overloading — Sections 113 & 194, Motor Vehicles Act\n\n**For Passenger Vehicles:**\n- Excess passengers beyond registered capacity: **₹2,000** per extra passenger\n- Driver can be prosecuted for endangering lives\n\n**For Goods Vehicles:**\n- Overloading beyond registered GVW (Gross Vehicle Weight):\n  - **₹2,000** per tonne of excess weight\n  - Vehicle can be **detained** until excess load is removed\n\n**Specific violations:**\n- **Triple riding** on two-wheelers: ₹1,000 (3 riders on a 2-seater)\n- Overcrowding in auto-rickshaws/taxis: ₹2,000\n- School vans carrying excess children: ₹5,000 + license suspension\n\n⚖️ **Overloaded vehicles** cause **30% of truck accidents** on Indian highways due to brake failure and instability.`,
    citations: [
      { section: "Section 113", title: "Limits of weight", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
      { section: "Section 194", title: "Overloading", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "signal-jump",
    keywords: [
      "signal", "red light", "traffic signal", "signal jump", "signal jumping",
      "breaking signal", "red light jump", "184", "traffic light",
    ],
    sections: ["184"],
    title: "Jumping Red Light / Signal Violation",
    answer: `## Jumping Red Light — Traffic Signal Violation\n\n**Penalty:**\n- Fine: **₹1,000** (first offense)\n- Fine: **₹2,000** (repeat offense)\n\n**Enforcement:**\n- **Red Light Violation Detection (RLVD)** cameras are installed at major junctions in all metro cities\n- Challan is automatically generated and sent via SMS\n- The system captures a video + photo of the violation\n\n**Rules:**\n- Stopping beyond the **stop line** (zebra crossing) also counts as a violation\n- Jumping a red light is one of the most common causes of **intersection accidents**\n- Emergency vehicles (ambulance, fire truck) are exempt but must proceed with caution\n\n📊 **Over 50% of intersection accidents** in Indian cities are caused by red light jumping.`,
    citations: [
      { section: "Section 184", title: "Driving dangerously", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "wrong-side",
    keywords: [
      "wrong side", "wrong side driving", "wrong way", "one way",
      "one-way", "wrong direction", "opposite direction",
    ],
    sections: ["184"],
    title: "Wrong Side / Wrong Way Driving",
    answer: `## Wrong Side Driving — Traffic Violation\n\n**Penalty:**\n- Fine: **₹1,000** to **₹5,000** depending on the state\n- License can be suspended\n\n**Impact:**\n- Wrong-side driving is one of the **most dangerous** traffic offenses\n- It is a leading cause of **head-on collisions** which are often fatal\n\n**Enforcement:**\n- In cities like **Delhi, Bangalore, and Mumbai**, automated cameras with ANPR (Automatic Number Plate Recognition) detect wrong-side driving\n- E-challan is sent to the registered owner\n\n⚖️ Under **Section 184** (dangerous driving), penalties can be enhanced if wrong-side driving endangers others.`,
    citations: [
      { section: "Section 184", title: "Driving dangerously", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "puc",
    keywords: [
      "puc", "pollution", "pollution certificate", "pollution check",
      "emission", "puc certificate", "puc check", "polution under control",
      "190", "section 190",
    ],
    sections: ["190"],
    title: "No PUC / Pollution Certificate — Section 190, Motor Vehicles Act",
    answer: `## No PUC Certificate — Section 190, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹10,000** (first offense under 2019 Amendment)\n- Fine: **₹10,000** (repeat offense)\n- Vehicle can be **impounded**\n\n**Rules:**\n- PUC (Pollution Under Control) certificate is **mandatory** for all vehicles\n- PUC must be renewed every **6 months** (for petrol vehicles)\n- PUC must be renewed every **3 months** (for diesel vehicles)\n- Carry the PUC certificate in your vehicle at all times\n\n**How to get PUC:**\n- Available at most **petrol pumps** equipped with emission testing equipment\n- Cost: **₹60-100** for petrol, **₹100-150** for diesel\n- Valid across India (not state-specific)\n\n📱 **Digital PUC:** Many states now issue digital PUC certificates linked to your vehicle registration on **parivahan.gov.in**.`,
    citations: [
      { section: "Section 190", title: "Pollution standards", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
      { section: "Rule 115", title: "Emission standards", source: "Central Motor Vehicle Rules, 1989" },
    ],
  },
  {
    id: "number-plate",
    keywords: [
      "number plate", "no number plate", "license plate", "registration plate",
      "without plate", "fancy number", "modified plate", "191", "section 191",
      "hiding number plate",
    ],
    sections: ["191"],
    title: "No/Improper Number Plate — Section 191, Motor Vehicles Act",
    answer: `## No / Improper Number Plate — Section 191, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹5,000** (first offense)\n- Fine: **₹10,000** (repeat offense)\n\n**Rules for Number Plates (HSRP):**\n- **High-Security Registration Plates (HSRP)** are mandatory for all vehicles\n- Must be **reflective** with a **hologram** and **Snap-lock** (non-removable)\n- Front and rear plates must be identical\n- Fancy, stylized, or modified number plates are illegal\n- Number plate must be **clearly readable** — no covering or obscuring\n\n**Color coding:**\n- **White** background with black letters: Private vehicles\n- **Yellow** background with black letters: Commercial vehicles\n- **Green** background with white letters: Electric vehicles\n- **Red** background with white letters: Government vehicles\n- **Blue** background with white letters: Vehicles of foreign consulates\n\n⚠️ Hiding or obscuring your number plate to avoid e-challan cameras is a separate offense with enhanced penalties.`,
    citations: [
      { section: "Section 191", title: "Number plates", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "triple-riding",
    keywords: [
      "triple", "triple ride", "triple riding", "triple seat", "triple seating",
      "two wheeler three", "bike three people",
    ],
    sections: ["128"],
    title: "Triple Riding on Two-Wheelers — Section 128, Motor Vehicles Act",
    answer: `## Triple Riding on Two-Wheelers — Section 128, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹1,000**\n- Additional ₹100 per extra passenger\n\n**Rules:**\n- A two-wheeler registered for **two persons** cannot carry a third person\n- The rider + one pillion is the maximum allowed\n- Triple riding is a leading cause of **two-wheeler accident fatalities**\n- The pillion (if carried) must also wear a helmet\n\n⚖️ If triple riding causes an accident, the rider can be charged under **Section 184** (dangerous driving) with imprisonment up to **1 year**.`,
    citations: [
      { section: "Section 128", title: "Carrying more than one person on a two-wheeler", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "minor-driving",
    keywords: [
      "minor", "minor driving", "child driving", "underage", "under age",
      "juvenile", "199", "section 199", "minor driver", "teen",
    ],
    sections: ["199"],
    title: "Minor / Underage Driving — Section 199, Motor Vehicles Act",
    answer: `## Minor / Underage Driving — Section 199, Motor Vehicles Act\n\n**Penalty (2019 Amendment):**\n- Minor driver: Fine of **₹25,000**\n- **3 months imprisonment** of parent/guardian/vehicle owner\n- Registration of the vehicle can be **cancelled** for 1 year\n- Minor is disqualified from getting a license until **25 years of age**\n\n**Age Requirements:**\n- **16 years:** Learner's license for gearless motorcycles (scooter)\n- **18 years:** License for geared motorcycles and cars\n- **20 years:** License for commercial/transport vehicles\n\n⚖️ **This is a very serious offense.** The 2019 Amendment introduced strict penalties specifically to deter parents from allowing minors to drive. In several high-profile cases in Delhi and Mumbai, vehicles have been seized and parents prosecuted.`,
    citations: [
      { section: "Section 199", title: "Offenses by juveniles", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "accident-procedure",
    keywords: [
      "accident", "crash", "hit", "collision", "accident procedure",
      "what to do accident", "accident help", "hit and run", "good samaritan",
    ],
    sections: ["134", "161"],
    title: "What To Do In A Road Accident",
    answer: `## What To Do In A Road Accident\n\n### Step-by-Step Guide\n\n**1. Stay calm and assess** — Check if anyone is injured. Do not panic.\n\n**2. Help the injured** — Take injured persons to the nearest hospital immediately. Under the **Good Samaritan Law**, you are protected from legal harassment when helping accident victims.\n\n**3. Inform the police** — Call **112** (emergency) or **100** (police). Report the accident location, number of vehicles involved, and injuries.\n\n**4. Do not move vehicles** — Keep the vehicles in the accident position until police arrive (unless blocking emergency traffic). Take photos/videos of the scene.\n\n**5. Exchange information** — Share your name, phone, insurance details, and vehicle registration with the other party. Get their details too.\n\n**6. Inform your insurance** — Call your insurance company within **24 hours** to register a claim. They will guide you on the next steps.\n\n**7. Get a medical examination** — Even if you feel fine, get checked at a hospital within 24 hours. Some injuries (like internal bleeding) may not be immediately apparent.\n\n**8. File an FIR** — The police will register a First Information Report. Get a copy of the FIR for insurance claims.\n\n**9. Preserve evidence** — Keep all medical bills, repair estimates, and police documents for insurance settlement.\n\n**Good Samaritan Guidelines:**\n- Any person who helps an accident victim is protected under **Section 134A**\n- You are not required to disclose your name or address\n- You cannot be forced to be a witness unless you volunteer\n- Hospitals cannot refuse emergency treatment citing medico-legal requirements`,
    citations: [
      { section: "Section 134", title: "Duty to inform police and medical help", source: "Motor Vehicles Act, 1988" },
      { section: "Section 134A", title: "Protection of Good Samaritans", source: "Motor Vehicles Act, 1988" },
      { section: "Section 161", title: "Compensation in hit-and-run cases", source: "Motor Vehicles Act, 1988" },
    ],
  },
  {
    id: "challan-process",
    keywords: [
      "challan", "pay challan", "e challan", "e-challan", "pay fine",
      "traffic challan", "challan payment", "how to pay challan",
      "check challan", "challan status", "online challan",
    ],
    sections: [],
    title: "How To Pay A Challan (Traffic Fine)",
    answer: `## How To Pay A Challan (Traffic Fine)\n\n### Online Methods\n\n**1. Parivahan Website (parivahan.gov.in)**\n- Go to **parivahan.gov.in**\n- Click on **'Check Challan Details'** under the Online Services tab\n- Enter your **Challan Number** or **Vehicle Number**\n- View the challan details and pay online\n\n**2. eChallan Portal (echallan.parivahan.gov.in)**\n- Visit **echallan.parivahan.gov.in**\n- Enter your vehicle registration number or challan number\n- Pay via **UPI, Credit/Debit Card, or Net Banking**\n\n**3. mParivahan Mobile App**\n- Download **mParivahan** from Play Store / App Store\n- Login with your mobile number\n- Go to **'eChallan'** section\n- View and pay pending challans\n\n**4. Paytm / PhonePe / Google Pay**\n- Open the app → Search **'Traffic Challan'**\n- Enter your vehicle number\n- Select the challan and pay\n\n### Offline Methods\n- Visit the **nearest Traffic Police Station** or **RTO office**\n- Pay by **cash** or **demand draft**\n- Get a receipt for your payment\n\n### Important Notes\n- Pay within the due date to avoid **late fees**\n- If you believe the challan is incorrect, you can **contest it** in the court of the Judicial Magistrate (First Class)\n- Unpaid challans can lead to **license suspension** and issues during **vehicle fitness/ownership transfer**`,
    citations: [],
  },
  {
    id: "appeal-process",
    keywords: [
      "appeal", "challan dispute", "challan wrong", "wrong challan",
      "contest challan", "false challan", "protest", "objection",
    ],
    sections: [],
    title: "How To Appeal / Dispute A Challan",
    answer: `## How To Dispute A Challan (Appeal Process)\n\n### Step-by-Step\n\n**1. Check the challan details online**\n- Visit **echallan.parivahan.gov.in**\n- Enter your vehicle/challan number\n- Review the evidence (photo/video) captured by the enforcement system\n\n**2. Decide to accept or contest**\n- If the violation is genuine, pay the fine online\n- If you believe it's incorrect, follow the contest process below\n\n**3. How to contest a challan:**\n- **Online:** Some states allow online dispute filing through their e-challan portals\n- **Offline:** Visit the court of the **Judicial Magistrate (First Class)** in your jurisdiction\n- File an appeal stating why the challan is incorrect\n- Provide evidence (GPS data, photos, witness statements, CCTV footage)\n\n**4. Court hearing**\n- The magistrate will review the evidence from both sides\n- If ruled in your favor: The challan is cancelled, no fine is payable\n- If ruled against: You must pay the original fine plus **court costs**\n\n**When to definitely contest:**\n- Vehicle was stolen at the time of violation\n- Your number plate was cloned (fraudulent use)\n- Timing/date mismatch — you were elsewhere\n- Vehicle was sold and not transferred to new owner\n- Photo evidence shows clear error (wrong vehicle make/color)\n\n⚠️ **Warning:** Do not ignore challans hoping they'll disappear. Through **inter-state transport agreements**, unpaid challans in one state can now be collected when you cross checkposts in another state.`,
    citations: [],
  },
  {
    id: "license-types",
    keywords: [
      "license types", "types of license", "dl types", "driving license types",
      "learner license", "permanent license", "commercial license",
      "international license", "idp", "learners",
    ],
    sections: [],
    title: "Types of Driving Licenses in India",
    answer: `## Types of Driving Licenses in India\n\n### 1. Learner's License (LL)\n- Valid for **6 months**\n- Must display **'L' sign** (red 'L' on white background) on vehicle\n- Must be accompanied by a person holding a **valid permanent DL** (for the same class)\n- Allows learning on all roads except those specifically restricted\n\n### 2. Permanent Driving License\n- Issued after 30 days of getting LL (and passing the driving test)\n- Valid for **20 years** from issue date or until age **50** (whichever is earlier)\n- After 50, valid for **5 years** at a time\n- Covers specific vehicle classes (MCWG, MCWOG, LMV, etc.)\n\n### 3. Commercial Driving License (CDL)\n- Required for **transport vehicles** (taxis, trucks, buses)\n- Minimum age: **20 years**\n- Requires additional testing and background verification\n- Valid for **3 years** at a time\n\n### 4. International Driving Permit (IDP)\n- Allows driving in **foreign countries** (signatory to the Geneva Convention)\n- Valid for **1 year** from issue date\n- Issued by **RTO** or **automobile associations** (like AACI, WMI)\n- Requires a valid Indian driving license\n\n### License Codes (Class of Vehicle)\n- **MCWOG** — Motorcycle without gear (scooter/electric bike)\n- **MCWG** — Motorcycle with gear (motorcycle)\n- **LMV** — Light Motor Vehicle (car, jeep)\n- **MCWOG + LMV** — Combined scooter + car license\n- **HMV** — Heavy Motor Vehicle (truck, bus)\n\n📱 **Digital License:** Your driving license is now available on the **DigiLocker** app and **mParivahan** app.`,
    citations: [],
  },
  {
    id: "vehicle-registration",
    keywords: [
      "registration", "vehicle registration", "rto registration", "car registration",
      "new registration", "transfer ownership", "rc", "registration certificate",
      "parivahan", "vahan",
    ],
    sections: ["39"],
    title: "Vehicle Registration Process",
    answer: `## Vehicle Registration — Section 39, Motor Vehicles Act\n\n**Rules:**\n- Every motor vehicle must be **registered** with the RTO\n- A new vehicle can be used for **7 days** with temporary registration only\n- After 7 days, you must have **permanent registration**\n\n**Registration Process:**\n1. **Dealer handles it** — For new vehicles, the dealer usually handles registration\n2. **Fees** — Vary by state and vehicle type (typically ₹500-₹5,000)\n3. **Documents required:**\n   - Form 20 (application for registration)\n   - Form 21 (sale certificate from dealer)\n   - Form 22 (road worthiness certificate)\n   - Invoice of the vehicle\n   - Insurance certificate\n   - Address proof & ID proof\n   - PUC certificate\n\n**Registration Number Format:**\n- **XX 00 XX 0000** (e.g., DL 01 AB 1234)\n- XX: State code (DL=Delhi, MH=Maharashtra, KA=Karnataka, TN=Tamil Nadu, etc.)\n- 00: RTO district code\n- XX: Series letters\n- 0000: Unique number\n\n### Vehicle Transfer\n- When selling a vehicle, registration must be **transferred** to the new owner\n- File **Form 31** at the RTO\n- Complete within **30 days** of sale\n- Non-transfer can result in challans going to the original owner\n\n📱 Track your registration on **vahan.parivahan.gov.in** — enter your vehicle number to see all details including insurance, PUC, and pending challans.`,
    citations: [
      { section: "Section 39", title: "Registration of vehicles", source: "Motor Vehicles Act, 1988" },
    ],
  },
  {
    id: "state-variations",
    keywords: [
      "state", "state wise", "state rules", "state variation", "different states",
      "bihar", "delhi", "karnataka", "maharashtra", "tamil nadu", "gujarat",
      "kerala", "uttar pradesh", "rajasthan", "west bengal",
    ],
    sections: [],
    title: "State-Wise Traffic Law Variations",
    answer: `## State-Wise Traffic Law Variations\n\n### Delhi\n- Strictest enforcement with **AI-powered traffic cameras** at all major junctions\n- **Red light violation:** ₹1,000 + 3 months license suspension for repeat\n- **Helmet:** ₹1,000, mandatory for both rider and pillion\n- **Odd-Even** scheme during high pollution periods\n\n### Maharashtra (Mumbai)\n- **Drunk driving:** ₹10,000, mandatory court appearance\n- **No helmet:** ₹1,000\n- **Wrong side driving:** ₹5,000\n- **Traffic police** can impound vehicles for serious violations\n\n### Karnataka (Bengaluru)\n- **Helmet:** ₹500 (reduced from central rate)\n- **Traffic signals:** ₹1,000 for jumping\n- **e-Challan system** is fully automated with cameras at 300+ junctions\n- **Bengaluru** has India's highest number of traffic cameras\n\n### Tamil Nadu (Chennai)\n- **Helmet:** ₹1,000 with compounding option\n- **Drunk driving:** Strict enforcement, especially on weekends\n- **Overloading:** ₹2,000 per extra passenger\n\n### Bihar\n- **Prohibition state** — alcohol consumption is illegal\n- Drunk driving charges include additional excise act violations\n- **Helmet:** ₹1,000, strict enforcement in Patna\n- **Speed limit:** Lower limits in urban areas\n\n### Gujarat\n- **Prohibition state** — alcohol possession is illegal\n- **Drunk driving:** Additional charges under Gujarat Prohibition Act\n- **Traffic fines:** Generally conform to central MV Act rates\n\n### Uttar Pradesh (Noida/Ghaziabad, Lucknow)\n- **e-Challan:** Fully automated in Noida and Lucknow\n- **Helmet:** ₹1,000, mandatory in all cities\n- **Tinted glass:** Specifically banned with ₹5,000 fine`,
    citations: [],
  },
  {
    id: "general-safety",
    keywords: [
      "safety", "safe driving", "road safety", "safety tips", "safe driving tips",
      "defensive driving", "road tips", "drive safe", "accident prevention",
    ],
    sections: [],
    title: "Road Safety Tips",
    answer: `## Road Safety Tips for Indian Roads\n\n### Before Driving\n- ✅ Check tire pressure and tread depth\n- ✅ Ensure all lights (headlights, indicators, brake lights) work\n- ✅ Adjust mirrors and seat position\n- ✅ Fasten **seat belt** (or wear **helmet** for two-wheelers)\n- ✅ Keep documents handy: DL, RC, Insurance, PUC\n- ✅ Check fuel level and engine oil\n\n### While Driving\n- 🚦 Obey **traffic signals** — never jump a red light\n- 🚗 Maintain **safe following distance** (at least 2 seconds gap)\n- 📵 **Do not use mobile phone** while driving\n- 🚫 Stay within **speed limits** — they exist for a reason\n- 🔄 Use **indicators** when turning or changing lanes\n- ⛔ Do not drink and drive — even one drink affects judgment\n- 🛑 Stop at **zebra crossings** for pedestrians\n- 👀 Check **blind spots** before changing lanes\n- 🌙 Use **dippers** (low beam) at night to avoid blinding oncoming traffic\n\n### Highway Driving\n- 🛣️ Drive in the **left lane** unless overtaking\n- ⚡ Use the **right lane only for overtaking**, then return to the left\n- 😴 **Take a break every 2 hours** or 200 km to avoid fatigue\n- 🚌 Give way to **larger vehicles** (trucks, buses)\n- 🦺 Watch for **animals** and **speed breakers** on highways\n\n### Monsoon Driving\n- 🌧️ Reduce speed on wet roads (stopping distance doubles on wet roads)\n- 🪟 Turn on **headlights** and **wipers**\n- 🚫 Avoid driving through **flooded roads** (water above exhaust intake)\n- 🔍 Follow the **tire tracks of the vehicle ahead**\n- 🛑 Increase following distance to **4 seconds**\n\n### Night Driving\n- Use **high beam** on unlit roads, but switch to **low beam** for oncoming traffic\n- Reduce speed — visibility is limited\n- Watch out for **pedestrians, cyclists, and animals**\n- Avoid overtaking on narrow roads\n\n📊 **India's Road Statistics (2023):**\n- 1.5 lakh+ deaths annually — highest in the world\n- 68% of deaths are in **working-age group** (18-45 years)\n- Two-wheelers account for **44.5% of all fatalities**\n- Common causes: Speeding (68%), drunk driving (5%), driving without helmet/seatbelt`,
    citations: [],
  },
  {
    id: "rto-services",
    keywords: [
      "rto", "rto office", "rto services", "rto fees", "rto test",
      "driving test", "rto appointment", "rto near me", "rto forms",
    ],
    sections: [],
    title: "RTO Services & Driving Test",
    answer: `## RTO Services & Driving Test\n\n### Services Available at RTO\n1. **Learner's License** — Apply, schedule, and issue\n2. **Permanent Driving License** — Driving test and license issue\n3. **Vehicle Registration** — New registration and renewal\n4. **Vehicle Transfer** — Change of ownership\n5. **Duplicate RC** — If original is lost or damaged\n6. **International Driving Permit** — For driving abroad\n7. **PUC Certificate** — Some RTOs offer on-site testing\n8. **License Renewal** — Before expiry\n\n### Driving Test Procedure\n1. **Arrive at the RTO** on the scheduled date and time\n2. **Verification** of documents (LL, ID proof, address proof)\n3. **On the test track:**\n   - **LMV (Car):** Forward driving, reverse parking, gradient start, indicator use\n   - **Two-wheeler:** '8' shape track, balance test, signal compliance\n4. **Evaluation criteria:** Clutch control, gear shifting, mirror use, signal compliance\n5. **Pass marks:** Must complete all maneuvers without major errors\n6. **Failing:** Can retake after **30 days** with a new application\n\n### Popular RTO Codes\n- **DL 01** — Delhi (North)\n- **DL 02** — Delhi (South)\n- **MH 01** — Mumbai (South)\n- **MH 02** — Mumbai (West)\n- **KA 01** — Bengaluru (Central)\n- **KA 02** — Bengaluru (West)\n- **TN 01** — Chennai (Central)\n- **UP 14** — Noida / Ghaziabad\n- **BR 01** — Patna\n- **GJ 01** — Ahmedabad\n\n📱 **Online services:** Most RTO services are now available online through **parivahan.gov.in** and **mParivahan app**. You can book appointments, pay fees, and track application status without visiting the RTO.`,
    citations: [],
  },
  {
    id: "fine-summary",
    keywords: [
      "fine", "fines", "penalty", "penalties", "all fines", "traffic fine list",
      "challan amount", "traffic violation fine", "penalty chart",
    ],
    sections: [],
    title: "Complete Traffic Fine Chart (2019 Amendment)",
    answer: `## Complete Traffic Fine Chart — Motor Vehicles Act (2019 Amendment)\n\n| Violation | Old Fine | New Fine |\n|-----------|---------|---------|\n| Drunk Driving | ₹10,000 + 6 months jail | ₹10,000 + 6 months jail (First) / ₹15,000 + 2 years jail (Repeat) |\n| No Helmet | ₹100 | **₹1,000** |\n| No Seat Belt | ₹100 | **₹1,000** |\n| Overspeeding (Car) | ₹400 | **₹1,000-₹2,000** |\n| Overspeeding (Truck) | ₹400 | **₹2,000-₹4,000** |\n| No License | ₹500 | **₹5,000** |\n| No Insurance | ₹1,000 | **₹2,000** (First) / **₹4,000** (Repeat) |\n| Rash Driving | ₹1,000 | **₹5,000** + up to 1 year jail |\n| Red Light Jump | ₹100 | **₹1,000-₹2,000** |\n| Mobile Phone Use | ₹500 | **₹5,000** + 3 months license suspension |\n| No PUC | ₹1,000 | **₹10,000** |\n| Triple Riding | ₹100 | **₹1,000** |\n| No Number Plate | ₹500 | **₹5,000-₹10,000** |\n| Overloading | ₹2,000 | **₹2,000/tonne** |\n| Minor Driving | ₹500 | **₹25,000** + parent jailed 3 months |\n| Racing | ₹500 | **₹5,000** + 1 month jail |\n\n⚖️ **Note:** Fines may vary slightly by state. Some states have adopted the enhanced fines, while others have reduced certain penalties for state-specific reasons. Always check your state's official traffic portal for exact amounts.`,
    citations: [],
  },
  {
    id: "tinted-glass",
    keywords: [
      "tinted", "tinted glass", "window film", "tinted windows",
      "dark glass", "sun film", "black film", "tint",
      "kaanch kaala", "privacy glass",
    ],
    sections: ["190"],
    title: "Tinted Glass / Window Film — Section 190, Motor Vehicles Act",
    answer: "## Tinted Glass / Window Film — Section 190, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹5,000** (first offense)\n- Fine: **₹10,000** (repeat offense)\n- Vehicle can be **impounded** until tint is removed\n\n**Legal Light Transmission Requirements:**\n- **Windshield (front & rear):** Must allow at least **70% light**\n- **Side windows:** Must allow at least **50% light**\n- Any film below these limits is illegal\n\n**Factory-tinted glass** provided by the manufacturer with ISO certification is generally allowed. Aftermarket tinting is prohibited.\n\n**Enforcement:**\n- Traffic police use **light transmission meters** to check tint levels\n- In **Delhi NCR, Mumbai, and Bengaluru**, strictly enforced at checkpoints\n- If your tint fails the meter test, you must **remove it on the spot** or face impoundment\n\n**Exceptions:**\n- VVIPs and foreign diplomats may have exemptions\n- **Sun shade visors** can be used while parked\n- Medical exemption available for specific conditions (lupus, skin cancer) via RTO with doctor's certificate",
    citations: [
      { section: "Section 190", title: "Pollution standards and restrictions on tinted glass", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "unnecessary-honking",
    keywords: [
      "horn", "honking", "no horn", "unnecessary honking", "silent zone",
      "horn prohibited", "pressure horn", "musical horn",
      "loud horn", "no honking",
    ],
    sections: ["190"],
    title: "Unnecessary Honking / Horn Violation",
    answer: "## Unnecessary Honking / Horn Violation\n\n**Penalty:**\n- Fine: **₹1,000** (general)\n- Fine: **₹2,000** (repeat offense)\n\n**Silent Zones:**\n- **Near hospitals** — 100m radius\n- **Near schools/colleges** during school hours\n- **Near courts** and government buildings\n- **Near religious places**\n- **Residential areas** between 10 PM and 6 AM\n\n**Prohibited Horn Types:**\n- **Pressure horns** (air horns, train horns) — totally banned\n- **Musical horns** playing tunes — banned\n- **Multi-tone horns** — banned\n- Only the standard **electric horn** fitted by the manufacturer is allowed\n\n**Enforcement:**\n- In **Delhi, Mumbai, and Bengaluru**, police conduct special drives against pressure horns\n- Modified horns can lead to **vehicle seizure** and a separate charge under the **Noise Pollution Act**\n\nUnder the Noise Pollution (Regulation and Control) Rules, 2000, unnecessary honking is a cognizable offense.",
    citations: [
      { section: "Section 190", title: "Use of horns and silence zones", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "emergency-vehicle",
    keywords: [
      "ambulance", "fire truck", "emergency vehicle", "give way",
      "not giving way", "ambulance ko rasta", "emergency lane",
    ],
    sections: ["194e"],
    title: "Not Giving Way to Emergency Vehicles — Section 194E, MV Act",
    answer: "## Not Giving Way to Emergency Vehicles — Section 194E, Motor Vehicles Act\n\n**Penalty:**\n- Fine: **₹10,000**\n- License suspension possible\n\n**Emergency vehicles include:**\n- **Ambulances** (government and private)\n- **Fire brigade vehicles**\n- **Police vehicles** with siren on emergency duty\n- **Disaster response vehicles** (NDRF, etc.)\n\n**What to do when you hear a siren:**\n1. **Move to the left** and slow down\n2. **Do NOT block intersections** — clear the path even at a red light (traffic cameras will not penalize you)\n3. **Do NOT follow** emergency vehicles through traffic\n4. **Stay calm** and check all mirrors before moving\n\n**Green Corridor:** Hospitals organize green corridors for organ transplant transport. The traffic police clear the entire route. Blocking a green corridor can result in **criminal charges**.\n\nIf your vehicle blocks an ambulance causing delay that results in patient death, you could face additional charges under the Indian Penal Code for negligence causing death.",
    citations: [
      { section: "Section 194E", title: "Not giving way to emergency vehicles", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "hit-and-run",
    keywords: [
      "hit and run", "hit & run", "accident run away",
      "leaving accident scene", "escape after accident",
      "bhaag gaya", "durghatna ke baad bhagna",
    ],
    sections: ["134", "161", "304A"],
    title: "Hit and Run — Leaving the Scene of an Accident",
    answer: "## Hit and Run — Leaving the Scene of an Accident\n\n**Definition:** A hit-and-run occurs when a driver is involved in an accident (with a person, vehicle, or property) and leaves the scene without stopping to help, exchanging information, or reporting to police.\n\n**Penalties:**\n- **Under MV Act Section 134:** Fine up to ₹5,000 + imprisonment up to **3 months** for not reporting the accident\n- **Under IPC Section 304A:** If someone dies, imprisonment up to **2 years** + fine for causing death by negligence\n- **Under IPC Section 279:** If it involves dangerous driving, imprisonment up to **6 months** + fine\n\n**Compensation (Section 161 — Hit and Run):**\n- **Death:** ₹2,00,000 compensation from the Motor Vehicle Accident Fund\n- **Grievous injury:** ₹50,000 compensation\n- No-fault liability — compensation is paid even if the offender is not caught\n\n**What to do if YOU hit someone (DO NOT RUN):**\n1. **Stop immediately** — leaving is a worse offense\n2. **Help the injured** — take them to the hospital\n3. **Call police** (100) and inform your insurance\n4. **Stay at the scene** — fleeing turns it into a criminal case\n\nHit and run is treated more severely than a regular accident because leaving victims without help is considered morally and legally reprehensible.",
    citations: [
      { section: "Section 134", title: "Duty to inform police and medical help", source: "Motor Vehicles Act, 1988" },
      { section: "Section 161", title: "Compensation in hit-and-run cases", source: "Motor Vehicles Act, 1988" },
      { section: "Section 304A", title: "Causing death by negligence", source: "Indian Penal Code" },
    ],
  },
  {
    id: "vehicle-scrappage",
    keywords: [
      "scrap", "scrappage", "scrapping", "old vehicle",
      "scrappage policy", "scrap yard", "old car scrap",
      "purani gadi scrap", "registration scrap",
    ],
    sections: [],
    title: "Vehicle Scrappage Policy — India (2022)",
    answer: "## Vehicle Scrappage Policy — India (2022)\n\n### Overview\nIndia's Vehicle Scrappage Policy was announced in the 2021-22 Union Budget and took effect fully in 2022. It aims to phase out old, polluting vehicles.\n\n### Eligibility for Scrapping\n| Vehicle Type | Age for Mandatory Scrapping |\n|---|---|\n| **Private cars** | 20 years or older |\n| **Commercial vehicles** | 15 years or older |\n\n### Benefits of Scrapping\n- **Scrap value:** 4-6% of ex-showroom price\n- **Road tax rebate:** Up to 25% rebate on new vehicle purchase\n- **Registration fee waiver:** Up to 100%\n- **Manufacturer discounts:** 5-10% discount on new cars (Maruti, Tata, etc.)\n\n### How the Scrappage Process Works\n1. Find a Registered Scrapping Facility (RSF)\n2. Submit documents (RC, insurance, ID proof)\n3. Vehicle inspection and de-registration\n4. Scrapping and recycling\n5. Certificate of Deposit (CoD) issued\n6. Use CoD to claim benefits on new vehicle\n\n### Documents Required\n- Original RC, insurance certificate, Aadhaar/Voter ID, address proof\n\n### Penalties for NOT Scrapping\n- Fitness test required for vehicles older than 15 years (every 5 years)\n- Green tax on older vehicles in some states\n- No-entry restrictions in major cities for vehicles older than 15/10 years (diesel)",
    citations: [],
  },
  {
    id: "child-safety",
    keywords: [
      "child", "children", "infant", "baby in car",
      "car seat", "child restraint", "child seat",
      "bacha car mein", "children under 14", "rear seat child",
    ],
    sections: ["194"],
    title: "Child Safety in Vehicles",
    answer: "## Child Safety in Vehicles\n\n**Legal Requirements:**\n- Children under **14 years** must travel in the **rear seat**\n- Children under **4 years** must be secured in a **child restraint system (car seat)**\n- The driver is responsible for ensuring child safety\n\n**Penalties for violations:**\n- Child in front seat (under 14): ₹1,000\n- No child restraint for infant: ₹1,000\n- Child not wearing seat belt in rear: ₹1,000\n\n**Child Restraint System Guidelines:**\n| Age/Weight | Type | Position |\n|---|---|---|\n| Newborn to 1 year (up to 10 kg) | Rear-facing infant seat | Rear seat, middle |\n| 1 to 4 years (9-18 kg) | Forward-facing car seat | Rear seat |\n| 4 to 12 years (15-36 kg) | Booster seat with belt | Rear seat |\n| 12+ years | Adult seat belt | Rear seat recommended |\n\n**Safety tips:**\n- NEVER hold a child in your lap while driving\n- NEVER leave a child alone in a parked car (interiors reach 60°C in 10 minutes)\n- ALWAYS use child locks on rear doors\n- ALWAYS keep windows locked",
    citations: [],
  },
  {
    id: "parking-violation",
    keywords: [
      "parking", "no parking", "parking violation", "wrong parking",
      "illegal parking", "parking fine", "parking challan",
      "double parking", "tow away", "towing",
    ],
    sections: [],
    title: "Parking Violations / No Parking Rules",
    answer: "## Parking Violations — No Parking Rules\n\n**Penalties:**\n- **No Parking zone:** ₹500 to ₹2,000 depending on city\n- **Double parking:** ₹1,000 to ₹2,000\n- **Parking on footpath:** ₹2,000 + vehicle towed\n- **Blocking fire hydrant/emergency access:** ₹5,000 + vehicle impounded\n- **Parking in disabled zone:** ₹500\n\n**Vehicle Towing:**\nIf your vehicle is towed, you must pay:\n1. Parking fine\n2. Towing charges (₹500 to ₹2,000)\n3. Impound fees (₹100-500 per day)\n\n**How to find your towed vehicle:**\n- Call the local traffic police helpline\n- Check the city's traffic police website\n- Visit the nearest police station or RTO\n\n**City-specific rules:**\n- Mumbai: ₹1,000-5,000; towed to Wadala, Bandra lots\n- Delhi: ₹1,000-2,000; towed to Minto Road / Bhairon Road\n- Bengaluru: ₹1,000-2,000; towed to vehicle management centers\n\nLook for: Yellow line (curb) = no parking. White line = paid parking.",
    citations: [],
  },
  {
    id: "pedestrian-rights",
    keywords: [
      "pedestrian", "zebra crossing", "footpath", "crosswalk",
      "pedestrian right of way", "zebra line", "pedestrian safety",
    ],
    sections: [],
    title: "Pedestrian Rights & Zebra Crossing Rules",
    answer: "## Pedestrian Rights & Zebra Crossing Rules\n\n**Pedestrian Right of Way:**\n- At zebra crossings, pedestrians have the **absolute right of way**\n- Vehicles MUST stop for pedestrians on zebra crossings\n- Failure to stop: ₹1,000-2,000 fine\n\n**What pedestrians must do:**\n- Cross only at designated crossings\n- Do NOT jaywalk\n- Follow pedestrian traffic signals where available\n- Walk on the footpath\n\n**Vehicle restrictions:**\n- Parking on footpath: ₹2,000 + vehicle towed\n- Driving on footpath: ₹5,000 + license suspension\n- Blocking zebra crossing at red light: ₹1,000\n\n**Pedestrian accidents in India:**\n- Pedestrians are 1.5x more likely to die than vehicle occupants\n- Hit-and-run compensation: ₹2,00,000 (death) / ₹50,000 (injury)\n\nSupreme Court directive: All state governments must ensure zebra crossings are clearly painted and pedestrian signals work.",
    citations: [],
  },
  {
    id: "toll-violation",
    keywords: [
      "toll", "toll tax", "fastag", "fast tag", "toll violation",
      "toll jump", "fastag recharge", "fastag fine",
    ],
    sections: [],
    title: "Toll Violation / FASTag Rules",
    answer: "## Toll Violation & FASTag Rules\n\n**FASTag is Mandatory:**\n- Since January 15, 2021, FASTag is mandatory for ALL vehicles at national highway toll plazas\n- Vehicles without FASTag are charged **double the toll fee**\n- FASTag is linked to your bank account or wallet\n\n**Penalties for toll violations:**\n- Jumping the toll gate: ₹500-₹1,000\n- Using a wrong lane: ₹250\n- Damaging toll equipment: Cost of repair + ₹2,000\n- Fake FASTag: ₹10,000 + criminal charges\n\n**FASTag rules:**\n- One FASTag per vehicle\n- Insufficient balance: 10 attempts, then double fee\n- Recharge via Paytm, PhonePe, Google Pay, or bank apps\n- Blacklisted FASTag: pay double toll until replaced\n\n**Getting a FASTag:**\n- At any toll plaza (Point of Sale)\n- Through your bank (SBI, HDFC, ICICI, Axis, etc.)\n- Online through Paytm, Amazon, or NHAI website\n- Cost: ₹100-₹500 + minimum balance",
    citations: [],
  },
  {
    id: "modified-silencer",
    keywords: [
      "silencer", "exhaust", "modified exhaust", "loud exhaust",
      "modified horn", "silencer change", "loud pipe",
      "loud silencer", "free flow exhaust",
    ],
    sections: ["190"],
    title: "Modified Silencer / Exhaust — Section 190, MV Act",
    answer: "## Modified Silencer / Exhaust — Section 190, MV Act\n\n**Penalty:**\n- Fine: **₹5,000** (first offense)\n- Fine: **₹10,000** (repeat offense)\n- Vehicle can be **impounded** and original silencer fitted\n\n**Rules:**\n- Any modification to the exhaust system that increases noise beyond the manufacturer's specification is illegal\n- BS6 norms specify exact noise limits (75-84 dB depending on vehicle type)\n\n**What is NOT allowed:**\n- Removing the catalytic converter\n- Fitting a straight pipe or free-flow exhaust\n- Installing a modified silencer (JBoor, Powerflow, etc.)\n- Cutting/shortening the original silencer\n\n**Enforcement:**\n- Delhi NCR: Regular night-time drives against modified silencers\n- Mumbai & Pune: Police use decibel meters at checkpoints\n- Bengaluru: Modified exhaust impounds in tech-park areas\n\nEven if your modified silencer has an aftermarket ARAI approved sticker, it may still be illegal if it exceeds the vehicle's original noise limits. Only the OEM silencer is guaranteed compliant.",
    citations: [
      { section: "Section 190", title: "Noise pollution and vehicle modifications", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "driving-lights",
    keywords: [
      "headlight", "headlights", "no headlight", "without headlight",
      "high beam", "bright light", "dazzling", "dippers",
      "fog light", "extra light", "tej roshni",
    ],
    sections: ["190"],
    title: "Headlight, High Beam & Fog Light Rules — Section 190, MV Act",
    answer: "## Headlight, High Beam & Fog Light Rules — Section 190, MV Act\n\n**Penalties:**\n- Driving without headlights at night: ₹1,000\n- High beam misuse (dazzling others): ₹1,000\n- Fog lights used in clear weather: ₹1,000\n- Unauthorized extra lights (LED bars, etc.): ₹5,000\n\n**When to use which light:**\n| Light Type | When to Use | When NOT to Use |\n|---|---|---|\n| Low beam | City driving, following traffic | — |\n| High beam | Unlit highways, no oncoming traffic | Within 200m of oncoming vehicle |\n| Fog lights | Fog, heavy rain, smoke | Clear weather (fine applies) |\n| Hazard lights | Breakdown, emergency | Normal driving (illegal) |\n\n**Dipping Rules:**\n- Switch to low beam when oncoming vehicle is within **200m**\n- Switch to low beam when following within **100m**\n- Failure to dip: ₹1,000\n\n**Headlight laws:**\n- Must be white or warm yellow\n- Blue, purple, HID retrofit lights without proper housing are illegal\n- LED bars illegal unless factory-fitted\n- Driving with only parking lights at night is illegal\n\nDazzling high beams cause temporary blindness for 3-5 seconds — enough for a fatal accident at highway speeds.",
    citations: [
      { section: "Section 190", title: "Lighting and visibility", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "vehicle-theft",
    keywords: [
      "stolen", "theft", "stolen vehicle", "vehicle theft",
      "car stolen", "bike stolen", "gadi chori",
      "chori ho gayi", "theft report",
    ],
    sections: [],
    title: "Vehicle Theft — What To Do",
    answer: "## Vehicle Theft — Step-by-Step Action Plan\n\n### Immediate Steps (First 24 Hours)\n\n**1. File an FIR immediately**\n- Go to the nearest police station where the theft occurred\n- Provide: Registration number, make, model, colour, engine/chassis number\n- Get a copy of the FIR\n- Most states allow online FIR through the state police portal\n\n**2. Inform your insurance company**\n- Call within 24 hours, keep FIR number ready\n\n**3. Inform the RTO**\n- Flag the registration as stolen\n\n**4. Check CCTV / GPS tracking**\n- Request CCTV from nearby shops or traffic cameras\n\n### Insurance Claim\n| Coverage | Claim Amount |\n|---|---|\n| Comprehensive | IDV minus depreciation and deductible |\n| Third-party only | No theft coverage |\n| Settlement time | 30-90 days |\n| Documents needed | FIR copy, RC, keys, insurance policy, ID proof |\n\n### Prevention Tips\n- Install GPS tracker\n- Use steering lock / wheel clamp\n- Park in well-lit, secured areas\n- Do NOT leave documents inside vehicle\n- Install immobilizer",
    citations: [],
  },
  {
    id: "school-bus",
    keywords: [
      "school bus", "school van", "school vehicle",
      "school bus safety", "school bus rules", "school transport",
      "school bus colour",
    ],
    sections: [],
    title: "School Bus / School Transport Rules",
    answer: "## School Bus Rules & School Transport Safety\n\n**Mandatory Requirements for School Buses:**\n1. **Colour:** Must be yellow with specific shade\n2. **Lettering:** School Bus in bold on front and rear\n3. **Speed Governor:** Set to 60 km/h maximum\n4. **GPS tracking:** Mandatory in most states\n5. **CCTV cameras:** Mandatory in many states\n6. **First-aid kit & Fire extinguisher**\n7. **Emergency exits** with rear emergency door\n8. **Seat belts** for all passengers\n\n**Driver Requirements:**\n- Valid commercial driving license\n- Background check (police verification)\n- Over 25 years of age\n- Minimum 5 years driving experience\n- No criminal record related to driving\n\n**Penalties:**\n- Overcrowding: ₹5,000 + license suspension\n- No speed governor: ₹5,000\n- Unfit vehicle: ₹10,000 + vehicle seizure\n\n**Parent's checklist:**\n- Check yellow colour and School Bus marking\n- Verify GPS tracking is active\n- Confirm seat belts work\n- Verify driver documentation\n- Teach child emergency exit procedure",
    citations: [],
  },
  {
    id: "no-registration",
    keywords: [
      "no registration", "unregistered", "not registered",
      "without registration", "registration expired", "rc expired",
      "temporary registration", "new vehicle registration",
    ],
    sections: ["39", "177"],
    title: "Driving Without Registration — Section 39/177, MV Act",
    answer: "## Driving Without Registration — Section 39 & 177, MV Act\n\n**Penalty:**\n- Fine: **₹5,000** (first offense)\n- Vehicle can be seized and impounded\n- Driving an unregistered vehicle is a criminal offense\n\n**Temporary Registration:**\n- New vehicle can be driven for 7 days with temporary registration\n- After 7 days, permanent registration is mandatory\n\n**Registration Expired:**\n- Private vehicle registration valid for 15 years\n- After expiry, apply for re-registration (valid 5 years)\n- Driving with expired registration = driving without registration\n\n**Documents required for new registration:**\n- Form 20 (application), Form 21 (sale certificate)\n- Form 22 (road worthiness), vehicle invoice\n- Insurance, address proof, ID proof, PUC\n\nTrack your registration: vahan.parivahan.gov.in",
    citations: [
      { section: "Section 39", title: "Registration of vehicles", source: "Motor Vehicles Act, 1988" },
      { section: "Section 177", title: "General penalty for offenses", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "tailgating-overtaking",
    keywords: [
      "tailgate", "tailgating", "following too close", "safe distance",
      "overtake", "overtaking", "wrong overtaking", "dangerous overtaking",
    ],
    sections: ["184"],
    title: "Tailgating & Improper Overtaking — Section 184, MV Act",
    answer: "## Tailgating & Improper Overtaking — Section 184, Motor Vehicles Act\n\n**Penalties:**\n- Tailgating: ₹1,000-5,000\n- Dangerous overtaking: ₹5,000 (first) / ₹10,000 (repeat)\n- Overtaking from the left: ₹1,000-5,000\n- Jail: Up to 1 year if it causes danger\n\n**Safe Following Distance (2-Second Rule):**\n- Dry roads: At least 2 seconds gap\n- Wet roads: At least 4 seconds gap\n\n**Overtaking Rules:**\n- Always overtake from the **right side**\n- Use **indicators** before overtaking\n- Return to lane only after seeing overtaken vehicle in rear-view mirror\n- Do NOT overtake on blind curves, hills, intersections, zebra crossings, tunnels, bridges, or where solid lines are marked\n\n**Highway Rule:**\n- Drive in the left lane unless overtaking\n- Right lane is ONLY for overtaking\n\nImproper overtaking causes 22% of all highway accidents in India (2023 NCRB data).",
    citations: [
      { section: "Section 184", title: "Driving dangerously", source: "Motor Vehicles Act, 1988 (Amended 2019)" },
    ],
  },
  {
    id: "interstate-transfer",
    keywords: [
      "interstate", "inter state", "transfer to other state",
      "nrc", "no objection certificate", "state transfer vehicle",
      "interstate transfer",
    ],
    sections: ["39"],
    title: "Interstate Vehicle Transfer — NOC Process",
    answer: "## Interstate Vehicle Transfer — NOC Process\n\n### When is Interstate Transfer Needed?\n- Moving to another state permanently (>12 months)\n- Selling vehicle to someone in another state\n- Employer relocation to another state\n\n### NOC Process\n\n**Step 1: Apply for NOC from current RTO**\n- Visit RTO where vehicle is registered\n- Submit Form 28\n- Ensure ALL pending challans are paid\n- Pay fee (₹200-₹500)\n- RTO verifies no loan/encumbrance\n\n**Step 2: Police verification**\n- Takes 7-30 days\n- Verifies vehicle is not stolen\n\n**Step 3: Receive NOC**\n- Valid for 6 months\n\n**Step 4: Apply at new RTO**\n- Submit: NOC, original RC, insurance, address proof, Form 20\n- Pay transfer fee (₹500-₹5,000)\n- New RTO issues new registration number\n\n**Total time:** 1-3 months\n\n### Online NOC\n- Many states allow online application via parivahan.gov.in\n- Faster process (7-15 days)\n\n### Temporary Relocation (<12 months)\n- No transfer needed\n- But update address on RC within 30 days (Form 33)\n\n**Consequences of not transferring:**\n- Fine of ₹5,000 if staying >12 months without transfer\n- Challans will go to old address\n- Insurance claims may be complicated",
    citations: [
      { section: "Section 39", title: "Registration and inter-state transfer", source: "Motor Vehicles Act, 1988" },
    ],
  },
  {
    id: "general-intro",
    keywords: [
      "hi", "hello", "hey", "help", "what can you do", "capabilities",
      "who are you", "what are you", "namaste", "namaskar",
    ],
    sections: [],
    title: "Welcome to DriveLegal AI",
    answer: `## Welcome to DriveLegal AI!\n\nI'm your **Indian traffic law assistant**. I can help you with:\n\n• **Traffic violation penalties** — Know exact fines for any violation\n• **Motor Vehicle Act sections** — Understand the law in simple language\n• **State-specific rules** — Laws vary by state, I know the differences\n• **Appeal procedures** — Learn how to challenge a challan\n• **Road safety advice** — Tips to stay safe on Indian roads\n• **License & registration** — How to get them, renew them, etc.\n• **Accident procedures** — What to do if you're in an accident\n\n**Try asking me:**\n- *"What is the fine for drunk driving in Bihar?"*\n- *"Penalty for not wearing helmet?"*\n- *"Speed limits on Indian highways?"*\n- *"How to get a driving license?"*\n- *"Driving without insurance penalty?"*\n- *"What to do after an accident?"*\n\nI use the **Motor Vehicles Act, 1988 (Amended 2019)** as my source. While I strive for accuracy, please verify critical information with legal professionals for your specific case.`,
    citations: [],
  },
];

export default knowledgeBase;
