import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();

app.use(cors());
app.use(express.json());

const OLLAMA_URL = "http://localhost:11434/api/generate";

// Mini Legal Database
const legalDB = {
  eviction: {
    law: "Transfer of Property Act, 1882 (Section 106)",
    meaning:
      "A landlord must give proper written notice before asking a tenant to leave.",
    steps: [
      "Ask for written notice.",
      "Check your rental agreement.",
      "Contact a legal aid office."
    ]
  },

  caste_violence: {
    law: "SC/ST (Prevention of Atrocities) Act, 1989 and Article 17 of the Constitution",
    meaning:
      "Violence or discrimination against a person because of caste is a serious crime in India.",
    steps: [
      "Go to the nearest police station and file an FIR immediately.",
      "Mention the SC/ST Act specifically in your complaint.",
      "Contact a District Legal Services Authority for free legal aid."
    ]
  },

  abuse: {
    law: "POCSO Act, 2012 and IPC Section 354",
    meaning:
      "Unwanted touching or sexual behavior by a teacher is illegal and a serious crime.",
    steps: [
      "Tell a trusted adult or guardian immediately.",
      "Write down what happened with date and time.",
      "Report to school authorities or police."
    ]
  },

  salary: {
    law: "Payment of Wages Act, 1936",
    meaning:
      "Employers must pay salaries on time without delay.",
    steps: [
      "Send a written reminder.",
      "Keep salary records.",
      "Complain to Labour Department."
    ]
  },

  harassment: {
    law: "IPC Section 354 and POSH Act, 2013",
    meaning:
      "Sexual harassment at workplace is illegal.",
    steps: [
      "Report to Internal Committee.",
      "Keep evidence.",
      "Approach police if needed."
    ]
  }
};

app.post("/ask", async (req, res) => {
  try {
    const { question, language = "en" } = req.body;

    // Bug fix #1: null guard — malformed body returns 400 cleanly
    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({ error: "question is required" });
    }

    const isHindi = language === "hi";
    const q = question.toLowerCase();

    // Bug fix #2: operator precedence — each topic is independent; last match wins
    // (more specific checks come last so they can override broader ones)
    let topic = null;

    if (q.includes("salary") || q.includes("wage") || q.includes("pay")) {
      topic = "salary";
    }
    if (q.includes("harass") && !q.includes("harass me")) {
      topic = "harassment";
    }
    if (q.includes("evict") || q.includes("landlord") || q.includes("tenant")) {
      topic = "eviction";
    }
    if (
      q.includes("touched") ||
      q.includes("molest") ||
      q.includes("assault") ||
      q.includes("harass me")
    ) {
      topic = "abuse";
    }
    if (
      q.includes("dalit") ||
      q.includes("caste") ||
      (q.includes("temple") && q.includes("beat"))
    ) {
      topic = "caste_violence";
    }

    // Database Answer — translate via Ollama if Hindi requested
    if (topic && legalDB[topic]) {
      const info = legalDB[topic];
      const formatted = `Law:\n${info.law}\n\nMeaning:\n${info.meaning}\n\nWhat you should do:\n- ${info.steps.join("\n- ")}`;

      if (!isHindi) return res.json({ answer: formatted });

      // Translate DB answer to Hindi via Ollama
      const translatePrompt = `Translate the following legal guidance exactly into simple Hindi (Devanagari script). Keep law names (like IPC, Article numbers) in English. Do not add or remove any information.\n\n${formatted}`;
      const tRes = await axios.post(OLLAMA_URL, { model: "mistral", prompt: translatePrompt, stream: false, options: { temperature: 0.1 } });
      return res.json({ answer: tRes.data.response.trim() });
    }

    // AI Fallback — prompt written in the target language so mistral mirrors the script
    const prompt = isHindi
      ? `आप NyayaAI हैं, भारतीय नागरिकों के लिए एक कानूनी सहायक।

आपका काम है लोगों को उनके कानूनी अधिकार सरल हिंदी में समझाना।

नियम:
- केवल उपयोगकर्ता के असली सवाल का जवाब दें।
- अगर उपयोगकर्ता कुछ अस्पष्ट कहे जैसे "hello" या "नमस्ते", तो उनसे हिंदी में उनकी समस्या पूछें।
- केवल भारतीय कानून उपयोग करें (IPC, संविधान, अधिनियम आदि)।
- सरल भाषा उपयोग करें।
- कोई कानून या मामला न बनाएं।
- कानून के नाम और धारा संख्या (जैसे IPC Section 354, Article 21) अंग्रेज़ी में ही रखें।

अगर उपयोगकर्ता की स्पष्ट कानूनी समस्या है, तो इस प्रारूप में उत्तर दें:

कानून:
<संबंधित भारतीय कानून / धारा संख्या>

अर्थ:
<सरल स्पष्टीकरण>

आप क्या कर सकते हैं:
- कदम 1
- कदम 2
- कदम 3

चेतावनी:
<केवल गंभीर खतरा हो तो; अन्यथा "कोई नहीं" लिखें>

उपयोगकर्ता का संदेश: ${question}
`
      : `You are NyayaAI, a legal guidance assistant for Indian citizens.

Your job is to help users understand their legal rights in simple, clear language.

Rules:
- Only respond to the user's actual question. Do not bring up unrelated topics.
- If the user says something vague like "hi" or "hello", ask them to describe their problem.
- Use only Indian law (IPC, Constitution, Acts, etc.).
- Use simple words. Avoid legal jargon.
- Never make up laws or cases.

If the user has a clear legal problem, reply in this format:

Law:
<relevant Indian law names / section numbers only>

Meaning:
<short, simple explanation>

What you can do:
- step 1
- step 2
- step 3

Warning:
<only if there is a serious risk; otherwise write None>

User's message: ${question}
`;

    // IMPORTANT: response is defined here
    const response = await axios.post(OLLAMA_URL, {
      model: "mistral",
      prompt: prompt,
      stream: false,
      options: {
        temperature: 0.3
      }
    });

    const aiText = response.data.response.trim();

    // Bug fix #3: removed destructive colon regex that garbled URLs, section numbers, etc.
    return res.json({ answer: aiText });

  } catch (err) {
    console.error("Ollama Error:", err.message);

    return res.status(500).json({
      error: "AI system not running",
    });
  }
});

app.listen(5000, () => {
  console.log("Backend running (Hybrid Legal AI)");
});