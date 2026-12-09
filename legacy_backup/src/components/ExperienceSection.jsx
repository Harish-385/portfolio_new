import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiCpu, FiActivity, FiTerminal } from 'react-icons/fi';
import { playClick, playHoverTick } from '../utils/audio';

const experienceCards = [
  {
    num: '01',
    category: 'INDUSTRIAL ML',
    icon: <FiCpu size={16} className="text-white/60" />,
    company: 'Ramco Cements',
    role: 'Machine Learning Intern',
    project: '“Industrial Mill Residue Prediction System”',
    achievements: [
      'Engineered an end-to-end XGBoost machine learning pipeline to forecast industrial mill residue levels with ~91% validation accuracy.',
      'Processed 10,000+ historical sensor records and built robust data pipelines.',
      'Implemented real-time residue deviation detection, reducing manual monitoring by ~30%.',
      'Generated data-driven control suggestions to minimize downtime.'
    ],
    tags: ['Python', 'XGBoost', 'Scikit-Learn', 'Predictive Analytics', 'Sensor Data', 'Time Series']
  },
  {
    num: '02',
    category: 'DATA SCIENCE & BI',
    icon: <FiActivity size={16} className="text-white/60" />,
    company: 'Elewayte',
    role: 'Data Science Intern',
    project: '“Data Analytics & Predictive BI Modeling”',
    achievements: [
      'Performed EDA, cleaning & feature engineering for ML workflows.',
      'Built interactive Power BI dashboards and KPI reports.',
      'Evaluated ML models and identified key predictive variables.',
      'Extracted actionable insights using Pandas and NumPy.'
    ],
    tags: ['Python', 'Data Science', 'Power BI', 'EDA', 'Data Transformation', 'Pandas', 'NumPy']
  },
  {
    num: '03',
    category: 'BACKEND DEV',
    icon: <FiTerminal size={16} className="text-white/60" />,
    company: 'InternPe',
    role: 'Python Development Intern',
    project: '“Modular Backend Application Development”',
    achievements: [
      'Developed modular Python applications with strong OOP fundamentals.',
      'Translated requirements into testable, clean and maintainable code.',
      'Engineered algorithmic solutions and automated scripts for data operations.',
      'Enhanced debugging, file handling and error management.'
    ],
    tags: ['Python', 'OOP', 'Data Structures', 'REST Logic', 'Debugging', 'File Handling', 'Automation']
  }
];

