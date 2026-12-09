import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import LogoLoop from './components/LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiPython, SiAmazonwebservices, SiDocker, SiPostgresql } from 'react-icons/si';
import { FiVolume2, FiVolumeX, FiTerminal, FiFileText, FiMenu, FiX, FiArrowRight } from 'react-icons/fi';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import CertificationsSection from './components/CertificationsSection';
import CertificatesPage from './components/CertificatesPage';
import ContactSection from './components/ContactSection';
import EchoText from './components/EchoText';
import ScrollProgress from './components/ScrollProgress';
import CommandPalette from './components/CommandPalette';
import ResumeModal from './components/ResumeModal';
import SkillMatrix from './components/SkillMatrix';
import HarishAISection from './components/HarishAISection';
import { AnimatedThemeToggler } from "@/registry/magicui/animated-theme-toggler";
import { playClick, playSwitch, playPop, toggleSoundMute, getSoundEnabled } from './utils/audio';

const techLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiPython />, title: "Python", href: "https://python.org" },
  { node: <SiAmazonwebservices />, title: "AWS", href: "https://aws.amazon.com" },
  { node: <SiDocker />, title: "Docker", href: "https://docker.com" },
  { node: <SiPostgresql />, title: "PostgreSQL", href: "https://postgresql.org" },
];

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('dark');
  const [currentPage, setCurrentPage] = useState('home');
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const isAnyModalOpen = isPaletteOpen || isResumeOpen || isProjectModalOpen;

  useEffect(() => {
    setSoundEnabled(getSoundEnabled());
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    } else {
      setTheme('light');
    }

    // Global keyboard shortcut for Command Palette (⌘K / Ctrl+K)
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsPaletteOpen(prev => {
          if (!prev) playPop();
          return !prev;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Global arrow navigation across the entire page (ArrowLeft / ArrowRight)
  useEffect(() => {
    const sectionIds = [
      'hero',
      'about',
      'experience',
      'skills-matrix',
      'projects',
      'harish-ai',
      'certifications',
      'contact'
    ];

    const handleArrowNav = (e) => {
      // Ignore if typing in form inputs, textareas, contenteditable elements, or if any modal is open
      const target = e.target;
      const isInput = target && (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable ||
        (target.closest && (target.closest('input') || target.closest('textarea')))
      );
      if (isInput || isAnyModalOpen) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        if (currentPage === 'certificates') {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            playClick();
            setCurrentPage('home');
          }
          return;
        }

        e.preventDefault();

        // Find current section index based on scroll position
        const scrollPos = window.scrollY + 200;
        let currentIdx = 0;
        sectionIds.forEach((id, idx) => {
          const el = document.getElementById(id);
          if (el && scrollPos >= el.offsetTop) {
            currentIdx = idx;
          }
        });

        if (e.key === 'ArrowRight') {
          const nextIdx = Math.min(currentIdx + 1, sectionIds.length - 1);
          const targetEl = document.getElementById(sectionIds[nextIdx]);
          if (targetEl) {
            playClick();
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        } else if (e.key === 'ArrowLeft') {
          const prevIdx = Math.max(currentIdx - 1, 0);
          const targetEl = document.getElementById(sectionIds[prevIdx]);
          if (targetEl) {
            playClick();
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    };

    window.addEventListener('keydown', handleArrowNav);
    return () => window.removeEventListener('keydown', handleArrowNav);
  }, [isAnyModalOpen, currentPage]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    playSwitch();
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleToggleSound = () => {
    const newState = toggleSoundMute();
    setSoundEnabled(newState);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 font-sans ${theme === 'dark' ? 'bg-dark-bg text-dark-text' : 'bg-light-bg text-light-text'}`}>
      {/* Glowing Scroll Reading Progress */}
      <ScrollProgress />

      {/* Interactive Command Palette Modal */}
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
        soundEnabled={soundEnabled}
        toggleSound={handleToggleSound}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Quick Resume PDF Previewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        theme={theme}
      />


      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" onComplete={() => setLoading(false)} theme={theme} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className={`flex flex-col min-h-screen relative ${theme === 'dark' ? 'bg-dark-bg' : 'bg-[#f5f5f0]'}`}
          >
            <Navbar
              theme={theme}
              setTheme={setTheme}
              toggleTheme={toggleTheme}
              soundEnabled={soundEnabled}
              toggleSound={handleToggleSound}
              isHidden={isAnyModalOpen}
              onOpenPalette={() => {
                setIsPaletteOpen(true);
                playPop();
              }}
              onOpenResume={() => {
                setIsResumeOpen(true);
                playPop();
              }}
              onBack={currentPage === 'certificates' ? () => setCurrentPage('home') : null}
            />

            {currentPage === 'home' ? (
              <>
                <HeroSection theme={theme} />

                <AboutSection theme={theme} />

                {/* Double Infinite Tech Loop */}
                <div className="w-full max-w-7xl mx-auto py-8 sm:py-12 px-2 sm:px-4 flex flex-col gap-4 sm:gap-8 overflow-hidden">
                  <LogoLoop
                    logos={techLogos}
                    speed={50}
                    direction="left"
                    logoHeight={60}
                    gap={80}
                    hoverSpeed={0}
                    scaleOnHover
                    fadeOut
                    fadeOutColor={theme === 'dark' ? '#050505' : '#f5f5f0'}
                    ariaLabel="Technology partners"
                  />
                  <LogoLoop
                    logos={techLogos}
                    speed={50}
                    direction="right"
                    logoHeight={60}
                    gap={80}
                    hoverSpeed={0.2}
                    scaleOnHover
                    fadeOut
                    fadeOutColor={theme === 'dark' ? '#050505' : '#f5f5f0'}
                    ariaLabel="Technology stack"
                  />
                </div>

                {/* Professional Experience & Internships Section */}
                <ExperienceSection theme={theme} />

                {/* Interactive Tech Radar & Categorized Skill Matrix */}
                <SkillMatrix theme={theme} onOpenResume={() => setIsResumeOpen(true)} />

                {/* Selected Works with 3D Tilt Cards and Modal Hook */}
                <ProjectsSection
                  theme={theme}
                  onModalChange={setIsProjectModalOpen}
                />

                {/* Dedicated Interactive Harish AI RAG Terminal Section */}
                <HarishAISection
                  theme={theme}
                  onOpenResume={() => setIsResumeOpen(true)}
                />

                {/* Certifications with 3D Parallax Badges */}
                <CertificationsSection theme={theme} onViewAll={() => setCurrentPage('certificates')} />

                {/* Contact Drawer Section */}
                <ContactSection theme={theme} />
              </>
            ) : (
              <CertificatesPage theme={theme} onBack={() => setCurrentPage('home')} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ----------------------------------------------------
// COMPONENTS
// ----------------------------------------------------

const Loader = ({ onComplete, theme }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3500); // 3.5s loader
    return () => clearTimeout(timer);
  }, [onComplete]);

  const loaderVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8,
        ease: "easeOut"
      }
    },
    exit: { opacity: 0, scale: 1.1, filter: "blur(10px)", transition: { duration: 0.8 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <motion.div
      variants={loaderVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-bg text-dark-text"
      style={{ backgroundColor: theme === 'dark' ? '#000000' : '#f5f5f0', color: theme === 'dark' ? '#ffffff' : '#2d3032' }}
    >
      <motion.div variants={itemVariants} className="mb-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
          className={`w-16 h-16 border-t-2 border-l-2 rounded-full ${theme === 'dark' ? 'border-white' : 'border-[#2d3032]'}`}
        />
      </motion.div>
      <motion.h1
        variants={itemVariants}
        className="text-4xl md:text-6xl font-display font-bold tracking-widest uppercase"
      >
        Harish S
      </motion.h1>
      <motion.p
        variants={itemVariants}
        className="mt-4 tracking-[0.3em] text-sm uppercase opacity-70"
      >
        Initializing Experience
      </motion.p>
    </motion.div>
  );
};

const Navbar = ({ theme, setTheme, toggleTheme, soundEnabled, toggleSound, onOpenPalette, onOpenResume, onBack, isHidden }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills-matrix' },
    { label: 'Projects', href: '#projects' },
    { label: 'AI Assistant', href: '#harish-ai' },
    { label: 'Certificates', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = () => {
    playClick();
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{
          y: isHidden ? -100 : 0,
          opacity: isHidden ? 0 : 1,
          pointerEvents: isHidden ? 'none' : 'auto'
        }}
        transition={{ duration: 0.3 }}
        className={`fixed top-0 w-full flex justify-between items-center p-3.5 sm:p-4 md:px-12 z-40 backdrop-blur-md transition-colors ${theme === 'dark' ? 'text-white border-b border-white/10 bg-black/50' : 'text-[#2d3032] border-b border-black/10 bg-[#f5f5f0]/85'
          }`}
      >
        <div className="font-display font-bold text-base sm:text-lg md:text-xl tracking-widest uppercase flex items-center gap-2 sm:gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className={`hover:opacity-70 transition-opacity text-xs mr-1 sm:mr-2 border-r pr-2 sm:pr-3 ${theme === 'dark' ? 'border-white/30' : 'border-black/30'}`}
            >
              ← BACK
            </button>
          )}
          <a href="#hero" onClick={handleNavClick} className="hover:opacity-80 transition-opacity">
            <span>Harish S</span>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex gap-5 text-xs tracking-widest uppercase font-semibold items-center">
          <a href="#about" className="hover:text-white transition-colors opacity-80 hover:opacity-100">About</a>
          <a href="#experience" className="hover:text-[#10b981] transition-colors opacity-80 hover:opacity-100">Experience</a>
          <a href="#skills-matrix" className="hover:text-white transition-colors opacity-80 hover:opacity-100">Skills</a>
          <a href="#projects" className="hover:text-[#10b981] transition-colors opacity-80 hover:opacity-100">Projects</a>
          <a href="#harish-ai" className="hover:text-emerald-400 transition-colors opacity-80 hover:opacity-100">AI Assistant</a>
          <a href="#certifications" className="hover:text-white transition-colors opacity-80 hover:opacity-100">Certificates</a>
          <a href="#contact" className="hover:text-white transition-colors opacity-80 hover:opacity-100">Contact</a>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Mobile Direct Resume Button */}
          <button
            onClick={() => {
              onOpenResume();
              playPop();
            }}
            className="sm:hidden flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider bg-white text-black hover:bg-gray-200 transition-all cursor-pointer shadow-sm active:scale-95"
            title="View Resume"
          >
            <FiFileText size={12} />
            <span>Resume</span>
          </button>

          {/* Desktop Command Palette Button */}
          <button
            onClick={onOpenPalette}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${theme === 'dark'
              ? 'bg-white/5 hover:bg-white/15 border-white/15 text-gray-300'
              : 'bg-black/5 hover:bg-black/15 border-black/15 text-[#2d3032]'
              }`}
            title="Open Command Palette (Ctrl+K / ⌘K)"
          >
            <FiTerminal size={13} className="text-white" />
            <span className="text-[11px] font-sans">Menu</span>
            <span className="text-[9px] px-1 py-0.2 rounded bg-white/10 border border-white/10">⌘K</span>
          </button>

          {/* Desktop Resume Trigger */}
          <button
            onClick={onOpenResume}
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-white text-black hover:bg-gray-200 transition-all cursor-pointer shadow-sm"
            title="View Resume"
          >
            <FiFileText size={13} />
            <span>Resume</span>
          </button>

          {/* Audio Mute/Unmute Toggle */}
          <button
            onClick={toggleSound}
            className={`p-1.5 sm:p-2 rounded-full transition-all cursor-pointer ${theme === 'dark' ? 'hover:bg-white/10 text-white' : 'hover:bg-black/10 text-[#2d3032]'
              }`}
            title={soundEnabled ? 'Mute Sound SFX' : 'Enable Sound SFX'}
          >
            {soundEnabled ? <FiVolume2 size={16} className="text-white" /> : <FiVolumeX size={16} className="text-gray-500" />}
          </button>

          {/* Magic UI Animated Theme Toggler */}
          <AnimatedThemeToggler
            theme={theme}
            onThemeChange={(newTheme) => {
              if (setTheme) setTheme(newTheme);
              else if (toggleTheme) toggleTheme();
            }}
            variant="circle"
            duration={500}
          />

          {/* Mobile Hamburger Menu Toggle Button */}
          <button
            onClick={() => {
              playPop();
              setIsMobileMenuOpen(prev => !prev);
            }}
            aria-label="Toggle Navigation Menu"
            className={`md:hidden p-1.5 sm:p-2 rounded-xl border transition-all cursor-pointer ml-1 ${theme === 'dark'
              ? 'bg-white/10 border-white/15 text-white hover:bg-white/20'
              : 'bg-black/10 border-black/15 text-[#2d3032] hover:bg-black/20'
              }`}
          >
            {isMobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </motion.nav>

      {/* MOBILE FULL-SCREEN NAVIGATION DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md md:hidden"
            />

            {/* Slide-Down Drawer */}
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className={`fixed top-14 left-3 right-3 z-50 rounded-2xl border p-5 shadow-2xl md:hidden overflow-hidden ${theme === 'dark'
                ? 'bg-[#0e1218]/95 border-white/15 text-white shadow-[0_20px_60px_rgba(0,0,0,0.9)]'
                : 'bg-white/95 border-black/15 text-[#2d3032] shadow-[0_20px_60px_rgba(0,0,0,0.15)]'
                }`}
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-emerald-400">
                  PORTFOLIO NAVIGATION
                </span>
                <span className="text-[10px] text-gray-400 font-mono">
                  Harish S.
                </span>
              </div>

              {/* Navigation Items */}
              <div className="grid grid-cols-1 gap-1">
                {navLinks.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold tracking-wider uppercase transition-all ${theme === 'dark' ? 'hover:bg-white/10 text-gray-200 hover:text-white' : 'hover:bg-black/5 text-[#2d3032]'
                      }`}
                  >
                    <span>{item.label}</span>
                    <FiArrowRight size={13} className="opacity-50" />
                  </a>
                ))}
              </div>

              {/* Mobile Quick Action Buttons inside Menu */}
              <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenPalette();
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-mono font-bold bg-white/10 hover:bg-white/15 border border-white/15 transition-all cursor-pointer"
                >
                  <FiTerminal size={13} className="text-emerald-400" />
                  <span>Cmd ⌘K</span>
                </button>

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-white text-black hover:bg-gray-200 transition-all cursor-pointer shadow-md"
                >
                  <FiFileText size={13} />
                  <span>Resume PDF</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const HeroSection = ({ theme }) => {
  return (
    <section id="hero" className="relative flex-1 flex flex-col pt-20 sm:pt-24 pb-12 px-4 overflow-hidden min-h-screen">

      {theme === 'dark' ? (
        /* DARK THEME LAYOUT */
        <div className="relative w-full max-w-7xl mx-auto flex flex-col items-center justify-between h-full min-h-[75vh]">

          {/* Centered Name */}
          <div className="relative z-10 w-full flex flex-col items-center justify-center my-auto py-8 sm:py-0">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
              className="font-display font-black tracking-tighter text-center uppercase text-white w-full"
            >
              <EchoText
                text="HARISH S"
                tint="#ffffff"
                color="#ffffff"
                fontSize="clamp(2.8rem, 13vw, 15vw)"
                echoes={10}
                offset={36}
                direction="diagonal"
                mode="pointer"
              />
            </motion.div>
          </div>

          {/* Bottom Info Footer */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="w-full flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-2 px-4 sm:px-6 text-xs sm:text-sm uppercase tracking-widest font-bold text-white/80 mt-8 sm:mt-12"
          >
            <div>AI Engineer</div>
            <div>Presented By: Harish S.</div>
          </motion.div>
        </div>
      ) : (
        /* LIGHT THEME LAYOUT */
        <div className="relative w-full max-w-7xl mx-auto flex flex-col h-full min-h-[75vh]">

          <div className="flex flex-col md:flex-row items-center justify-between w-full my-auto gap-8 md:gap-0">
            <div className="relative z-10 w-full md:w-1/2 flex flex-col items-start justify-center text-left">
              <p className="relative z-10 text-xs sm:text-sm tracking-[0.2em] font-semibold mb-3 sm:mb-4 uppercase text-[#2d3032]/70 border-b border-[#2d3032]/20 pb-3 sm:pb-4 inline-block">
                AI & Data Science Student
              </p>
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                className="relative z-10 font-display font-black leading-[0.85] tracking-tighter uppercase text-[#2d3032]"
              >
                <EchoText
                  text="HARISH"
                  tint="#000000"
                  color="#2d3032"
                  fontSize="clamp(3.5rem, 8vw, 8rem)"
                  echoes={8}
                  offset={30}
                  direction="diagonal"
                  mode="pointer"
                />
                <br />
                <span className="italic font-medium font-serif opacity-80 text-5xl sm:text-8xl md:text-[8vw]">Portfolio</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="mt-6 sm:mt-8 max-w-sm"
              >
                <h3 className="font-bold text-base sm:text-lg mb-2 text-[#2d3032]">I BUILD AI EXPERIENCES THAT INSPIRE AND DELIVER.</h3>
                <p className="text-xs sm:text-sm text-[#2d3032]/70 leading-relaxed">
                  Aspiring Cloud Data Engineer crafting modern, data-driven pipelines and modular architectures that help businesses scale.
                </p>
              </motion.div>
            </div>

            <div className="relative z-0 w-full md:w-1/2 h-[45vh] sm:h-[60vh] md:h-[80vh] flex justify-center md:justify-end">
              <div className="relative w-full max-w-xs sm:max-w-md h-full rounded-tl-full rounded-tr-full overflow-hidden shadow-2xl">
                <img
                  src="/hero-light.jpg"
                  alt="Harish S"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
              </div>
              {/* Circular badge */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-4 right-2 sm:bottom-10 sm:-right-4 md:-right-10 w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-[#2d3032] flex items-center justify-center p-2 backdrop-blur-sm"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-[#2d3032]">
                  <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                  <text className="text-[10px] tracking-[0.2em] uppercase font-bold">
                    <textPath href="#circlePath">
                      Available For Freelance • AI Engineer •
                    </textPath>
                  </text>
                </svg>
              </motion.div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default App;
