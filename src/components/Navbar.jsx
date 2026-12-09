import React, { useState, useEffect } from "react";
import { Menu, X, Bot } from "lucide-react";
import FuzzyText from "./FuzzyText";
import GooeyNav from "./GooeyNav";
import logoImg from "../assets/logo.png";

export default function Navbar({ onOpenResume, onOpenCopilot, onOpenCmd }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero-v2");
  const [hoveredCta, setHoveredCta] = useState(false);

  const links = [
    { label: "Home", href: "#hero-v2", id: "hero-v2" },
    { label: "About", href: "#about", id: "about" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Contact", href: "#contact", id: "contact" },
  ];

  /* ── scroll spy ── */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const ids = ["hero-v2", "about", "skills", "projects", "experience", "contact"];
      const pos = window.scrollY + 180;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeIndex = Math.max(0, links.findIndex((l) => l.id === activeSection));

  const gooeyItems = links.map((l) => ({
    label: l.label.toUpperCase(),
    href: l.href
  }));

  return (
    <>
      <style>{`
        /* ══════════════════════════════════════════
           NAVBAR  —  dark full-width strip + GooeyNav
        ══════════════════════════════════════════ */
        #nb-root {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          height: 64px;
          display: flex;
          align-items: stretch;
          background: ${scrolled
          ? "rgba(8,9,11,0.96)"
          : "rgba(8,9,11,0.85)"};
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(245,243,239,0.08);
          transition: background 0.3s ease;
        }

        /* ── inner wrapper ── */
        #nb-root .nb-inner {
          display: flex;
          align-items: stretch;
          width: 100%;
          max-width: 100%;
        }

        /* ── Logo block — yellow angular badge ── */
        #nb-root .nb-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 1.6rem;
          background: #FFC900;
          clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%);
          min-width: 76px;
          text-decoration: none;
          flex-shrink: 0;
          transition: background 0.2s;
        }
        #nb-root .nb-logo:hover { background: #ffd433; }
        #nb-root .nb-logo-img {
          width: 28px;
          height: 28px;
          object-fit: contain;
          filter: brightness(0);
          display: block;
        }

        /* ── GooeyNav container (extends across full available area, no background box) ── */
        #nb-root .nb-links {
          display: flex;
          align-items: center;
          padding: 0 1rem;
          flex: 1;
          min-width: 0;
        }

        #nb-root .nb-gooey {
          display: flex;
          width: 100%;
          font-family: 'Outfit', sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.08em;
          --gn-ink: #F5F3EF;
          --gn-muted: rgba(245, 243, 239, 0.72);
        }

        #nb-root .nb-gooey .gooey-nav__stage {
          width: 100%;
        }

        #nb-root .nb-gooey .gooey-nav__list {
          width: 100%;
          justify-content: space-evenly;
          align-items: center;
        }

        /* ── Yellow diagonal separator ── */
        #nb-root .nb-sep {
          width: 1px;
          margin: 12px 0;
          background: rgba(255,201,0,0.45);
          transform: skewX(-12deg);
          flex-shrink: 0;
        }

        /* ── CTA "Let's Talk" ── */
        #nb-root .nb-cta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0 1.6rem 0 1.4rem;
          height: 100%;
          font-family: 'Outfit', sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: #F5F3EF;
          background: transparent;
          border: none;
          cursor: pointer;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.18s;
          flex-shrink: 0;
        }
        #nb-root .nb-cta:hover { color: #FFC900; }
        #nb-root .nb-cta-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 22px; height: 22px;
          border: 1.5px solid currentColor;
          border-radius: 50%;
          font-size: 0.75rem;
          transition: transform 0.18s;
        }
        #nb-root .nb-cta:hover .nb-cta-arrow { transform: translateX(3px); }

        /* ── Copilot button ── */
        #nb-root .nb-copilot {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0 1rem;
          height: 100%;
          font-family: 'Outfit', sans-serif;
          font-size: 0.78rem;
          font-weight: 600;
          color: rgba(245,243,239,0.68);
          background: transparent;
          border: none;
          cursor: pointer;
          transition: color 0.18s;
          flex-shrink: 0;
        }
        #nb-root .nb-copilot:hover { color: #FFC900; }

        /* ── Hamburger (mobile) ── */
        #nb-root .nb-ham {
          display: none;
          align-items: center;
          justify-content: center;
          padding: 0 1.2rem;
          margin-left: auto;
          background: transparent;
          border: none;
          color: #F5F3EF;
          cursor: pointer;
          flex-shrink: 0;
        }

        /* ── Mobile drawer ── */
        .nb-drawer {
          position: fixed;
          top: 64px; left: 0; right: 0;
          background: rgba(8,9,11,0.98);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,201,0,0.25);
          display: flex;
          flex-direction: column;
          padding: 1.2rem 1.5rem 1.5rem;
          gap: 0.2rem;
          z-index: 99;
        }
        .nb-drawer a, .nb-drawer button.nb-drawer-link {
          font-family: 'Outfit', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(245,243,239,0.7);
          text-decoration: none;
          padding: 0.65rem 0;
          border: none;
          background: transparent;
          cursor: pointer;
          text-align: left;
          border-bottom: 1px solid rgba(245,243,239,0.08);
          transition: color 0.15s;
        }
        .nb-drawer a:hover, .nb-drawer button.nb-drawer-link:hover { color: #FFC900; }
        .nb-drawer a.active { color: #FFC900; }
        .nb-drawer-cta {
          margin-top: 0.8rem;
          padding: 0.75rem 1.2rem;
          background: #FFC900;
          color: #08090B !important;
          font-weight: 800 !important;
          border-radius: 6px;
          text-align: center !important;
          letter-spacing: 0.06em;
        }

        /* ── Responsive ── */
        @media (max-width: 980px) {
          #nb-root .nb-links   { display: none; }
          #nb-root .nb-sep     { display: none; }
          #nb-root .nb-cta     { display: none; }
          #nb-root .nb-copilot { display: none; }
          #nb-root .nb-ham     { display: flex; }
        }
      `}</style>

      {/* ── Header bar ── */}
      <header id="nb-root">
        <div className="nb-inner">

          {/* Logo with logo.png */}
          <a href="#hero-v2" className="nb-logo" title="Harish Portfolio">
            <img src={logoImg} alt="Harish Logo" className="nb-logo-img" />
          </a>

          {/* GooeyNav Liquid Pill Navigation (frameless UL extending across navbar) */}
          <div className="nb-links">
            <GooeyNav
              items={gooeyItems}
              activeIndex={activeIndex}
              onChange={(index) => {
                const link = links[index];
                if (link) {
                  setActiveSection(link.id);
                  const target = document.getElementById(link.id);
                  if (target) target.scrollIntoView({ behavior: "smooth" });
                }
              }}
              theme="dark"
              size="md"
              frame={false}
              color="#FFC900"
              activeTextColor="#08090B"
              colors={["#FFC900", "#FFE066", "#F5F3EF"]}
              particleCount={15}
              spread={56}
              animationTime={600}
              timeVariance={300}
              gooeyness={0.5}
              wobble={0.5}
              hoverEffect={true}
              className="nb-gooey"
            />
          </div>

          {/* AI Copilot */}
          <button className="nb-copilot" onClick={onOpenCopilot} title="Ask AI Copilot">
            <Bot size={15} />
            <span>AI Copilot</span>
          </button>

          {/* Diagonal separator */}
          <div className="nb-sep" />

          {/* CTA */}
          <a
            href="#contact"
            className="nb-cta"
            onMouseEnter={() => setHoveredCta(true)}
            onMouseLeave={() => setHoveredCta(false)}
          >
            <FuzzyText
              fontSize={13}
              fontWeight={700}
              fontFamily="Outfit, sans-serif"
              color="currentColor"
              baseIntensity={0}
              hoverIntensity={0.5}
              fuzzRange={16}
              fps={60}
              transitionDuration={100}
              enableHover={true}
              isHovered={hoveredCta}
            >
              Let's Talk
            </FuzzyText>
            <span className="nb-cta-arrow">→</span>
          </a>

          {/* Mobile hamburger */}
          <button
            className="nb-ham"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      {mobileOpen && (
        <div className="nb-drawer">
          {links.map(({ label, href, id }) => (
            <a
              key={id}
              href={href}
              className={activeSection === id ? "active" : ""}
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </a>
          ))}
          <button
            className="nb-drawer-link"
            onClick={() => { setMobileOpen(false); onOpenCopilot(); }}
          >
            AI Copilot
          </button>
          <a
            href="#contact"
            className="nb-drawer-cta"
            onClick={() => setMobileOpen(false)}
          >
            Let's Talk →
          </a>
        </div>
      )}
    </>
  );
}
