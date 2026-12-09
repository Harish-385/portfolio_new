import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import ReflectiveCard from "./ReflectiveCard";
import reflectiveImg from "../assets/reflective.jpeg";
import { personalInfo } from "../data/portfolioData";
import { ArrowRight, FileText, Sparkles, Cpu, Layers, Database, ShieldCheck } from "lucide-react";

export default function AboutSection({ onOpenResume }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.95", "start 0.22"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.6
  });

  // GPU-composited 3D scroll-expand transforms (settle cleanly to 1 / 0deg when in view)
  const stageScale = useTransform(smoothProgress, [0, 1], prefersReduced ? [1, 1] : [0.91, 1]);
  const stageOpacity = useTransform(smoothProgress, [0, 0.35, 1], prefersReduced ? [1, 1, 1] : [0.35, 0.85, 1]);
  const cardRotateX = useTransform(smoothProgress, [0, 1], prefersReduced ? [0, 0] : [9, 0]);
  const cardRotateY = useTransform(smoothProgress, [0, 1], prefersReduced ? [0, 0] : [-10, 0]);
  const cardY = useTransform(smoothProgress, [0, 1], prefersReduced ? [0, 0] : [42, 0]);
  const contentRotateX = useTransform(smoothProgress, [0, 1], prefersReduced ? [0, 0] : [7, 0]);
  const contentY = useTransform(smoothProgress, [0, 1], prefersReduced ? [0, 0] : [36, 0]);

  const pillars = [
    {
      icon: <Cpu size={19} color="#FFC900" />,
      title: "Production LLM & Agentic RAG",
      desc: "Specialized in LangChain & LangGraph architectures, chunking, dense vector retrieval (pgvector, ChromaDB), and Groq Llama-3.3-70B sub-second streaming inference."
    },
    {
      icon: <Layers size={19} color="#FFC900" />,
      title: "Industrial Predictive Systems",
      desc: "Trained XGBoost models over 10,000+ sensor records at Ramco Cements achieving ~91% accuracy, integrated with closed-loop fuzzy logic control."
    },
    {
      icon: <Database size={19} color="#FFC900" />,
      title: "High-Throughput Backends",
      desc: "Engineered scalable REST & WebSocket APIs using FastAPI and Django REST Framework, PostgreSQL, Celery task workers, and real-time telemetry."
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{
        position: "relative",
        padding: "4.75rem 0",
        background: "#08090B",
        overflow: "hidden"
      }}
    >
      <style>{`
        #about {
          --about-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
        }

        .about-scroll-stage {
          perspective: 1200px;
          transform-style: preserve-3d;
        }

        .about-pillar-card {
          display: flex;
          align-items: flex-start;
          gap: 0.95rem;
          padding: 0.85rem 1.05rem;
          border-radius: 14px;
          background: rgba(18, 20, 26, 0.72);
          border: 1px solid rgba(255, 201, 0, 0.12);
          transition: border-color 180ms var(--about-ease-out), transform 180ms var(--about-ease-out);
        }

        .about-cta-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.45rem;
          border-radius: 9999px;
          background: #FFC900;
          color: #08090B;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 0.92rem;
          border: none;
          cursor: pointer;
          transition: transform 160ms var(--about-ease-out), box-shadow 180ms var(--about-ease-out);
        }

        .about-cta-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.72rem 1.45rem;
          border-radius: 9999px;
          background: transparent;
          color: #F5F3EF;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.92rem;
          border: 1.5px solid rgba(245, 243, 239, 0.28);
          text-decoration: none;
          transition: border-color 180ms var(--about-ease-out), color 180ms var(--about-ease-out), background-color 180ms var(--about-ease-out), transform 160ms var(--about-ease-out);
        }

        .about-cta-primary:active,
        .about-cta-secondary:active {
          transform: scale(0.97);
        }

        .about-cta-primary:focus-visible,
        .about-cta-secondary:focus-visible {
          outline: 2px solid #FFC900;
          outline-offset: 3px;
        }

        @media (hover: hover) and (pointer: fine) {
          .about-pillar-card:hover {
            border-color: rgba(255, 201, 0, 0.42);
            transform: translateX(4px);
          }
          .about-cta-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(255, 201, 0, 0.4);
          }
          .about-cta-secondary:hover {
            border-color: #FFC900;
            color: #FFC900;
            background: rgba(255, 201, 0, 0.08);
            transform: translateY(-2px);
          }
        }

        .about-card-hint-touch { display: none; }
        .about-card-hint-pointer { display: inline; }

        @media (hover: none), (pointer: coarse) {
          .about-card-hint-touch { display: inline; }
          .about-card-hint-pointer { display: none; }
        }

        @media (max-width: 900px) {
          #about {
            padding: 4rem 0 5rem !important;
          }
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .about-card-scale-wrap {
            max-width: 100%;
            display: flex;
            justify-content: center;
          }
        }

        @media (max-width: 400px) {
          .about-card-scale-wrap {
            transform: scale(0.92);
            transform-origin: center top;
          }
        }
      `}</style>

      {/* Background ambient light */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "5%",
          width: "480px",
          height: "480px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255, 201, 0, 0.05) 0%, transparent 70%)",
          filter: "blur(70px)",
          pointerEvents: "none"
        }}
      />

      <div className="container about-scroll-stage" style={{ position: "relative", zIndex: 2 }}>
        <motion.div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(300px, 370px) 1fr",
            gap: "3.5rem",
            alignItems: "center",
            scale: stageScale,
            opacity: stageOpacity,
            willChange: "transform, opacity"
          }}
          className="about-grid"
        >
          {/* Left Column: Interactive 3D Reflective Metal Card */}
          <motion.div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              rotateX: cardRotateX,
              rotateY: cardRotateY,
              y: cardY,
              transformStyle: "preserve-3d",
              willChange: "transform"
            }}
          >
            <div className="about-card-scale-wrap">
              <ReflectiveCard
                name="Harish S"
                role="AI Engineer & Full-Stack Developer"
                badge="Verified Developer"
                status="Open to Relocate"
                statusColor="#FFC900"
                idLabel="Core Focus"
                idValue="LLMs • RAG • PyTorch"
                imageSrc={reflectiveImg}
                width={340}
                height={478}
                radius={24}
                theme="dark"
                tint="#FFC900"
                metalness={0.92}
                roughness={0.24}
                blurStrength={6}
                grayscale={0.7}
                shine={1.3}
                bevel={3.2}
                glare={0.65}
                tiltStrength={14}
              />
            </div>

            <div
              style={{
                marginTop: "0.95rem",
                display: "flex",
                alignItems: "center",
                gap: "0.45rem",
                fontSize: "0.76rem",
                color: "rgba(245, 243, 239, 0.65)",
                fontFamily: "var(--font-mono)",
                whiteSpace: "nowrap"
              }}
            >
              <Sparkles size={13} color="#FFC900" />
              <span className="about-card-hint-pointer">Interactive 3D Card • Hover to tilt</span>
              <span className="about-card-hint-touch">Interactive 3D Holographic Card</span>
            </div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
              rotateX: contentRotateX,
              y: contentY,
              transformStyle: "preserve-3d",
              willChange: "transform"
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.28rem 0.85rem",
                  borderRadius: "9999px",
                  background: "rgba(255, 201, 0, 0.12)",
                  border: "1px solid rgba(255, 201, 0, 0.3)",
                  color: "#FFC900",
                  fontSize: "0.76rem",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  marginBottom: "0.8rem"
                }}
              >
                <ShieldCheck size={14} />
                <span>ABOUT ME // SYSTEM ARCHITECT</span>
              </div>

              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.9rem, 3.5vw, 2.75rem)",
                  fontWeight: 800,
                  lineHeight: 1.14,
                  letterSpacing: "-0.03em",
                  color: "#F5F3EF",
                  margin: "0 0 0.75rem 0"
                }}
              >
                Architecting <span style={{ color: "#FFC900" }}>Intelligent Systems</span> That Deliver Practical Value.
              </h2>

              <p
                style={{
                  fontSize: "0.98rem",
                  lineHeight: 1.65,
                  color: "rgba(245, 243, 239, 0.75)",
                  margin: 0
                }}
              >
                I am a B.Tech Artificial Intelligence &amp; Data Science undergraduate (CGPA: 8.47) with 1.5+ years of
                hands-on experience engineering production-grade LLM applications, RAG pipelines, and industrial machine learning models.
                Based in Sattur, Tamil Nadu and 100% open to relocate.
              </p>
            </div>

            {/* Core Pillars */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.72rem" }}>
              {pillars.map((p, idx) => (
                <div key={idx} className="about-pillar-card">
                  <div
                    style={{
                      padding: "0.5rem",
                      borderRadius: "10px",
                      background: "rgba(255, 201, 0, 0.1)",
                      border: "1px solid rgba(255, 201, 0, 0.22)",
                      flexShrink: 0
                    }}
                  >
                    {p.icon}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: "0.95rem",
                        fontWeight: 700,
                        color: "#F5F3EF",
                        margin: "0 0 0.22rem 0"
                      }}
                    >
                      {p.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.84rem",
                        color: "rgba(245, 243, 239, 0.66)",
                        lineHeight: 1.5,
                        margin: 0
                      }}
                    >
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Metrics Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                gap: "0.75rem",
                marginTop: "0.15rem"
              }}
            >
              {personalInfo.metrics.map((m, i) => (
                <div
                  key={i}
                  style={{
                    padding: "0.8rem 0.95rem",
                    borderRadius: "12px",
                    background: "rgba(15, 17, 22, 0.85)",
                    border: "1px solid rgba(245, 243, 239, 0.1)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.2rem"
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.38rem",
                      fontWeight: 800,
                      color: "#FFC900",
                      lineHeight: 1
                    }}
                  >
                    {m.value}
                  </div>
                  <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#F5F3EF" }}>{m.label}</div>
                  <div style={{ fontSize: "0.71rem", color: "rgba(245, 243, 239, 0.64)" }}>{m.detail}</div>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <div style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap", marginTop: "0.25rem" }}>
              <button
                type="button"
                onClick={onOpenResume}
                className="about-cta-primary"
              >
                <FileText size={16} />
                <span>View Full Resume</span>
              </button>

              <a
                href="#projects"
                className="about-cta-secondary"
              >
                <span>Explore Projects</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
