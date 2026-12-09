import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  X,
  RotateCcw,
  Bot,
  Maximize2,
  Minimize2,
  ChevronRight,
  ArrowRight,
  Package,
  Code2,
  FileText,
  Database
} from "lucide-react";
import { queryHarishAI } from "../utils/aiKnowledge";
import FormattedMessage from "./FormattedMessage";
import { playClick, playPop, playSuccess } from "../utils/audio";

const INITIAL_PROMPTS = [
  {
    num: "[1]",
    icon: Package,
    label: "WHAT HAS HE BUILT?",
    ragQuery: "What has he built?"
  },
  {
    num: "[2]",
    icon: Code2,
    label: "CHECK SKILLS",
    ragQuery: "What are Harish's skills and tech stack?"
  },
  {
    num: "[3]",
    icon: FileText,
    label: "OPEN RESUME",
    ragQuery: "Summarize Harish's resume and qualifications"
  }
];

export default function AskHarish({ isOpen: controlledIsOpen, onOpen, onClose, onOpenResume }) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "initial",
      sender: "ai",
      isWelcome: true,
      text: "Hi! I'm Harish's portfolio AI assistant. Ask me anything about his **projects (Learn2Lead AI, Certora, Ramco Mill)**, **skills**, **internships at Ramco Cements**, **education**, or **resume**."
    }
  ]);

  const scrollContainerRef = useRef(null);
  const inputRef = useRef(null);

  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const setIsOpen = (val) => {
    if (controlledIsOpen !== undefined) {
      if (val && onOpen) onOpen();
      else if (!val && onClose) onClose();
    } else {
      setInternalIsOpen(val);
    }
  };

  const scrollToBottom = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, messages, isTyping]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const handleActionClick = (action) => {
    playClick();
    if (action.type === "modal" && action.target === "resume") {
      if (onOpenResume) onOpenResume();
    } else if (action.type === "link") {
      window.open(action.url, "_blank", "noopener,noreferrer");
    } else if (action.type === "query" && action.query) {
      handleSendMessage(action.query);
    }
  };

  const handleSendMessage = (textToSend = query) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    playClick();
    const userMsgId = Date.now().toString();
    setMessages((prev) => [...prev, { id: userMsgId, sender: "user", text: trimmed }]);
    setQuery("");
    setIsTyping(true);

    setTimeout(() => {
      const response = queryHarishAI(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "ai",
          title: response.title,
          text: response.text,
          tags: response.tags,
          sources: response.sources || [],
          followUps: response.followUps || [],
          actions: response.actions || []
        }
      ]);
      setIsTyping(false);
      playSuccess();
    }, 360);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    playPop();
    setMessages([
      {
        id: "initial-" + Date.now(),
        sender: "ai",
        isWelcome: true,
        text: "Hi! I'm Harish's portfolio AI assistant. Ask me anything about his **projects (Learn2Lead AI, Certora, Ramco Mill)**, **skills**, **internships at Ramco Cements**, **education**, or **resume**."
      }
    ]);
  };

  return (
    <>
      <style>{`
        .rag-copilot-scroll {
          --ask-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
        }
        .rag-copilot-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .rag-copilot-scroll::-webkit-scrollbar-track {
          background: #08090B;
        }
        .rag-copilot-scroll::-webkit-scrollbar-thumb {
          background: rgba(255, 201, 0, 0.28);
          border-radius: 3px;
        }
        .rag-copilot-scroll::-webkit-scrollbar-thumb:hover {
          background: #FFC900;
        }
        .ask-header-btn {
          background: transparent;
          border: none;
          color: rgba(245, 243, 239, 0.68);
          cursor: pointer;
          padding: 4px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          transition: color 160ms cubic-bezier(0.23, 1, 0.32, 1), background-color 160ms cubic-bezier(0.23, 1, 0.32, 1), transform 140ms cubic-bezier(0.23, 1, 0.32, 1);
        }
        .ask-prompt-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 0.72rem 1rem;
          border-radius: 8px;
          background: #0B0D11;
          border: 1px solid rgba(255, 201, 0, 0.35);
          color: #FFC900;
          font-size: 0.76rem;
          font-family: var(--font-mono);
          font-weight: 700;
          letter-spacing: 0.06em;
          cursor: pointer;
          text-align: left;
          transition: background-color 160ms cubic-bezier(0.23, 1, 0.32, 1), border-color 160ms cubic-bezier(0.23, 1, 0.32, 1), transform 160ms cubic-bezier(0.23, 1, 0.32, 1);
        }
        .ask-send-btn {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          border: 1px solid rgba(255, 201, 0, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background-color 160ms cubic-bezier(0.23, 1, 0.32, 1), color 160ms cubic-bezier(0.23, 1, 0.32, 1), transform 140ms cubic-bezier(0.23, 1, 0.32, 1);
        }
        .ask-header-btn:active,
        .ask-prompt-btn:active,
        .ask-send-btn:not(:disabled):active {
          transform: scale(0.97);
        }
        .ask-header-btn:focus-visible,
        .ask-prompt-btn:focus-visible,
        .ask-send-btn:focus-visible {
          outline: 2px solid #FFC900;
          outline-offset: 2px;
        }
        @media (hover: hover) and (pointer: fine) {
          .ask-header-btn:hover {
            color: #FFC900;
            background: rgba(255, 201, 0, 0.1);
          }
          .ask-prompt-btn:hover {
            background: rgba(255, 201, 0, 0.14);
            border-color: #FFC900;
            transform: translateX(2px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ask-typing-dot {
            animation: none !important;
          }
        }
      `}</style>

      {/* Floating Bottom-Right Trigger Button */}
      <motion.button
        id="ask-harish-trigger"
        onClick={() => {
          setIsOpen(!isOpen);
          playPop();
        }}
        initial={{ scale: 0.92, opacity: 0, y: 12 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        style={{
          position: "fixed",
          bottom: "1.8rem",
          right: "1.8rem",
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          gap: "0.65rem",
          padding: "0.75rem 1.25rem",
          borderRadius: "9999px",
          background: isOpen ? "#FFC900" : "#08090B",
          color: isOpen ? "#08090B" : "#F5F3EF",
          border: isOpen ? "1.5px solid #FFC900" : "1.5px solid rgba(255, 201, 0, 0.45)",
          boxShadow: isOpen
            ? "0 0 30px rgba(255, 201, 0, 0.6), 0 10px 25px rgba(0, 0, 0, 0.8)"
            : "0 0 25px rgba(255, 201, 0, 0.2), 0 10px 25px rgba(0, 0, 0, 0.8)",
          cursor: "pointer",
          userSelect: "none"
        }}
        title="Open Ask Harish AI Assistant"
        aria-label="Ask Harish AI Assistant"
      >
        <div
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: isOpen ? "#08090B" : "rgba(255, 201, 0, 0.15)",
            color: "#FFC900",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <Bot size={16} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1 }}>
          <span
            style={{
              fontSize: "0.78rem",
              fontFamily: "var(--font-mono)",
              fontWeight: 800,
              letterSpacing: "0.1em",
              textTransform: "uppercase"
            }}
          >
            {isOpen ? "CLOSE AI" : "ASK HARISH"}
          </span>
          {!isOpen && (
            <span
              style={{
                fontSize: "0.65rem",
                color: "#FFC900",
                fontFamily: "var(--font-mono)",
                fontWeight: 700,
                marginTop: "3px"
              }}
            >
              ● ONLINE
            </span>
          )}
        </div>
      </motion.button>

      {/* Terminal-Styled RAG Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            style={{
              position: "fixed",
              bottom: "5.5rem",
              right: "1.8rem",
              zIndex: 9998,
              transformOrigin: "bottom right",
              width: isExpanded ? "min(92vw, 760px)" : "min(92vw, 490px)",
              height: isExpanded ? "min(86vh, 720px)" : "min(80vh, 620px)",
              background: "#08090B",
              border: "1.5px solid rgba(255, 201, 0, 0.45)",
              borderRadius: "14px",
              boxShadow: "0 28px 90px rgba(0, 0, 0, 0.95), 0 0 40px rgba(255, 201, 0, 0.12)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              transition: "width 220ms cubic-bezier(0.23, 1, 0.32, 1), height 220ms cubic-bezier(0.23, 1, 0.32, 1)",
              fontFamily: "var(--font-mono)"
            }}
          >
            {/* Browser-Tab Terminal Header Bar */}
            <div
              style={{
                padding: "0.55rem 0.9rem 0 0.9rem",
                background: "#0B0D11",
                borderBottom: "1px solid rgba(255, 201, 0, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexShrink: 0
              }}
            >
              {/* Left Dots + Active Tab */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", paddingBottom: "0.45rem" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FFC900" }} />
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      border: "1px solid rgba(245, 243, 239, 0.4)"
                    }}
                  />
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      border: "1px solid rgba(245, 243, 239, 0.4)"
                    }}
                  />
                </div>

                {/* Active Tab Pill */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.45rem 1rem",
                    background: "#08090B",
                    borderTop: "1.5px solid #FFC900",
                    borderLeft: "1.5px solid #FFC900",
                    borderRight: "1.5px solid #FFC900",
                    borderTopLeftRadius: "10px",
                    borderTopRightRadius: "10px",
                    marginBottom: "-1px",
                    color: "#F5F3EF",
                    fontSize: "0.8rem",
                    fontWeight: 700
                  }}
                >
                  <Bot size={14} color="#FFC900" />
                  <span>Harish AI Copilot</span>
                </div>
              </div>

              {/* Right Window Controls */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", paddingBottom: "0.45rem" }}>
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="Reset RAG conversation"
                  aria-label="Reset conversation"
                  className="ask-header-btn"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpanded(!isExpanded)}
                  title={isExpanded ? "Restore size" : "Maximize"}
                  aria-label={isExpanded ? "Restore size" : "Maximize"}
                  className="ask-header-btn"
                >
                  {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close (ESC)"
                  aria-label="Close chat"
                  className="ask-header-btn"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div
              ref={scrollContainerRef}
              className="rag-copilot-scroll"
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "1.1rem 1.2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                position: "relative"
              }}
            >
              {/* Terminal Status Header */}
              <div style={{ position: "relative", paddingBottom: "0.3rem" }}>
                {/* Top-right golden corner bracket */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "18px",
                    height: "18px",
                    borderTop: "1.5px solid rgba(255, 201, 0, 0.7)",
                    borderRight: "1.5px solid rgba(255, 201, 0, 0.7)",
                    pointerEvents: "none"
                  }}
                />
                <div style={{ display: "flex", gap: "1rem", fontSize: "0.78rem", lineHeight: 1.75 }}>
                  <span style={{ color: "rgba(245, 243, 239, 0.35)", userSelect: "none" }}>01</span>
                  <span style={{ color: "#F5F3EF", fontWeight: 700 }}>
                    &gt; Harish AI Assistant <span style={{ color: "#FFC900" }}>[ONLINE]</span>
                  </span>
                </div>
                <div style={{ display: "flex", gap: "1rem", fontSize: "0.76rem", lineHeight: 1.75 }}>
                  <span style={{ color: "rgba(245, 243, 239, 0.35)", userSelect: "none" }}>02</span>
                  <span style={{ color: "rgba(245, 243, 239, 0.55)" }}>
                    &gt; RAG_GROUNDED • PORTFOLIO_AWARE
                  </span>
                </div>
                <div style={{ display: "flex", gap: "1rem", fontSize: "0.76rem", lineHeight: 1.4 }}>
                  <span style={{ color: "rgba(245, 243, 239, 0.35)", userSelect: "none" }}>03</span>
                  <span style={{ color: "rgba(245, 243, 239, 0.35)" }}>
                    &gt; ------------------------------
                  </span>
                </div>
              </div>

              {/* Conversation Messages */}
              {messages.map((m) => {
                const isUser = m.sender === "user";

                if (m.isWelcome) {
                  return (
                    <div key={m.id} style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                      {/* Terminal Framed Welcome Box */}
                      <div
                        style={{
                          position: "relative",
                          background: "#0B0D11",
                          border: "1px solid rgba(245, 243, 239, 0.16)",
                          borderRadius: "8px",
                          padding: "1rem 1.15rem",
                          boxShadow: "0 8px 25px rgba(0, 0, 0, 0.45)"
                        }}
                      >
                        {/* Corner Brackets */}
                        <span
                          style={{
                            position: "absolute",
                            bottom: "-1px",
                            left: "-1px",
                            width: "10px",
                            height: "10px",
                            borderBottom: "1.5px solid rgba(245, 243, 239, 0.65)",
                            borderLeft: "1.5px solid rgba(245, 243, 239, 0.65)",
                            borderBottomLeftRadius: "6px"
                          }}
                        />
                        <span
                          style={{
                            position: "absolute",
                            bottom: "-1px",
                            right: "-1px",
                            width: "10px",
                            height: "10px",
                            borderBottom: "1.5px solid rgba(245, 243, 239, 0.65)",
                            borderRight: "1.5px solid rgba(245, 243, 239, 0.65)",
                            borderBottomRightRadius: "6px"
                          }}
                        />

                        <div style={{ fontSize: "0.85rem", lineHeight: 1.65, color: "#F5F3EF" }}>
                          <FormattedMessage text={m.text} />
                        </div>
                        <div
                          style={{
                            marginTop: "0.55rem",
                            color: "#FFC900",
                            fontWeight: 800,
                            fontSize: "0.85rem"
                          }}
                        >
                          &gt;_
                        </div>
                      </div>

                      {/* Numbered RAG Prompt Triggers (Work as RAG Chat Queries, NOT Page Links) */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                        {INITIAL_PROMPTS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.num}
                              type="button"
                              onClick={() => handleSendMessage(item.ragQuery)}
                              className="ask-prompt-btn"
                            >
                              <span style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                                <span style={{ color: "#F5F3EF", fontWeight: 800 }}>{item.num}</span>
                                <span style={{ color: "rgba(245, 243, 239, 0.3)" }}>|</span>
                                <Icon size={14} color="#FFC900" />
                                <span>{item.label}</span>
                              </span>
                              <ArrowRight size={14} color="#FFC900" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={m.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: isUser ? "flex-end" : "flex-start"
                    }}
                  >
                    <div
                      style={{
                        maxWidth: isUser ? "84%" : "96%",
                        borderRadius: isUser ? "12px 12px 3px 12px" : "10px",
                        padding: "0.85rem 1.05rem",
                        background: isUser ? "#FFC900" : "#0B0D11",
                        color: isUser ? "#08090B" : "#F5F3EF",
                        border: isUser ? "none" : "1px solid rgba(255, 201, 0, 0.25)",
                        boxShadow: isUser
                          ? "0 4px 16px rgba(255, 201, 0, 0.28)"
                          : "0 6px 20px rgba(0, 0, 0, 0.45)",
                        fontFamily: isUser ? "var(--font-body)" : "var(--font-body)"
                      }}
                    >
                      {/* Retrieved Title */}
                      {!isUser && m.title && (
                        <div
                          style={{
                            fontSize: "0.74rem",
                            fontFamily: "var(--font-mono)",
                            fontWeight: 800,
                            color: "#FFC900",
                            marginBottom: "0.45rem",
                            letterSpacing: "0.04em",
                            textTransform: "uppercase"
                          }}
                        >
                          &gt; {m.title}
                        </div>
                      )}

                      {/* Message Content */}
                      {isUser ? (
                        <div style={{ fontSize: "0.86rem", fontWeight: 700, lineHeight: 1.5 }}>
                          {m.text}
                        </div>
                      ) : (
                        <div style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>
                          <FormattedMessage text={m.text} />
                        </div>
                      )}

                      {/* RAG Grounding Sources */}
                      {!isUser && m.sources && m.sources.length > 0 && (
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: "0.35rem",
                            marginTop: "0.7rem",
                            paddingTop: "0.55rem",
                            borderTop: "1px dashed rgba(255, 255, 255, 0.1)"
                          }}
                        >
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px",
                              fontSize: "0.64rem",
                              fontFamily: "var(--font-mono)",
                              color: "rgba(245, 243, 239, 0.5)"
                            }}
                          >
                            <Database size={11} color="#FFC900" />
                            SOURCES:
                          </span>
                          {m.sources.map((src) => (
                            <span
                              key={src}
                              style={{
                                fontSize: "0.64rem",
                                fontFamily: "var(--font-mono)",
                                color: "#FFC900",
                                background: "rgba(255, 201, 0, 0.08)",
                                border: "1px solid rgba(255, 201, 0, 0.22)",
                                padding: "1px 6px",
                                borderRadius: "4px"
                              }}
                            >
                              {src}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Follow-Up RAG Queries */}
                      {!isUser && m.followUps && m.followUps.length > 0 && (
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.4rem",
                            marginTop: "0.65rem"
                          }}
                        >
                          {m.followUps.map((f, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleSendMessage(f.query)}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.35rem",
                                padding: "0.35rem 0.65rem",
                                borderRadius: "6px",
                                background: "rgba(255, 255, 255, 0.04)",
                                border: "1px solid rgba(255, 201, 0, 0.3)",
                                color: "#F5F3EF",
                                fontSize: "0.7rem",
                                fontFamily: "var(--font-mono)",
                                cursor: "pointer",
                                transition: "all 0.16s"
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = "#FFC900";
                                e.currentTarget.style.color = "#FFC900";
                                e.currentTarget.style.background = "rgba(255, 201, 0, 0.1)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = "rgba(255, 201, 0, 0.3)";
                                e.currentTarget.style.color = "#F5F3EF";
                                e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                              }}
                            >
                              <span>&gt; {f.label}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Utility Modal / External Actions (Never scroll-jacking links) */}
                      {!isUser && m.actions && m.actions.length > 0 && (
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.45rem",
                            marginTop: "0.6rem"
                          }}
                        >
                          {m.actions.map((act, i) => (
                            <button
                              key={i}
                              onClick={() => handleActionClick(act)}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.4rem",
                                padding: "0.42rem 0.75rem",
                                borderRadius: "6px",
                                background: "rgba(255, 201, 0, 0.15)",
                                border: "1px solid rgba(255, 201, 0, 0.45)",
                                color: "#FFC900",
                                fontSize: "0.71rem",
                                fontFamily: "var(--font-mono)",
                                fontWeight: 800,
                                cursor: "pointer",
                                transition: "all 0.16s"
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = "#FFC900";
                                e.currentTarget.style.color = "#08090B";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = "rgba(255, 201, 0, 0.15)";
                                e.currentTarget.style.color = "#FFC900";
                              }}
                            >
                              <span>{act.label}</span>
                              <ChevronRight size={13} />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Typing indicator */}
              {isTyping && (
                <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0.4rem 0.2rem" }}>
                  <span
                    className="ask-typing-dot"
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "#FFC900",
                      animation: "pulse 0.9s infinite alternate"
                    }}
                  />
                  <span style={{ fontSize: "0.74rem", fontFamily: "var(--font-mono)", color: "#FFC900" }}>
                    Retrieving chunks &amp; synthesizing response...
                  </span>
                </div>
              )}
            </div>

            {/* Bottom Corner Accent + Input Bar */}
            <div
              style={{
                padding: "0.85rem 1rem 0.95rem 1rem",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                background: "#08090B",
                position: "relative",
                flexShrink: 0
              }}
            >
              {/* Bottom-left subtle corner bracket */}
              <div
                style={{
                  position: "absolute",
                  top: "-12px",
                  left: "12px",
                  width: "14px",
                  height: "14px",
                  borderBottom: "1.5px solid rgba(255, 201, 0, 0.65)",
                  borderLeft: "1.5px solid rgba(255, 201, 0, 0.65)",
                  pointerEvents: "none"
                }}
              />

              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.55rem",
                    background: "#0B0D11",
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                    borderRadius: "10px",
                    padding: "0.65rem 0.9rem"
                  }}
                >
                  <span style={{ color: "rgba(245, 243, 239, 0.45)", fontSize: "0.85rem" }}>&gt;</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about projects, skills, ML, resume..."
                    style={{
                      flex: 1,
                      background: "transparent",
                      border: "none",
                      color: "#F5F3EF",
                      fontSize: "0.82rem",
                      outline: "none",
                      fontFamily: "var(--font-mono)"
                    }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleSendMessage()}
                  disabled={!query.trim() || isTyping}
                  aria-label="Send message"
                  className="ask-send-btn"
                  style={{
                    background: query.trim() ? "#FFC900" : "#0B0D11",
                    color: query.trim() ? "#08090B" : "#FFC900",
                    cursor: query.trim() ? "pointer" : "default"
                  }}
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
