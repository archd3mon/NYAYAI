import React, { useState, useEffect, useRef } from "react";

const t = {
    en: {
        label: "Speak your problem",
        listening: "Listening…",
        notSupported: "Voice not supported on this browser",
        tapToStop: "Tap to stop",
    },
    hi: {
        label: "अपनी समस्या बोलें",
        listening: "सुन रहे हैं…",
        notSupported: "इस ब्राउज़र में वॉइस नहीं चलेगा",
        tapToStop: "रोकने के लिए दबाएं",
    },
};

export default function VoiceButton({ language, onResult, className = "" }) {
    const [listening, setListening] = useState(false);
    const [supported, setSupported] = useState(true);
    const recognitionRef = useRef(null);
    const text = t[language] || t.en;

    useEffect(() => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            setSupported(false);
            return;
        }
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = language === "hi" ? "hi-IN" : "en-IN";

        recognition.onresult = (e) => {
            const transcript = e.results[0][0].transcript;
            onResult(transcript);
            setListening(false);
        };
        recognition.onerror = () => setListening(false);
        recognition.onend = () => setListening(false);
        recognitionRef.current = recognition;
    }, [language, onResult]);

    const toggle = () => {
        if (!supported) return;
        if (listening) {
            recognitionRef.current?.stop();
            setListening(false);
        } else {
            try {
                recognitionRef.current.lang = language === "hi" ? "hi-IN" : "en-IN";
                recognitionRef.current.start();
                setListening(true);
            } catch (e) {
                setListening(false);
            }
        }
    };

    if (!supported) return null;

    return (
        <button
            className={`voice-btn ${listening ? "voice-btn--active" : ""} ${className}`}
            onClick={toggle}
            aria-label={listening ? text.tapToStop : text.label}
            aria-pressed={listening}
            title={text.label}
            type="button"
        >
            {listening ? (
                <span className="voice-pulse" aria-hidden="true">
                    <MicIcon />
                </span>
            ) : (
                <MicIcon />
            )}
            <span className="voice-btn__label">
                {listening ? text.listening : text.label}
            </span>

            <style>{`
        .voice-btn {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--sp-2);
          background: var(--clr-primary);
          color: #fff;
          border: none;
          border-radius: var(--r-full);
          width: 80px;
          height: 80px;
          cursor: pointer;
          box-shadow: var(--shadow-md);
          transition: transform var(--t-fast), box-shadow var(--t-normal);
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
          position: relative;
          overflow: visible;
          flex-shrink: 0;
        }
        .voice-btn:hover {
          transform: scale(1.05);
          box-shadow: var(--shadow-lg);
        }
        .voice-btn:active { transform: scale(0.95); }
        .voice-btn--active {
          background: var(--clr-danger);
          animation: voice-glow 1.5s infinite;
        }
        @keyframes voice-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(220,38,38,0.4); }
          50%       { box-shadow: 0 0 0 16px rgba(220,38,38,0); }
        }
        .voice-btn__label {
          font-size: 10px;
          font-weight: var(--fw-semi);
          font-family: var(--font-sans);
          letter-spacing: 0.02em;
          text-align: center;
          line-height: 1.2;
          max-width: 64px;
        }
        .voice-pulse { display: flex; }

        /* Compact variant used inside chat input */
        .voice-btn--compact {
          width: 48px;
          height: 48px;
          border-radius: var(--r-full);
          flex-direction: row;
          gap: 0;
        }
        .voice-btn--compact .voice-btn__label { display: none; }
      `}</style>
        </button>
    );
}

function MicIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 1a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V5a4 4 0 0 1 4-4zm-1.5 15.93A7.001 7.001 0 0 1 5 11H3a9.001 9.001 0 0 0 8 8.938V22h2v-2.062A9.001 9.001 0 0 0 21 11h-2a7 7 0 0 1-5.5 5.93V17h-3v-.07z" />
        </svg>
    );
}
