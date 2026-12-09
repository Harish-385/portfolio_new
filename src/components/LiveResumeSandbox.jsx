import React, { useState } from "react";
import { personalInfo } from "../data/portfolioData";
import { CheckCircle2, AlertCircle, Sparkles, Sliders, Terminal, Cpu, FileText } from "lucide-react";
import confetti from "canvas-confetti";

export default function LiveResumeSandbox() {
  const [jobDescription, setJobDescription] = useState(
    "Seeking a Junior AI Developer proficient in Python, FastAPI, RAG, LangChain, vector databases (pgvector/ChromaDB), and Machine Learning pipelines."
  );

  const presets = [
    {
      title: "Junior AI Developer",
      text: "We are hiring a Junior AI Developer with strong Python skills, experience with LLM APIs, LangChain, RAG pipelines, FastAPI, and vector databases like pgvector or ChromaDB."
    },
    {
      title: "Machine Learning Engineer",
      text: "Looking for an ML engineer skilled in supervised learning, XGBoost, feature engineering, exploratory data analysis, model evaluation, and Python predictive analytics."
    },
    {
      title: "Full-Stack AI Developer",
      text: "Need a full-stack engineer experienced in React, TypeScript, Django REST framework, PostgreSQL, WebSockets, and integrating AI models into web applications."
    }
  ];

  const coreSkills = [
    { name: "Python", weight: 15 },
    { name: "FastAPI", weight: 12 },
    { name: "Django", weight: 10 },
    { name: "RAG", weight: 15 },
    { name: "LangChain", weight: 12 },
    { name: "pgvector", weight: 10 },
    { name: "ChromaDB", weight: 10 },
    { name: "LLM", weight: 10 },
    { name: "Machine Learning", weight: 10 },
    { name: "XGBoost", weight: 10 },
    { name: "React", weight: 8 },
    { name: "PostgreSQL", weight: 8 },
    { name: "SQL", weight: 8 },
    { name: "Whisper", weight: 6 },
    { name: "Docker / Git", weight: 6 }
  ];

  // Calculate real-time match
  const lowerText = jobDescription.toLowerCase();
  const matched = coreSkills.filter((s) => lowerText.includes(s.name.toLowerCase()));
  const totalScore = Math.min(
    100,
    Math.round((matched.reduce((acc, curr) => acc + curr.weight, 0) / 75) * 100)
  );

  return (
    <section
      id="sandbox"
      style={{
        paddingTop: "5.5rem",
        paddingBottom: "5.5rem",
        position: "relative",
        zIndex: 1
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div className="section-badge section-badge-wine">
            <Sliders size={13} color="#F5EBD0" />
            <span>Interactive Recruitment Lab</span>
          </div>

          <h2
            style={{
              fontSize: "clamp(2rem, 3.8vw, 3.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              marginBottom: "0.8rem",
              color: "#F5EBD0"
            }}
          >
            Live ATS & <span className="text-gradient-sand">Skill Alignment Sandbox</span>
          </h2>
          <p style={{ maxWidth: "680px", color: "var(--text-secondary)" }}>
            Paste your company's Job Description or choose a role preset to evaluate Harish's skill match percentage in
            real time.
          </p>
        </div>

        {/* 2-Column Sandbox Layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "2rem"
          }}
        >
          {/* Left: Input & Role Presets */}
          <div
            className="glass-panel"
            style={{
              padding: "1.8rem",
              background: "rgba(40, 5, 12, 0.8)",
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-light)" }}>
                Paste Job Description
              </span>

              {/* Quick Presets */}
              <div style={{ display: "flex", gap: "0.4rem" }}>
                {presets.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => setJobDescription(p.text)}
                    style={{
                      fontSize: "0.72rem",
                      fontFamily: "var(--font-mono)",
                      padding: "0.25rem 0.6rem",
                      borderRadius: "6px",
                      background: "rgba(245, 235, 208, 0.08)",
                      border: "1px solid rgba(245, 235, 208, 0.15)",
                      color: "#F5EBD0",
                      cursor: "pointer"
                    }}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={6}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste requirements, required technologies, or qualifications..."
              style={{
                width: "100%",
                background: "rgba(20, 2, 5, 0.85)",
                border: "1px solid rgba(245, 235, 208, 0.12)",
                borderRadius: "10px",
                padding: "1rem",
                color: "#F5EBD0",
                fontSize: "0.9rem",
                lineHeight: 1.5,
                outline: "none",
                resize: "vertical"
              }}
            />

            <div
              style={{
                fontSize: "0.78rem",
                color: "var(--text-muted)",
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <span>Algorithmic ATS evaluation active</span>
              <span style={{ color: "#F5EBD0" }}>Real-time parsing</span>
            </div>
          </div>

          {/* Right: Dynamic Match Analysis */}
          <div
            className="glass-panel"
            style={{
              padding: "1.8rem",
              background: "rgba(35, 4, 10, 0.9)",
              border: "1px solid rgba(245, 235, 208, 0.2)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <div>
              {/* Score Indicator */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "1.2rem",
                  borderBottom: "1px solid rgba(245, 235, 208, 0.1)",
                  paddingBottom: "1rem"
                }}
              >
                <div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", textTransform: "uppercase" }}>
                    ATS Alignment Score
                  </div>
                  <div
                    style={{
                      fontSize: "2.8rem",
                      fontWeight: 800,
                      fontFamily: "var(--font-display)",
                      letterSpacing: "-0.03em"
                    }}
                    className={totalScore >= 70 ? "text-gradient-sand" : "text-gradient-wine"}
                  >
                    {totalScore}%
                  </div>
                </div>

                <div
                  style={{
                    padding: "0.4rem 0.9rem",
                    borderRadius: "9999px",
                    background:
                      totalScore >= 70
                        ? "rgba(245, 235, 208, 0.15)"
                        : "rgba(127, 1, 31, 0.4)",
                    color: "#F5EBD0",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    border: "1px solid rgba(245, 235, 208, 0.3)"
                  }}
                >
                  {totalScore >= 80
                    ? "★ Prime Match"
                    : totalScore >= 50
                    ? "✓ Strong Alignment"
                    : "Partial Coverage"}
                </div>
              </div>

              {/* Matched Keywords */}
              <div style={{ marginBottom: "1.2rem" }}>
                <span style={{ fontSize: "0.82rem", color: "var(--text-muted)", display: "block", marginBottom: "0.6rem" }}>
                  DETECTED SKILL MATCHES ({matched.length}):
                </span>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                  {matched.length === 0 ? (
                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                      Type keywords like "Python", "FastAPI", "RAG", "pgvector", or "XGBoost"...
                    </span>
                  ) : (
                    matched.map((m, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: "0.78rem",
                          fontFamily: "var(--font-mono)",
                          padding: "0.25rem 0.65rem",
                          borderRadius: "6px",
                          background: "rgba(245, 235, 208, 0.12)",
                          color: "#F5EBD0",
                          border: "1px solid rgba(245, 235, 208, 0.25)",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.3rem"
                        }}
                      >
                        <CheckCircle2 size={12} color="#F5EBD0" />
                        <span>{m.name}</span>
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Callout */}
            <div
              style={{
                background: "rgba(4, 7, 17, 0.6)",
                borderRadius: "8px",
                padding: "0.85rem 1rem",
                border: "1px solid rgba(255, 255, 255, 0.05)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div style={{ fontSize: "0.82rem", color: "var(--text-light)" }}>
                Ready to review full verified credentials?
              </div>
              <a
                href="#contact"
                className="btn-primary"
                style={{ fontSize: "0.78rem", padding: "0.4rem 0.9rem" }}
              >
                Connect with Harish
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
