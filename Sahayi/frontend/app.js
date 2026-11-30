/**
 * Sahayi — Universal Conversational AI Civic Voice Assistant
 * 
 * Strict Language Mirroring:
 * - When English is detected or chosen: 100% natural Indian English display & speech
 * - When Telugu is detected or chosen: 100% Telugu display & speech
 * - When Hindi is detected or chosen: 100% Hindi display & speech
 * - Auto-Play College Fee Demo automatically plays in English when in English or Auto-Detect mode
 */

// -------------------------------------------------------------
// 1. EMBEDDED LOCAL ENGINE (ZERO-NETWORK-ERROR FAIL-SAFE)
// -------------------------------------------------------------
const LOCAL_SCHEMES_EN = {
  college_fee: {
    id: "college_fee",
    language: "en-IN",
    steps: [
      {
        display: (name) => `Congratulations ${name ? name : 'Ravi'}! I can help you with fee reimbursement. First, tell me your caste category and approximate annual family income?`,
        speech: (name) => `Congratulations ${name ? name : 'Ravi'}! I can help you with fee reimbursement. First, tell me your caste category and approximate annual family income?`,
        options: ["BC Category, Income ₹1.5 Lakhs", "SC/ST Category, Income ₹1 Lakh", "EBC/OC Category, Below ₹2 Lakhs"]
      }
    ],
    action_plan: {
      display: () => "📋 **College Fee Reimbursement & Scholarship Action Plan**\n\nYou are eligible for Post-Matric Scholarship and Full Fee Reimbursement.\n\n🏢 **Where to Go:** College Scholarship Section or Ward Secretariat Welfare Desk.\n\n📂 **Required Documents:**\n1. Recent MeeSeva Income Certificate\n2. Caste Certificate\n3. College Seat Allotment Letter & Fee Receipt\n4. Aadhaar Card (Student & Parents)\n5. Aadhaar-linked Bank Passbook\n6. 10th & Intermediate Marks Memos\n\n👉 **Shall we practice how to talk to the college scholarship clerk?**",
      speech: () => "You are eligible for Post-Matric Scholarship and Fee Reimbursement. Carry your Income Certificate, Caste Certificate, Aadhaar, College Admission Letter, and Bank Passbook to the college scholarship cell. Shall we practice how to talk to the college clerk?",
      options: ["Yes, start practice", "I will check documents"]
    },
    rehearsal: {
      role: "College Scholarship Clerk (Officer)",
      turns: [
        {
          display: "Next! Tell me your admission number. Did you bring your original Income and Caste certificates?",
          speech: "Next! Tell me your admission number. Did you bring your original Income and Caste certificates?",
          cue: "Say: 'Sir, my admission number is 26A91A0512. I have brought original Income and Caste certificates along with my bank passbook copy.'"
        }
      ],
      feedback: {
        display: (name) => `🌟 **Sahayi Coach Feedback:**\nGreat job ${name}! You stated your admission number and certificates clearly and politely. Remember to collect an acknowledgement receipt from the office. You are ready to visit with full confidence!`,
        speech: (name) => `Great job ${name}! You stated your admission number and documents clearly and politely. You are ready to visit the college office with full confidence.`,
        options: ["Practice again", "Another query"]
      }
    }
  },
  widow_pension: {
    id: "widow_pension",
    language: "en-IN",
    steps: [
      {
        display: (name) => `Hello ${name ? name : ''}. I am very sorry for your loss. I am here to help you get your pension. First, could you please tell me your age?`,
        speech: (name) => `Hello ${name ? name : ''}. I am very sorry for your loss. I am here to help you get your pension. First, could you please tell me your age?`,
        options: ["45 years old", "50 years old", "38 years old"]
      },
      {
        display: () => "Understood. Do you have a White Ration Card and your husband's official Death Certificate?",
        speech: () => "Understood. Do you have a White Ration Card and your husband's official Death Certificate?",
        options: ["Yes, I have both", "Need to get Death Certificate"]
      }
    ],
    action_plan: {
      display: () => "📋 **Widow Pension Application Roadmap**\n\nYou are eligible for the State Widow Pension providing up to ₹3,000 monthly financial assistance.\n\n⚠️ **Important Note:** If you don't have the Death Certificate, obtain it first from your Gram Panchayat or Municipal Office.\n\n🏢 **Office to Visit:** Ward Secretariat or MPDO Office.\n\n📂 **Required Documents:**\n1. Husband's Death Certificate\n2. Aadhaar Card\n3. White Ration Card (Rice Card)\n4. Aadhaar-seeded Bank Passbook\n\n👉 **Shall we practice speaking with the welfare officer?**",
      speech: () => "You are eligible for the Widow Pension with monthly financial support. Please get the Death Certificate from the Gram Panchayat first if you don't have it, then visit the Secretariat with your Aadhaar, Ration card, and Bank passbook. Shall we practice speaking with the officer?",
      options: ["Yes, let's practice", "Check documents"]
    },
    rehearsal: {
      role: "MPDO Welfare Officer (Clerk)",
      turns: [
        {
          display: "Next! Please tell me what you came for. Did you bring the death certificate and ration card?",
          speech: "Next! Please tell me what you came for. Did you bring the death certificate and ration card?",
          cue: "Say: 'Namaste sir, my husband passed away, and I am here to apply for widow pension with all documents.'"
        },
        {
          display: "Is your bank account linked to your Aadhaar card? Did you bring photocopies of your passbook?",
          speech: "Is your bank account linked to your Aadhaar card? Did you bring photocopies of your passbook?",
          cue: "Say: 'Yes sir, my account is Aadhaar linked, and I have brought passbook photocopies and photos.'"
        }
      ],
      feedback: {
        display: (name) => `🌟 **Sahayi Coach Feedback:**\nExcellent rehearsal ${name}! You clearly stated your purpose and document availability. Don't forget to take an acknowledgement receipt after submitting your application. All the best!`,
        speech: (name) => `Excellent rehearsal ${name}! You clearly stated your purpose and document availability. Don't forget to take an acknowledgement receipt after submitting your application. All the best!`,
        options: ["Practice again", "Another problem"]
      }
    }
  },
  mudra_loan: {
    id: "mudra_loan",
    language: "en-IN",
    steps: [
      {
        display: (name) => `Hello ${name ? name : ''}! Supporting small businesses is a matter of great pride. Tell me, how much do you currently earn per month?`,
        speech: (name) => `Hello ${name ? name : ''}! Supporting small businesses is a matter of great pride. Tell me, how much do you currently earn per month?`,
        options: ["₹8,000 to ₹10,000", "₹5,000", "₹12,000+"]
      },
      {
        display: () => "Great. Do you have an active bank account in any public sector or regional rural bank?",
        speech: () => "Great. Do you have an active bank account in any public sector or regional rural bank?",
        options: ["Yes, active account in bank", "No, need to open new"]
      }
    ],
    action_plan: {
      display: () => "📋 **PM Mudra Shishu Loan Action Plan**\n\nYou are eligible for up to ₹50,000 collateral-free business loan under the PM Mudra scheme.\n\n🏢 **Where to Go:** Your nearest public sector bank branch (SBI, PNB, or Rural Bank) - Branch Manager desk.\n\n📂 **Required Documents:**\n1. Aadhaar Card & PAN Card\n2. 6-month Bank Account Passbook statement\n3. Address Proof (Electricity bill / Ration card)\n4. Machinery or Raw Material Quotation slip from the vendor\n\n👉 **Shall we practice how to present your business to the Bank Manager?**",
      speech: () => "You are eligible for up to fifty thousand rupees collateral-free business loan under Mudra Shishu. Carry your Aadhaar, PAN card, bank passbook, and machinery estimate slip to your bank branch manager. Shall we practice talking to the bank manager?",
      options: ["Start practice", "Review documents"]
    },
    rehearsal: {
      role: "Bank Branch Manager (Officer)",
      turns: [
        {
          display: "Please take a seat. Why do you need a ₹50,000 loan, and how much EMI can you pay each month?",
          speech: "Please take a seat. Why do you need a fifty thousand rupee loan, and how much EMI can you pay each month?",
          cue: "Say: 'Good morning sir, I need a Mudra loan to buy a new sewing machine and materials. I can easily repay ₹2,000 monthly EMI.'"
        },
        {
          display: "Good. Have you brought the quotation slip from the machine shop along with your KYC documents?",
          speech: "Good. Have you brought the quotation slip from the machine shop along with your KYC documents?",
          cue: "Say: 'Yes sir, I have brought the machine vendor quotation slip along with my Aadhaar and PAN card.'"
        }
      ],
      feedback: {
        display: () => "🌟 **Sahayi Coach Feedback:**\nOutstanding! You explained your business purpose and clearly quoted your monthly earnings and ₹2,000 EMI repayment capability. Bankers look for exactly this clarity. Best of luck!",
        speech: () => "Outstanding! You explained your business purpose and clearly quoted your monthly earnings and two thousand rupee EMI repayment capability. Bankers look for exactly this clarity. Best of luck!",
        options: ["Replay rehearsal", "Another problem"]
      }
    }
  },
  aarogyasri: {
    id: "aarogyasri",
    language: "en-IN",
    steps: [
      {
        display: (name) => `Hello ${name ? name : ''}! Do not worry at all. What kind of medical treatment or surgery is required, and do you have an Aarogyasri or Ration card?`,
        speech: (name) => `Hello ${name ? name : ''}! Do not worry at all. What kind of medical treatment or surgery is required, and do you have an Aarogyasri or Ration card?`,
        options: ["Have Health / Ration card", "Do not have card yet"]
      }
    ],
    action_plan: {
      display: () => "📋 **Free Medical Treatment Action Plan**\n\nYou are entitled to free medical care and cashless surgery from ₹5 Lakhs to ₹25 Lakhs at empaneled network hospitals.\n\n🏢 **Whom to Meet:** The **Aarogya Mithra Desk** at any empaneled hospital.\n\n📂 **Required Documents:**\n1. Aarogyasri / Rice Card\n2. Patient's Aadhaar Card\n3. Doctor's diagnostic reports & referral slip\n\n👉 **Shall we practice how to speak to the Aarogya Mithra desk?**",
      speech: () => "You are entitled to cashless surgery and free medical care at empaneled hospitals. Approach the Aarogya Mithra desk at the hospital with your health card, Aadhaar, and doctor reports. Shall we practice talking to the Aarogya Mithra officer?",
      options: ["Start practice", "Review documents"]
    },
    rehearsal: {
      role: "Hospital Aarogya Mithra (Officer)",
      turns: [
        {
          display: "Hello, welcome to Aarogya Mithra help desk. Did you bring the patient's medical reports, health card, and Aadhaar?",
          speech: "Hello, welcome to Aarogya Mithra help desk. Did you bring the patient's medical reports, health card, and Aadhaar?",
          cue: "Say: 'Hello officer, the doctor advised surgery. I have brought our Rice Card, Aadhaar, and all medical test reports.'"
        }
      ],
      feedback: {
        display: () => "🌟 **Sahayi Coach Feedback:**\nWell done! Remember to collect the admission pre-authorization letter from the Aarogya Mithra desk before surgery. Stay strong, everything will go well!",
        speech: () => "Well done! Remember to collect the admission pre-authorization letter from the Aarogya Mithra desk before surgery. Stay strong, everything will go well!",
        options: ["Another problem", "Home"]
      }
    }
  },
  cyber_crime: {
    id: "cyber_crime",
    language: "en-IN",
    steps: [
      {
        display: () => "Act immediately! How many hours ago did this fraudulent transaction happen, and how much money was debited?",
        speech: () => "Act immediately! How many hours ago did this fraudulent transaction happen, and how much money was debited?",
        options: ["Just 1 hour ago", "Happened yesterday"]
      }
    ],
    action_plan: {
      display: () => "🚨 **Cyber Financial Fraud Emergency Steps**\n\nReporting within the 'Golden Hour' allows police and banks to freeze the fraudulent transfer immediately!\n\n📞 **Immediate Actions:**\n1. Dial **1930** immediately from your phone.\n2. Register a complaint online at **cybercrime.gov.in**.\n3. Call your bank customer care to freeze your debit card and UPI netbanking.",
      speech: () => "Dial 1930 immediately. Reporting in the first two hours allows the police to freeze the fraudulent money transfer. Also register your complaint at cybercrime.gov.in.",
      options: ["Practice helpline call", "I will call 1930"]
    },
    rehearsal: {
      role: "1930 Cyber Crime Helpline Officer",
      turns: [
        {
          display: "1930 Cyber Helpline. Please state your bank name, the time of fraud, and the exact amount debited?",
          speech: "1930 Cyber Helpline. Please state your bank name, the time of fraud, and the exact amount debited?",
          cue: "Say: 'Officer, my account is in SBI. An hour ago ₹25,000 was debited via an unknown link. I have the transaction SMS ready.'"
        }
      ],
      feedback: {
        display: () => "🌟 **Sahayi Coach Feedback:**\nClear and timely response! Note down your police acknowledgment number and submit a written copy at your local bank branch immediately.",
        speech: () => "Clear and timely response! Note down your police acknowledgment number and submit a written copy at your local bank branch immediately.",
        options: ["Another query", "Home"]
      }
    }
  }
};

