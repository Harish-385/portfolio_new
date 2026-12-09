import React, { useState, useEffect } from "react";
import { Search, Command, ArrowRight, FileText, Bot, ExternalLink, Mail, Phone, Code2, Layers, Briefcase, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { personalInfo } from "../data/portfolioData";

export default function CommandPalette({ isOpen, onClose, onOpenResume, onOpenCopilot }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onClose ? (isOpen ? onClose() : null) : null;
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: "ai-copilot",
      title: "Ask AI Copilot",
      desc: "Chat with Harish's AI assistant about skills & experience",
      icon: <Bot size={16} color="var(--neon-purple)" />,
      action: () => {
        onClose();
        onOpenCopilot();
      }
    },
    {
      id: "resume-view",
      title: "View Official Resume",
      desc: "ATS-optimized printable resume preview & plaintext exporter",
      icon: <FileText size={16} color="var(--neon-cyan)" />,
      action: () => {
        onClose();
        onOpenResume();
      }
    },
    {
      id: "nav-projects",
      title: "Go to Flagship Projects",
      desc: "StudyMate AI, Learn2Lead AI, Ramco Raw Mill Control",
      icon: <Layers size={16} color="var(--neon-blue)" />,
      action: () => {
        onClose();
        window.location.hash = "projects";
      }
    },
    {
      id: "nav-blueprint",
      title: "Inspect RAG Architecture Blueprint",
      desc: "Interactive step-by-step StudyMate pipeline visualizer",
      icon: <Code2 size={16} color="var(--neon-emerald)" />,
      action: () => {
        onClose();
        window.location.hash = "architecture";
      }
    },
    {
      id: "nav-skills",
      title: "Browse Skill Matrix",
      desc: "6 technical domains, proficiency levels & real-world usage",
      icon: <Search size={16} color="var(--neon-amber)" />,
      action: () => {
        onClose();
        window.location.hash = "skills";
      }
    },
    {
      id: "nav-experience",
      title: "Experience & Academics",
      desc: "Ramco Cements ML internship (91% accuracy) & B.Tech",
      icon: <Briefcase size={16} color="var(--neon-rose)" />,
      action: () => {
        onClose();
        window.location.hash = "experience";
      }
    },
    {
      id: "contact-email",
      title: "Copy Email Address",
      desc: "harish9123456@gmail.com",
      icon: <Mail size={16} color="var(--neon-cyan)" />,
      action: () => {
        navigator.clipboard.writeText(personalInfo.email);
        onClose();
      }
    },
    {
      id: "contact-phone",
      title: "Direct Phone / WhatsApp",
      desc: "+91 8015206937 (Open to relocate)",
      icon: <Phone size={16} color="var(--neon-emerald)" />,
      action: () => {
        navigator.clipboard.writeText(personalInfo.phone);
        onClose();
      }
    },
    {
      id: "external-github",
      title: "Open GitHub Profile",
      desc: "github.com/Harish-385",
      icon: <GithubIcon size={16} />,
      action: () => {
        window.open(personalInfo.github, "_blank");
        onClose();
      }
    },
    {
      id: "external-linkedin",
      title: "Open LinkedIn Profile",
      desc: "linkedin.com/in/harish385",
      icon: <LinkedinIcon size={16} color="#38bdf8" />,
      action: () => {
        window.open(personalInfo.linkedin, "_blank");
        onClose();
      }
    }
  ];

  const filtered = actions.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.desc.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 200,
        background: "rgba(56, 0, 12, 0.55)",
        backdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "5rem 1rem 2rem"
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          maxWidth: "600px",
          width: "100%",
          background: "rgba(250, 245, 232, 0.98)",
          border: "1.5px solid #7F011F",
          boxShadow: "0 25px 60px rgba(127, 1, 31, 0.3), 0 0 35px rgba(245, 235, 208, 0.4)",
          borderRadius: "14px",
          overflow: "hidden"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "1rem 1.25rem",
            borderBottom: "1px solid rgba(127, 1, 31, 0.15)",
            gap: "0.8rem",
            background: "rgba(245, 235, 208, 0.95)"
          }}
        >
          <Search size={18} color="#7F011F" />
          <input
            type="text"
            autoFocus
            placeholder="Type a command or jump to section..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#38000c",
              fontSize: "1rem",
              fontFamily: "var(--font-body)",
              fontWeight: 500
            }}
          />
          <div
            style={{
              fontSize: "0.72rem",
              fontFamily: "var(--font-mono)",
              background: "rgba(127, 1, 31, 0.08)",
              border: "1px solid rgba(127, 1, 31, 0.2)",
              padding: "0.2rem 0.5rem",
              borderRadius: "4px",
              color: "#7F011F",
              fontWeight: 600
            }}
          >
            ESC to close
          </div>
        </div>

        {/* Action List */}
        <div
          style={{
            maxHeight: "360px",
            overflowY: "auto",
            padding: "0.6rem"
          }}
        >
          {filtered.length === 0 ? (
            <div style={{ padding: "1.5rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.9rem" }}>
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <div
                key={item.id}
                onClick={item.action}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.75rem 1rem",
                  borderRadius: "8px",
                  background: idx === selectedIndex ? "rgba(127, 1, 31, 0.12)" : "transparent",
                  border: idx === selectedIndex ? "1px solid rgba(127, 1, 31, 0.35)" : "1px solid transparent",
                  cursor: "pointer",
                  transition: "all var(--transition-fast)"
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                  <div
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "6px",
                      background: "rgba(127, 1, 31, 0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#38000c" }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "#8b3c4e" }}>
                      {item.desc}
                    </div>
                  </div>
                </div>

                <ArrowRight size={14} color="#7F011F" />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
