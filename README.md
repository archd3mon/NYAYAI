# ⚖️ NYAYAI — Simple Legal Help for Everyone

> **AI-powered legal awareness platform for Indian citizens.**  
> Free • Confidential • Available in Hindi & English

NYAYAI is a mobile-first web application that provides accessible, AI-driven legal guidance to rural citizens, workers, women, senior citizens, and anyone unfamiliar with the legal system. It uses a local Ollama-powered LLM (Mistral) — no cloud API keys required, no data leaves your machine.

---

## ✨ Features

- 🤖 **AI Legal Chat** — Powered by Ollama (Mistral), runs fully offline
- 🎙️ **Voice Input** — Speak your problem using the browser's Speech Recognition API
- 🗂️ **Quick Action Topics** — Police Complaint, Property Dispute, Domestic Violence, Job & Salary, Government Schemes, Consumer Complaint
- 🌐 **Hindi / English Toggle** — Full bilingual support; AI responds in the selected language using native Devanagari script
- 🚨 **Emergency Card** — One-tap shortcuts to call Police (100) and Emergency (112)
- 🔊 **Read Aloud** — AI responses can be read out via Speech Synthesis
- 📄 **Download as PDF** — Save any AI response as a printable PDF
- 🌙 **Dark Mode** — Automatic via system preference
- ♿ **Accessible** — 18px+ body font, 48px touch targets, WCAG AA contrast, ARIA labels

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 (Create React App) |
| Styling | Vanilla CSS with design tokens |
| AI Backend | Node.js + Express + Axios |
| LLM | [Ollama](https://ollama.com) running `mistral` locally |
| Voice | Browser Web Speech API (SpeechRecognition + SpeechSynthesis) |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18+
- [Ollama](https://ollama.com) installed and running
- `mistral` model pulled

### 1. Install Ollama

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

### 2. Pull the Mistral model

```bash
ollama pull mistral
```

> This downloads ~4.4 GB once. Ollama runs as a background systemd service automatically after install.

### 3. Clone & install dependencies

```bash
git clone <repository_url>
cd NYAYAI

# Frontend
npm install

# Backend
cd backend && npm install
```

### 4. Run the app

**Terminal 1 — Backend:**
```bash
cd backend
node server.js
# → Backend running on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
# from project root
npm start
# → App running on http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
NYAYAI/
├── public/                  # Static assets & index.html
├── src/
│   ├── index.css            # Design token system (colors, spacing, typography)
│   ├── App.js               # Root — view routing (landing ↔ chat) + language state
│   └── components/
│       ├── LandingPage.js   # Hero, input, trust badges, quick actions, footer
│       ├── ChatInterface.js # WhatsApp-style AI chat with voice input
│       ├── MessageBubble.js # AI/user message bubbles with Read Aloud & PDF
│       ├── QuickActions.js  # 6-card legal topic grid
│       ├── EmergencyCard.js # Emergency helpline shortcuts (100, 112)
│       ├── LanguageToggle.js# EN / हि pill toggle
│       ├── VoiceButton.js   # Mic button with SpeechRecognition
│       └── Footer.js        # Trust badge, links, disclaimer
└── backend/
    ├── server.js            # Express API — hybrid legal DB + Ollama AI fallback
    └── package.json
```

---

## 🧠 How the AI Works

The backend uses a **hybrid approach**:

1. **Local Legal DB** — Keyword-matched responses for common topics (eviction, salary, harassment, caste violence, abuse). Instant, no AI needed.
2. **Ollama / Mistral fallback** — For all other queries, a structured prompt is sent to the local Mistral model.

When Hindi is selected, the **entire prompt is written in Devanagari** — this is the key to getting proper Devanagari output from Mistral instead of Romanized transliteration.

---

## ♿ Accessibility & Design Principles

- Minimum **18px** body font size
- All interactive elements have **minimum 48px height** (touch-friendly)
- **Icon + label** everywhere — never icon-only
- **High contrast** colour palette (WCAG AA)
- Reassuring, non-intimidating copy: *"You are not alone."*
- Optimised for **low-end Android phones** on 2G/3G connections

---

## 📜 Disclaimer

NYAYAI provides **general legal information only**. It is not a substitute for professional legal advice. For your specific situation, please consult a qualified lawyer or visit your nearest District Legal Services Authority (DLSA) for free legal aid.