const LOCAL_SCHEMES_TE = {
  college_fee: {
    id: "college_fee",
    language: "te-IN",
    steps: [
      {
        display: (name) => `తప్పకుండా ${name ? name : 'రవి'}! ముందుగా మీ కులం కేటగిరీ మరియు మీ కుటుంబ వార్షిక ఆదాయం ఎంతో చెప్పండి?`,
        speech: (name) => `తప్పకుండా ${name ? name : 'రవి'}. ముందుగా మీ కులం కేటగిరీ మరియు మీ కుటుంబ వార్షిక ఆదాయం ఎంతో చెప్పండి?`,
        options: ["BC కేటగిరీ, ఆదాయం ₹1.5 లక్షలు", "SC/ST కేటగిరీ, ఆదాయం ₹1 లక్ష", "EBC/OC, ఆదాయం ₹2 లక్షల లోపు"]
      }
    ],
    action_plan: {
      display: () => "📋 **కాలేజీ ఫీజు రీయింబర్స్మెంట్ యాక్షన్ ప్లాన్**\n\nమీకు పోస్ట్ మెట్రిక్ స్కాలర్షిప్ మరియు పూర్తి ఫీజు రీయింబర్స్మెంట్ వచ్చే అవకాశం ఉంది.\n\n🏢 **వెళ్లాల్సిన చోటు:** కాలేజీ స్కాలర్షిప్ అడ్మినిస్ట్రేషన్ సెక్షన్ లేదా వార్డు సచివాలయం.\n\n📂 **కావాల్సిన కాగితాలు:** మీసేవ ఇన్కమ్ సర్టిఫికేట్, క్యాస్ట్ సర్టిఫికేట్, అలాట్మెంట్ లెటర్, ఆధార్, మరియు బ్యాంక్ పాస్బుక్.\n\n👉 **కాలేజీ ఆఫీస్ క్లర్క్తో ఎలా మాట్లాడాలో ప్రాక్టీస్ చేద్దామా?**",
      speech: () => "మీకు పోస్ట్ మెట్రిక్ స్కాలర్షిప్ మరియు ఫీజు రీయింబర్స్మెంట్ వచ్చే అవకాశం ఉంది. మీరు ఇన్కమ్ సర్టిఫికేట్, క్యాస్ట్ సర్టిఫికేట్, ఆధార్, కాలేజీ అడ్మిషన్ లెటర్, మరియు బ్యాంక్ పాస్బుక్ తీసుకొని కాలేజీ స్కాలర్షిప్ సెక్షన్లో కలవండి. ఇప్పుడు కాలేజీ క్లర్క్తో ఎలా మాట్లాడాలో ప్రాక్టీస్ చేద్దామా?",
      options: ["అవును, ప్రాక్టీస్ చేద్దాం", "కాగితాలు చూసుకుంటాను"]
    },
    rehearsal: {
      role: "కాలేజీ స్కాలర్షిప్ సెక్షన్ క్లర్క్ (Officer)",
      turns: [
        {
          display: "నెక్స్ట్! అడ్మిషన్ నంబర్ చెప్పు. ఇన్కమ్ సర్టిఫికేట్ మరియు క్యాస్ట్ సర్టిఫికేట్ ఒరిజినల్స్ తెచ్చావా?",
          speech: "నెక్స్ట్. అడ్మిషన్ నంబర్ చెప్పు. ఇన్కమ్ సర్టిఫికేట్ మరియు క్యాస్ట్ సర్టిఫికేట్ ఒరిజినల్స్ తెచ్చావా?",
          cue: "ఇలా చెప్పండి: 'సార్, నా అడ్మిషన్ నంబర్ 26A91A0512. ఇన్కమ్, క్యాస్ట్ సర్టిఫికేట్ ఒరిజినల్స్ మరియు బ్యాంక్ పాస్బుక్ కాపీ అన్నీ తెచ్చాను సార్.'"
        }
      ],
      feedback: {
        display: () => "🌟 **Sahayi Coach Feedback:**\nఅద్భుతంగా మాట్లాడావు రవి! అడ్మిషన్ నంబర్ మరియు ఇన్కమ్, క్యాస్ట్ సర్టిఫికెట్ల గురించి చాలా స్పష్టంగా చెప్పావు. ఈ కాన్ఫిడెన్స్తో నేరుగా కాలేజీ ఆఫీస్కు వెళ్ళు! ఆల్ ది బెస్ట్!",
        speech: () => "అద్భుతంగా మాట్లాడావు రవి. అడ్మిషన్ నంబర్ మరియు అన్ని సర్టిఫికేట్ల గురించి చాలా స్పష్టంగా చెప్పావు. ఈ కాన్ఫిడెన్స్తో నేరుగా కాలేజీ ఆఫీస్కు వెళ్ళు. ఆల్ ది బెస్ట్.",
        options: ["మళ్ళీ ప్రాక్టీస్ చేద్దాం", "మరో సమస్య"]
      }
    }
  },
  widow_pension: {
    id: "widow_pension",
    language: "te-IN",
    steps: [
      {
        display: (name) => `నమస్కారం ${name ? name + ' గారూ' : 'అమ్మా'}. మీ పరిస్థితి నాకు అర్థమైంది, నేను మీకు పూర్తి సహాయం చేస్తాను. ముందుగా చెప్పండి, మీ వయసు ఎంత?`,
        speech: (name) => `నమస్కారం ${name ? name + ' గారూ' : 'అమ్మా'}. మీ పరిస్థితి నాకు అర్థమైంది, నేను మీకు తోడుగా ఉంటాను. ముందుగా చెప్పండి, మీ వయసు ఎంత?`,
        options: ["45 సంవత్సరాలు (45 years)", "50 సంవత్సరాలు (50 years)", "38 సంవత్సరాలు (38 years)"]
      },
      {
        display: () => "సరేనండీ. మీ దగ్గర వైట్ రేషన్ కార్డ్ మరియు మీ భర్తగారి డెత్ సర్టిఫికెట్ ఉన్నాయా?",
        speech: () => "సరేనండీ. మీ దగ్గర వైట్ రేషన్ కార్డ్ మరియు మీ భర్తగారి డెత్ సర్టిఫికెట్ ఉన్నాయా?",
        options: ["అవును ఉన్నాయి", "డెత్ సర్టిఫికెట్ ఇంకా రాలేదు"]
      }
    ],
    action_plan: {
      display: () => "📋 **వితంతు పింఛను యాక్షన్ ప్లాన్**\n\nమీరు ప్రభుత్వ వితంతు పింఛను పథకానికి అర్హులు. నెలకు రూ. 3,000 వరకు ఆర్థిక సహాయం అందుతుంది.\n\n⚠️ **ముఖ్యమైన సూచన:** డెత్ సర్టిఫికెట్ లేకపోతే ముందుగా గ్రామ పంచాయతీ లేదా మున్సిపల్ ఆఫీస్ లో తీసుకోవాలి.\n\n🏢 **వెళ్లాల్సిన ఆఫీస్:** వార్డు సచివాలయం లేదా MPDO ఆఫీస్.\n\n📂 **కావాల్సిన కాగితాలు:** డెత్ సర్టిఫికెట్, ఆధార్ కార్డ్, వైట్ రేషన్ కార్డ్, ఆధార్ లింక్ అయిన బ్యాంక్ పాస్ బుక్.\n\n👉 **ఆఫీసర్ తో మాట్లాడటం ప్రాక్టీస్ చేద్దామా?**",
      speech: () => "మీరు వితంతు పింఛనుకు అర్హులు. నెలకు మూడు వేల రూపాయల సహాయం అందుతుంది. ఒకవేళ డెత్ సర్టిఫికెట్ లేకపోతే గ్రామ పంచాయతీలో తీసుకోండి. ఆ తర్వాత ఆధార్, రేషన్ కార్డు మరియు బ్యాంక్ పాస్ బుక్ తో సచివాలయానికి వెళ్లండి. ఇప్పుడు ఆఫీసర్ ముందు ఎలా మాట్లాడాలో ప్రాక్టీస్ చేద్దామా?",
      options: ["అవును, ప్రాక్టీస్ చేద్దాం", "కాగితాలు చూసుకుంటాను"]
    },
    rehearsal: {
      role: "MPDO ఆఫీస్ అధికారి (Clerk)",
      turns: [
        {
          display: "నెక్స్ట్! చెప్పండి, ఏం పని మీద వచ్చారు? డెత్ సర్టిఫికేట్, రేషన్ కార్డ్ తెచ్చారా?",
          speech: "నెక్స్ట్. చెప్పండి, ఏం పని మీద వచ్చారు? డెత్ సర్టిఫికేట్, రేషన్ కార్డ్ తెచ్చారా?",
          cue: "ఇలా చెప్పండి: 'నమస్కారం సార్. భర్తగారు చనిపోయారు, వితంతు పింఛను కోసం వచ్చాను. సర్టిఫికెట్లు తెచ్చాను.'"
        },
        {
          display: "బ్యాంక్ అకౌంట్ ఆధార్ తో లింక్ అయిందా? పాస్ బుక్ జిరాక్స్ కాపీ ఇచ్చారా?",
          speech: "బ్యాంక్ అకౌంట్ ఆధార్ తో లింక్ అయిందా? పాస్ బుక్ జిరాక్స్ కాపీ ఇచ్చారా?",
          cue: "ఇలా చెప్పండి: 'అవును సార్, ఆధార్ లింక్ అయింది. పాస్ బుక్ జిరాక్స్ కాపీ మరియు ఫోటోలు తెచ్చాను.'"
        }
      ],
      feedback: {
        display: () => "🌟 **Sahayi Coach Feedback:**\nచాలా చక్కగా, ధైర్యంగా మాట్లాడారు! ఆఫీసర్ అడిగినప్పుడు అన్ని కాగితాలు తెచ్చానని స్పష్టంగా చెప్పారు. నిజంగా ఆఫీస్ కి వెళ్ళినప్పుడు కూడా ఇలాగే నిబ్బరంగా మాట్లాడండి. అప్లికేషన్ సమర్పించాక రసీదు తీసుకోవడం మర్చిపోకండి. ఆల్ ది బెస్ట్!",
        speech: () => "చాలా బాగుంది. ఏమాత్రం భయపడకుండా చాలా ధైర్యంగా మాట్లాడారు. ఆఫీసర్ కి వివరాలన్నీ స్పష్టంగా చెప్పారు. రేపు ఆఫీస్ కి వెళ్ళినప్పుడు కూడా ఇలాగే ధైర్యంగా మాట్లాడండి. కాగితాలు ఇచ్చాక రసీదు తీసుకోవడం మర్చిపోవద్దు. ఆల్ ది బెస్ట్.",
        options: ["మళ్ళీ ప్రాక్టీస్ చేద్దాం", "మరో పథకం"]
      }
    }
  }
};