export const ExperienceSection = ({ theme = 'dark' }) => {
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  return (
    <section id="experience" className={`py-16 sm:py-24 px-4 sm:px-6 w-full max-w-7xl mx-auto relative z-10 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-black text-white' : 'bg-transparent text-[#1a1a1a]'
    }`}>
      {/* Section Header with Corner Bracket Interface Frame */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="mb-12 sm:mb-16 text-center relative max-w-3xl mx-auto"
      >
        {/* Corner HUD Brackets Frame */}
        <div className={`relative py-5 sm:py-6 px-4 sm:px-8 border ${
          theme === 'dark' ? 'border-white/10 bg-black/40' : 'border-black/10 bg-white/70 shadow-sm'
        }`}>
          {/* Top-Left Bracket */}
          <div className={`absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 ${
            theme === 'dark' ? 'border-white/60' : 'border-black/50'
          }`} />
          {/* Top-Right Bracket */}
          <div className={`absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 ${
            theme === 'dark' ? 'border-white/60' : 'border-black/50'
          }`} />
          {/* Bottom-Left Bracket */}
          <div className={`absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 ${
            theme === 'dark' ? 'border-white/60' : 'border-black/50'
          }`} />
          {/* Bottom-Right Bracket */}
          <div className={`absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 ${
            theme === 'dark' ? 'border-white/60' : 'border-black/50'
          }`} />

          {/* Heading */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-display tracking-tighter uppercase mb-1">
            <span className={`font-black ${theme === 'dark' ? 'text-white' : 'text-gray-950'}`}>INTERNSHIPS</span>{' '}
            <span className={`font-serif italic font-normal ${theme === 'dark' ? 'text-white/50' : 'text-gray-500'}`}>& TRACK RECORD</span>
          </h2>

          {/* Waveform / Heartbeat Divider */}
          <div className="flex items-center justify-center w-full max-w-xs mx-auto my-4 gap-3 opacity-60">
            <div className={`flex-1 h-px ${theme === 'dark' ? 'bg-white/20' : 'bg-black/15'}`} />
            <svg width="36" height="14" viewBox="0 0 36 14" fill="none" className={`stroke-current ${theme === 'dark' ? 'text-white/60' : 'text-black/60'}`}>
              <path d="M0 7H10L13 1.5L16 12.5L19 3.5L22 8.5L25 7H36" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className={`flex-1 h-px ${theme === 'dark' ? 'bg-white/20' : 'bg-black/15'}`} />
          </div>

          {/* Subtitle */}
          <p className={`text-xs sm:text-sm leading-relaxed font-sans max-w-xl mx-auto ${
            theme === 'dark' ? 'text-white/70' : 'text-gray-600'
          }`}>
            Hands-on industry track record in machine learning pipelines, data science dashboards, and production backend development.
          </p>
        </div>
      </motion.div>

      {/* 3-Column Experience Cards Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {experienceCards.map((card, idx) => (
          <motion.div
            key={card.num}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.12, duration: 0.5 }}
            className="h-full flex"
            onMouseEnter={() => {
              setActiveCardIndex(idx);
              playHoverTick();
            }}
          >
            {/* Chamfered Technical Frame Card */}
            <div
              onClick={() => playClick()}
              className={`group relative w-full p-6 sm:p-7 flex flex-col justify-between h-full transition-all duration-300 hover:-translate-y-2 cursor-pointer border ${
                theme === 'dark'
                  ? 'bg-[#000000] border-white/20 hover:border-white/60 text-white shadow-xl'
                  : 'bg-white border-black/15 hover:border-black/50 text-[#1a1a1a] shadow-lg hover:shadow-xl'
              }`}
              style={{
                clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))'
              }}
            >
              {/* Inner Hairline Technical Border */}
              <div className={`absolute inset-1.5 border pointer-events-none transition-colors ${
                theme === 'dark'
                  ? 'border-white/5 group-hover:border-white/15'
                  : 'border-black/5 group-hover:border-black/15'
              }`} />

              {/* Decorative Corner Marks */}
              <span className={`absolute top-2 left-2 text-[8px] font-mono select-none ${
                theme === 'dark' ? 'text-white/20 group-hover:text-white/40' : 'text-black/20 group-hover:text-black/40'
              }`}>::</span>
              <span className={`absolute bottom-2 right-2 text-[8px] font-mono select-none ${
                theme === 'dark' ? 'text-white/20 group-hover:text-white/40' : 'text-black/20 group-hover:text-black/40'
              }`}>+</span>

              {/* Card Top Header */}
              <div>
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="flex items-baseline gap-3">
                    <span className={`text-3xl sm:text-4xl font-mono font-black tracking-tighter ${
                      theme === 'dark' ? 'text-white' : 'text-gray-950'
                    }`}>
                      {card.num}
                    </span>
                    <span className={`border text-[9px] uppercase font-mono tracking-widest px-2 py-0.5 rounded-full ${
                      theme === 'dark'
                        ? 'border-white/20 text-white/70 bg-white/[0.02]'
                        : 'border-black/15 text-gray-700 bg-black/[0.03]'
                    }`}>
                      {card.category}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded border ${
                    theme === 'dark'
                      ? 'border-white/10 bg-white/[0.03] text-white/60'
                      : 'border-black/10 bg-black/[0.03] text-gray-700'
                  }`}>
                    {card.icon}
                  </div>
                </div>

                {/* Company & Role */}
                <h3 className={`text-xl sm:text-2xl font-display font-black uppercase tracking-tight mb-1 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-950'
                }`}>
                  {card.company}
                </h3>
                <div className={`text-xs font-mono uppercase tracking-wider mb-2 font-semibold ${
                  theme === 'dark' ? 'text-white/70' : 'text-gray-700'
                }`}>
                  {card.role}
                </div>
                <div className={`text-xs italic font-serif mb-4 ${
                  theme === 'dark' ? 'text-white/50' : 'text-gray-500'
                }`}>
                  {card.project}
                </div>

                {/* Divider */}
                <div className={`border-t my-4 ${
                  theme === 'dark' ? 'border-white/10' : 'border-black/10'
                }`} />

                {/* Achievement Bullets */}
                <ul className="space-y-2.5 mb-6">
                  {card.achievements.map((item, aIdx) => (
                    <li key={aIdx} className={`text-xs flex items-start gap-2.5 leading-relaxed font-sans ${
                      theme === 'dark' ? 'text-white/80' : 'text-gray-700'
                    }`}>
                      <FiCheckCircle className={`shrink-0 mt-0.5 ${
                        theme === 'dark' ? 'text-white/60' : 'text-emerald-600'
                      }`} size={13} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technology Tags */}
              <div className={`pt-4 border-t mt-auto ${
                theme === 'dark' ? 'border-white/10' : 'border-black/10'
              }`}>
                <div className="flex flex-wrap gap-1.5">
                  {card.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className={`text-[10px] font-mono border px-2 py-0.5 rounded transition-colors ${
                        theme === 'dark'
                          ? 'text-white/70 border-white/15 bg-white/[0.02] group-hover:border-white/30'
                          : 'text-gray-700 border-black/15 bg-black/[0.03] group-hover:border-black/30'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Monochrome Pagination Indicators */}
      <div className="flex items-center justify-center gap-2 mt-12">
        {experienceCards.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveCardIndex(i)}
            className={`h-1 transition-all duration-300 rounded-full cursor-pointer ${
              activeCardIndex === i
                ? theme === 'dark' ? 'w-8 bg-white' : 'w-8 bg-black'
                : theme === 'dark' ? 'w-2 bg-white/20 hover:bg-white/40' : 'w-2 bg-black/20 hover:bg-black/40'
            }`}
            aria-label={`Go to card ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
