# 🏛️ Sahayi — Voice-First Civic Assistant & Official Rehearsal Coach

> **"Helping Indian citizens discover schemes, verify prerequisite documents, and rehearse conversations with officials with confidence."**

---

## 🌟 Overview & Core Value Proposition
For millions of citizens across India—especially women, elders, and small artisans—applying for welfare benefits and bank loans involves overwhelming anxiety and repeated visits due to missing prerequisite paperwork or intimidation by strict desk officials.

**Sahayi** is a zero-friction, voice-first civic assistant built for Indian languages (Telugu, Hindi, and Indian English). Instead of complex bureaucratic forms, Sahayi:
1. **Listens** to colloquial code-switched voice inputs (Mode 1: LISTEN).
2. **Interviews** empathetic conversational checks one by one without forms (Mode 2: INTERVIEW).
3. **Generates an Action Plan** highlighting missing prerequisite documents and the exact desk/office to visit (Mode 2: RESULT).
4. **Rehearses Official Conversations (USP)**: Switches persona to a simulated strict government clerk or bank branch manager for a realistic voice roleplay (Mode 3: REHEARSE).
5. **Provides Spoken Feedback**: Reviews user statements and coaches them on critical details (like income numbers or missing passbooks) before their real-world visit (Mode 3: FEEDBACK).

---

## 🚀 1-Command Hackathon Run (Zero API Keys Needed)
Sahayi complies with strict hackathon requirements and runs **100% deterministically out-of-the-box without requiring any paid API keys** (OpenAI, Gemini, or ElevenLabs).

### Run with Docker Compose:
```bash
docker-compose up --build
```
Open **[http://localhost:8000](http://localhost:8000)** in Chrome, Edge, or Safari.

### Run Locally (Without Docker):
```bash
# 1. Install dependencies
cd backend
pip install -r requirements.txt

# 2. Run FastAPI server
uvicorn main:app --host 0.0.0.0 --port 8000
```
Open **[http://localhost:8000](http://localhost:8000)**.

---

## 🛠️ The 3 Modes of Sahayi

| Mode | Stage Name | Conversational Behavior |
| :--- | :--- | :--- |
| **Mode 1** | **LISTEN (Discovery)** | Recognizes spoken natural code-switched queries (e.g. *"bharta chanipoyaru, pension kosam em cheyali"* or *"silai business ke liye 50000 loan"*). Routes to scheme workflows. |
| **Mode 2** | **INTERVIEW (Triage & Docs Check)** | Asks 2–3 short, empathetic questions via voice one-by-one (NO forms). Identifies prerequisite documents (e.g., Husband's Death Certificate before applying for Widow Pension). Spoken Action Plan delivered with desk instructions. |
| **Mode 3** | **REHEARSE (Official Roleplay & Coach Feedback - USP)** | AI switches to a simulated government clerk (MPDO/Sachivalayam) or Bank Manager. Asks realistic, slightly strict questions. Finally switches to **Sahayi Coach** for spoken praise and actionable feedback. |

---

## 🎭 2 Fully Implemented Core Scenarios

### Scenario 1: Widow Pension (Telugu-English Mix — Persona: Lakshmi)
- **Problem**: Rural widow whose husband recently passed away needs financial assistance.
- **Prerequisite Flag**: Detects if husband's Death Certificate is missing. Instructs to visit Gram Panchayat first.
- **Office to Visit**: MPDO Office (Rural) / Ward Secretariat (Urban).
- **Official Roleplay**: MPDO Welfare Assistant asks:
  - *Turn 1:* `"Next! Cheppandi, em pani meeda vacharu? Documents anni techara?"`
  - *Turn 2:* `"Death certificate mariyu ration card copy undha? Mee bank account Aadhaar tho link ayyinda?"`
- **Coach Feedback**: Praises confidence and reminds applicant to keep acknowledgement receipt.

### Scenario 2: Small Business Mudra Loan (Hindi-English Mix — Persona: Fatima)
- **Problem**: Home-based tailor needs ₹50,000 to purchase an electric sewing machine and fabric material.
- **Scheme**: PM Mudra Yojana (Shishu category — collateral-free).
- **Office to Visit**: Public Sector Bank Branch (Branch Manager Desk).
- **Official Roleplay**: Bank Manager asks:
  - *Turn 1:* `"Baithiye. Aapko ₹50,000 loan kyun chahiye aur aap kya business karti hain?"`
  - *Turn 2:* `"Theek hai, par aap yeh loan wapas kaise karengi? Har mahine kitna EMI de sakti hain?"`
- **Coach Feedback**: Validates that Fatima clearly mentions her ₹8,000 current earnings and ₹2,000 monthly EMI repayment capacity.

---

## ⚡ Evaluator & Stage Pitch Features
Built with judge and stage convenience in mind:
- **Web Speech API Live Integration**: Browser-native Speech-to-Text (`SpeechRecognition`) and Indian-accent Text-to-Speech (`speechSynthesis`).
- **Screen-Free Voice Mode (Accessibility Wow Feature)**: Toggle switch that dims text and shows an illuminated pulsing voice orb for non-literate accessibility.
- **Silent-Room & No-Mic Support**: Clean text input bar and 1-click Quick Option chips.
- **1-Click Evaluator Panel & Pitch Shortcuts**:
  - `Key 1`: Triggers Lakshmi (Widow Pension - Telugu)
  - `Key 2`: Triggers Fatima (Mudra Loan - Hindi)
  - `Key 3`: Runs complete animated multi-turn walkthrough
  - Jump buttons: Directly jump to Officer Rehearsal without waiting.

---

## 🏛️ Architecture & Clean Modular Structure
```text
sahayi/
├── docker-compose.yml       # Exposes port 8000, loads .env
├── Dockerfile               # Lightweight python:3.11-slim container
├── .env.example             # Contains MODE=mock and optional GEMINI_API_KEY
├── .env                     # Local configuration
├── README.md                # Complete documentation & disclaimer
├── backend/
│   ├── requirements.txt     # fastapi, uvicorn, pydantic, requests
│   ├── main.py              # FastAPI application, CORS, static mounting
│   ├── engine.py            # Conversational state machine (5 steps)
│   └── data/
│       └── schemes.json     # Schemes, checklists, office desks, rehearsal scripts
└── frontend/
    ├── index.html           # Accessible voice-first interface
    ├── style.css            # Responsive, high-contrast, pulsating orb styles
    └── app.js               # Web Speech API, audio synthesized playback, hotkeys
```

---

## ⚙️ Runtime Modes & Optional LLM Support
- **Default Mode (`MODE=mock`)**: 100% deterministic, immediate rule-based state machine. Zero network latency and zero paid API keys.
- **Enhanced Mode (`MODE=gemini`)**: If a developer provides `GEMINI_API_KEY=your_key` in `.env` and sets `MODE=gemini`, the backend routes queries through Gemini Flash for generative expansions while retaining state machine safety fallbacks.

---

## ⚠️ Responsible AI & Civic Verification Disclaimer
> **IMPORTANT NOTICE:**  
> Sahayi is a hackathon civic-readiness prototype created for demonstration purposes. Scheme eligibility criteria, welfare amounts, reservation rules, and required documentation vary significantly across Indian states, districts, and municipalities. Citizens must always verify information through official government portals (such as **MeeSeva**, **National Social Assistance Program**, or **mudra.org.in**) or consult authorized personnel at local Gram Panchayat, Ward Sachivalayam, or Bank branches before submitting formal applications.