const LOCAL_KEYWORDS = {
  college_fee: ["fee", "fees", "scholarship", "college", "engineering", "reimbursement", "student", "admissions", "రవి", "స్కాలర్షిప్", "ఫీజు"],
  widow_pension: ["widow", "pension", "husband", "bharta", "chanipoyaru", "poyaru", "వితంతు", "పెన్షన్", "పింఛను"],
  mudra_loan: ["mudra", "loan", "silai", "tailor", "business", "dukaan", "machine", "50000", "karz", "లోన్", "ముద్రా"],
  aarogyasri: ["hospital", "operation", "surgery", "aarogyasri", "health", "treatment", "doctor", "ఆసుపత్రి", "ఆరోగ్యశ్రీ"],
  cyber_crime: ["otp", "fraud", "police", "cheated", "cyber", "scam", "account cut", "money lost", "1930", "మోసం"]
};

class ClientCivicEngine {
  constructor() {
    this.state = {
      mode: "LISTEN",
      scheme_id: null,
      step_index: 0,
      rehearsal_turn: 0
    };
  }

  reset() {
    this.state = { mode: "LISTEN", scheme_id: null, step_index: 0, rehearsal_turn: 0 };
  }

  process(userText, userName, lang = "en-IN") {
    const text = userText.trim().toLowerCase();
    const mode = this.state.mode;
    const isGreeting = ["hi", "hello", "hey", "namaste", "namaskaram", "హాయ్", "నమస్కారం", "నమస్తే"].includes(text);

    const isEng = lang === "en-IN";
    const db = isEng ? LOCAL_SCHEMES_EN : LOCAL_SCHEMES_TE;

    if (mode === "LISTEN") {
      let matched = null;
      if (!isGreeting) {
        for (const [id, kwList] of Object.entries(LOCAL_KEYWORDS)) {
          if (kwList.some(kw => text.includes(kw))) {
            matched = id;
            break;
          }
        }
      }

      if (matched && db[matched]) {
        this.state.scheme_id = matched;
        this.state.mode = "INTERVIEW";
        this.state.step_index = 0;
        const scheme = db[matched];
        const q1 = scheme.steps[0];
        return {
          mode: "INTERVIEW",
          speaker: "Sahayi",
          display_text: q1.display(userName),
          speech_text: q1.speech(userName),
          language: lang,
          is_officer: false,
          quick_options: q1.options
        };
      } else {
        if (isEng) {
          return {
            mode: "LISTEN",
            speaker: "Sahayi",
            display_text: `Hello ${userName ? userName : ''}! I am Sahayi, your civic voice assistant.\n\nI can help you with college scholarships, fee reimbursement, pensions, small business loans, hospital care, or cyber helpline complaints.\n\nWhat civic problem can I help you with today?`,
            speech_text: `Hello ${userName ? userName : ''}! I am Sahayi, your civic voice assistant. Whether it is college scholarships, pensions, bank loans, or hospital care, tell me what you need help with today.`,
            language: "en-IN",
            is_officer: false,
            quick_options: ["College Fee Reimbursement", "Widow Pension", "Mudra Small Business Loan", "Aarogyasri Hospital Care"]
          };
        } else {
          return {
            mode: "LISTEN",
            speaker: "Sahayi",
            display_text: `నమస్కారం ${userName ? userName + ' గారూ' : ''}! నేను మీ సహాయి.\n\nప్రభుత్వ పథకాలు, పెన్షన్, స్కాలర్షిప్, బ్యాంక్ లోన్, ఆసుపత్రి లేదా ఏ ఆఫీస్ పనిలోనైనా మీకు సహాయం చేస్తాను.\n\nఈరోజు మీకు ఏ విషయంలో సహాయం కావాలి? చెప్పండి.`,
            speech_text: `నమస్కారం ${userName ? userName + ' గారూ' : ''}. నేను మీ సహాయి. ప్రభుత్వ పథకాలు, పెన్షన్, స్కాలర్షిప్, బ్యాంక్ లోన్, ఆసుపత్రి లేదా ఏ ఆఫీస్ పనిలోనైనా మీకు సహాయం చేస్తాను. ఈరోజు మీకు ఏ విషయంలో సహాయం కావాలి? చెప్పండి.`,
            language: "te-IN",
            is_officer: false,
            quick_options: ["కాలేజీ ఫీజు రీయింబర్స్మెంట్", "వితంతు పెన్షన్", "ముద్రా బిజినెస్ లోన్", "ఆరోగ్యశ్రీ ఆసుపత్రి సహాయం"]
          };
        }
      }
    } else if (mode === "INTERVIEW") {
      const scheme = db[this.state.scheme_id] || LOCAL_SCHEMES_EN[this.state.scheme_id];
      const nextIdx = this.state.step_index + 1;
      if (nextIdx < scheme.steps.length) {
        this.state.step_index = nextIdx;
        const qNext = scheme.steps[nextIdx];
        return {
          mode: "INTERVIEW",
          speaker: "Sahayi",
          display_text: qNext.display(userName),
          speech_text: qNext.speech(userName),
          language: lang,
          is_officer: false,
          quick_options: qNext.options
        };
      } else {
        this.state.mode = "ACTION_PLAN";
        const plan = scheme.action_plan;
        return {
          mode: "ACTION_PLAN",
          speaker: "Sahayi",
          display_text: plan.display(),
          speech_text: plan.speech(),
          language: lang,
          is_officer: false,
          quick_options: plan.options
        };
      }
    } else if (mode === "ACTION_PLAN") {
      this.state.mode = "REHEARSE";
      this.state.rehearsal_turn = 0;
      const scheme = db[this.state.scheme_id] || LOCAL_SCHEMES_EN[this.state.scheme_id];
      const r = scheme.rehearsal;
      const t1 = r.turns[0];
      return {
        mode: "REHEARSE",
        speaker: r.role,
        display_text: `👔 **${r.role}**:\n\n"${t1.display}"\n\n*(💡 ${t1.cue})*`,
        speech_text: t1.speech,
        language: lang,
        is_officer: true,
        quick_options: [t1.cue.replace("Say: '", "").replace("ఇలా చెప్పండి: '", "").replace(/'$/, "")]
      };
    } else if (mode === "REHEARSE") {
      const scheme = db[this.state.scheme_id] || LOCAL_SCHEMES_EN[this.state.scheme_id];
      const r = scheme.rehearsal;
      const nextTurn = this.state.rehearsal_turn + 1;
      if (nextTurn < r.turns.length) {
        this.state.rehearsal_turn = nextTurn;
        const tNext = r.turns[nextTurn];
        return {
          mode: "REHEARSE",
          speaker: r.role,
          display_text: `👔 **${r.role}**:\n\n"${tNext.display}"\n\n*(💡 ${tNext.cue})*`,
          speech_text: tNext.speech,
          language: lang,
          is_officer: true,
          quick_options: [tNext.cue.replace("Say: '", "").replace("ఇలా చెప్పండి: '", "").replace(/'$/, "")]
        };
      } else {
        this.state.mode = "FEEDBACK";
        const fb = r.feedback;
        return {
          mode: "FEEDBACK",
          speaker: "Sahayi Coach",
          display_text: fb.display(userName),
          speech_text: fb.speech(userName),
          language: lang,
          is_officer: false,
          quick_options: fb.options
        };
      }
    } else if (mode === "FEEDBACK") {
      this.reset();
      return this.process("Hi", userName, lang);
    }
  }
}

const clientEngine = new ClientCivicEngine();

// -------------------------------------------------------------
// 2. STATE & DOM REFERENCES
// -------------------------------------------------------------
let sessionId = "sahayi_" + Math.random().toString(36).substring(2, 9);
let currentLangMode = "auto";
let activeLanguage = "en-IN"; // English default for international hackathons
let isHandsFreeLoopActive = false;
let isRecording = false;
let isSpeaking = false;
let audioUnlocked = false;
let isAutoPlaying = false;

let silenceTimer = null;
const SILENCE_THRESHOLD_MS = 1600;

let availableVoices = [];
let recognition = null;
let lastUserUtterance = "";
let mediaStream = null;

// DOM Elements
const menuToggleBtn = document.getElementById("menuToggleBtn");
const glassDrawer = document.getElementById("glassDrawer");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerCloseBtn = document.getElementById("drawerCloseBtn");

const subtitlesViewport = document.getElementById("subtitlesViewport");
const subtitlesTrack = document.getElementById("subtitlesTrack");
const liveModeBadge = document.getElementById("liveModeBadge");

const centerMicOrb = document.getElementById("centerMicOrb");
const orbStatusIndicator = document.getElementById("orbStatusIndicator");
const orbStatusText = document.getElementById("orbStatusText");
const liveTranscriptLine = document.getElementById("liveTranscriptLine");

const btnStartLoop = document.getElementById("btnStartLoop");
const btnPauseLoop = document.getElementById("btnPauseLoop");
const quickChipsStrip = document.getElementById("quickChipsStrip");

const auxTextForm = document.getElementById("auxTextForm");
const auxTextInput = document.getElementById("auxTextInput");
const demoAutoPlayCollegeBtn = document.getElementById("demoAutoPlayCollegeBtn");
const demoWidowTrigger = document.getElementById("demoWidowTrigger");
const demoMudraTrigger = document.getElementById("demoMudraTrigger");
const demoAarogyasriTrigger = document.getElementById("demoAarogyasriTrigger");

// Drawer controls
const userNameInput = document.getElementById("userNameInput");
const speechSpeedSlider = document.getElementById("speechSpeedSlider");
const speedValBadge = document.getElementById("speedValBadge");
const voiceSelectDropdown = document.getElementById("voiceSelectDropdown");
const btnTestVoice = document.getElementById("btnTestVoice");
const drawerLangGrid = document.getElementById("drawerLangGrid");
const screenFreeSwitch = document.getElementById("screenFreeSwitch");
const btnClearSession = document.getElementById("btnClearSession");
const drawerTranscriptBox = document.getElementById("drawerTranscriptBox");

// -------------------------------------------------------------
// 3. HARDWARE NOISE SUPPRESSION & SPEECH SYNTHESIS
// -------------------------------------------------------------
async function initHardwareNoiseSuppression() {
  if (mediaStream) return;
  try {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
    }
  } catch (err) {}
}

function loadVoicesList() {
  if (!("speechSynthesis" in window)) return;
  availableVoices = window.speechSynthesis.getVoices();

  voiceSelectDropdown.innerHTML = "";
  availableVoices.forEach((voice, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = `${voice.name} (${voice.lang})`;
    if (voice.lang.includes("IN") || voice.name.includes("India")) {
      opt.textContent = `⭐ ${opt.textContent}`;
    }
    voiceSelectDropdown.appendChild(opt);
  });
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = loadVoicesList;
  loadVoicesList();
}

function unlockAudio() {
  if (audioUnlocked) return;
  if ("speechSynthesis" in window) {
    const silent = new SpeechSynthesisUtterance("");
    silent.volume = 0;
    window.speechSynthesis.speak(silent);
    audioUnlocked = true;
  }
}

function getSelectedVoice(langCode) {
  if (!availableVoices || availableVoices.length === 0) loadVoicesList();

  const chosenIndex = voiceSelectDropdown.value;
  if (chosenIndex && availableVoices[chosenIndex]) {
    const explicitVoice = availableVoices[chosenIndex];
    if (explicitVoice.lang.startsWith(langCode.substring(0, 2))) {
      return explicitVoice;
    }
  }

  if (langCode === "en-IN") {
    const enIn = availableVoices.find(v => v.lang === "en-IN" || v.name.includes("India") || v.name.includes("Neerja") || v.name.includes("Prabhat") || v.name.includes("Google UK English Female"));
    if (enIn) return enIn;
  } else if (langCode === "te-IN") {
    const te = availableVoices.find(v => v.lang === "te-IN" || v.name.includes("Telugu") || v.name.includes("తెలుగు") || v.name.includes("Shruti") || v.name.includes("Mohan"));
    if (te) return te;
  } else if (langCode === "hi-IN") {
    const hi = availableVoices.find(v => v.lang === "hi-IN" || v.name.includes("Hindi") || v.name.includes("हिन्दी") || v.name.includes("Swara") || v.name.includes("Madhur"));
    if (hi) return hi;
  }

  return availableVoices.find(v => v.lang.startsWith(langCode.substring(0, 2))) || availableVoices[0] || null;
}

function stopSpeaking() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  isSpeaking = false;
  setOrbVisualState("idle", "Paused");
}

function speakNaturally(text, lang = "en-IN", isOfficer = false, onComplete = null) {
  if (!("speechSynthesis" in window) || !text) {
    if (onComplete) onComplete();
    return;
  }

  unlockAudio();
  stopListeningTurn();
  window.speechSynthesis.cancel();

  // Clean markdown and emojis for pure continuous human voice
  const clean = text
    .replace(/[*_#`~]/g, "")
    .replace(/[()]/g, "")
    .replace(/[\u{1F300}-\u{1F9FF}]/gu, "")
    .trim();

  isSpeaking = true;
  setOrbVisualState("speaking", isOfficer ? "Officer Speaking..." : "Sahayi Speaking...");

  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = lang;

  const voice = getSelectedVoice(lang);
  if (voice) utterance.voice = voice;

  const userSpeed = parseFloat(speechSpeedSlider.value) || 0.98;
  utterance.rate = isOfficer ? Math.min(userSpeed * 1.05, 1.2) : userSpeed;
  utterance.pitch = isOfficer ? 0.94 : 1.0;
  utterance.volume = 1.0;

  utterance.onend = () => {
    isSpeaking = false;
    setOrbVisualState("idle", "Listening...");
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 150);
  };

  utterance.onerror = (e) => {
    console.warn("TTS error:", e);
    isSpeaking = false;
    setOrbVisualState("idle", "Listening...");
    if (onComplete) onComplete();
  };

  window.speechSynthesis.speak(utterance);
}

// -------------------------------------------------------------
// 4. STRICT LANGUAGE DETECTION & MICROPHONE
// -------------------------------------------------------------
function detectLanguageFromUtterance(text) {
  // If user explicitly picked Telugu or Hindi in drawer menu, honor that
  if (currentLangMode === "te-IN") return "te-IN";
  if (currentLangMode === "hi-IN") return "hi-IN";
  if (currentLangMode === "en-IN") return "en-IN";

  // In Auto-Detect mode:
  // 1. Only switch to Telugu if Telugu Unicode is present or explicit Telugu-only words are spoken
  if (/[\u0C00-\u0C7F]/.test(text)) return "te-IN";
  if (/\b(bharta|chanipoyaru|poyaru|nanna|kavali|vayasu|cheppandi)\b/i.test(text)) return "te-IN";

  // 2. Only switch to Hindi if Devanagari Unicode is present or explicit Hindi-only words are spoken
  if (/[\u0900-\u097F]/.test(text)) return "hi-IN";
  if (/\b(silai|chahiye|mahine|kamati|paisa|karein)\b/i.test(text)) return "hi-IN";

  // 3. Otherwise STRICTLY default to 100% natural Indian English!
  return "en-IN";
}

function initSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return;

  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isRecording = true;
    setOrbVisualState("listening", "Listening to you...");
  };

  recognition.onresult = (event) => {
    if (isSpeaking) return;

    let interim = "";
    let finalUtterance = "";

    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        finalUtterance += event.results[i][0].transcript;
      } else {
        interim += event.results[i][0].transcript;
      }
    }

