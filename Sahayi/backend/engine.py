import os
import json
import re
import logging
from typing import Dict, Any, Optional

logger = logging.getLogger(__name__)

DATA_PATH = os.path.join(os.path.dirname(__file__), "data", "schemes.json")

with open(DATA_PATH, "r", encoding="utf-8") as f:
    SCHEMES_DATA = json.load(f)

SCHEMES = SCHEMES_DATA.get("schemes", {})

# English translations for all schemes to enable 100% pure English mirroring
ENGLISH_SCHEMES = {
  "college_fee": {
    "id": "college_fee",
    "name": "Post-Matric Scholarship & College Fee Reimbursement",
    "language": "en-IN",
    "interview_steps": [
      {
        "display": "Congratulations {name}! I can help you with fee reimbursement. First, tell me your caste category and approximate annual family income?",
        "speech": "Congratulations {name}! I can help you with fee reimbursement. First, tell me your caste category and approximate annual family income?",
        "quick_options": ["BC Category, Income ₹1.5 Lakhs", "SC/ST Category, Income ₹1 Lakh", "EBC/OC Category, Below ₹2 Lakhs"]
      }
    ],
    "action_plan": {
      "display": "📋 **College Fee Reimbursement & Scholarship Action Plan**\n\nYou are eligible for Post-Matric Scholarship and Full Fee Reimbursement.\n\n🏢 **Where to Go:** College Scholarship Section or Ward Secretariat Welfare Desk.\n\n📂 **Required Documents:**\n1. Recent MeeSeva Income Certificate\n2. Caste Certificate\n3. College Seat Allotment Letter & Fee Receipt\n4. Aadhaar Card (Student & Parents)\n5. Aadhaar-linked Bank Passbook\n6. 10th & Intermediate Marks Memos\n\n👉 **Shall we practice how to talk to the college scholarship clerk?**",
      "speech": "You are eligible for Post-Matric Scholarship and Fee Reimbursement. Carry your Income Certificate, Caste Certificate, Aadhaar, College Admission Letter, and Bank Passbook to the college scholarship cell. Shall we practice how to talk to the college clerk?",
      "quick_options": ["Yes, start practice", "I will check documents"]
    },
    "rehearsal": {
      "role": "College Scholarship Clerk (Officer)",
      "turns": [
        {
          "display": "Next! Tell me your admission number. Did you bring your original Income and Caste certificates?",
          "speech": "Next! Tell me your admission number. Did you bring your original Income and Caste certificates?",
          "cue": "Say: 'Sir, my admission number is 26A91A0512. I have brought original Income and Caste certificates along with my bank passbook copy.'"
        }
      ],
      "feedback": {
        "display": "🌟 **Sahayi Coach Feedback:**\nGreat job {name}! You stated your admission number and certificates clearly and politely. Remember to collect an acknowledgement receipt from the office. You are ready to visit with full confidence!",
        "speech": "Great job {name}! You stated your admission number and documents clearly and politely. You are ready to visit the college office with full confidence.",
        "quick_options": ["Practice again", "Another query"]
      }
    }
  },
  "widow_pension": {
    "id": "widow_pension",
    "name": "State Widow Pension Scheme",
    "language": "en-IN",
    "interview_steps": [
      {
        "display": "Hello {name}. I am very sorry for your loss. I am here to help you get your pension. First, could you please tell me your age?",
        "speech": "Hello {name}. I am very sorry for your loss. I am here to help you get your pension. First, could you please tell me your age?",
        "quick_options": ["45 years old", "50 years old", "38 years old"]
      },
      {
        "display": "Understood. Do you have a White Ration Card and your husband's official Death Certificate?",
        "speech": "Understood. Do you have a White Ration Card and your husband's official Death Certificate?",
        "quick_options": ["Yes, I have both", "Need to get Death Certificate"]
      }
    ],
    "action_plan": {
      "display": "📋 **Widow Pension Application Roadmap**\n\nYou are eligible for the State Widow Pension providing up to ₹3,000 monthly financial assistance.\n\n⚠️ **Important Note:** If you don't have the Death Certificate, obtain it first from your Gram Panchayat or Municipal Office.\n\n🏢 **Office to Visit:** Ward Secretariat or MPDO Office.\n\n📂 **Required Documents:**\n1. Husband's Death Certificate\n2. Aadhaar Card\n3. White Ration Card (Rice Card)\n4. Aadhaar-seeded Bank Passbook\n\n👉 **Shall we practice speaking with the welfare officer?**",
      "speech": "You are eligible for the Widow Pension with monthly financial support. Please get the Death Certificate from the Gram Panchayat first if you don't have it, then visit the Secretariat with your Aadhaar, Ration card, and Bank passbook. Shall we practice speaking with the officer?",
      "quick_options": ["Yes, let's practice", "Check documents"]
    },
    "rehearsal": {
      "role": "MPDO Welfare Officer (Clerk)",
      "turns": [
        {
          "display": "Next! Please tell me what you came for. Did you bring the death certificate and ration card?",
          "speech": "Next! Please tell me what you came for. Did you bring the death certificate and ration card?",
          "cue": "Say: 'Namaste sir, my name is {name}. My husband passed away, and I am here to apply for widow pension with all documents.'"
        },
        {
          "display": "Is your bank account linked to your Aadhaar card? Did you bring photocopies of your passbook?",
          "speech": "Is your bank account linked to your Aadhaar card? Did you bring photocopies of your passbook?",
          "cue": "Say: 'Yes sir, my account is Aadhaar linked, and I have brought passbook photocopies and photos.'"
        }
      ],
      "feedback": {
        "display": "🌟 **Sahayi Coach Feedback:**\nExcellent rehearsal {name}! You clearly stated your purpose and document availability. Don't forget to take an acknowledgement receipt after submitting your application. All the best!",
        "speech": "Excellent rehearsal {name}! You clearly stated your purpose and document availability. Don't forget to take an acknowledgement receipt after submitting your application. All the best!",
        "quick_options": ["Practice again", "Another problem"]
      }
    }
  },
  "mudra_loan": {
    "id": "mudra_loan",
    "name": "PM Mudra Shishu Small Business Loan (₹50,000)",
    "language": "en-IN",
    "interview_steps": [
      {
        "display": "Hello {name}! Supporting small businesses is a matter of great pride. Tell me, how much do you currently earn per month?",
        "speech": "Hello {name}! Supporting small businesses is a matter of great pride. Tell me, how much do you currently earn per month?",
        "quick_options": ["₹8,000 to ₹10,000", "₹5,000", "₹12,000+"]
      },
      {
        "display": "Great. Do you have an active bank account in any public sector or regional rural bank?",
        "speech": "Great. Do you have an active bank account in any public sector or regional rural bank?",
        "quick_options": ["Yes, active account in bank", "No, need to open new"]
      }
    ],
    "action_plan": {
      "display": "📋 **PM Mudra Shishu Loan Action Plan**\n\nYou are eligible for up to ₹50,000 collateral-free business loan under the PM Mudra scheme.\n\n🏢 **Where to Go:** Your nearest public sector bank branch (SBI, PNB, or Rural Bank) - Branch Manager desk.\n\n📂 **Required Documents:**\n1. Aadhaar Card & PAN Card\n2. 6-month Bank Account Passbook statement\n3. Address Proof (Electricity bill / Ration card)\n4. Machinery or Raw Material Quotation slip from the vendor\n\n👉 **Shall we practice how to present your business to the Bank Manager?**",
      "speech": "You are eligible for up to fifty thousand rupees collateral-free business loan under Mudra Shishu. Carry your Aadhaar, PAN card, bank passbook, and machinery estimate slip to your bank branch manager. Shall we practice talking to the bank manager?",
      "quick_options": ["Start practice", "Review documents"]
    },
    "rehearsal": {
      "role": "Bank Branch Manager (Officer)",
      "turns": [
        {
          "display": "Please take a seat. Why do you need a ₹50,000 loan, and how much EMI can you pay each month?",
          "speech": "Please take a seat. Why do you need a fifty thousand rupee loan, and how much EMI can you pay each month?",
          "cue": "Say: 'Good morning sir, my name is {name}. I need a Mudra loan to buy a new sewing machine and materials. I can easily repay ₹2,000 monthly EMI.'"
        },
        {
          "display": "Good. Have you brought the quotation slip from the machine shop along with your KYC documents?",
          "speech": "Good. Have you brought the quotation slip from the machine shop along with your KYC documents?",
          "cue": "Say: 'Yes sir, I have brought the machine vendor quotation slip along with my Aadhaar and PAN card.'"
        }
      ],
      "feedback": {
        "display": "🌟 **Sahayi Coach Feedback:**\nOutstanding! You explained your business purpose and clearly quoted your monthly earnings and ₹2,000 EMI repayment capability. Bankers look for exactly this clarity. Best of luck!",
        "speech": "Outstanding! You explained your business purpose and clearly quoted your monthly earnings and two thousand rupee EMI repayment capability. Bankers look for exactly this clarity. Best of luck!",
        "quick_options": ["Replay rehearsal", "Another problem"]
      }
    }
  },
  "aarogyasri": {
    "id": "aarogyasri",
    "name": "Dr. YSR Aarogyasri / Ayushman Bharat Free Hospital Care",
    "language": "en-IN",
    "interview_steps": [
      {
        "display": "Hello {name}! Do not worry at all. What kind of medical treatment or surgery is required, and do you have an Aarogyasri or Ration card?",
        "speech": "Hello {name}! Do not worry at all. What kind of medical treatment or surgery is required, and do you have an Aarogyasri or Ration card?",
        "quick_options": ["Have Health / Ration card", "Do not have card yet"]
      }
    ],
    "action_plan": {
      "display": "📋 **Free Medical Treatment Action Plan**\n\nYou are entitled to free medical care and cashless surgery from ₹5 Lakhs to ₹25 Lakhs at empaneled network hospitals.\n\n🏢 **Whom to Meet:** The **Aarogya Mithra Desk** at any empaneled hospital.\n\n📂 **Required Documents:**\n1. Aarogyasri / Rice Card\n2. Patient's Aadhaar Card\n3. Doctor's diagnostic reports & referral slip\n\n👉 **Shall we practice how to speak to the Aarogya Mithra desk?**",
      "speech": "You are entitled to cashless surgery and free medical care at empaneled hospitals. Approach the Aarogya Mithra desk at the hospital with your health card, Aadhaar, and doctor reports. Shall we practice talking to the Aarogya Mithra officer?",
      "quick_options": ["Start practice", "Review documents"]
    },
    "rehearsal": {
      "role": "Hospital Aarogya Mithra (Officer)",
      "turns": [
        {
          "display": "Hello, welcome to Aarogya Mithra help desk. Did you bring the patient's medical reports, health card, and Aadhaar?",
          "speech": "Hello, welcome to Aarogya Mithra help desk. Did you bring the patient's medical reports, health card, and Aadhaar?",
          "cue": "Say: 'Hello officer, the doctor advised surgery. I have brought our Rice Card, Aadhaar, and all medical test reports.'"
        }
      ],
      "feedback": {
        "display": "🌟 **Sahayi Coach Feedback:**\nWell done! Remember to collect the admission pre-authorization letter from the Aarogya Mithra desk before surgery. Stay strong, everything will go well!",
        "speech": "Well done! Remember to collect the admission pre-authorization letter from the Aarogya Mithra desk before surgery. Stay strong, everything will go well!",
        "quick_options": ["Another problem", "Home"]
      }
    }
  },
  "cyber_crime": {
    "id": "cyber_crime",
    "name": "1930 Cyber Financial Fraud Helpline Assistance",
    "language": "en-IN",
    "interview_steps": [
      {
        "display": "Act immediately! How many hours ago did this fraudulent transaction happen, and how much money was debited?",
        "speech": "Act immediately! How many hours ago did this fraudulent transaction happen, and how much money was debited?",
        "quick_options": ["Just 1 hour ago", "Happened yesterday"]
      }
    ],
    "action_plan": {
      "display": "🚨 **Cyber Financial Fraud Emergency Steps**\n\nReporting within the 'Golden Hour' (first 2 hours) allows police and banks to freeze the fraudulent transfer immediately!\n\n📞 **Immediate Actions:**\n1. Dial **1930** immediately from your phone.\n2. Register a complaint online at **cybercrime.gov.in**.\n3. Call your bank customer care to freeze your debit card and UPI netbanking.\n\n📂 **Keep Ready:** Bank transaction UTR number, debit message SMS, and account statement.",
      "speech": "Dial 1930 immediately. Reporting in the first two hours allows the police to freeze the fraudulent money transfer. Also register your complaint at cybercrime.gov.in.",
      "quick_options": ["Practice helpline call", "I will call 1930"]
    },
    "rehearsal": {
      "role": "1930 Cyber Crime Helpline Officer",
      "turns": [
        {
          "display": "1930 Cyber Helpline. Please state your bank name, the time of fraud, and the exact amount debited?",
          "speech": "1930 Cyber Helpline. Please state your bank name, the time of fraud, and the exact amount debited?",
          "cue": "Say: 'Officer, my account is in SBI. An hour ago ₹25,000 was debited via an unknown link. I have the transaction SMS ready.'"
        }
      ],
      "feedback": {
        "display": "🌟 **Sahayi Coach Feedback:**\nClear and timely response! Note down your police acknowledgment number and submit a written copy at your local bank branch immediately.",
        "speech": "Clear and timely response! Note down your police acknowledgment number and submit a written copy at your local bank branch immediately.",
        "quick_options": ["Another query", "Home"]
      }
    }
  }
}

