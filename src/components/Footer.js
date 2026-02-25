import React from "react";

const t = {
    en: {
        privacy: "Privacy",
        about: "About",
        disclaimer: "Disclaimer",
        disclaimerText: "NYAYAI provides general legal information only. This is not legal advice. Please consult a lawyer for your specific case.",
        trust: "Free • Safe • Private",
        govNote: "Information based on Indian law.",
    },
    hi: {
        privacy: "गोपनीयता",
        about: "हमारे बारे में",
        disclaimer: "अस्वीकरण",
        disclaimerText: "NYAYAI केवल सामान्य कानूनी जानकारी देता है। यह कानूनी सलाह नहीं है। अपने मामले के लिए वकील से मिलें।",
        trust: "मुफ़्त • सुरक्षित • निजी",
        govNote: "जानकारी भारतीय कानून पर आधारित है।",
    },
};

export default function Footer({ language }) {
    const text = t[language] || t.en;

    return (
        <footer className="site-footer" role="contentinfo">
            <div className="site-footer__trust">
                <span className="trust-badge" aria-label="Trust indicators">
                    🔒 {text.trust}
                </span>
            </div>

            <nav className="site-footer__links" aria-label="Footer navigation">
                <a href="#privacy" className="footer-link">{text.privacy}</a>
                <span className="footer-dot" aria-hidden="true">·</span>
                <a href="#about" className="footer-link">{text.about}</a>
                <span className="footer-dot" aria-hidden="true">·</span>
                <a href="#disclaimer" className="footer-link">{text.disclaimer}</a>
            </nav>

            <p className="site-footer__disclaimer">{text.disclaimerText}</p>
            <p className="site-footer__gov-note text-xs text-muted">{text.govNote}</p>

            <style>{`
        .site-footer {
          background: var(--clr-surface);
          border-top: 1px solid var(--clr-border);
          padding: var(--sp-6) var(--sp-4) calc(var(--sp-6) + env(safe-area-inset-bottom));
          text-align: center;
          margin-top: auto;
        }
        .site-footer__trust {
          margin-bottom: var(--sp-3);
        }
        .trust-badge {
          display: inline-flex;
          align-items: center;
          gap: var(--sp-2);
          font-size: var(--text-xs);
          font-weight: var(--fw-semi);
          color: var(--clr-success);
          background: var(--clr-success-bg);
          padding: var(--sp-1) var(--sp-3);
          border-radius: var(--r-full);
          border: 1px solid rgba(22,163,74,0.2);
        }
        .site-footer__links {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--sp-3);
          flex-wrap: wrap;
          margin-bottom: var(--sp-3);
        }
        .footer-link {
          font-size: var(--text-sm);
          color: var(--clr-accent);
          text-decoration: none;
          font-weight: var(--fw-medium);
          padding: var(--sp-1) 0;
          min-height: var(--touch-min);
          display: inline-flex;
          align-items: center;
        }
        .footer-link:hover { text-decoration: underline; }
        .footer-dot { color: var(--clr-border); font-size: 18px; }
        .site-footer__disclaimer {
          font-size: var(--text-xs);
          color: var(--clr-text-muted);
          max-width: 480px;
          margin: 0 auto var(--sp-2);
          line-height: var(--lh-loose);
        }
        .site-footer__gov-note {
          margin-top: var(--sp-1);
        }
      `}</style>
        </footer>
    );
}