    if (interim) {
      liveTranscriptLine.textContent = `"${interim}..."`;
      resetSilenceTimer();
    }

    if (finalUtterance) {
      lastUserUtterance = finalUtterance.trim();
      liveTranscriptLine.textContent = `"${lastUserUtterance}"`;
      triggerAutoReplyAfterSilence(lastUserUtterance);
    }
  };

  recognition.onerror = () => {
    isRecording = false;
  };

  recognition.onend = () => {
    isRecording = false;
    if (isHandsFreeLoopActive && !isSpeaking && !isAutoPlaying) {
      if (lastUserUtterance) {
        dispatchUtterance(lastUserUtterance);
        lastUserUtterance = "";
      } else {
        setTimeout(() => {
          if (isHandsFreeLoopActive && !isSpeaking && !isRecording && !isAutoPlaying) {
            startListeningTurn();
          }
        }, 200);
      }
    }
  };
}

function resetSilenceTimer() {
  if (silenceTimer) clearTimeout(silenceTimer);
}

function triggerAutoReplyAfterSilence(finalText) {
  resetSilenceTimer();
  silenceTimer = setTimeout(() => {
    if (isHandsFreeLoopActive && finalText && !isAutoPlaying && !isSpeaking) {
      dispatchUtterance(finalText);
      lastUserUtterance = "";
    }
  }, SILENCE_THRESHOLD_MS);
}