class ConversationalEngine:
    def __init__(self):
        self.sessions: Dict[str, Dict[str, Any]] = {}

    def get_session(self, session_id: str) -> Dict[str, Any]:
        if session_id not in self.sessions:
            self.sessions[session_id] = {
                "session_id": session_id,
                "mode": "LISTEN",
                "scheme_id": None,
                "step_index": 0,
                "user_name": "Ravi",
                "collected_answers": {},
                "rehearsal_turn": 0,
                "rehearsal_logs": []
            }
        return self.sessions[session_id]

    def reset_session(self, session_id: str) -> Dict[str, Any]:
        self.sessions[session_id] = {
            "session_id": session_id,
            "mode": "LISTEN",
            "scheme_id": None,
            "step_index": 0,
            "user_name": "Ravi",
            "collected_answers": {},
            "rehearsal_turn": 0,
            "rehearsal_logs": []
        }
        return self.sessions[session_id]

    def _detect_lang(self, text: str, requested_lang: Optional[str] = None) -> str:
        if requested_lang in ["te-IN", "hi-IN", "en-IN"]:
            return requested_lang

        # Check Telugu Unicode
        if re.search(r"[\u0C00-\u0C7F]", text):
            return "te-IN"
        # Check Devanagari Unicode
        if re.search(r"[\u0900-\u097F]", text):
            return "hi-IN"

        t = text.lower()
        if any(w in t for w in ["bharta", "pension", "poyaru", "nanna", "kavali", "vayasu", "ration", "chanipoyaru", "cheppandi", "రవి", "లక్ష్మి"]):
            return "te-IN"
        if any(w in t for w in ["silai", "chahiye", "mahine", "kamati", "paisa", "hazar", "karz", "karein", "namaste", "फातिमा"]):
            return "hi-IN"

        # Default to strict English when input is in English
        return "en-IN"

    def _match_intent(self, text: str) -> Optional[str]:
        t = text.lower()
        for s_id, s in SCHEMES.items():
            for kw in s.get("keywords", []):
                if kw.lower() in t:
                    return s_id
        return None

    def process_message(self, session_id: str, user_text: str, user_name: str = "Ravi", lang_pref: Optional[str] = None) -> Dict[str, Any]:
        session = self.get_session(session_id)
        session["user_name"] = user_name or session.get("user_name", "Ravi")
        current_mode = session["mode"]
        text = user_text.strip()
        name = session["user_name"]
        t_low = text.lower()

        lang = self._detect_lang(text, lang_pref)
        is_greeting = t_low in ["hi", "hello", "hey", "namaste", "namaskaram", "హాయ్", "నమస్కారం", "నమస్తే"]

        # -------------------------------------------------------------
        # 1. LISTEN MODE
        # -------------------------------------------------------------
        if current_mode == "LISTEN":
            matched = self._match_intent(text)
            if matched and not is_greeting:
                session["scheme_id"] = matched
                session["mode"] = "INTERVIEW"
                session["step_index"] = 0
                session["collected_answers"] = {}

                # Language selection: if English detected, use pure English translations
                if lang == "en-IN":
                    scheme_meta = ENGLISH_SCHEMES[matched]
                    q1 = scheme_meta["interview_steps"][0]
                    disp = q1["display"].replace("{name}", name)
                    speech = q1["speech"].replace("{name}", name)
                    opts = q1["quick_options"]
                else:
                    scheme_meta = SCHEMES[matched]
                    q1 = scheme_meta["interview_steps"][0]
                    disp = q1["display"].replace("నమస్కారం అమ్మా", f"నమస్కారం {name} గారూ").replace("నమస్కారం!", f"నమస్కారం {name} గారూ!").replace("తప్పకుండా!", f"తప్పకుండా {name}!").replace("नमस्ते जी", f"नमस्ते {name} जी")
                    speech = q1["speech"].replace("నమస్కారం అమ్మా", f"నమస్కారం {name} గారూ").replace("నమస్కారం.", f"నమస్కారం {name} గారూ.").replace("తప్పకుండా.", f"తప్పకుండా {name}.").replace("नमस्ते जी", f"नमस्ते {name} जी")
                    opts = q1.get("quick_options", [])

                return {
                    "session_id": session_id,
                    "mode": "INTERVIEW",
                    "speaker": "Sahayi",
                    "display_text": disp,
                    "speech_text": speech,
                    "language": lang if lang == "en-IN" else scheme_meta.get("language", "te-IN"),
                    "is_officer": False,
                    "quick_options": opts
                }
            else:
                # Universal Open Greeting strictly matching detected/preferred language
                if lang == "en-IN":
                    disp = (
                        f"Hello {name}! I am Sahayi, your civic voice assistant.\n\n"
                        "I can assist you with government schemes, scholarships, fee reimbursements, pensions, bank loans, hospitals, or any public office procedure.\n\n"
                        "How can I help you today? Please tell me your situation."
                    )
                    speech = f"Hello {name}! I am Sahayi, your civic voice assistant. Whether it is college scholarships, pensions, bank loans, or hospital assistance, tell me what you need help with today."
                    opts = [
                        "College Fee Reimbursement",
                        "Widow Pension Application",
                        "Mudra Small Business Loan",
                        "Aarogyasri Hospital Assistance"
                    ]
                elif lang == "hi-IN":
                    disp = (
                        f"नमस्ते {name} जी! मैं आपका नागरिक सहायक Sahayi हूँ.\n\n"
                        "सरकारी योजनाएँ, पेंशन, कॉलेज फीस, बैंक लोन, अस्पताल या पुलिस सहायता—बताइए, आज आपको किस काम में मदद चाहिए?"
                    )
                    speech = f"नमस्ते {name} जी. मैं आपका नागरिक सहायक Sahayi हूँ. सरकारी योजनाएँ, पेंशन, कॉलेज फीस, बैंक लोन, या अस्पताल सहायता—बताइए, आज आपको क्या मदद चाहिए?"
                    opts = ["कॉलेज फीस रीइंबर्समेंट", "विधवा पेंशन योजना", "मुद्रा बिजनेस लोन", "अस्पताल सहायता"]
                else:
                    name_str = f"{name} గారూ" if name else ""
                    disp = (
                        f"నమస్కారం {name_str}! నేను మీ సహాయి.\n\n"
                        "ప్రభుత్వ పథకాలు, పెన్షన్, స్కాలర్షిప్, బ్యాంక్ లోన్, ఆసుపత్రి లేదా ఏ ఆఫీస్ పనిలోనైనా మీకు సహాయం చేస్తాను.\n\n"
                        "ఈరోజు మీకు ఏ విషయంలో సహాయం కావాలి? చెప్పండి."
                    )
                    speech = f"నమస్కారం {name_str}. నేను మీ సహాయి. ప్రభుత్వ పథకాలు, పెన్షన్, స్కాలర్షిప్, బ్యాంక్ లోన్, ఆసుపత్రి లేదా ఏ ఆఫీస్ పనిలోనైనా మీకు సహాయం చేస్తాను. ఈరోజు మీకు ఏ విషయంలో సహాయం కావాలి? చెప్పండి."
                    opts = [
                        "కాలేజీ ఫీజు రీయింబర్స్మెంట్ (College Fee)",
                        "వితంతు పెన్షన్ (Widow Pension)",
                        "ముద్రా బిజినెస్ లోన్ (Mudra Loan)",
                        "ఆరోగ్యశ్రీ ఆసుపత్రి సహాయం (Aarogyasri)"
                    ]

                return {
                    "session_id": session_id,
                    "mode": "LISTEN",
                    "speaker": "Sahayi",
                    "display_text": disp,
                    "speech_text": speech,
                    "language": lang,
                    "is_officer": False,
                    "quick_options": opts
                }

        # -------------------------------------------------------------
        # 2. INTERVIEW MODE
        # -------------------------------------------------------------
        elif current_mode == "INTERVIEW":
            scheme_id = session["scheme_id"]
            if lang == "en-IN":
                scheme = ENGLISH_SCHEMES[scheme_id]
                steps = scheme["interview_steps"]
            else:
                scheme = SCHEMES[scheme_id]
                steps = scheme["interview_steps"]

            step_idx = session["step_index"]
            next_step_idx = step_idx + 1

            if next_step_idx < len(steps):
                session["step_index"] = next_step_idx
                q_next = steps[next_step_idx]
                disp = q_next["display"].replace("{name}", name)
                speech = q_next["speech"].replace("{name}", name)
                return {
                    "session_id": session_id,
                    "mode": "INTERVIEW",
                    "speaker": "Sahayi",
                    "display_text": disp,
                    "speech_text": speech,
                    "language": lang if lang == "en-IN" else scheme.get("language", "te-IN"),
                    "is_officer": False,
                    "quick_options": q_next.get("quick_options", [])
                }
            else:
                session["mode"] = "ACTION_PLAN"
                plan = scheme["action_plan"]
                return {
                    "session_id": session_id,
                    "mode": "ACTION_PLAN",
                    "speaker": "Sahayi",
                    "display_text": plan["display"],
                    "speech_text": plan["speech"],
                    "language": lang if lang == "en-IN" else scheme.get("language", "te-IN"),
                    "is_officer": False,
                    "quick_options": plan.get("quick_options", ["Start Practice", "Check documents"])
                }

        # -------------------------------------------------------------
        # 3. ACTION_PLAN MODE (Transition to REHEARSE)
        # -------------------------------------------------------------
        elif current_mode == "ACTION_PLAN":
            session["mode"] = "REHEARSE"
            session["rehearsal_turn"] = 0
            session["rehearsal_logs"] = []
            scheme_id = session["scheme_id"]
            
            scheme = ENGLISH_SCHEMES[scheme_id] if lang == "en-IN" else SCHEMES[scheme_id]
            rehearsal = scheme["rehearsal"]
            t1 = rehearsal["turns"][0]

            disp_turn = t1["display"].replace("{name}", name)
            speech_turn = t1["speech"].replace("{name}", name)
            cue_turn = t1["cue"].replace("{name}", name)

            return {
                "session_id": session_id,
                "mode": "REHEARSE",
                "speaker": rehearsal["role"],
                "display_text": f"👔 **{rehearsal['role']}**:\n\n\"{disp_turn}\"\n\n*(💡 {cue_turn})*",
                "speech_text": speech_turn,
                "language": lang if lang == "en-IN" else scheme.get("language", "te-IN"),
                "is_officer": True,
                "quick_options": [cue_turn.replace("Say: '", "").replace("ఇలా చెప్పండి: '", "").replace("ऐसे बोलिए: '", "").rstrip("'")]
            }

        # -------------------------------------------------------------
        # 4. REHEARSE MODE
        # -------------------------------------------------------------
        elif current_mode == "REHEARSE":
            scheme_id = session["scheme_id"]
            scheme = ENGLISH_SCHEMES[scheme_id] if lang == "en-IN" else SCHEMES[scheme_id]
            rehearsal = scheme["rehearsal"]
            curr_turn = session["rehearsal_turn"]
            session["rehearsal_logs"].append(text)
            next_turn = curr_turn + 1
            turns = rehearsal["turns"]

            if next_turn < len(turns):
                session["rehearsal_turn"] = next_turn
                t_next = turns[next_turn]
                disp_turn = t_next["display"].replace("{name}", name)
                speech_turn = t_next["speech"].replace("{name}", name)
                cue_turn = t_next["cue"].replace("{name}", name)
                return {
                    "session_id": session_id,
                    "mode": "REHEARSE",
                    "speaker": rehearsal["role"],
                    "display_text": f"👔 **{rehearsal['role']}**:\n\n\"{disp_turn}\"\n\n*(💡 {cue_turn})*",
                    "speech_text": speech_turn,
                    "language": lang if lang == "en-IN" else scheme.get("language", "te-IN"),
                    "is_officer": True,
                    "quick_options": [cue_turn.replace("Say: '", "").replace("ఇలా చెప్పండి: '", "").replace("ऐसे बोलिए: '", "").rstrip("'")]
                }
            else:
                session["mode"] = "FEEDBACK"
                fb = rehearsal["feedback"]
                disp_fb = fb["display"].replace("{name}", name)
                speech_fb = fb["speech"].replace("{name}", name)
                return {
                    "session_id": session_id,
                    "mode": "FEEDBACK",
                    "speaker": "Sahayi Coach",
                    "display_text": disp_fb,
                    "speech_text": speech_fb,
                    "language": lang if lang == "en-IN" else scheme.get("language", "te-IN"),
                    "is_officer": False,
                    "quick_options": fb.get("quick_options", ["Practice again", "Another problem"])
                }

        # -------------------------------------------------------------
        # 5. FEEDBACK MODE
        # -------------------------------------------------------------
        elif current_mode == "FEEDBACK":
            if any(w in t_low for w in ["practice", "replay", "again", "మళ్ళీ", "రిహర్స్", "दोबारा"]):
                session["mode"] = "REHEARSE"
                session["rehearsal_turn"] = 0
                session["rehearsal_logs"] = []
                scheme_id = session["scheme_id"]
                scheme = ENGLISH_SCHEMES[scheme_id] if lang == "en-IN" else SCHEMES[scheme_id]
                rehearsal = scheme["rehearsal"]
                t1 = rehearsal["turns"][0]
                return {
                    "session_id": session_id,
                    "mode": "REHEARSE",
                    "speaker": rehearsal["role"],
                    "display_text": f"👔 **{rehearsal['role']}**:\n\n\"{t1['display']}\"",
                    "speech_text": t1["speech"],
                    "language": lang if lang == "en-IN" else scheme.get("language", "te-IN"),
                    "is_officer": True,
                    "quick_options": [t1["cue"].replace("Say: '", "").replace("ఇలా చెప్పండి: '", "").replace("ऐसे बोलिए: '", "").rstrip("'")]
                }
            else:
                self.reset_session(session_id)
                if lang == "en-IN":
                    msg = f"Hello {name}! Starting a new session. Which public service or scheme would you like help with?"
                else:
                    msg = f"నమస్కారం {name} గారూ. కొత్త సంభాషణ మొదలైంది. ఏ పని లేదా పథకం గురించి సహాయం కావాలి? చెప్పండి."
                return {
                    "session_id": session_id,
                    "mode": "LISTEN",
                    "speaker": "Sahayi",
                    "display_text": msg,
                    "speech_text": msg,
                    "language": lang,
                    "is_officer": False,
                    "quick_options": ["College Fee Reimbursement", "Widow Pension", "Mudra Loan", "Aarogyasri Hospital"] if lang == "en-IN" else ["కాలేజీ ఫీజు రీయింబర్స్మెంట్", "వితంతు పింఛను", "ముద్రా లోన్", "ఆరోగ్యశ్రీ ఆసుపత్రి సహాయం"]
                }

engine = ConversationalEngine()
