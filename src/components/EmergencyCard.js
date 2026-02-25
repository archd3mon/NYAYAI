import React from "react";

const t = {
    en: {
        heading: "Need urgent help?",
        sub: "You are not alone. Help is available right now.",
        call100: "Call Police 100",
        call112: "Emergency 112",
        note: "These are free government helplines, available 24/7.",
    },
    hi: {
        heading: "तुरंत मदद चाहिए?",
        sub: "आप अकेले नहीं हैं। अभी मदद मिल सकती है।",
        call100: "पुलिस को कॉल करें 100",
        call112: "आपातकाल 112",
        note: "ये सरकारी हेल्पलाइन हैं, 24 घंटे मुफ़्त उपलब्ध।",
    },
};

export default function EmergencyCard({ language }) {
    const text = t[language] || t.en;

    return (
        <div className="emergency-card" role="complementary" aria-label="Emergency help">
            <div className="emergency-card__icon" aria-hidden="true">🚨</div>
            <div className="emergency-card__content">
                <h2 className="emergency-card__heading">{text.heading}</h2>
                <p className="emergency-card__sub">{text.sub}</p>
                <div className="emergency-card__actions">
                    <a
                        href="tel:100"
                        className="btn btn-danger emergency-card__cta"
                        aria-label={text.call100}
                    >
                        <PhoneIcon /> {text.call100}
                    </a>
                    <a
                        href="tel:112"
                        className="btn btn-danger emergency-card__cta emergency-card__cta--outline"
                        aria-label={text.call112}
                    >
                        <PhoneIcon /> {text.call112}
                    </a>
                </div>
                <p className="emergency-card__note">{text.note}</p>
            </div>

            <style>{`
        .emergency-card {
          display: flex;
          gap: var(--sp-4);
          align-items: flex-start;
          background: var(--clr-danger-bg);
          border: 2px solid var(--clr-danger-bdr);
          border-left: 5px solid var(--clr-danger);
          border-radius: var(--r-lg);
          padding: var(--sp-5);
          margin: var(--sp-6) auto;
          max-width: 640px;
          width: 100%;
        }
        .emergency-card__icon {
          font-size: 32px;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .emergency-card__content { flex: 1; }
        .emergency-card__heading {
          font-size: var(--text-md);
          font-weight: var(--fw-bold);
          color: var(--clr-danger);
          margin-bottom: var(--sp-1);
          line-height: var(--lh-tight);
        }
        .emergency-card__sub {
          font-size: var(--text-sm);
          color: var(--clr-text);
          margin-bottom: var(--sp-4);
          line-height: var(--lh-base);
        }
        .emergency-card__actions {
          display: flex;
          gap: var(--sp-3);
          flex-wrap: wrap;
        }
        .emergency-card__cta {
          font-size: var(--text-sm);
          padding: var(--sp-2) var(--sp-4);
          border-radius: var(--r-md);
          min-height: var(--touch-min);
          text-decoration: none;
        }
        .emergency-card__cta--outline {
          background: transparent;
          border: 2px solid var(--clr-danger);
          color: var(--clr-danger);
        }
        .emergency-card__cta--outline:hover {
          background: rgba(220,38,38,0.08);
        }
        .emergency-card__note {
          font-size: var(--text-xs);
          color: var(--clr-text-muted);
          margin-top: var(--sp-3);
        }
      `}</style>
        </div>
    );
}

function PhoneIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" />
        </svg>
    );
}
