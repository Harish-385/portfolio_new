import React, { useEffect, useRef } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import heroImg from "../assets/hero.png";

const VERTICAL_TAGS = ["AI", "WEB", "DATA", "PRODUCT"];

export default function HeroSection({ onOpenResume, onOpenCopilot, isStatic = false }) {
  const photoRef = useRef(null);

  /* subtle damped parallax on mouse move for hero photo (fine pointer & motion-safe only) */
  useEffect(() => {
    if (isStatic) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      if (photoRef.current) {
        photoRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }
      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const handleMove = (e) => {
      if (reducedMotion.matches) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 16;
      targetY = (e.clientY / window.innerHeight - 0.5) * 10;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const handleLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [isStatic]);

  return (
    <>
      <style>{`
        /* ──────────────────────────────────────────
           HERO V2  –  Midnight Black / Golden Yellow design
        ────────────────────────────────────────── */
        #hero-v2 {
          --hv2-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
          background: #08090B;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
          /* sits directly under the existing Navbar */
          padding-top: 0;
          z-index: 1;
        }

        /* ── Main body ── */
        #hero-v2 .hv2-body {
          flex: 1;
          display: flex;
          align-items: center;
          /* account for fixed Navbar height (60px) */
          padding: 5.5rem 5vw 2rem;
          gap: 2rem;
          max-width: 1320px;
          margin: 0 auto;
          width: 100%;
          position: relative;
        }

        /* ── Left column ── */
        #hero-v2 .hv2-left {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 0;
          z-index: 2;
        }

        #hero-v2 .hv2-headline {
          font-family: 'Outfit', sans-serif;
          font-size: clamp(2.8rem, 5.8vw, 5rem);
          font-weight: 900;
          line-height: 1.03;
          letter-spacing: -0.04em;
          color: #F5F3EF;
          margin: 0 0 0.05em 0;
          text-transform: uppercase;
        }

        #hero-v2 .hv2-headline-italic {
          font-family: 'Outfit', sans-serif;
          font-size: clamp(2.6rem, 5.4vw, 4.6rem);
          font-weight: 800;
          line-height: 1.1;
          letter-spacing: -0.03em;
          color: #FFC900;
          font-style: italic;
          margin: 0 0 1.6rem 0;
        }

        #hero-v2 .hv2-role-bar {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.9rem;
        }
        #hero-v2 .hv2-role-bar::before {
          content: '';
          display: block;
          width: 3px;
          height: 1.3em;
          background: #FFC900;
          border-radius: 2px;
          flex-shrink: 0;
        }
        #hero-v2 .hv2-role {
          font-size: 1.05rem;
          font-weight: 700;
          color: #F5F3EF;
          letter-spacing: -0.01em;
        }

        #hero-v2 .hv2-desc {
          font-size: 0.96rem;
          color: rgba(245, 243, 239, 0.68);
          line-height: 1.7;
          max-width: 38ch;
          margin-bottom: 2.5rem;
        }

        /* ── CTA buttons ── */
        #hero-v2 .hv2-ctas {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          align-items: center;
        }
        #hero-v2 .hv2-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.82rem 1.65rem;
          background: #FFC900;
          color: #08090B;
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 0.95rem;
          border-radius: 9999px;
          border: none;
          cursor: pointer;
          text-decoration: none;
          transition: transform 160ms var(--hv2-ease-out), box-shadow 180ms var(--hv2-ease-out);
          letter-spacing: -0.01em;
          white-space: nowrap;
        }
        #hero-v2 .hv2-btn-primary:active {
          transform: scale(0.97);
        }
        #hero-v2 .hv2-btn-primary:focus-visible,
        #hero-v2 .hv2-btn-secondary:focus-visible,
        #hero-v2 .hv2-social-link:focus-visible {
          outline: 2px solid #FFC900;
          outline-offset: 3px;
        }
        #hero-v2 .hv2-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.8rem 1.6rem;
          background: transparent;
          color: #F5F3EF;
          font-family: 'Outfit', sans-serif;
          font-weight: 700;
          font-size: 0.95rem;
          border-radius: 9999px;
          border: 1.5px solid rgba(245, 243, 239, 0.28);
          cursor: pointer;
          text-decoration: none;
          transition: border-color 180ms var(--hv2-ease-out), color 180ms var(--hv2-ease-out), background-color 180ms var(--hv2-ease-out), transform 160ms var(--hv2-ease-out);
          letter-spacing: -0.01em;
          white-space: nowrap;
        }
        #hero-v2 .hv2-btn-secondary:active {
          transform: scale(0.97);
        }
        @media (hover: hover) and (pointer: fine) {
          #hero-v2 .hv2-btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 32px rgba(255,201,0,0.45);
          }
          #hero-v2 .hv2-btn-secondary:hover {
            border-color: #FFC900;
            color: #FFC900;
            background: rgba(255, 201, 0, 0.08);
            transform: translateY(-2px);
          }
        }

        /* ── Right column ── */
        #hero-v2 .hv2-right {
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          flex-shrink: 0;
          width: clamp(300px, 40vw, 540px);
          height: clamp(340px, 50vw, 600px);
          z-index: 2;
        }

        /* Yellow circle — absolute, centered in right column */
        #hero-v2 .hv2-circle {
          position: absolute;
          width: 82%;
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          background: #FFC900;
          /* center it in the container */
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 1;
          /* push slightly up so image foot sits on/near bottom */
          margin-top: -6%;
        }

        /* Photo — stacks naturally above circle with soft bottom fade */
        #hero-v2 .hv2-photo {
          position: relative;
          z-index: 2;
          /* fill the height of the container, auto width */
          height: 100%;
          width: auto;
          max-width: 100%;
          object-fit: contain;
          object-position: center bottom;
          display: block;
          will-change: transform;
          -webkit-mask-image: linear-gradient(to bottom, #000 82%, transparent 100%);
          mask-image: linear-gradient(to bottom, #000 82%, transparent 100%);
        }

        /* ── Vertical tags ── */
        #hero-v2 .hv2-tags {
          position: absolute;
          right: -3rem;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.55rem;
          z-index: 3;
        }
        #hero-v2 .hv2-tag-divider {
          width: 30px;
          height: 2px;
          background: #FFC900;
          border-radius: 2px;
          margin-bottom: 0.2rem;
          align-self: flex-end;
        }
        #hero-v2 .hv2-tag {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.14em;
          color: rgba(245, 243, 239, 0.62);
          text-transform: uppercase;
          cursor: default;
          transition: color 180ms var(--hv2-ease-out);
        }
        #hero-v2 .hv2-tag:hover { color: #FFC900; }

        /* ── Bottom socials strip ── */
        #hero-v2 .hv2-bottom {
          padding: 1rem clamp(13.5rem, 18vw, 15.5rem) 1.8rem 5vw;
          max-width: 1320px;
          margin: 0 auto;
          width: 100%;
          display: flex;
          align-items: center;
          gap: 1.4rem;
          z-index: 2;
          position: relative;
        }
        #hero-v2 .hv2-social-link {
          display: flex;
          align-items: center;
          gap: 0.42rem;
          color: rgba(245, 243, 239, 0.68);
          text-decoration: none;
          font-size: 0.8rem;
          font-weight: 600;
          transition: color 180ms var(--hv2-ease-out);
        }
        #hero-v2 .hv2-social-link:hover { color: #FFC900; }
        #hero-v2 .hv2-sep {
          width: 1px;
          height: 14px;
          background: rgba(255,255,255,0.18);
        }
        #hero-v2 .hv2-avail {
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          font-weight: 600;
          color: rgba(245, 243, 239, 0.65);
          white-space: nowrap;
        }
        #hero-v2 .hv2-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 8px rgba(74,222,128,0.8);
          animation: hv2Pulse 2.2s ease-in-out infinite;
          will-change: transform, opacity;
        }
        @keyframes hv2Pulse {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50%      { transform: scale(1.28); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          #hero-v2 .hv2-dot {
            animation: none;
          }
        }

        /* ── Responsive ── */
        @media (max-width: 860px) {
          #hero-v2 .hv2-body {
            flex: 0 0 auto;
            flex-direction: column-reverse;
            padding: 5.25rem 1.4rem 1.25rem;
            align-items: center;
            gap: 1.25rem;
          }
          #hero-v2 .hv2-right {
            width: min(64vw, 275px);
            height: min(64vw, 275px);
          }
          #hero-v2 .hv2-tags { display: none; }
          #hero-v2 .hv2-left { align-items: flex-start; }
          #hero-v2 .hv2-desc { margin-bottom: 1.65rem; }
          #hero-v2 .hv2-bottom { padding: 0.5rem 1.4rem 5.75rem; flex-wrap: wrap; gap: 0.75rem 1.1rem; }
          #hero-v2 .hv2-avail { margin-left: 0; width: 100%; }
        }
      `}</style>

      <section id="hero-v2">
        {/* ── Main Content ── */}
        <div className="hv2-body">

          {/* ─── Left column ─── */}
          <div className="hv2-left">
            <h1 className="hv2-headline">
              Building<br />Intelligence,
            </h1>
            <div className="hv2-headline-italic">Creating Impact.</div>

            <div className="hv2-role-bar">
              <span className="hv2-role">AI Engineer &amp; Full-Stack Developer</span>
            </div>

            <p className="hv2-desc">
              Designing AI-powered systems and scalable products for real-world impact.
            </p>

            <div className="hv2-ctas">
              <a href="#projects" className="hv2-btn-primary">
                Explore Projects
                <ArrowRight size={16} />
              </a>
              <a href="#contact" className="hv2-btn-secondary">
                Contact Me
              </a>
            </div>
          </div>

          {/* ─── Right column — circle + photo ─── */}
          <div className="hv2-right">
            {/* Yellow background circle */}
            <div className="hv2-circle" />

            {/* Hero photo */}
            <img
              ref={photoRef}
              src={heroImg}
              alt="Harish S — AI Engineer & Full-Stack Developer"
              className="hv2-photo"
              loading="eager"
              draggable="false"
            />

            {/* Vertical tags on far right */}
            <div className="hv2-tags">
              <div className="hv2-tag-divider" />
              {VERTICAL_TAGS.map((tag) => (
                <span key={tag} className="hv2-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom socials strip ── */}
        <div className="hv2-bottom">
          <a
            href="https://github.com/Harish-385"
            target="_blank"
            rel="noreferrer"
            className="hv2-social-link"
          >
            <GithubIcon size={14} />
            GitHub
          </a>
          <div className="hv2-sep" />
          <a
            href="https://linkedin.com/in/harish385"
            target="_blank"
            rel="noreferrer"
            className="hv2-social-link"
          >
            <LinkedinIcon size={14} />
            LinkedIn
          </a>
          <div className="hv2-sep" />
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-email-composer"))}
            className="hv2-social-link"
            style={{ background: "none", border: "none", padding: 0, cursor: "pointer", fontFamily: "inherit" }}
          >
            <Mail size={14} />
            Email
          </button>
          <div className="hv2-avail">
            <div className="hv2-dot" />
            Open to roles · Relocate: Yes
          </div>
        </div>
      </section>
    </>
  );
}