function startListeningTurn() {
  if (isSpeaking || isAutoPlaying) return;
  if (!recognition) initSpeechRecognition();

  if (recognition && !isRecording) {
    try {
      recognition.lang = activeLanguage;
      recognition.start();
    } catch (e) {}
  }
}

function stopListeningTurn() {
  resetSilenceTimer();
  if (recognition && isRecording) {
    try {
      recognition.stop();
    } catch (e) {}
  }
  isRecording = false;
}

// -------------------------------------------------------------
// 5. VISUAL ORB & SUBTITLES
// -------------------------------------------------------------
function setOrbVisualState(state, label) {
  orbStatusText.textContent = label;
  centerMicOrb.className = "center-mic-orb";
  const visualWrapper = document.querySelector(".orb-visual-wrapper");
  if (visualWrapper) visualWrapper.className = "orb-visual-wrapper";

  const dot = document.querySelector(".status-pulse-dot");
  if (dot) dot.className = "status-pulse-dot";

  if (state === "listening") {
    centerMicOrb.classList.add("state-listening");
    if (visualWrapper) visualWrapper.classList.add("state-listening");
    if (dot) dot.classList.add("dot-listening");
  } else if (state === "speaking") {
    centerMicOrb.classList.add("state-speaking");
    if (visualWrapper) visualWrapper.classList.add("state-speaking");
    if (dot) dot.classList.add("dot-speaking");
  } else {
    centerMicOrb.classList.add("state-idle");
  }
}

