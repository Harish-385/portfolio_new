import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SECTION_STATUSES = {
  hero: {
    prefix: 'Currently building:',
    highlight: 'Agentic AI Workflows & Cloud Pipelines'
  },
  about: {
    prefix: 'Currently exploring:',
    highlight: 'System Design, Distributed Data & AI'
  },
  experience: {
    prefix: 'Industry Track Record:',
    highlight: '3 Internships (ML, Data Science, Backend)'
  },
  'skills-matrix': {
    prefix: 'Technical Radar:',
    highlight: 'Python, Django REST, XGBoost, Llama 3.3'
  },
  projects: {
    prefix: 'Architecting Systems:',
    highlight: 'Learn2Lead AI & Blockchain Registries'
  },
  'ai-sandbox': {
    prefix: 'Interactive Playground:',
    highlight: 'Real-Time ATS Scoring & Parser'
  },
  certificate: {
    prefix: 'Validated Credentials:',
    highlight: 'AWS Solutions Architect & Google Analytics'
  },
  contact: {
    prefix: 'Career Status:',
    highlight: 'Open for AI Engineering & Cloud Roles'
  }
};

export const DynamicStatusBadge = ({ className = '', theme = 'dark' }) => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sectionIds = Object.keys(SECTION_STATUSES);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id);
            return;
          }
        }
      }
      setActiveSection('hero');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const current = SECTION_STATUSES[activeSection] || SECTION_STATUSES.hero;

  return (
    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-semibold backdrop-blur-md shadow-lg transition-colors ${
      theme === 'dark'
        ? 'bg-white/[0.04] border-white/15 text-gray-200'
        : 'bg-black/[0.04] border-black/15 text-[#2d3032]'
    } ${className}`}>
      {/* Pulsing Green Radar Dot */}
      <span className="relative flex h-2 w-2 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]"></span>
      </span>

      {/* Dynamic Animated Status Text */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="flex items-center gap-1.5 truncate"
        >
          <span>{current.prefix}</span>
          <strong className="text-[#10b981] font-semibold">{current.highlight}</strong>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default DynamicStatusBadge;
