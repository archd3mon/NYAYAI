import React, { useState } from "react";

function LegalIssue() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askBackend = async () => {
    if (!question.trim()) {
      alert("Please enter your issue first");
      return;
    }

    setLoading(true);
    setAnswer("");

    try {
      const res = await fetch("http://localhost:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: question,
        }),
      });

      const data = await res.json();

      if (data.answer) {
        setAnswer(data.answer);
      } else {
        setAnswer("Sorry, no response received. Please try again.");
      }

    } catch (err) {
      console.error(err);
      setAnswer("Server error. Please check if backend is running.");
    }

    setLoading(false);
  };

  return (
    <div className="card">
      <h2>Describe your legal issue</h2>

      <textarea
        placeholder="E.g., My landlord is evicting me without notice."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button
        className="primary-btn"
        onClick={askBackend}
        disabled={loading}
      >
        {loading ? "Thinking..." : "Ask"}
      </button>

      {answer && (
        <div className="response">
          <h3>AI Response</h3>

          {/* This keeps line breaks from backend */}
          <p style={{ whiteSpace: "pre-line" }}>
            {answer}
          </p>

          <p className="disclaimer">
            Disclaimer: This is general guidance. Please consult a lawyer for
            legal advice.
          </p>
        </div>
      )}
    </div>
  );
}

export default LegalIssue;