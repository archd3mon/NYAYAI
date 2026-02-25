import React, { useState } from "react";

const t = {
  en: {
    readAloud: "Read aloud",
    stop: "Stop",
    simplify: "Explain simply",
    translate: "Translate",
    download: "Download PDF",
    disclaimer: "General guidance only — not legal advice.",
    pdfTitle: "NYAYAI — Legal Guidance",
  },
  hi: {
    readAloud: "पढ़कर सुनाएं",
    stop: "रोकें",
    simplify: "सरल में बताएं",
    translate: "अनुवाद करें",
    download: "PDF डाउनलोड",
    disclaimer: "केवल सामान्य जानकारी — कानूनी सलाह नहीं।",
    pdfTitle: "NYAYAI — कानूनी मार्गदर्शन",
  },
};

export default function MessageBubble({ message, language }) {
  const [speaking, setSpeaking] = useState(false);
  const text = t[language] || t.en;
  const isUser = message.role === "user";

  const handleReadAloud = () => {
    if ("speechSynthesis" in window) {
      if (speaking) {
        window.speechSynthesis.cancel();
        setSpeaking(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(message.content);
      utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
      utterance.rate = 0.9;
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setSpeaking(true);
    }
  };

  const handleDownloadPDF = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    // Bug fix #8: use textContent assignment to avoid XSS from AI-generated content
    const doc = printWindow.document;
    doc.write(`<html><head><title>${text.pdfTitle}</title>
      <style>
        body { font-family: Arial, sans-serif; font-size: 16px; line-height: 1.6; padding: 32px; color: #1a1a1a; }
        h1 { color: #1A2E52; font-size: 22px; margin-bottom: 16px; }
        pre { white-space: pre-wrap; word-break: break-word; font-family: inherit; margin: 0; }
        .disclaimer { font-size: 12px; color: #888; margin-top: 24px; border-top: 1px solid #ddd; padding-top: 12px; }
        @media print { body { padding: 16px; } }
      </style></head><body><h1 id="pt"></h1><pre id="pc"></pre><p class="disclaimer" id="pd"></p></body></html>`);
    doc.getElementById("pt").textContent = text.pdfTitle;
    doc.getElementById("pc").textContent = message.content;
    doc.getElementById("pd").textContent = text.disclaimer;
    doc.close();
    printWindow.print();
  };

  /* Parse AI content: split on newlines, render bullets if line starts with • or - */
  const renderContent = (content) => {
    const lines = content.split("\n").filter(Boolean);
    return lines.map((line, i) => {
      const isBullet = /^[•\-\*]\s/.test(line.trim()) || /^\d+\.\s/.test(line.trim());
      if (isBullet) {
        return (
          <li key={i} className="bubble__bullet">
            {line.replace(/^[•\-\*]\s/, "").replace(/^\d+\.\s/, "")}
          </li>
        );
      }
      return <p key={i} className="bubble__para">{line}</p>;
    });
  };

  const contentNode = isUser ? (
    <p className="bubble__para">{message.content}</p>
  ) : (
    (() => {
      const lines = message.content.split("\n").filter(Boolean);
      const hasBullets = lines.some(l => /^[•\-\*]\s/.test(l.trim()) || /^\d+\.\s/.test(l.trim()));
      if (hasBullets) {
        return (
          <ul className="bubble__list">
            {renderContent(message.content)}
          </ul>
        );
      }
      return <>{renderContent(message.content)}</>;
    })()
  );

  return (
    <div className={`bubble-row ${isUser ? "bubble-row--user" : "bubble-row--ai"}`}>
      {!isUser && (
        <div className="bubble__avatar" aria-hidden="true">⚖️</div>
      )}
      <div className="bubble-col">
        <div
          className={`bubble ${isUser ? "bubble--user" : "bubble--ai"}`}
          role={isUser ? undefined : "article"}
          aria-label={isUser ? undefined : "AI legal guidance"}
        >
          {contentNode}
          {!isUser && (
            <p className="bubble__disclaimer">{text.disclaimer}</p>
          )}
        </div>

        {!isUser && (
          <div className="bubble-actions" role="group" aria-label="Message actions">
            <button className="bubble-action-btn" onClick={handleReadAloud} type="button">
              <span aria-hidden="true">{speaking ? "⏹" : "🔊"}</span>
              {/* Bug fix #7: Stop label localised */}
              <span>{speaking ? text.stop : text.readAloud}</span>
            </button>
            <button className="bubble-action-btn" onClick={handleDownloadPDF} type="button">
              <span aria-hidden="true">📄</span>
              <span>{text.download}</span>
            </button>
          </div>
        )}
      </div>

      <style>{`
        .bubble-row {
          display: flex;
          gap: var(--sp-2);
          align-items: flex-end;
          margin-bottom: var(--sp-4);
          max-width: 100%;
        }
        .bubble-row--user {
          flex-direction: row-reverse;
        }
        .bubble-col {
          display: flex;
          flex-direction: column;
          max-width: min(85%, 560px);
        }
        .bubble-row--user .bubble-col { align-items: flex-end; }
        .bubble-row--ai .bubble-col { align-items: flex-start; }

        .bubble__avatar {
          font-size: 28px;
          flex-shrink: 0;
          margin-bottom: 2px;
        }

        .bubble {
          border-radius: var(--r-lg);
          padding: var(--sp-3) var(--sp-4);
          line-height: var(--lh-base);
          font-size: var(--text-base);
          word-break: break-word;
        }
        .bubble--user {
          background: var(--clr-bubble-user);
          color: var(--clr-bubble-user-text);
          border-bottom-right-radius: var(--r-sm);
        }
        .bubble--ai {
          background: var(--clr-bubble-ai);
          color: var(--clr-bubble-ai-text);
          border: 1px solid var(--clr-border);
          box-shadow: var(--shadow-xs);
          border-bottom-left-radius: var(--r-sm);
        }
        .bubble__para { margin-bottom: var(--sp-1); }
        .bubble__para:last-child { margin-bottom: 0; }
        .bubble__list {
          list-style: disc;
          padding-left: var(--sp-5);
          margin: 0;
        }
        .bubble__bullet {
          margin-bottom: var(--sp-2);
          line-height: var(--lh-base);
        }
        .bubble__disclaimer {
          font-size: var(--text-xs);
          color: var(--clr-text-light);
          margin-top: var(--sp-3);
          padding-top: var(--sp-2);
          border-top: 1px solid var(--clr-border);
          line-height: var(--lh-base);
        }

        .bubble-actions {
          display: flex;
          gap: var(--sp-2);
          flex-wrap: wrap;
          margin-top: var(--sp-2);
        }
        .bubble-action-btn {
          display: inline-flex;
          align-items: center;
          gap: var(--sp-1);
          font-size: var(--text-xs);
          font-family: var(--font-sans);
          font-weight: var(--fw-medium);
          color: var(--clr-text-muted);
          background: var(--clr-surface-alt);
          border: 1px solid var(--clr-border);
          border-radius: var(--r-full);
          padding: var(--sp-1) var(--sp-3);
          min-height: 32px;
          cursor: pointer;
          transition: background var(--t-normal), color var(--t-normal);
          -webkit-tap-highlight-color: transparent;
        }
        .bubble-action-btn:hover {
          background: var(--clr-accent-light);
          color: var(--clr-accent);
          border-color: var(--clr-accent);
        }
      `}</style>
    </div>
  );
}
