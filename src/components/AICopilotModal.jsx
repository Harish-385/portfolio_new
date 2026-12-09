import React, { useState, useEffect, useRef } from "react";
import { copilotKnowledgeBase } from "../data/portfolioData";
import { Bot, Send, X, User, Trash2 } from "lucide-react";

export default function AICopilotModal({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! I am Harish's AI Copilot, grounded directly on his resume, production RAG pipelines, and machine learning achievements. How can I help you evaluate Harish for your team?"
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (queryText) => {
    const textToSend = queryText || inputVal;
    if (!textToSend.trim()) return;

    const newMessages = [...messages, { sender: "user", text: textToSend }];
    setMessages(newMessages);
    setInputVal("");
    setIsTyping(true);

    const lower = textToSend.toLowerCase();
    let bestMatch = copilotKnowledgeBase.find((kb) =>
      kb.keywords.some((kw) => lower.includes(kw))
    );

    let reply = "";
    if (bestMatch) {
      reply = bestMatch.answer;
    } else {
      reply =
        "Harish S is a Junior AI Developer with 1.5+ years of practical experience in LLM applications, multi-modal RAG systems (pgvector, ChromaDB), FastAPI microservices, and machine learning pipelines. He's open to relocate and reachable at harish9123456@gmail.com or 8015206937!";
    }

    setTimeout(() => {
      setMessages([...newMessages, { sender: "ai", text: reply }]);
      setIsTyping(false);
    }, 400);
  };

  const quickPrompts = [
    "Tell me about your RAG project",
    "What did you build at Ramco Cements?",
    "What is your complete tech stack?",
    "Are you open to relocate?",
    "How do I contact you?"
  ];

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 100,
        background: "rgba(56, 0, 12, 0.55)",
        backdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem"
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          maxWidth: "650px",
          width: "100%",
          height: "82vh",
          display: "flex",
          flexDirection: "column",
          background: "rgba(250, 245, 232, 0.98)",
          border: "1.5px solid #7F011F",
          boxShadow: "0 25px 60px rgba(127, 1, 31, 0.35), 0 0 40px rgba(245, 235, 208, 0.4)",
          position: "relative",
          borderRadius: "16px",
          overflow: "hidden"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1.1rem 1.4rem",
            borderBottom: "1px solid rgba(127, 1, 31, 0.15)",
            background: "rgba(245, 235, 208, 0.95)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <div
              style={{
                width: "34px",
                height: "34px",
                borderRadius: "10px",
                background: "#7F011F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#F5EBD0"
              }}
            >
              <Bot size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: "1rem", color: "#7F011F" }}>
                Harish AI Copilot
              </div>
              <div style={{ fontSize: "0.74rem", color: "#540114", fontWeight: 600 }}>
                ● Grounded on Resume & Project Code
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <button
              onClick={() =>
                setMessages([
                  {
                    sender: "ai",
                    text: "Conversation reset. Feel free to ask me anything about Harish's skills or background!"
                  }
                ])
              }
              title="Clear chat"
              style={{
                background: "transparent",
                border: "none",
                color: "#7F011F",
                cursor: "pointer",
                padding: "0.3rem"
              }}
            >
              <Trash2 size={16} />
            </button>

            <button
              onClick={onClose}
              style={{
                background: "rgba(127, 1, 31, 0.1)",
                border: "none",
                borderRadius: "50%",
                width: "32px",
                height: "32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#7F011F",
                cursor: "pointer"
              }}
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Message Thread */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "1.2rem 1.4rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem"
          }}
        >
          {messages.map((m, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                gap: "0.75rem",
                alignSelf: m.sender === "user" ? "flex-end" : "flex-start",
                maxWidth: "85%"
              }}
            >
              {m.sender === "ai" && (
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: "rgba(127, 1, 31, 0.12)",
                    border: "1px solid rgba(127, 1, 31, 0.3)",
                    color: "#7F011F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: "2px"
                  }}
                >
                  <Bot size={15} />
                </div>
              )}

              <div
                style={{
                  background:
                    m.sender === "user"
                      ? "#7F011F"
                      : "rgba(245, 235, 208, 0.9)",
                  border:
                    m.sender === "user"
                      ? "1px solid rgba(127, 1, 31, 0.4)"
                      : "1px solid rgba(127, 1, 31, 0.18)",
                  borderRadius:
                    m.sender === "user" ? "14px 14px 2px 14px" : "14px 14px 14px 2px",
                  padding: "0.85rem 1rem",
                  fontSize: "0.9rem",
                  lineHeight: 1.55,
                  color: m.sender === "user" ? "#F5EBD0" : "#38000c",
                  boxShadow: m.sender === "user" ? "0 4px 15px rgba(127, 1, 31, 0.25)" : "none"
                }}
              >
                {m.text}
              </div>

              {m.sender === "user" && (
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: "rgba(127, 1, 31, 0.12)",
                    border: "1px solid rgba(127, 1, 31, 0.3)",
                    color: "#7F011F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: "2px"
                  }}
                >
                  <User size={15} />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", color: "#7F011F" }}>
              <Bot size={16} />
              <span style={{ fontSize: "0.82rem", fontFamily: "var(--font-mono)", fontWeight: 600 }}>
                Evaluating knowledge base & generating response...
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div
          style={{
            padding: "0.5rem 1.4rem",
            display: "flex",
            gap: "0.4rem",
            overflowX: "auto",
            borderTop: "1px solid rgba(127, 1, 31, 0.1)",
            background: "rgba(245, 235, 208, 0.5)"
          }}
        >
          {quickPrompts.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              style={{
                whiteSpace: "nowrap",
                fontSize: "0.75rem",
                padding: "0.3rem 0.65rem",
                borderRadius: "9999px",
                background: "rgba(127, 1, 31, 0.08)",
                border: "1px solid rgba(127, 1, 31, 0.2)",
                color: "#7F011F",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all var(--transition-fast)"
              }}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Footer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          style={{
            padding: "1rem 1.4rem",
            borderTop: "1px solid rgba(127, 1, 31, 0.15)",
            display: "flex",
            gap: "0.6rem",
            background: "rgba(245, 235, 208, 0.95)"
          }}
        >
          <input
            type="text"
            placeholder="Ask anything about Harish's experience, RAG, ML, or availability..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            style={{
              flex: 1,
              background: "#FAF5E8",
              border: "1px solid rgba(127, 1, 31, 0.25)",
              borderRadius: "9999px",
              padding: "0.65rem 1.2rem",
              color: "#38000c",
              fontSize: "0.88rem",
              outline: "none",
              fontWeight: 500
            }}
          />

          <button
            type="submit"
            className="btn-primary"
            style={{ padding: "0.65rem 1.2rem", borderRadius: "9999px" }}
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
}