function appendFloatingSubtitle(sender, text, type = "sahayi") {
  const bubble = document.createElement("div");
  bubble.className = `subtitle-bubble ${type}`;

  const tag = document.createElement("span");
  tag.className = "subtitle-speaker-tag";
  tag.textContent = sender;

  const content = document.createElement("div");
  content.innerHTML = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");

  bubble.appendChild(tag);
  bubble.appendChild(content);
  subtitlesTrack.appendChild(bubble);

  setTimeout(() => {
    subtitlesViewport.scrollTop = subtitlesViewport.scrollHeight;
  }, 50);

  logToDrawerTranscript(sender, text);
}

function logToDrawerTranscript(sender, text) {
  const empty = drawerTranscriptBox.querySelector(".empty-log-text");
  if (empty) empty.remove();

  const item = document.createElement("div");
  item.style.padding = "4px 0";
  item.style.borderBottom = "1px solid rgba(255,255,255,0.05)";
  item.innerHTML = `<strong>${sender}:</strong> ${text}`;
  drawerTranscriptBox.appendChild(item);
  drawerTranscriptBox.scrollTop = drawerTranscriptBox.scrollHeight;
}

function renderQuickChips(options = []) {
  quickChipsStrip.innerHTML = "";
  if (!options || options.length === 0) return;

  options.forEach((opt) => {
    const chip = document.createElement("button");
    chip.className = "chip-option";
    chip.textContent = opt;
    chip.addEventListener("click", () => {
      dispatchUtterance(opt);
    });
    quickChipsStrip.appendChild(chip);
  });
}

// -------------------------------------------------------------
// 6. CONVERSATION DISPATCHER (HYBRID API + LOCAL FALLBACK)
// -------------------------------------------------------------
async function dispatchUtterance(userText) {
  if (!userText || !userText.trim()) return;

  unlockAudio();
  stopListeningTurn();
  stopSpeaking();
  liveTranscriptLine.textContent = "";

  const detectedLang = detectLanguageFromUtterance(userText);
  activeLanguage = detectedLang;
  liveModeBadge.textContent = detectedLang === "en-IN" ? "English" : (detectedLang === "te-IN" ? "తెలుగు" : "हिंदी");

  appendFloatingSubtitle("You", userText, "user");
  renderQuickChips([]);
  setOrbVisualState("speaking", "Thinking...");

  const currentUserName = userNameInput.value.trim() || "Ravi";
  let responseData = null;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_id: sessionId,
        message: userText,
        lang_pref: activeLanguage
      }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      responseData = await res.json();
    }
  } catch (err) {}

  if (!responseData) {
    responseData = clientEngine.process(userText, currentUserName, activeLanguage);
  }

  handleEngineResponse(responseData);
}

function handleEngineResponse(data) {
  let bubbleType = "sahayi";
  if (data.is_officer) bubbleType = "officer";
  else if (data.mode === "FEEDBACK") bubbleType = "coach";

  const lang = data.language || activeLanguage;
  appendFloatingSubtitle(data.speaker, data.display_text, bubbleType);
  renderQuickChips(data.quick_options || []);

  if (data.speech_text) {
    speakNaturally(data.speech_text, lang, data.is_officer, () => {
      if (isHandsFreeLoopActive && !isAutoPlaying) {
        setTimeout(startListeningTurn, 250);
      }
    });
  } else {
    if (isHandsFreeLoopActive && !isAutoPlaying) {
      setTimeout(startListeningTurn, 250);
    }
  }
}

