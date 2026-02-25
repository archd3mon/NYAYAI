import React from "react";

const categories = [
    { id: "police", icon: "👮", en: "Police Complaint", hi: "पुलिस शिकायत", prompt_en: "I need to file a police complaint.", prompt_hi: "मुझे पुलिस में शिकायत दर्ज करनी है।" },
    { id: "property", icon: "🏠", en: "Property Dispute", hi: "संपत्ति विवाद", prompt_en: "I have a property or land dispute.", prompt_hi: "मेरा ज़मीन या संपत्ति का झगड़ा है।" },
    { id: "domestic", icon: "🛡️", en: "Domestic Violence", hi: "घरेलू हिंसा", prompt_en: "I am facing domestic violence and need help.", prompt_hi: "मैं घरेलू हिंसा का सामना कर रही/रहा हूं और मुझे मदद चाहिए।" },
    { id: "job", icon: "💼", en: "Job & Salary Issues", hi: "नौकरी व वेतन", prompt_en: "My employer is not paying my salary or treating me unfairly.", prompt_hi: "मेरा मालिक मुझे वेतन नहीं दे रहा या अन्याय कर रहा है।" },
    { id: "schemes", icon: "🏛️", en: "Government Schemes", hi: "सरकारी योजनाएं", prompt_en: "I want to know about government schemes I am eligible for.", prompt_hi: "मुझे सरकारी योजनाओं के बारे में जानना है।" },
    { id: "consumer", icon: "🛒", en: "Consumer Complaint", hi: "उपभोक्ता शिकायत", prompt_en: "I was cheated by a seller or company and want to file a consumer complaint.", prompt_hi: "दुकानदार या कंपनी ने मुझे ठगा है और मैं शिकायत करना चाहता/चाहती हूं।" },
];

export default function QuickActions({ language, onStartChat }) {
    const handleClick = (cat) => {
        const prompt = language === "hi" ? cat.prompt_hi : cat.prompt_en;
        onStartChat(prompt);
    };

    return (
        <section className="quick-section" aria-labelledby="quick-heading">
            <h2 id="quick-heading" className="quick-section__title">
                {language === "hi" ? "अपनी समस्या चुनें" : "Choose Your Problem"}
            </h2>
            <p className="quick-section__sub text-muted text-sm">
                {language === "hi"
                    ? "नीचे से चुनें या खुद लिखें"
                    : "Tap a topic or type your problem above"}
            </p>

            <div className="quick-grid" role="list">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        className="quick-card"
                        onClick={() => handleClick(cat)}
                        role="listitem"
                        aria-label={language === "hi" ? cat.hi : cat.en}
                        type="button"
                    >
                        <span className="quick-card__icon" aria-hidden="true">{cat.icon}</span>
                        <span className="quick-card__label">
                            {language === "hi" ? cat.hi : cat.en}
                        </span>
                    </button>
                ))}
            </div>

            <style>{`
        .quick-section {
          width: 100%;
          max-width: 700px;
          margin: 0 auto;
          padding: var(--sp-6) var(--sp-4) var(--sp-4);
        }
        .quick-section__title {
          font-size: var(--text-lg);
          font-weight: var(--fw-bold);
          color: var(--clr-text);
          margin-bottom: var(--sp-1);
          text-align: center;
        }
        .quick-section__sub {
          text-align: center;
          margin-bottom: var(--sp-5);
        }
        .quick-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--sp-3);
        }
        @media (min-width: 520px) {
          .quick-grid { grid-template-columns: repeat(3, 1fr); }
        }
        .quick-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--sp-2);
          background: var(--clr-surface);
          border: 1.5px solid var(--clr-border);
          border-radius: var(--r-lg);
          padding: var(--sp-5) var(--sp-3);
          min-height: 100px;
          cursor: pointer;
          transition: border-color var(--t-normal), box-shadow var(--t-normal), transform var(--t-fast);
          text-align: center;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
          font-family: var(--font-sans);
        }
        .quick-card:hover {
          border-color: var(--clr-accent);
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
        }
        .quick-card:active {
          transform: scale(0.97);
        }
        .quick-card__icon {
          font-size: 36px;
          line-height: 1;
        }
        .quick-card__label {
          font-size: var(--text-sm);
          font-weight: var(--fw-semi);
          color: var(--clr-text);
          line-height: var(--lh-tight);
        }
      `}</style>
        </section>
    );
}
