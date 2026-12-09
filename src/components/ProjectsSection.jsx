import React, { useRef, useState, useMemo } from "react";
import { motion } from "framer-motion";
import CardSwap, { Card } from "./CardSwap";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "../projects";
import ProjectDetailModal from "./ProjectDetailModal";

const CATEGORIES = ["All Projects", "AI / ML", "Web App", "Data", "Blockchain"];

export default function ProjectsSection() {
  const cardSwapRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const [selectedProject, setSelectedProject] = useState(null);

  const displayedProjects = useMemo(() => {
    if (activeCategory === "All Projects") return featuredProjects;
    const matching = featuredProjects.filter((p) =>
      p.categories ? p.categories.includes(activeCategory) : p.category === activeCategory
    );
    const nonMatching = featuredProjects.filter(
      (p) => !(p.categories ? p.categories.includes(activeCategory) : p.category === activeCategory)
    );
    return [...matching, ...nonMatching];
  }, [activeCategory]);

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    const idx = featuredProjects.findIndex((p) =>
      p.categories ? p.categories.includes(cat) : p.category === cat
    );
    if (idx !== -1 && cardSwapRef.current) {
      cardSwapRef.current.next();
    }
  };

  return (
    <section
      id="projects"
      style={{
        paddingTop: "7rem",
        paddingBottom: "7rem",
        position: "relative",
        background: "#08090B",
        overflow: "hidden"
      }}
    >
      <style>{`
        #projects {
          --proj-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
        }

        .case-study-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 22px;
          border-radius: 9999px;
          background: #FFC900;
          color: #08090B;
          font-family: var(--font-display);
          font-size: 0.85rem;
          font-weight: 800;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 18px rgba(255, 201, 0, 0.35);
          transition: transform 160ms var(--proj-ease-out),
                      box-shadow 180ms var(--proj-ease-out),
                      background-color 160ms var(--proj-ease-out);
        }

        .cat-pill {
          padding: 8px 18px;
          border-radius: 9999px;
          font-family: var(--font-display);
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
          transition: transform 160ms var(--proj-ease-out),
                      border-color 180ms var(--proj-ease-out),
                      color 180ms var(--proj-ease-out),
                      background-color 180ms var(--proj-ease-out);
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #0C0E14;
          color: #F5F3EF;
          text-decoration: none;
        }
        .cat-pill.active {
          background: #FFC900;
          border-color: #FFC900;
          color: #08090B;
          font-weight: 800;
          box-shadow: 0 4px 15px rgba(255, 201, 0, 0.3);
        }

        .view-all-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-family: var(--font-display);
          font-size: 0.88rem;
          font-weight: 700;
          color: #F5F3EF;
          text-decoration: none;
          transition: color 180ms var(--proj-ease-out), transform 160ms var(--proj-ease-out);
          cursor: pointer;
        }
        .view-all-circle {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 180ms var(--proj-ease-out),
                      background-color 180ms var(--proj-ease-out),
                      transform 180ms var(--proj-ease-out);
        }

        .case-study-btn:active,
        .cat-pill:active,
        .view-all-link:active {
          transform: scale(0.97);
        }
        .case-study-btn:focus-visible,
        .cat-pill:focus-visible,
        .view-all-link:focus-visible {
          outline: 2px solid #FFC900;
          outline-offset: 3px;
        }

        @media (hover: hover) and (pointer: fine) {
          .case-study-btn:hover {
            transform: translateY(-2px) scale(1.03);
            box-shadow: 0 8px 25px rgba(255, 201, 0, 0.5);
            background: #ffd83d;
          }
          .cat-pill:not(.active):hover {
            border-color: rgba(255, 201, 0, 0.4);
            color: #FFC900;
          }
          .view-all-link:hover {
            color: #FFC900;
          }
          .view-all-link:hover .view-all-circle {
            border-color: #FFC900;
            background: rgba(255, 201, 0, 0.15);
            transform: scale(1.08);
          }
        }

        .projects-grid-layout {
          padding-left: 3.5rem;
        }

        @media (max-width: 1024px) {
          .projects-grid-layout {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
            padding-left: 0 !important;
          }
          .projects-swap-container {
            min-height: 480px !important;
          }
        }

        @keyframes projDialSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .proj-dial-spin {
          transform-box: fill-box;
          transform-origin: center;
          animation: projDialSpin 60s linear infinite;
        }
        .proj-dial-spin-rev {
          transform-box: fill-box;
          transform-origin: center;
          animation: projDialSpin 45s linear infinite reverse;
        }
        @media (prefers-reduced-motion: reduce) {
          .proj-dial-spin,
          .proj-dial-spin-rev {
            animation: none !important;
          }
        }
      `}</style>

      {/* Architectural Intersecting Gauge & Segmented Gold Ring at bottom-left */}
      <svg
        aria-hidden="true"
        viewBox="0 0 340 380"
        fill="none"
        style={{
          position: "absolute",
          left: "-25px",
          bottom: "-35px",
          width: "310px",
          height: "350px",
          pointerEvents: "none",
          zIndex: 1
        }}
      >
        <g className="proj-dial-spin">
          <circle cx="78" cy="142" r="108" stroke="rgba(245, 243, 239, 0.24)" strokeWidth="1.1" />
          <circle cx="78" cy="142" r="82" stroke="rgba(245, 243, 239, 0.18)" strokeWidth="1" />
          {Array.from({ length: 28 }).map((_, i) => {
            const angle = (i * 360) / 28;
            const rad = (angle * Math.PI) / 180;
            const r1 = i % 3 === 0 ? 82 : 91;
            const r2 = 108;
            const x1 = 78 + r1 * Math.cos(rad);
            const y1 = 142 + r1 * Math.sin(rad);
            const x2 = 78 + r2 * Math.cos(rad);
            const y2 = 142 + r2 * Math.sin(rad);
            return (
              <line
                key={i}
                x1={x1.toFixed(1)}
                y1={y1.toFixed(1)}
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
                stroke={i % 3 === 0 ? "rgba(245, 243, 239, 0.34)" : "rgba(245, 243, 239, 0.16)"}
                strokeWidth={i % 3 === 0 ? "1.2" : "0.9"}
              />
            );
          })}
        </g>

        <g className="proj-dial-spin-rev">
          <circle
            cx="106"
            cy="262"
            r="110"
            stroke="#FFC900"
            strokeWidth="12"
            strokeDasharray="6 14"
            opacity="0.92"
          />
        </g>
      </svg>

      <div className="container" style={{ position: "relative", zIndex: 2, maxWidth: "1340px", margin: "0 auto", padding: "0 2rem" }}>
        <div
          className="projects-grid-layout"
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(340px, 460px) 1fr",
            gap: "3.5rem",
            alignItems: "center"
          }}
        >
          {/* ──────── LEFT COLUMN: Headlines, Stats, Filters, Link ──────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}
            style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
          >
            {/* / PROJECTS ── */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  color: "rgba(245, 243, 239, 0.65)",
                  textTransform: "uppercase"
                }}
              >
                / PROJECTS
              </span>
              <span
                style={{
                  width: "36px",
                  height: "1.5px",
                  background: "#FFC900",
                  display: "inline-block"
                }}
              />
            </div>

            {/* Selected Case Studies. */}
            <div>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.8rem, 4.6vw, 4.1rem)",
                  fontWeight: 900,
                  lineHeight: 0.98,
                  letterSpacing: "-0.04em",
                  color: "#F5F3EF"
                }}
              >
                Selected
                <br />
                <span style={{ color: "#FFC900" }}>Case Studies.</span>
              </h2>

              <p
                style={{
                  marginTop: "1.4rem",
                  marginBottom: 0,
                  fontSize: "1.02rem",
                  lineHeight: 1.65,
                  color: "rgba(245, 243, 239, 0.72)",
                  maxWidth: "400px"
                }}
              >
                A collection of real-world projects that combine AI, data, and full-stack development to solve meaningful problems.
              </p>
            </div>

            {/* 3-Column Metrics Row: 04+ | 02+ | 06+ */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.8rem",
                paddingTop: "0.5rem",
                paddingBottom: "0.5rem"
              }}
            >
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.9rem", fontWeight: 900, color: "#F5F3EF", lineHeight: 1 }}>
                  04<span style={{ color: "#FFC900" }}>+</span>
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "rgba(245, 243, 239, 0.6)", marginTop: "4px", letterSpacing: "0.04em" }}>
                  Major Projects
                </div>
              </div>

              <div style={{ width: "1px", height: "36px", background: "rgba(245, 243, 239, 0.15)" }} />

              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.9rem", fontWeight: 900, color: "#F5F3EF", lineHeight: 1 }}>
                  02<span style={{ color: "#FFC900" }}>+</span>
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "rgba(245, 243, 239, 0.6)", marginTop: "4px", letterSpacing: "0.04em" }}>
                  Internships
                </div>
              </div>

              <div style={{ width: "1px", height: "36px", background: "rgba(245, 243, 239, 0.15)" }} />

              <div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.9rem", fontWeight: 900, color: "#F5F3EF", lineHeight: 1 }}>
                  06<span style={{ color: "#FFC900" }}>+</span>
                </div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", color: "rgba(245, 243, 239, 0.6)", marginTop: "4px", letterSpacing: "0.04em" }}>
                  Certifications
                </div>
              </div>
            </div>

            {/* Filter Pills Row */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`cat-pill ${activeCategory === cat ? "active" : ""}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Bottom Link: ↗ View All Projects ── */}
            <div style={{ paddingTop: "0.5rem" }}>
              <a
                href="https://github.com/Harish-385"
                target="_blank"
                rel="noreferrer"
                className="view-all-link"
              >
                <div className="view-all-circle">
                  <ArrowUpRight size={16} strokeWidth={2.4} />
                </div>
                <span>View All Projects</span>
                <span
                  style={{
                    width: "44px",
                    height: "1.5px",
                    background: "#FFC900",
                    display: "inline-block",
                    marginLeft: "4px"
                  }}
                />
              </a>
            </div>
          </motion.div>

          {/* ──────── RIGHT COLUMN: Stacked Card Deck (Flat Solid Cards) ──────── */}
          <motion.div
            className="projects-swap-container"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.52, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            style={{
              minHeight: "560px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative"
            }}
          >
            <CardSwap
              ref={cardSwapRef}
              width={640}
              height={390}
              cardDistance={48}
              verticalDistance={58}
              depth={75}
              skewAmount={3}
              visibleCards={4}
              cardRadius={24}
              delay={4800}
              speed={1}
              bounce={0.35}
              parallax={0.35}
              hoverSpread={0.1}
              dim={0.45}
              autoplay={true}
              theme="dark"
              onCardClick={(idx) => {
                if (displayedProjects[idx]) {
                  setSelectedProject(displayedProjects[idx]);
                }
              }}
            >
              {displayedProjects.map((p, idx) => (
                <Card key={p.id}>
                  <div
                    onClick={() => setSelectedProject(p)}
                    style={{
                      height: "100%",
                      width: "100%",
                      padding: "1.75rem 2rem",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      background: "#0C0E14",
                      borderRadius: "24px",
                      border: idx === 0 ? "1.5px solid rgba(255, 201, 0, 0.85)" : "1px solid rgba(255, 255, 255, 0.12)",
                      boxShadow: idx === 0
                        ? "0 25px 60px -15px rgba(0, 0, 0, 0.9)"
                        : "0 20px 45px -10px rgba(0, 0, 0, 0.8)",
                      position: "relative",
                      overflow: "hidden",
                      cursor: "pointer",
                      userSelect: "none"
                    }}
                  >
                    {/* Faint Background Watermark (e.g. L2L, CER, RIT, MILL) */}
                    <div
                      style={{
                        position: "absolute",
                        right: "34%",
                        top: "14%",
                        fontFamily: "var(--font-display)",
                        fontSize: "6.5rem",
                        fontWeight: 900,
                        color: "rgba(245, 243, 239, 0.04)",
                        letterSpacing: "0.06em",
                        pointerEvents: "none",
                        lineHeight: 1,
                        userSelect: "none"
                      }}
                    >
                      {p.watermark}
                    </div>

                    {/* TOP BAR */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        zIndex: 3
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            letterSpacing: "0.12em",
                            color: "rgba(245, 243, 239, 0.7)",
                            textTransform: "uppercase"
                          }}
                        >
                          {p.categoryHeader || `${p.num} / PROJECT`}
                        </span>
                        <span
                          style={{
                            width: "24px",
                            height: "2px",
                            background: "#FFC900",
                            borderRadius: "1px",
                            display: "inline-block"
                          }}
                        />
                      </div>

                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.75rem",
                          fontWeight: 900,
                          color: "#FFC900",
                          letterSpacing: "-0.03em"
                        }}
                      >
                        {p.num}
                      </span>
                    </div>

                    {/* MIDDLE ROW */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1.2fr 0.95fr",
                        gap: "1.4rem",
                        alignItems: "center",
                        zIndex: 3,
                        flex: 1,
                        marginTop: "0.3rem"
                      }}
                    >
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <h3
                          style={{
                            margin: 0,
                            fontFamily: "var(--font-display)",
                            fontSize: "1.85rem",
                            fontWeight: 900,
                            color: "#F5F3EF",
                            letterSpacing: "-0.02em",
                            lineHeight: 1.15
                          }}
                        >
                          {p.title}
                        </h3>

                        <p
                          style={{
                            margin: 0,
                            fontFamily: "var(--font-body)",
                            fontSize: "0.82rem",
                            fontWeight: 600,
                            color: "rgba(255, 201, 0, 0.92)",
                            lineHeight: 1.35
                          }}
                        >
                          {p.role}
                        </p>

                        <p
                          style={{
                            margin: "2px 0 0 0",
                            fontFamily: "var(--font-body)",
                            fontSize: "0.8rem",
                            color: "rgba(245, 243, 239, 0.68)",
                            lineHeight: 1.48,
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden"
                          }}
                        >
                          {p.desc}
                        </p>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "0.35rem" }}>
                          {p.tags.slice(0, 4).map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              style={{
                                padding: "3px 9px",
                                borderRadius: "16px",
                                background: "#141720",
                                border: "1px solid rgba(255, 255, 255, 0.1)",
                                fontSize: "0.68rem",
                                fontFamily: "var(--font-mono)",
                                color: "rgba(245, 243, 239, 0.85)"
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        style={{
                          position: "relative",
                          height: "175px",
                          borderRadius: "14px",
                          overflow: "hidden",
                          border: "1px solid rgba(255, 255, 255, 0.12)",
                          background: "#050608",
                          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.6)"
                        }}
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover"
                          }}
                        />
                      </div>
                    </div>

                    {/* BOTTOM ROW */}
                    <div style={{ zIndex: 3, marginTop: "0.5rem" }}>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(p);
                        }}
                        className="case-study-btn"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight size={15} strokeWidth={2.8} />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </motion.div>
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
