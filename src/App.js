import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import ChatInterface from "./components/ChatInterface";
import "./index.css";
import "./App.css";

function App() {
  const [view, setView] = useState("landing"); // "landing" | "chat"
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("nyayai_lang") || "en";
  });
  const [prePrompt, setPrePrompt] = useState("");
  const [conversation, setConversation] = useState([]);

  useEffect(() => {
    localStorage.setItem("nyayai_lang", language);
  }, [language]);

  const handleStartChat = (prompt = "") => {
    setPrePrompt(prompt);
    setView("chat");
  };

  const handleBackToLanding = () => {
    setView("landing");
    setPrePrompt("");
  };

  return (
    <div className="nyayai-root">
      {view === "landing" ? (
        <LandingPage
          language={language}
          setLanguage={setLanguage}
          onStartChat={handleStartChat}
        />
      ) : (
        <ChatInterface
          language={language}
          setLanguage={setLanguage}
          prePrompt={prePrompt}
          conversation={conversation}
          setConversation={setConversation}
          onBack={handleBackToLanding}
        />
      )}
    </div>
  );
}

export default App;
