import React from "react";

const labels = {
    en: { en: "EN", hi: "हि" },
    hi: { en: "EN", hi: "हि" },
};

export default function LanguageToggle({ language, setLanguage }) {
    return (
        <div className="lang-toggle" role="group" aria-label="Language selector">
            <button
                className={`lang-btn ${language === "en" ? "lang-btn--active" : ""}`}
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
                aria-label="Switch to English"
            >
                {labels.en.en}
            </button>
            <button
                className={`lang-btn ${language === "hi" ? "lang-btn--active" : ""}`}
                onClick={() => setLanguage("hi")}
                aria-pressed={language === "hi"}
                aria-label="Switch to Hindi"
            >
                {labels.en.hi}
            </button>

            <style>{`
        .lang-toggle {
          display: inline-flex;
          background: var(--clr-surface-alt);
          border: 1.5px solid var(--clr-border);
          border-radius: var(--r-full);
          padding: 3px;
          gap: 2px;
        }
        .lang-btn {
          min-height: 36px;
          min-width: 44px;
          border: none;
          background: transparent;
          border-radius: var(--r-full);
          font-family: var(--font-sans);
          font-size: var(--text-sm);
          font-weight: var(--fw-semi);
          color: var(--clr-text-muted);
          cursor: pointer;
          transition: background var(--t-normal), color var(--t-normal);
          padding: 0 var(--sp-3);
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }
        .lang-btn--active {
          background: var(--clr-primary);
          color: #fff;
          box-shadow: var(--shadow-xs);
        }
        .lang-btn:hover:not(.lang-btn--active) {
          background: var(--clr-border);
          color: var(--clr-text);
        }
      `}</style>
        </div>
    );
}