// -------------------------------------------------------------
// 7. 🎬 AUTO-PLAY COLLEGE FEE REIMBURSEMENT DEMO (VIDEO DEMO)
// -------------------------------------------------------------
async function runAutoPlayCollegeDemo() {
  unlockAudio();
  stopListeningTurn();
  stopSpeaking();
  isAutoPlaying = true;
  isHandsFreeLoopActive = false;

  userNameInput.value = "Ravi";
  
  // Strict language matching: If currentLangMode is Telugu, play in Telugu; otherwise play in 100% natural English!
  const isTelugu = currentLangMode === "te-IN";
  const demoLang = isTelugu ? "te-IN" : "en-IN";
  activeLanguage = demoLang;
  liveModeBadge.textContent = isTelugu ? "🎬 Auto-Play (తెలుగు)" : "🎬 Auto-Play (English)";

  subtitlesTrack.innerHTML = "";
  drawerTranscriptBox.innerHTML = "";
  quickChipsStrip.innerHTML = "";
  liveTranscriptLine.textContent = "";
  clientEngine.reset();

  btnStartLoop.classList.remove("active");
  btnPauseLoop.classList.remove("active");

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  const demoTurnsEnglish = [
    {
      sender: "Ravi (Student)",
      type: "user",
      display: "Hello, I just joined first-year engineering. My father is a farmer and we can't afford the college fees. Can I get any scholarship?",
      speech: null,
      preDelay: 350
    },
    {
      sender: "Sahayi",
      type: "sahayi",
      display: "Congratulations Ravi! I can help you with fee reimbursement. First, tell me your caste category and approximate annual family income?",
      speech: "Congratulations Ravi! I can help you with fee reimbursement. First, tell me your caste category and approximate annual family income?",
      preDelay: 500
    },
    {
      sender: "Ravi (Student)",
      type: "user",
      display: "I belong to the BC category, and our annual family income is around one point five lakh rupees.",
      speech: null,
      preDelay: 1000
    },
    {
      sender: "Sahayi",
      type: "sahayi",
      display: "📋 **College Fee Reimbursement & Scholarship Action Plan**\n\nYou are eligible for Post-Matric Scholarship and Fee Reimbursement.\n\nCarry your Income Certificate, Caste Certificate, Aadhaar, College Admission Letter, and Bank Passbook to the college scholarship cell.\n\n👉 Shall we practice how to talk to the college clerk?",
      speech: "You are eligible for Post-Matric Scholarship and Fee Reimbursement. Carry your Income Certificate, Caste Certificate, Aadhaar, College Admission Letter, and Bank Passbook to the college scholarship cell. Shall we practice how to talk to the college clerk?",
      preDelay: 700
    },
    {
      sender: "College Clerk (Officer)",
      type: "officer",
      display: "Next! Tell me your admission number. Did you bring your original Income and Caste certificates?",
      speech: "Next! Tell me your admission number. Did you bring your original Income and Caste certificates?",
      isOfficer: true,
      preDelay: 900
    },
    {
      sender: "Ravi (Student)",
      type: "user",
      display: "Sir, my admission number is 26A91A0512. I have brought the original Income and Caste certificates along with my bank passbook copy.",
      speech: null,
      preDelay: 1100
    },
    {
      sender: "Sahayi Coach",
      type: "coach",
      display: "🌟 **Sahayi Coach Feedback:**\nGreat job Ravi! You stated your admission number and documents clearly and politely. You are ready to visit the college office with full confidence.",
      speech: "Great job Ravi! You stated your admission number and documents clearly and politely. You are ready to visit the college office with full confidence.",
      preDelay: 700
    }
  ];

  const demoTurnsTelugu = [
    {
      sender: "Ravi (Student)",
      type: "user",
      display: "నమస్తే, నేను ఇంజనీరింగ్ ఫస్ట్ ఇయర్ జాయిన్ అయ్యాను. మా నాన్న రైతు. ఫీజు కట్టలేకపోతున్నాను, నాకు ఏమైనా స్కాలర్షిప్ వస్తుందా?",
      speech: null,
      preDelay: 350
    },
    {
      sender: "Sahayi",
      type: "sahayi",
      display: "తప్పకుండా రవి! ముందుగా మీ కులం కేటగిరీ మరియు మీ కుటుంబ వార్షిక ఆదాయం ఎంతో చెప్పండి?",
      speech: "తప్పకుండా రవి. ముందుగా మీ కులం కేటగిరీ మరియు మీ కుటుంబ వార్షిక ఆదాయం ఎంతో చెప్పండి?",
      preDelay: 500
    },
    {
      sender: "Ravi (Student)",
      type: "user",
      display: "బీసీ కేటగిరీ అండి, మా కుటుంబ ఆదాయం సంవత్సరానికి లక్షా యాభై వేలు.",
      speech: null,
      preDelay: 1000
    },
    {
      sender: "Sahayi",
      type: "sahayi",
      display: "📋 **కాలేజీ ఫీజు రీయింబర్స్మెంట్ యాక్షన్ ప్లాన్**\n\nమీకు పోస్ట్ మెట్రిక్ స్కాలర్షిప్ మరియు ఫీజు రీయింబర్స్మెంట్ వచ్చే అవకాశం ఉంది.\n\nమీరు ఇన్కమ్ సర్టిఫికేట్, క్యాస్ట్ సర్టిఫికేట్, ఆధార్, కాలేజీ అడ్మిషన్ లెటర్, మరియు బ్యాంక్ పాస్బుక్ తీసుకొని కాలేజీ స్కాలర్షిప్ సెక్షన్లో కలవండి.\n\n👉 ఇప్పుడు కాలేజీ క్లర్క్తో ఎలా మాట్లాడాలో ప్రాక్టీస్ చేద్దామా?",
      speech: "మీకు పోస్ట్ మెట్రిక్ స్కాలర్షిప్ మరియు ఫీజు రీయింబర్స్మెంట్ వచ్చే అవకాశం ఉంది. మీరు ఇన్కమ్ సర్టిఫికేట్, క్యాస్ట్ సర్టిఫికేట్, ఆధార్, కాలేజీ అడ్మిషన్ లెటర్, మరియు బ్యాంక్ పాస్బుక్ తీసుకొని కాలేజీ స్కాలర్షిప్ సెక్షన్లో కలవండి. ఇప్పుడు కాలేజీ క్లర్క్తో ఎలా మాట్లాడాలో ప్రాక్టీస్ చేద్దామా?",
      preDelay: 700
    },
    {
      sender: "కాలేజీ స్కాలర్షిప్ క్లర్క్ (Officer)",
      type: "officer",
      display: "నెక్స్ట్! అడ్మిషన్ నంబర్ చెప్పు. ఇన్కమ్ సర్టిఫికేట్ మరియు క్యాస్ట్ సర్టిఫికేట్ ఒరిజినల్స్ తెచ్చావా?",
      speech: "నెక్స్ట్. అడ్మిషన్ నంబర్ చెప్పు. ఇన్కమ్ సర్టిఫికేట్ మరియు క్యాస్ట్ సర్టిఫికేట్ ఒరిజినల్స్ తెచ్చావా?",
      isOfficer: true,
      preDelay: 900
    },
    {
      sender: "Ravi (Student)",
      type: "user",
      display: "సార్, నా అడ్మిషన్ నంబర్ 26A91A0512. ఇన్కమ్, క్యాస్ట్ సర్టిఫికేట్ ఒరిజినల్స్ మరియు బ్యాంక్ పాస్బుక్ కాపీ అన్నీ తెచ్చాను సార్.",
      speech: null,
      preDelay: 1100
    },
    {
      sender: "Sahayi Coach",
      type: "coach",
      display: "🌟 **Sahayi Coach Feedback:**\nఅద్భుతంగా మాట్లాడావు రవి! అడ్మిషన్ నంబర్ మరియు అన్ని సర్టిఫికేట్ల గురించి చాలా స్పష్టంగా చెప్పావు. ఈ కాన్ఫిడెన్స్తో నేరుగా కాలేజీ ఆఫీస్కు వెళ్ళు!",
      speech: "అద్భుతంగా మాట్లాడావు రవి. అడ్మిషన్ నంబర్ మరియు అన్ని సర్టిఫికేట్ల గురించి చాలా స్పష్టంగా చెప్పావు. ఈ కాన్ఫిడెన్స్తో నేరుగా కాలేజీ ఆఫీస్కు వెళ్ళు. ఆల్ ది బెస్ట్.",
      preDelay: 700
    }
  ];

  const demoTurns = isTelugu ? demoTurnsTelugu : demoTurnsEnglish;

  for (const turn of demoTurns) {
    if (!isAutoPlaying) break;
    await sleep(turn.preDelay);

    appendFloatingSubtitle(turn.sender, turn.display, turn.type);

    if (turn.speech) {
      await new Promise(resolve => {
        speakNaturally(turn.speech, demoLang, !!turn.isOfficer, resolve);
      });
      await sleep(400);
    }
  }

  isAutoPlaying = false;
  setOrbVisualState("idle", "🎬 Auto-Play Complete! Tap Start to chat live.");
}

