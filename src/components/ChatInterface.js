import React, { useState, useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import VoiceButton from "./VoiceButton";
import LanguageToggle from "./LanguageToggle";

const t = {
    en: {
        title: "NYAYAI Legal Help",
        back: "← Home",
        placeholder: "Type your legal question…",
        send: "Send",
        thinking: "Thinking…",
        guidance: "You are not alone. We will guide you step by step.",
        errorMsg: "Sorry, something went wrong. Please try again.",
        emptyMsg: "Please type or speak your question first.",
    },
    hi: {
        title: "NYAYAI कानूनी सहायता",
        back: "← होम",
        placeholder: "अपना सवाल लिखें…",
        send: "भेजें",
        thinking: "सोच रहे हैं…",
        guidance: "आप अकेले नहीं हैं। हम कदम-कदम पर आपकी मदद करेंगे।",
        errorMsg: "क्षमा करें, कुछ गड़बड़ हुई। दोबारा कोशिश करें।",
        emptyMsg: "पहले अपना सवाल लिखें या बोलें।",
    },
};

export default function ChatInterface({
    language,
    setLanguage,
    prePrompt,
    conversation,
    setConversation,
    onBack,
}) {
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [inputError, setInputError] = useState("");
    const msgEndRef = useRef(null);
    const inputRef = useRef(null);
    const hasSentPrePrompt = useRef(false);
    const text = t[language] || t.en;

    /* Auto-send pre-prompt from quick actions — ref guards against StrictMode double-fire */
    useEffect(() => {
        if (prePrompt && conversation.length === 0 && !hasSentPrePrompt.current) {
            hasSentPrePrompt.current = true;
            sendMessage(prePrompt);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    /* Scroll to bottom on new message */
    useEffect(() => {
        msgEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [conversation, loading]);

    const sendMessage = async (textToSend) => {
        const query = (textToSend || input).trim();
        if (!query) {
            // Bug fix #5: inline error instead of alert()
            setInputError(text.emptyMsg);
            setTimeout(() => setInputError(""), 2500);
            inputRef.current?.focus();
            return;
        }
        setInputError("");
        const userMsg = { role: "user", content: query };
        setConversation((prev) => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch("http://localhost:5000/ask", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question: query, language }),
            });
            const data = await res.json();
            const aiMsg = {
                role: "assistant",
                content: data.answer || text.errorMsg,
            };
            setConversation((prev) => [...prev, aiMsg]);
        } catch {
            setConversation((prev) => [
                ...prev,
                { role: "assistant", content: text.errorMsg },
            ]);
        } finally {
            setLoading(false);
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    };

    const handleKey = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const handleVoiceResult = (transcript) => {
        setInput(transcript);
        setTimeout(() => sendMessage(transcript), 200);
    };

    return (
        <div className="chat-root">
            {/* ── Top Bar ── */}
            <header className="chat-header">
                <button
                    className="chat-back-btn btn btn-ghost"
                    onClick={onBack}
                    aria-label={text.back}
                    type="button"
                >
                    <ArrowLeft /> <span>{text.back}</span>
                </button>
                <div className="chat-header__center">
                    <span className="chat-header__logo" aria-hidden="true">⚖️</span>
                    <span className="chat-header__title">{text.title}</span>
                </div>
                <LanguageToggle language={language} setLanguage={setLanguage} />
            </header>

            {/* ── Reassurance Banner ── */}
            {conversation.length === 0 && !loading && (
                <div className="chat-empty" role="status">
                    <div className="chat-empty__icon" aria-hidden="true">🤝</div>
                    <p className="chat-empty__text">{text.guidance}</p>
                </div>
            )}

            {/* ── Messages ── */}
            <main className="chat-messages" aria-live="polite" aria-label="Conversation">
                {conversation.map((msg, i) => (
                    // Bug fix #6: stable key avoids stale renders on conversation reset
                    <MessageBubble key={`${msg.role}-${i}-${msg.content.slice(0, 12)}`} message={msg} language={language} />
                ))}
                {loading && (
                    <div className="chat-typing" aria-live="assertive" aria-label={text.thinking}>
                        <div className="chat-typing__avatar" aria-hidden="true">⚖️</div>
                        <div className="chat-typing__dots">
                            <span /><span /><span />
                        </div>
                    </div>
                )}
                <div ref={msgEndRef} />
            </main>

            {/* ── Input Bar ── */}
            <div className="chat-input-bar">
                <VoiceButton
                    language={language}
                    onResult={handleVoiceResult}
                    className="voice-btn--compact"
                />
                <textarea
                    ref={inputRef}
                    className="input-field chat-input-field"
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder={text.placeholder}
                    aria-label={text.placeholder}
                    disabled={loading}
                />
                <button
                    className="btn btn-accent chat-send-btn"
                    onClick={() => sendMessage()}
                    disabled={loading}
                    aria-label={loading ? text.thinking : text.send}
                    type="button"
                >
                    {loading ? <Spinner /> : <SendIcon />}
                </button>
            </div>
            {/* Bug fix #5: inline validation error */}
            {inputError && (
                <div className="chat-input-error" role="alert" aria-live="assertive">
                    {inputError}
                </div>
            )}

            <style>{`
        .chat-root {
          display: flex;
          flex-direction: column;
          height: 100dvh;
          background: var(--clr-bg);
          max-width: 800px;
          margin: 0 auto;
          width: 100%;
        }

        /* Header */
        .chat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--sp-3);
          padding: var(--sp-3) var(--sp-4);
          background: var(--clr-surface);
          border-bottom: 1px solid var(--clr-border);
          box-shadow: var(--shadow-xs);
          flex-shrink: 0;
          min-height: 60px;
        }
        .chat-back-btn {
          min-height: 40px;
          padding: var(--sp-2) var(--sp-3);
          font-size: var(--text-sm);
          gap: var(--sp-1);
          flex-shrink: 0;
        }
        .chat-header__center {
          display: flex;
          align-items: center;
          gap: var(--sp-2);
          flex: 1;
          justify-content: center;
        }
        .chat-header__logo { font-size: 22px; }
        .chat-header__title {
          font-size: var(--text-md);
          font-weight: var(--fw-bold);
          color: var(--clr-primary);
          white-space: nowrap;
        }

        /* Empty state */
        .chat-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--sp-3);
          padding: var(--sp-10) var(--sp-6);
          text-align: center;
          flex: 1;
        }
        .chat-empty__icon { font-size: 52px; }
        .chat-empty__text {
          font-size: var(--text-md);
          color: var(--clr-text-muted);
          max-width: 300px;
          line-height: var(--lh-loose);
          font-weight: var(--fw-medium);
        }

        /* Messages */
        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: var(--sp-4);
          display: flex;
          flex-direction: column;
          scroll-behavior: smooth;
        }

        /* Typing indicator */
        .chat-typing {
          display: flex;
          align-items: center;
          gap: var(--sp-2);
          margin-bottom: var(--sp-4);
        }
        .chat-typing__avatar { font-size: 28px; }
        .chat-typing__dots {
          display: flex;
          gap: 5px;
          background: var(--clr-surface);
          border: 1px solid var(--clr-border);
          border-radius: var(--r-lg);
          padding: var(--sp-3) var(--sp-4);
          box-shadow: var(--shadow-xs);
        }
        .chat-typing__dots span {
          width: 8px; height: 8px;
          background: var(--clr-text-muted);
          border-radius: 50%;
          animation: dot-bounce 1.2s infinite;
        }
        .chat-typing__dots span:nth-child(2) { animation-delay: 0.2s; }
        .chat-typing__dots span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes dot-bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
          40%            { transform: translateY(-6px); opacity: 1; }
        }

        /* Input Bar */
        .chat-input-bar {
          display: flex;
          align-items: flex-end;
          gap: var(--sp-2);
          padding: var(--sp-3) var(--sp-4) calc(var(--sp-3) + env(safe-area-inset-bottom));
          background: var(--clr-surface);
          border-top: 1px solid var(--clr-border);
          flex-shrink: 0;
        }
        .chat-input-field {
          flex: 1;
          min-height: 48px;
          max-height: 120px;
          resize: none;
          overflow-y: auto;
          padding: var(--sp-3) var(--sp-4);
          font-size: var(--text-base);
          border-radius: var(--r-xl);
        }
        .chat-send-btn {
          width: 48px;
          height: 48px;
          border-radius: var(--r-full);
          padding: 0;
          flex-shrink: 0;
        }
        .chat-send-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* Inline validation error */
        .chat-input-error {
          padding: var(--sp-2) var(--sp-4);
          font-size: var(--text-sm);
          color: var(--clr-danger);
          background: var(--clr-danger-bg);
          border-top: 1px solid var(--clr-danger-bdr);
          text-align: center;
          animation: fadeIn 0.15s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

        /* Spinner */
        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner {
          width: 20px; height: 20px;
          border: 2px solid rgba(255,255,255,0.4);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
      `}</style>
        </div>
    );
}

function ArrowLeft() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
        </svg>
    );
}

function SendIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
    );
}

function Spinner() {
    return <div className="spinner" role="status" aria-label="Loading" />;
}
