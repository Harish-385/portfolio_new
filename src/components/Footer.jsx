import React, { useState, useEffect } from "react";
import { personalInfo } from "../data/portfolioData";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
        }) + " IST"
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        borderTop: "1.5px solid rgba(127, 1, 31, 0.2)",
        background: "rgba(245, 235, 208, 0.95)",
        padding: "3.5rem 0 2rem",
        position: "relative",
        zIndex: 1
      }}
    >
      <div className="container">
        {/* Top Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1.5rem",
            marginBottom: "2.5rem"
          }}
        >
          {/* Brand & Tagline */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
              <span
                style={{
                  width: "24px",
                  height: "24px",
                  borderRadius: "6px",
                  background: "#7F011F",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#F5EBD0",
                  fontSize: "0.8rem",
                  fontWeight: 800
                }}
              >
                ⚡
              </span>
              <span style={{ fontWeight: 800, fontSize: "1.2rem", color: "#7F011F" }}>HARISH S</span>
              <span style={{ color: "#540114", fontSize: "0.85rem", fontWeight: 700 }}>
                .AI
              </span>
            </div>
            <p style={{ color: "#631224", fontSize: "0.85rem", margin: 0, fontWeight: 500 }}>
              Junior AI Developer • LLMs, RAG & Industrial Machine Learning
            </p>
          </div>

          {/* Real-time Status Badge & Clock */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.2rem",
              flexWrap: "wrap"
            }}
          >
            <div
              className="glass-pill"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.4rem 0.9rem",
                fontSize: "0.8rem",
                color: "#7F011F",
                fontWeight: 600,
                border: "1px solid rgba(127, 1, 31, 0.22)"
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: "#7F011F",
                  boxShadow: "0 0 10px rgba(127, 1, 31, 0.5)"
                }}
              />
              <span>System Live • {timeStr}</span>
            </div>

            <button
              onClick={scrollToTop}
              title="Scroll to Top"
              className="glass-pill"
              style={{
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#7F011F",
                border: "1px solid rgba(127, 1, 31, 0.25)",
                cursor: "pointer"
              }}
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Bottom Attribution */}
        <div
          style={{
            borderTop: "1px solid rgba(127, 1, 31, 0.12)",
            paddingTop: "1.8rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
            fontSize: "0.8rem",
            color: "#631224"
          }}
        >
          <div>
            © {new Date().getFullYear()} Harish S. All Rights Reserved. Engineered with precision.
          </div>

          <div style={{ display: "flex", gap: "1.2rem" }}>
            <a href="https://github.com/Harish-385" target="_blank" rel="noreferrer" style={{ color: "#7F011F", fontWeight: 600 }}>
              GitHub
            </a>
            <a href="https://linkedin.com/in/harish385" target="_blank" rel="noreferrer" style={{ color: "#7F011F", fontWeight: 600 }}>
              LinkedIn
            </a>
            <a href="mailto:harish9123456@gmail.com" style={{ color: "#7F011F", fontWeight: 600 }}>
              Email
            </a>
            <a href={personalInfo.oldPortfolioUrl} target="_blank" rel="noreferrer" style={{ color: "#7F011F", fontWeight: 600 }}>
              Old Version
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
