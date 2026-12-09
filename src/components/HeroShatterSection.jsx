import React, { useState, useEffect, useRef } from "react";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import { HERO_PIECES } from "./heroPiecesData";

export default function HeroShatterSection({ onOpenResume, onOpenCopilot }) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isPastShatter, setIsPastShatter] = useState(false);

  // Smooth scroll listener with RAF throttling
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY || window.pageYOffset;
          const vh = window.innerHeight || 800;
          const shatterDistance = vh * 1.05;

          const raw = scrollY / shatterDistance;
          const clamped = Math.min(1, Math.max(0, raw));
          
          setProgress(clamped);
          setIsPastShatter(raw >= 1);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        background: "#08090B",
        minHeight: "100vh"
      }}
    >
      <style>{`
        /* ── 3D Glass Shatter Stage ── */
        .hero-shatter-stage {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: 20;
          overflow: hidden;
          perspective: 1200px;
          pointer-events: none;
        }

        .hero-shatter-stage.interactive {
          pointer-events: auto;
        }

        /* ── 3D Glass Slab Chunk ── */
        .hero-chunk-3d {
          position: absolute;
          inset: 0;
          width: 100vw;
          height: 100vh;
          will-change: transform;
          pointer-events: none;
          transform-style: preserve-3d;
          backface-visibility: hidden;
        }

        /* Front glass facet specular sheen */
        .glass-face-sheen {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 4;
          mix-blend-mode: overlay;
        }

        /* SVG layer for bevel thickness & crystalline rim reflections */
        .glass-thickness-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 8;
        }
      `}</style>

      {/* ─────────────────────────────────────────────────────────────
          STAGE 1: FIXED 3D GLASS SHATTER VIEWPORT
          Active while scrolling through the shatter runway (progress < 1)
      ────────────────────────────────────────────────────────────── */}
      {!isPastShatter && (
        <div className={`hero-shatter-stage ${progress === 0 ? "interactive" : ""}`}>
          
          {/* LAYER 0 (BEHIND): The About Section revealed through the gaps */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 3,
              width: "100%",
              height: "100%",
              overflow: "hidden",
              pointerEvents: "none"
            }}
          >
            <AboutSection onOpenResume={onOpenResume} />
          </div>

          {/* Deep ambient radiance behind the center opening */}
          {progress > 0.02 && (
            <div
              style={{
                position: "absolute",
                top: "48%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: `${320 + progress * 650}px`,
                height: `${320 + progress * 650}px`,
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(255, 201, 0, ${0.4 * (1 - progress)}) 0%, rgba(255, 201, 0, 0.08) 45%, transparent 70%)`,
                filter: "blur(50px)",
                pointerEvents: "none",
                zIndex: 5
              }}
            />
          )}

          {/* LAYER 1 (FRONT): The Hero Section broken into thick 3D glass slabs */}
          {progress === 0 ? (
            // Pristine, 100% interactive Hero section when sitting at top of page
            <div style={{ position: "relative", zIndex: 10 }}>
              <HeroSection onOpenResume={onOpenResume} onOpenCopilot={onOpenCopilot} />
            </div>
          ) : (
            // Solid 3D glass slabs with physical thickness, width, breadth & specular bevels
            <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>
              {HERO_PIECES.map((piece) => {
                // Progressive separation as you scroll
                const eased = Math.pow(progress, 1.25);

                // Natural radial vector away from center (50, 50)
                const dx = piece.cx - 50;
                const dy = piece.cy - 50;
                const dist = Math.hypot(dx, dy) || 1;
                const dirX = dx / dist;
                const dirY = dy / dist;

                // Move outward along its radial angle
                const tx = dirX * eased * (320 + dist * 3.8);
                const ty = dirY * eased * (240 + dist * 3.0);
                const tz = (piece.vz || 0) * eased * 0.9;

                // 3D tumble around its OWN centroid
                const rx = (piece.rx || 0) * eased * 0.65;
                const ry = (piece.ry || 0) * eased * 0.65;
                const rz = (piece.rz || 0) * eased * 0.65;

                // Glass thickness in viewBox units. It grows as the plate tips
                // toward the camera, the way a real pane shows its edge in profile.
                const tip = Math.min(1, Math.abs(Math.sin((ry * Math.PI) / 180)) + Math.abs(Math.sin((rx * Math.PI) / 180)));
                const depth = (0.55 + tip * 2.4) * Math.min(1, progress * 3);
                const ox = Math.sin((ry * Math.PI) / 180) * depth;
                const oy = -Math.sin((rx * Math.PI) / 180) * depth;

                // Parse 3 vertices of this polygon
                const pts = piece.svgPoints
                  ? piece.svgPoints.split(" ").map(pt => pt.split(",").map(Number))
                  : [[0,0], [100,0], [50,100]];

                // Fade out cleanly at the very edge of screen
                const opacity = progress > 0.88
                  ? Math.max(0, 1 - (progress - 0.88) / 0.12)
                  : 1;

                const transformStr = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg)`;

                return (
                  <div
                    key={piece.id}
                    className="hero-chunk-3d"
                    style={{
                      transformOrigin: `${piece.cx}% ${piece.cy}%`,
                      transform: transformStr,
                      opacity: opacity.toFixed(2),
                      filter: progress > 0.03
                        ? "drop-shadow(0 26px 34px rgba(0, 0, 0, 0.85))"
                        : "none"
                    }}
                  >
                    {/* 1. The Front Solid Face of Hero Section */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100vw",
                        height: "100vh",
                        clipPath: piece.clip,
                        WebkitClipPath: piece.clip,
                        background: "#08090B",
                        overflow: "hidden"
                      }}
                    >
                      <HeroSection isStatic={true} onOpenResume={onOpenResume} onOpenCopilot={onOpenCopilot} />

                      {/* Glossy 3D glass facet reflection on front surface */}
                      <div
                        className="glass-face-sheen"
                        style={{
                          background: `linear-gradient(${piece.glintAngle + progress * 40}deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0.08) 18%, transparent 46%)`,
                          opacity: Math.min(1, progress * 4)
                        }}
                      />
                    </div>

                    {/* 2. SVG Glass Thickness (Extruded Side Walls & Crystalline Rim Glints) */}
                    <svg
                      className="glass-thickness-svg"
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        {/* Linear gradient for lit glass side wall bevels */}
                        <linearGradient id={`wallLit-${piece.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                          <stop offset="28%" stopColor="#C9F4FF" stopOpacity="0.55" />
                          <stop offset="62%" stopColor="#163040" stopOpacity="0.9" />
                          <stop offset="100%" stopColor="#05070A" stopOpacity="1" />
                        </linearGradient>

                        <linearGradient id={`wallShaded-${piece.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#9AD0E0" stopOpacity="0.45" />
                          <stop offset="40%" stopColor="#0C141C" stopOpacity="0.92" />
                          <stop offset="100%" stopColor="#05070A" stopOpacity="1" />
                        </linearGradient>
                      </defs>

                      {/* Extruded 3D Glass Side Walls (trapezoids connecting front edge to offset back edge) */}
                      {progress > 0.02 && pts.map((pA, idx) => {
                        const pB = pts[(idx + 1) % pts.length];
                        const wallPoints = `${pA[0]},${pA[1]} ${pB[0]},${pB[1]} ${pB[0] + ox},${pB[1] + oy} ${pA[0] + ox},${pA[1] + oy}`;
                        const isLit = idx % 2 === 0;

                        return (
                          <polygon
                            key={`wall-${idx}`}
                            points={wallPoints}
                            fill={isLit ? `url(#wallLit-${piece.id})` : `url(#wallShaded-${piece.id})`}
                            stroke="rgba(214, 244, 255, 0.55)"
                            strokeWidth="0.05"
                          />
                        );
                      })}

                      {/* Front Crystalline Rim Highlight along broken edge */}
                      <polygon
                        points={piece.svgPoints}
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.92)"
                        strokeWidth={0.16 + Math.min(progress, 0.4)}
                        strokeLinejoin="miter"
                      />
                      {/* Second, cooler rim just inside the break — reads as a bevel, not a glow */}
                      <polygon
                        points={piece.svgPoints}
                        fill="none"
                        stroke="rgba(150, 214, 235, 0.55)"
                        strokeWidth="0.34"
                        strokeLinejoin="miter"
                        opacity={Math.min(1, progress * 3)}
                      />
                    </svg>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          SCROLL SPACER: Creates the exact runway for the slow shatter
      ────────────────────────────────────────────────────────────── */}
      <div style={{ height: "105vh" }} />

      {/* ─────────────────────────────────────────────────────────────
          STAGE 2: REAL ABOUT SECTION IN NORMAL PAGE FLOW
          Once scroll reaches 100% of shatter distance, the user naturally
          scrolls through this full, interactive AboutSection with zero jump!
      ────────────────────────────────────────────────────────────── */}
      <div
        id="about-flow-container"
        style={{
          position: "relative",
          zIndex: 10,
          background: "#08090B",
          visibility: isPastShatter ? "visible" : "hidden"
        }}
      >
        <AboutSection onOpenResume={onOpenResume} />
      </div>
    </div>
  );
}