// -------------------------------------------------------------
// 8. HANDS-FREE VOICE LOOP CONTROLS
// -------------------------------------------------------------
async function startVoiceLoop() {
  unlockAudio();
  await initHardwareNoiseSuppression();

  isAutoPlaying = false;
  isHandsFreeLoopActive = true;
  btnStartLoop.classList.add("active");
  btnPauseLoop.classList.remove("active");

  const userName = userNameInput.value.trim() || "Ravi";
  
  if (activeLanguage === "en-IN") {
    const welcomeSpeech = `Hello ${userName}! I am Sahayi, your civic voice assistant. Whether it is college scholarships, pensions, bank loans, or hospital care, tell me what you need help with today.`;
    const welcomeDisplay = `Hello **${userName}**! I am Sahayi, your civic voice assistant.\n\nI can help you with college scholarships, fee reimbursement, pensions, small business loans, hospital care, or cyber helpline complaints.\n\nWhat civic problem can I help you with today?`;
    appendFloatingSubtitle("Sahayi", welcomeDisplay, "sahayi");
    renderQuickChips(["College Fee Reimbursement", "Widow Pension", "Mudra Small Business Loan", "Aarogyasri Hospital Care"]);
    speakNaturally(welcomeSpeech, "en-IN", false, () => {
      if (isHandsFreeLoopActive && !isAutoPlaying) startListeningTurn();
    });
  } else if (activeLanguage === "hi-IN") {
    const welcomeSpeech = `नमस्ते ${userName} जी. मैं आपका नागरिक सहायक Sahayi हूँ. सरकारी योजनाएँ, पेंशन, कॉलेज फीस, बैंक लोन, या अस्पताल सहायता—बताइए, आज आपको क्या मदद चाहिए?`;
    const welcomeDisplay = `नमस्ते **${userName} जी**! मैं आपका नागरिक सहायक **Sahayi** हूँ.\n\nसरकारी योजनाएँ, पेंशन, कॉलेज फीस, बैंक लोन, अस्पताल या पुलिस सहायता—बताइए, आज आपको किस काम में मदद चाहिए?`;
    appendFloatingSubtitle("Sahayi", welcomeDisplay, "sahayi");
    renderQuickChips(["कॉलेज फीस रीइंबर्समेंट", "विधवा पेंशन योजना", "मुद्रा बिजनेस लोन", "अस्पताल सहायता"]);
    speakNaturally(welcomeSpeech, "hi-IN", false, () => {
      if (isHandsFreeLoopActive && !isAutoPlaying) startListeningTurn();
    });
  } else {
    const welcomeSpeech = `నమస్కారం ${userName} గారూ! నేను మీ సహాయి. ప్రభుత్వ పథకాలు, పెన్షన్, స్కాలర్షిప్, బ్యాంక్ లోన్, ఆసుపత్రి లేదా ఏ ఆఫీస్ పనిలోనైనా మీకు సహాయం చేస్తాను. ఈరోజు మీకు ఏ విషయంలో సహాయం కావాలి? చెప్పండి.`;
    const welcomeDisplay = `నమస్కారం **${userName} గారూ**! నేను మీ సహాయి.\n\nప్రభుత్వ పథకాలు, పెన్షన్, స్కాలర్షిప్, బ్యాంక్ లోన్, ఆసుపత్రి లేదా ఏ ఆఫీస్ పనిలోనైనా మీకు సహాయం చేస్తాను.\n\nఈరోజు మీకు ఏ విషయంలో సహాయం కావాలి? చెప్పండి.`;
    appendFloatingSubtitle("Sahayi", welcomeDisplay, "sahayi");
    renderQuickChips(["కాలేజీ ఫీజు రీయింబర్స్మెంట్", "వితంతు పెన్షన్", "ముద్రా బిజినెస్ లోన్", "ఆరోగ్యశ్రీ ఆసుపత్రి సహాయం"]);
    speakNaturally(welcomeSpeech, "te-IN", false, () => {
      if (isHandsFreeLoopActive && !isAutoPlaying) startListeningTurn();
    });
  }
}

function pauseVoiceLoop() {
  isHandsFreeLoopActive = false;
  isAutoPlaying = false;
  btnStartLoop.classList.remove("active");
  btnPauseLoop.classList.add("active");
  stopListeningTurn();
  stopSpeaking();
  setOrbVisualState("idle", "Paused — Tap Start to Resume");
}

function resetEntireSession() {
  pauseVoiceLoop();
  subtitlesTrack.innerHTML = "";
  drawerTranscriptBox.innerHTML = '<p class="empty-log-text">No conversation turns yet.</p>';
  quickChipsStrip.innerHTML = "";
  clientEngine.reset();

  fetch("/api/reset", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId })
  }).catch(() => {});

  setOrbVisualState("idle", "Tap Start to begin conversation");
  liveTranscriptLine.textContent = "";
}

// -------------------------------------------------------------
// 9. EVENT LISTENERS & BOOTSTRAP
// -------------------------------------------------------------
window.addEventListener("DOMContentLoaded", () => {
  initSpeechRecognition();

  menuToggleBtn.addEventListener("click", () => {
    glassDrawer.classList.add("open");
    drawerOverlay.classList.remove("hidden");
  });

  function closeDrawer() {
    glassDrawer.classList.remove("open");
    drawerOverlay.classList.add("hidden");
  }

  drawerCloseBtn.addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);

  btnStartLoop.addEventListener("click", startVoiceLoop);
  btnPauseLoop.addEventListener("click", pauseVoiceLoop);
  centerMicOrb.addEventListener("click", () => {
    if (isHandsFreeLoopActive) pauseVoiceLoop();
    else startVoiceLoop();
  });

  speechSpeedSlider.addEventListener("input", (e) => {
    speedValBadge.textContent = `${e.target.value}x`;
  });

  btnTestVoice.addEventListener("click", () => {
    let sample = "Hello, this is a test of Sahayi voice.";
    if (activeLanguage === "hi-IN") sample = "नमस्ते, यह मेरी आवाज का टेस्ट है.";
    else if (activeLanguage === "te-IN") sample = "నమస్కారం, ఇది నా వాయిస్ టెస్ట్.";
    speakNaturally(sample, activeLanguage, false);
  });

  drawerLangGrid.querySelectorAll(".drawer-pill-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      drawerLangGrid.querySelectorAll(".drawer-pill-opt").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentLangMode = btn.dataset.lang;
      activeLanguage = currentLangMode === "auto" ? "en-IN" : currentLangMode;
      liveModeBadge.textContent = btn.textContent;
    });
  });

  screenFreeSwitch.addEventListener("change", (e) => {
    if (e.target.checked) subtitlesViewport.classList.add("screen-free-hidden");
    else subtitlesViewport.classList.remove("screen-free-hidden");
  });

  btnClearSession.addEventListener("click", () => {
    resetEntireSession();
    closeDrawer();
  });

  auxTextForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = auxTextInput.value;
    if (val && val.trim()) {
      dispatchUtterance(val.trim());
      auxTextInput.value = "";
    }
  });

  demoAutoPlayCollegeBtn.addEventListener("click", runAutoPlayCollegeDemo);

  demoWidowTrigger.addEventListener("click", () => {
    isAutoPlaying = false;
    userNameInput.value = "Lakshmi";
    const userPrompt = currentLangMode === "te-IN" 
      ? "నా భర్త చనిపోయారు, వితంతు పింఛను కోసం ఏం చేయాలి?" 
      : "My husband passed away, how can I apply for widow pension?";
    isHandsFreeLoopActive = true;
    btnStartLoop.classList.add("active");
    btnPauseLoop.classList.remove("active");
    dispatchUtterance(userPrompt);
  });

  demoMudraTrigger.addEventListener("click", () => {
    isAutoPlaying = false;
    userNameInput.value = "Fatima";
    const userPrompt = currentLangMode === "hi-IN"
      ? "मेरा सिलाई का काम है, मुझे नई मशीन के लिए 50,000 मुद्रा लोन चाहिए"
      : "I have a small tailoring business, I need a 50,000 rupees Mudra loan for an electric machine";
    isHandsFreeLoopActive = true;
    btnStartLoop.classList.add("active");
    btnPauseLoop.classList.remove("active");
    dispatchUtterance(userPrompt);
  });

  if (demoAarogyasriTrigger) {
    demoAarogyasriTrigger.addEventListener("click", () => {
      isAutoPlaying = false;
      userNameInput.value = "Srinivas";
      const userPrompt = currentLangMode === "te-IN"
        ? "ఆసుపత్రిలో ఆపరేషన్ చేయాలి, ఆరోగ్యశ్రీ కార్డు ఎలా ఉపయోగించాలి?"
        : "Doctor advised surgery in hospital, how can I use Aarogyasri health card for free treatment?";
      isHandsFreeLoopActive = true;
      btnStartLoop.classList.add("active");
      btnPauseLoop.classList.remove("active");
      dispatchUtterance(userPrompt);
    });
  }
});
