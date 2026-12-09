import React, { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import InteractiveCanvas from "./components/InteractiveCanvas";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceTimeline from "./components/ExperienceTimeline";
import SkillMatrix from "./components/SkillMatrix";
import ContactSection from "./components/ContactSection";
import ResumeModal from "./components/ResumeModal";
import AskHarish from "./components/AskHarish";
import CommandPalette from "./components/CommandPalette";
import LightTunnelLoader from "./components/LightTunnelLoader";

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isCmdPaletteOpen, setIsCmdPaletteOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsCmdPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    if (window.location.search.includes("view=experience") || window.location.hash === "#experience") {
      setTimeout(() => {
        const el = document.getElementById("experience");
        if (el) {
          el.scrollIntoView({ behavior: "instant", block: "start" });
        }
      }, 300);
    }

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (isLoading) {
    return <LightTunnelLoader onDone={() => setIsLoading(false)} />;
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="bg-cyber-grid" style={{ minHeight: "100vh", position: "relative" }}>
      {/* Scrolltide Interactive Canvas GPU Layer (only after initial loading) */}
      <InteractiveCanvas />

      {/* Top Luxury Brand Navigation Bar */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenCopilot={() => setIsCopilotOpen(true)}
        onOpenCmd={() => setIsCmdPaletteOpen(true)}
      />

      {/* Main Sections */}
      <main>
        <HeroSection
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenCopilot={() => setIsCopilotOpen(true)}
        />
        <AboutSection onOpenResume={() => setIsResumeOpen(true)} />
        <SkillMatrix onOpenResume={() => setIsResumeOpen(true)} />
        <ProjectsSection />
        <ExperienceTimeline />
        <ContactSection />
      </main>

      {/* Interactive Modals & Floating AI Chatbot */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <AskHarish
        isOpen={isCopilotOpen}
        onOpen={() => setIsCopilotOpen(true)}
        onClose={() => setIsCopilotOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <CommandPalette
        isOpen={isCmdPaletteOpen}
        onClose={() => setIsCmdPaletteOpen(false)}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenCopilot={() => setIsCopilotOpen(true)}
      />
    </div>
    </MotionConfig>
  );
}
