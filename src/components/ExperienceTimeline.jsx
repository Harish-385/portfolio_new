import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Activity, Terminal, ArrowUpRight, Zap } from "lucide-react";

const INTERNSHIPS = [
  {
    id: "01",
    badge: "INDUSTRIAL ML",
    icon: Cpu,
    company: "RAMCO CEMENTS",
    role: "Machine Learning Intern",
    project: "Industrial Mill Residue Prediction System",
    statValue: "~91%",
    statLabel: "Validation Accuracy",
    statSub: "10,000+ sensor records · ~30% less manual monitoring",
    bullets: [
      "Engineered an end-to-end XGBoost machine learning pipeline to forecast industrial mill residue levels with ~91% validation accuracy.",
      "Processed 10,000+ historical sensor records and built robust data pipelines.",
      "Implemented real-time residue deviation detection, reducing manual monitoring by ~30%.",
      "Generated data-driven control suggestions to minimize downtime."
    ],
    tags: ["Python", "XGBoost", "Scikit-Learn", "Predictive Analytics", "Sensor Data", "Time Series"]
  },
  {
    id: "02",
    badge: "DATA SCIENCE & BI",
    icon: Activity,
    company: "ELEWAYTE",
    role: "Data Science Intern",
    project: "Data Analytics & Predictive BI Modeling",
    statValue: "EDA + BI",
    statLabel: "End-to-End Pipeline",
    statSub: "Power BI KPI dashboards · Feature engineering",
    bullets: [
      "Performed EDA, cleaning & feature engineering for ML workflows.",
      "Built interactive Power BI dashboards and KPI reports.",
      "Evaluated ML models and identified key predictive variables.",
      "Extracted actionable insights using Pandas and NumPy."
    ],
    tags: ["Python", "Data Science", "Power BI", "EDA", "Data Transformation", "Pandas", "NumPy"]
  },
  {
    id: "03",
    badge: "BACKEND DEV",
    icon: Terminal,
    company: "INTERNPE",
    role: "Python Development Intern",
    project: "Modular Backend Application Development",
    statValue: "OOP",
    statLabel: "Modular Architecture",
    statSub: "Algorithmic automation · Testable Python modules",
    bullets: [
      "Developed modular Python applications with strong OOP fundamentals.",
      "Translated requirements into testable, clean and maintainable code.",
      "Engineered algorithmic solutions and automated scripts for data operations.",
      "Enhanced debugging, file handling and error management."
    ],
    tags: ["Python", "OOP", "Data Structures", "REST Logic", "Debugging", "File Handling", "Automation"]
  }
];

