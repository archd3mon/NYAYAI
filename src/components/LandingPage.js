import React, { useState, useRef } from "react";
import LanguageToggle from "./LanguageToggle";
import VoiceButton from "./VoiceButton";
import QuickActions from "./QuickActions";
import EmergencyCard from "./EmergencyCard";
import Footer from "./Footer";

const t = {
    en: {
        logoAlt: "NYAYAI",
        tagline: "Simple Legal Help for Everyone",
        subTagline: "Free • Confidential • In your language",
        placeholder: "Tell us your problem…",
        askBtn: "Get Help",
        trustLine: "Trusted by citizens across India",
        emergency: "Emergency?",
    },
    hi: {
        logoAlt: "NYAYAI",
        tagline: "सबके लिए सरल कानूनी मदद",
        subTagline: "मुफ़्त • गोपनीय • आपकी भाषा में",
        placeholder: "अपनी समस्या बताएं…",
        askBtn: "मदद पाएं",
        trustLine: "पूरे भारत के नागरिकों का विश्वास",
        emergency: "आपातकाल?",
    },
};

export default function LandingPage({ language, setLanguage, onStartChat }) {
    const [query, setQuery] = useState("");
    const textareaRef = useRef(null);
    const text = t[language] || t.en;

    const handleAsk = () => {
        if (query.trim()) {
            onStartChat(query.trim());
        } else {
            textareaRef.current?.focus();
        }
    };

    const handleVoiceResult = (transcript) => {
        setQuery(transcript);
        setTimeout(() => onStartChat(transcript), 300);
    };

    const handleKey = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleAsk();
        }
    };

    return (
        <div className="landing-root">
            {/* ── Top Bar ── */}
            <header className="landing-header">
                <div className="landing-logo" aria-label={text.logoAlt} role="img">
                    <span className="landing-logo__icon" aria-hidden="true">⚖️</span>
                    <span className="landing-logo__name">NYAYAI</span>
                </div>
                <LanguageToggle language={language} setLanguage={setLanguage} />
            </header>

            {/* ── Hero Section ── */}
            <main className="landing-main" id="main-content">
                <section className="hero-section" aria-labelledby="hero-title">
                    <h1 id="hero-title" className="hero-title">{text.tagline}</h1>
                    <p className="hero-subtitle text-muted">{text.subTagline}</p>

                    {/* ── Search / Chat Input ── */}
                    <div className="hero-input-card">
                        <div className="hero-input-wrap">
                            <textarea
                                ref={textareaRef}
                                className="input-field hero-textarea"
                                rows={3}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKey}
                                placeholder={text.placeholder}
                                aria-label={text.placeholder}
                            />
                        </div>

                        <div className="hero-actions">
                            <VoiceButton language={language} onResult={handleVoiceResult} />
                            <button
                                className="btn btn-primary hero-ask-btn"
                                onClick={handleAsk}
                                aria-label={text.askBtn}
                                type="button"
                            >
                                {text.askBtn}
                                <SendIcon />
                            </button>
                        </div>
                    </div>

                    {/* Trust Indicators */}
                    <div className="trust-row" aria-label="Trust indicators">
                        <TrustBadge icon="🔒" label={language === "hi" ? "निजी" : "Private"} />
                        <TrustBadge icon="✅" label={language === "hi" ? "विश्वसनीय" : "Trusted"} />
                        <TrustBadge icon="🇮🇳" label={language === "hi" ? "भारत सरकार की जानकारी" : "India Law"} />
                        <TrustBadge icon="🆓" label={language === "hi" ? "बिल्कुल मुफ़्त" : "100% Free"} />
                    </div>
                </section>

                {/* ── Quick Actions ── */}
                <QuickActions language={language} onStartChat={onStartChat} />

                {/* ── Emergency Card ── */}
                <div className="landing-emergency-wrap">
                    <EmergencyCard language={language} />
                </div>
            </main>

            {/* ── Footer ── */}
            <Footer language={language} />

            <style>{`
        .landing-root {
          display: flex;
          flex-direction: column;
          min-height: 100dvh;
          background: var(--clr-bg);
        }

        /* Header */
        .landing-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--sp-3) var(--sp-5);
          background: var(--clr-surface);
          border-bottom: 1px solid var(--clr-border);
          box-shadow: var(--shadow-xs);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .landing-logo {
          display: flex;
          align-items: center;
          gap: var(--sp-2);
          text-decoration: none;
        }
        .landing-logo__icon { font-size: 28px; }
        .landing-logo__name {
          font-size: var(--text-lg);
          font-weight: var(--fw-bold);
          color: var(--clr-primary);
          letter-spacing: -0.5px;
        }

        /* Main */
        .landing-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Hero */
        .hero-section {
          width: 100%;
          max-width: 700px;
          padding: var(--sp-10) var(--sp-5) var(--sp-6);
          text-align: center;
        }
        .hero-title {
          font-size: clamp(var(--text-xl), 5vw, var(--text-2xl));
          font-weight: var(--fw-bold);
          color: var(--clr-primary);
          line-height: var(--lh-tight);
          margin-bottom: var(--sp-2);
          letter-spacing: -0.5px;
        }
        .hero-subtitle {
          font-size: var(--text-md);
          margin-bottom: var(--sp-6);
          line-height: var(--lh-base);
        }

        /* Input Card */
        .hero-input-card {
          background: var(--clr-surface);
          border: 1.5px solid var(--clr-border);
          border-radius: var(--r-xl);
          box-shadow: var(--shadow-md);
          padding: var(--sp-4);
          margin-bottom: var(--sp-5);
          text-align: left;
        }
        .hero-textarea {
          border: none;
          box-shadow: none;
          padding: var(--sp-2) 0;
          font-size: var(--text-md);
          resize: none;
          min-height: 72px;
          background: transparent;
        }
        .hero-textarea:focus {
          box-shadow: none;
          border: none;
        }
        .hero-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--sp-3);
          padding-top: var(--sp-3);
          border-top: 1px solid var(--clr-border);
        }
        .hero-ask-btn {
          flex: 1;
          max-width: 220px;
          gap: var(--sp-2);
          font-size: var(--text-md);
          padding: var(--sp-3) var(--sp-5);
          border-radius: var(--r-xl);
          box-shadow: var(--shadow-sm);
        }

        /* Trust Row */
        .trust-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: var(--sp-2);
        }
        .trust-badge-item {
          display: inline-flex;
          align-items: center;
          gap: var(--sp-1);
          background: var(--clr-accent-light);
          border: 1px solid rgba(37,99,235,0.15);
          border-radius: var(--r-full);
          padding: var(--sp-1) var(--sp-3);
          font-size: var(--text-xs);
          font-weight: var(--fw-semi);
          color: var(--clr-accent);
          white-space: nowrap;
        }

        /* Emergency wrapper */
        .landing-emergency-wrap {
          width: 100%;
          max-width: 700px;
          padding: 0 var(--sp-4) var(--sp-6);
        }

        @media (max-width: 400px) {
          .hero-section { padding-top: var(--sp-6); }
          .hero-title { font-size: var(--text-xl); }
          .hero-ask-btn { font-size: var(--text-base); }
        }
      `}</style>
        </div>
    );
}

function TrustBadge({ icon, label }) {
    return (
        <span className="trust-badge-item">
            <span aria-hidden="true">{icon}</span> {label}
        </span>
    );
}

function SendIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
    );
}