export default function ExperienceTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = INTERNSHIPS[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section id="experience" className="exp-section">
      <style>{`
        .exp-section {
          --exp-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
          background: #08090B;
          color: #F5F3EF;
          padding: clamp(4rem, 5.5vw, 5.25rem) 1.5rem 6rem;
          position: relative;
          overflow: hidden;
        }

        .exp-container {
          max-width: 1240px;
          margin: 0 auto;
          width: 100%;
          position: relative;
          z-index: 2;
        }

        /* ── Gen-Z Kinetic Ticker Strip ── */
        .exp-ticker-wrap {
          overflow: hidden;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.55rem 0;
          margin-bottom: 2rem;
          mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
        }

        .exp-ticker-track {
          display: flex;
          align-items: center;
          gap: 2.25rem;
          width: max-content;
          animation: expTicker 28s linear infinite;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(245, 243, 239, 0.58);
        }

        .exp-ticker-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #FFC900;
          display: inline-block;
          flex-shrink: 0;
        }

        @keyframes expTicker {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .exp-ticker-track {
            animation: none;
          }
        }

        /* ── Editorial Header ── */
        .exp-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .exp-title-main {
          margin: 0;
          font-family: 'Outfit', sans-serif;
          font-size: clamp(2.15rem, 4.3vw, 3.2rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          line-height: 1.02;
          color: #F5F3EF;
        }

        .exp-title-accent {
          color: #FFC900;
          font-style: italic;
          font-weight: 800;
        }

        .exp-subtitle {
          margin: 0;
          max-width: 42ch;
          font-family: 'Outfit', sans-serif;
          font-size: 0.94rem;
          line-height: 1.6;
          color: rgba(245, 243, 239, 0.7);
        }

        /* ── Asymmetric Bento Grid ── */
        .exp-bento {
          display: grid;
          grid-template-columns: minmax(290px, 360px) 1fr;
          gap: 1.5rem;
          align-items: stretch;
        }

        /* Left Column: Selector Rail + Live Impact Telemetry Bento */
        .exp-left-col {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          justify-content: space-between;
        }

        .exp-rail {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .exp-rail-btn {
          position: relative;
          width: 100%;
          text-align: left;
          padding: 1rem 1.15rem;
          border-radius: 14px;
          background: rgba(13, 15, 20, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #F5F3EF;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.85rem;
          overflow: hidden;
          transition: transform 160ms var(--exp-ease-out),
                      border-color 180ms var(--exp-ease-out),
                      background-color 180ms var(--exp-ease-out);
        }

        .exp-rail-btn:active {
          transform: scale(0.985);
        }

        .exp-rail-btn:focus-visible {
          outline: 2px solid #FFC900;
          outline-offset: 2px;
        }

        .exp-rail-btn.active {
          border-color: rgba(255, 201, 0, 0.55);
          background: #11141C;
        }

        @media (hover: hover) and (pointer: fine) {
          .exp-rail-btn:not(.active):hover {
            border-color: rgba(255, 201, 0, 0.3);
            background: rgba(18, 21, 29, 0.9);
            transform: translateX(3px);
          }
        }

        .exp-rail-active-bar {
          position: absolute;
          left: 0;
          top: 12%;
          bottom: 12%;
          width: 3px;
          border-radius: 0 4px 4px 0;
          background: #FFC900;
        }

        .exp-rail-left {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          min-width: 0;
          position: relative;
          z-index: 1;
        }

        .exp-rail-num {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          font-weight: 800;
          color: rgba(245, 243, 239, 0.45);
          flex-shrink: 0;
        }

        .exp-rail-btn.active .exp-rail-num {
          color: #FFC900;
        }

        .exp-rail-company {
          font-family: 'Outfit', sans-serif;
          font-size: 1rem;
          font-weight: 800;
          letter-spacing: -0.01em;
          color: #F5F3EF;
        }

        .exp-rail-role {
          font-family: 'Outfit', sans-serif;
          font-size: 0.8rem;
          color: rgba(245, 243, 239, 0.64);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .exp-rail-arrow {
          color: rgba(245, 243, 239, 0.32);
          flex-shrink: 0;
          transition: color 180ms var(--exp-ease-out), transform 180ms var(--exp-ease-out);
        }

        .exp-rail-btn.active .exp-rail-arrow {
          color: #FFC900;
          transform: translate(2px, -2px);
        }

        /* Bottom-Left Bento Impact Widget */
        .exp-stat-bento {
          background: linear-gradient(145deg, rgba(255, 201, 0, 0.1) 0%, rgba(12, 14, 20, 0.96) 62%);
          border: 1px solid rgba(255, 201, 0, 0.25);
          border-radius: 16px;
          padding: 1.25rem 1.35rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .exp-stat-kicker {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.66rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #FFC900;
        }

        .exp-stat-val {
          font-family: 'Outfit', sans-serif;
          font-size: 2.15rem;
          font-weight: 900;
          letter-spacing: -0.04em;
          line-height: 1.05;
          color: #F5F3EF;
          font-variant-numeric: tabular-nums;
        }

        .exp-stat-sub {
          font-family: 'Outfit', sans-serif;
          font-size: 0.8rem;
          color: rgba(245, 243, 239, 0.72);
          line-height: 1.45;
        }

        /* Right Stage: Editorial Spotlight Card */
        .exp-stage {
          position: relative;
          background: #0C0E14;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 18px;
          padding: 1.85rem 2.1rem;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6);
        }

        .exp-watermark-num {
          position: absolute;
          top: -10px;
          right: 18px;
          font-family: 'Outfit', sans-serif;
          font-size: 6.5rem;
          font-weight: 900;
          letter-spacing: -0.05em;
          line-height: 1;
          color: rgba(245, 243, 239, 0.04);
          pointer-events: none;
          user-select: none;
        }

        .exp-stage-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 1.15rem;
          position: relative;
          z-index: 1;
        }

        .exp-stage-brand {
          display: flex;
          align-items: center;
          gap: 0.9rem;
        }

        .exp-icon-box {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background: rgba(255, 201, 0, 0.14);
          border: 1px solid rgba(255, 201, 0, 0.4);
          color: #FFC900;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .exp-stage-company {
          margin: 0 0 0.15rem 0;
          font-family: 'Outfit', sans-serif;
          font-size: 1.45rem;
          font-weight: 900;
          letter-spacing: -0.02em;
          color: #F5F3EF;
        }

        .exp-stage-role {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(245, 243, 239, 0.68);
        }

        .exp-domain-pill {
          padding: 0.3rem 0.78rem;
          border-radius: 9999px;
          background: #FFC900;
          color: #08090B;
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.06em;
        }

        .exp-project-headline {
          margin: 0 0 1.15rem 0;
          font-family: 'Outfit', sans-serif;
          font-size: 1.12rem;
          font-weight: 700;
          font-style: italic;
          color: #FFC900;
          position: relative;
          z-index: 1;
        }

        /* 2x2 Micro-Cards for Highlights */
        .exp-highlights-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.75rem;
          margin-bottom: 1.35rem;
          position: relative;
          z-index: 1;
        }

        .exp-highlight-tile {
          background: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 12px;
          padding: 0.85rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .exp-tile-idx {
          font-family: var(--font-mono);
          font-size: 0.66rem;
          font-weight: 800;
          color: #FFC900;
          letter-spacing: 0.08em;
        }

        .exp-tile-text {
          margin: 0;
          font-family: 'Outfit', sans-serif;
          font-size: 0.85rem;
          line-height: 1.5;
          color: rgba(245, 243, 239, 0.84);
        }

        .exp-tags-footer {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          padding-top: 1.1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          position: relative;
          z-index: 1;
        }

        .exp-tech-tag {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.28rem 0.65rem;
          background: rgba(255, 255, 255, 0.035);
          border: 1px solid rgba(255, 255, 255, 0.11);
          border-radius: 9999px;
          color: rgba(245, 243, 239, 0.8);
        }

        @media (max-width: 960px) {
          .exp-bento {
            grid-template-columns: 1fr;
          }
          .exp-rail {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 720px) {
          .exp-rail {
            grid-template-columns: 1fr;
          }
          .exp-highlights-grid {
            grid-template-columns: 1fr;
          }
          .exp-stage {
            padding: 1.45rem 1.3rem;
          }
        }
      `}</style>

      <div className="exp-container">
        {/* Kinetic Editorial Ticker */}
        <div className="exp-ticker-wrap" aria-hidden="true">
          <div className="exp-ticker-track">
            <span>03 INDUSTRY INTERNSHIPS</span>
            <span className="exp-ticker-dot" />
            <span>INDUSTRIAL ML</span>
            <span className="exp-ticker-dot" />
            <span>~91% XGBOOST ACCURACY</span>
            <span className="exp-ticker-dot" />
            <span>10,000+ SENSOR RECORDS</span>
            <span className="exp-ticker-dot" />
            <span>POWER BI &amp; EDA</span>
            <span className="exp-ticker-dot" />
            <span>MODULAR PYTHON BACKENDS</span>
            <span className="exp-ticker-dot" />
            <span>03 INDUSTRY INTERNSHIPS</span>
            <span className="exp-ticker-dot" />
            <span>INDUSTRIAL ML</span>
            <span className="exp-ticker-dot" />
            <span>~91% XGBOOST ACCURACY</span>
            <span className="exp-ticker-dot" />
            <span>10,000+ SENSOR RECORDS</span>
            <span className="exp-ticker-dot" />
            <span>POWER BI &amp; EDA</span>
            <span className="exp-ticker-dot" />
            <span>MODULAR PYTHON BACKENDS</span>
          </div>
        </div>

        {/* Clean Editorial Header */}
        <div className="exp-header">
          <h2 className="exp-title-main">
            Internships &amp; <span className="exp-title-accent">Track Record.</span>
          </h2>
          <p className="exp-subtitle">
            Real-world engineering across industrial machine learning pipelines, predictive BI analytics, and modular Python systems.
          </p>
        </div>

        {/* Asymmetric Bento Stage */}
        <div className="exp-bento">
          {/* Left Column: Selector Rail + Live Bento Metric */}
          <div className="exp-left-col">
            <div className="exp-rail" role="tablist" aria-label="Internships">
              {INTERNSHIPS.map((item, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(index)}
                    className={`exp-rail-btn${isSelected ? " active" : ""}`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="expActiveBar"
                        className="exp-rail-active-bar"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                    <div className="exp-rail-left">
                      <span className="exp-rail-num">{item.id}</span>
                      <div style={{ minWidth: 0 }}>
                        <div className="exp-rail-company">{item.company}</div>
                        <div className="exp-rail-role">{item.role}</div>
                      </div>
                    </div>
                    <ArrowUpRight size={16} className="exp-rail-arrow" />
                  </button>
                );
              })}
            </div>

            {/* Live Selected Impact Bento */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`stat-${active.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="exp-stat-bento"
              >
                <div className="exp-stat-kicker">
                  <Zap size={12} />
                  <span>{active.statLabel}</span>
                </div>
                <div className="exp-stat-val">{active.statValue}</div>
                <div className="exp-stat-sub">{active.statSub}</div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Spotlight Stage */}
          <div className="exp-stage" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.99 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}
              >
                <div className="exp-watermark-num" aria-hidden="true">
                  {active.id}
                </div>

                <div>
                  <div className="exp-stage-head">
                    <div className="exp-stage-brand">
                      <div className="exp-icon-box">
                        <ActiveIcon size={21} />
                      </div>
                      <div>
                        <h3 className="exp-stage-company">{active.company}</h3>
                        <div className="exp-stage-role">{active.role}</div>
                      </div>
                    </div>
                    <span className="exp-domain-pill">{active.badge}</span>
                  </div>

                  <p className="exp-project-headline">{active.project}</p>

                  <div className="exp-highlights-grid">
                    {active.bullets.map((bullet, idx) => (
                      <div key={idx} className="exp-highlight-tile">
                        <span className="exp-tile-idx">0{idx + 1}</span>
                        <p className="exp-tile-text">{bullet}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="exp-tags-footer">
                  {active.tags.map((tag) => (
                    <span key={tag} className="exp-tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
