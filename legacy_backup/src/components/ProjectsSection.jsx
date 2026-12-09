import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiChevronLeft, FiChevronRight, FiMaximize2, FiX, FiLayers, FiEye } from 'react-icons/fi';
import { ProjectDetailModal } from './ProjectDetailModal';
import { TiltCard } from './TiltCard';
import { playClick, playHoverTick } from '../utils/audio';

const majorProjects = [
  {
    title: 'Learn2Lead AI',
    role: 'AI Career Readiness Platform',
    desc: 'Engineered an AI Resume Intelligence Engine with ATS scoring, PDF parsing, and a personalized learning roadmap generator using Python, Django REST, and Groq Llama 3.3.',
    tags: ['Python', 'Django', 'PostgreSQL', 'Llama 3.3'],
    img: '/images/projects/learn2lead_brand.png',
    repo: 'https://github.com/Harish-385',
    live: 'https://learn2lead.ramcoad.com'
  },
  {
    title: 'Certora',
    role: 'Blockchain Certificate Management',
    desc: 'Developed a full-stack platform using React, Flask, and PostgreSQL integrated with Ethereum Sepolia for secure, tamper-proof certificate generation and verification.',
    tags: ['React', 'Flask', 'Ethereum', 'Web3'],
    img: '/images/projects/certora_brand.png',
    repo: 'https://github.com/Harish-385/Certora',
    live: 'https://certora-ai.vercel.app'
  },
  {
    title: 'Ramco Clg Webpage',
    role: 'Full-Stack ERP & Campus Portal',
    desc: 'Engineered an institutional portal & ERP utilizing React 19, TypeScript, Django REST Framework, and PostgreSQL with automated PyMuPDF/OCR document pipelines and interactive Chart.js analytics.',
    tags: ['React 19', 'TypeScript', 'Django REST', 'PostgreSQL', 'Three.js'],
    img: '/images/projects/rit_brand.png',
    repo: 'https://github.com/Harish-385',
    live: 'https://ritrjpm.ac.in'
  },
  {
    title: 'Mill Residue Prediction',
    role: 'Closed-Loop Fuzzy Automation & ML',
    desc: 'Intelligent control and ML pipeline for Ramco Cements Raw Mill 02, integrating real-time residue prediction with closed-loop fuzzy automation & SCADA digital twin telemetry.',
    tags: ['Python', 'XGBoost', 'scikit-fuzzy', 'SCADA', 'Django'],
    img: '/images/projects/mill_residue_brand.png',
    outputs: [
      {
        id: 1,
        title: '1. SCADA Cockpit & Quality Control',
        desc: 'Real-time residue fineness prediction (25.23%), target setpoint lock (26%), and manipulated variable sliders (classifier speed, fresh feed, pressure, exhaust fan).',
        src: '/images/projects/mill_scada_cockpit.png'
      },
      {
        id: 2,
        title: '2. Raw Mill P&ID Digital Twin Schematic',
        desc: 'Live P&ID process flow schematic showing raw hopper, mill DP choke column (696.7 mbar), grinding rollers, separator, exhaust fan, and cyclone.',
        src: '/images/projects/mill_pid_schematic.png'
      },
      {
        id: 3,
        title: '3. Mamdani Fuzzy Logic Inference Controller',
        desc: 'Closed-loop expert system with active rule firing strengths, min-max centroid defuzzification, and real-time control rationale.',
        src: '/images/projects/mill_fuzzy_controller.png'
      },
      {
        id: 4,
        title: '4. Process Historian & Variable Trends',
        desc: 'High-speed historical telemetry tracking residue %, target setpoint, classifier RPM, fresh feed rate, and mill DP with 81.7% in-band stability.',
        src: '/images/projects/mill_process_historian.png'
      },
      {
        id: 5,
        title: '5. Industrial Disturbance Injection Sandbox',
        desc: 'Stress-testing workbench for simulating hard clinker influx, wet feed surges, feeder belt surges, and classifier motor slip with autonomous setpoint recovery.',
        src: '/images/projects/mill_disturbance_sandbox.png'
      },
      {
        id: 6,
        title: '6. ML Soft-Sensor Residue Estimator',
        desc: 'Gradient Boost Ensemble soft-sensor with R² of 0.9674, MAE 0.1944%, 13-process handle feature importance, and interactive What-If simulator.',
        src: '/images/projects/mill_soft_sensor.png'
      },
      {
        id: 7,
        title: '7. Intelligent Operator Suggestions & Interlocks',
        desc: 'Priority-ranked expert advisory system with critical mill DP choking interlock alert (697 mbar) and recommended fresh feed mitigation.',
        src: '/images/projects/mill_operator_suggestions.png'
      }
    ],
    repo: 'https://github.com/Harish-385',
    live: '#'
  }
];

const miniProjects = [
  {
    id: 1,
    title: 'AI Weather Prediction',
    desc: 'ML-powered weather forecasting & clothing recommendation platform featuring live telemetry maps, smart outfit tips, nearby weather alerts, and 7-day forecasts.',
    tags: ['Python', 'Flask', 'Machine Learning', 'OpenWeather', 'Leaflet.js'],
    img: '/images/mini_proj/weather_brand.png',
    modalImg: '/images/mini_proj/weather_brand.png',
    outputs: [
      {
        id: 1,
        title: "1. Current Weather & AI Clothing Suggestions",
        desc: "Live telemetry weather display, automated smart clothing tips, and 7-day forecast cards.",
        src: "/images/mini_proj/weather.png"
      },
      {
        id: 2,
        title: "2. Wind Map Telemetry & ML Weather Alerts",
        desc: "Interactive Leaflet telemetry map, scikit-learn ML weather prediction probabilities, and rain warnings.",
        src: "/images/mini_proj/weather1.png"
      }
    ],
    repo: 'https://github.com/Harish-385/Weather_prediction',
    live: 'https://github.com/Harish-385/Weather_prediction'
  },
  {
    id: 2,
    title: 'Expense Tracker',
    desc: 'Smart financial analytics and expense tracking dashboard with category insights and budget reporting.',
    tags: ['React', 'Node.js', 'Chart.js', 'MongoDB'],
    img: '/images/mini_proj/expense_tracker.png',
    modalImg: '/images/mini_proj/expense_tracker.png',
    repo: 'https://github.com/Harish-385/Expense-Tracker',
    live: 'https://github.com/Harish-385/Expense-Tracker'
  },
  {
    id: 3,
    title: 'StudyMate AI',
    desc: 'Intelligent academic study assistant engineered to parse complex unstructured files, perform contextual retrieval, and automate exam answer generation. Features an end-to-end LangChain RAG pipeline with hybrid vector stores (pgvector & ChromaDB), agentic web-search grounding, and structured JSON outputs for flashcards, quizzes, and revision notes via FastAPI and Groq Llama-3.',
    star: {
      situation: 'Students struggle to digest lengthy academic syllabi, notes, and unstructured PDFs before exams.',
      task: 'Build an intelligent study copilot to parse messy documents, ground answers in real sources, and generate structured study materials.',
      action: 'Engineered a LangChain RAG pipeline with ChromaDB/pgvector, tool-calling for web search grounding, few-shot prompt templates for structured JSON outputs, and high-speed Groq Llama-3 inference via FastAPI & Supabase.',
      result: 'Delivered sub-second latency for document Q&A, eliminated hallucinations with grounded context, and automated instant synthesis of exam answers, flashcards, and quizzes.'
    },
    tags: ['Python', 'FastAPI', 'LangChain', 'RAG', 'ChromaDB', 'pgvector', 'Groq Llama-3', 'Supabase'],
    img: '/images/mini_proj/StudyMate_AI.png',
    modalImg: '/images/mini_proj/StudyMate_AI.png',
    outputs: [
      {
        id: 1,
        title: "1. Academic Assistant Dashboard & Workspace",
        desc: "Overview of active workspace, indexed documents count, ready AI modules, and quick-action study tools.",
        src: "/images/mini_proj/studymate_dashboard.png"
      },
      {
        id: 2,
        title: "2. Document Ingestion & Vector Chunk Indexing",
        desc: "Drag-and-drop PDF/PowerPoint parser breaking documents into semantic vector chunks indexed in pgvector & ChromaDB.",
        src: "/images/mini_proj/studymate_documents.png"
      },
      {
        id: 3,
        title: "3. Contextual RAG Chat & Grounded Citations",
        desc: "Contextually grounded Q&A querying vector store chunks with zero hallucinations and real-time source citations.",
        src: "/images/mini_proj/studymate_rag_chat.png"
      },
      {
        id: 4,
        title: "4. Smart Academic Summaries & Synthesis",
        desc: "Instant chapter and topic condensation generating key terms, concepts, energy/design trade-offs, and revision bullets.",
        src: "/images/mini_proj/studymate_summaries.png"
      },
      {
        id: 5,
        title: "5. Interactive Self-Grading Quiz Generation",
        desc: "Customizable MCQ quizzes (3 to 20 Qs, Easy/Medium/Hard) with immediate automated scoring, feedback, and answer rationales.",
        src: "/images/mini_proj/studymate_quiz.png"
      },
      {
        id: 6,
        title: "6. AI Predicted Important Questions (2 & 13 Marks)",
        desc: "Automated exam preparation tool categorizing high-yield short-answer (2-mark) and essay (13-mark) questions with answer outlines.",
        src: "/images/mini_proj/studymate_questions.png"
      },
      {
        id: 7,
        title: "7. Full-Marks Exam Answer Generator with Architecture Diagram",
        desc: "Generates university exam-ready model answers (up to 16 marks) complete with formal definitions, working mechanisms, and ASCII technical diagrams.",
        src: "/images/mini_proj/studymate_exam_solver.png"
      }
    ],
    repo: 'https://github.com/Harish-385/Studymate_AI',
    live: 'https://github.com/Harish-385/Studymate_AI'
  },
  {
    id: 4,
    title: 'DataSage AI',
    desc: 'Advanced analytics and automation engine engineered for high-performance data processing and real-time decision support.',
    tags: ['Python', 'Data Analytics', 'Automation', 'REST API'],
    img: '/images/mini_proj/datasage_AI.png',
    modalImg: '/images/mini_proj/datasage_AI.png',
    repo: 'https://github.com/Harish-385/AAA_project',
    live: 'https://github.com/Harish-385/AAA_project'
  },
  {
    id: 5,
    title: 'Email Spam Detection',
    desc: 'Machine learning classifier for real-time email spam detection using NLP text vectorization and Naive Bayes algorithms. Features live email classification, real-time ham/spam counters, interactive analytics dashboards, and prediction logs.',
    tags: ['Python', 'Scikit-Learn', 'NLP', 'TF-IDF', 'Flask', 'Chart.js'],
    img: '/images/mini_proj/email_spam.png',
    modalImg: '/images/mini_proj/email_spam.png',
    outputs: [
      {
        id: 1,
        title: "1. Legitimate Email Classification (Ham)",
        desc: "Real-time email checking output resulting in Ham classification with live stat counter updates.",
        src: "/images/mini_proj/spam_ham.png"
      },
      {
        id: 2,
        title: "2. Spam Detection Alert",
        desc: "Instant ML detection highlighting spam email content with clear visual alerts.",
        src: "/images/mini_proj/spam_detected.png"
      },
      {
        id: 3,
        title: "3. Statistics & Analytics Dashboard",
        desc: "Interactive pie chart breakdown of prediction distribution and daily timeline statistics.",
        src: "/images/mini_proj/spam_analytics.png"
      },
      {
        id: 4,
        title: "4. Recent Prediction Logs Table",
        desc: "Complete audit log table of past analyzed emails with timestamps and classification tags.",
        src: "/images/mini_proj/spam_history.png"
      }
    ],
    repo: 'https://github.com/Harish-385/Email-Spam-Detection',
    live: 'https://github.com/Harish-385/Email-Spam-Detection'
  },
];

export const ProjectsSection = ({ theme, onModalChange }) => {
  const [selectedMiniProject, setSelectedMiniProject] = useState(null);
  const [selectedMajorProject, setSelectedMajorProject] = useState(null);

  React.useEffect(() => {
    if (onModalChange) {
      onModalChange(Boolean(selectedMajorProject || selectedMiniProject));
    }
  }, [selectedMajorProject, selectedMiniProject, onModalChange]);


  // Cards fan out calculation
  const [hoveredCard, setHoveredCard] = useState(null);
  const getCardTransform = (index, total, isHovered, hoveredIdx) => {
    // Spread state (user is hovering the container or just viewing)
    const angleOffset = 15;
    const middle = (total - 1) / 2;
    const diff = index - middle;

    // Default fan shape
    const defaultRotate = diff * angleOffset;
    const defaultY = Math.abs(diff) * 15;
    const defaultX = diff * 30;
    // By default, the middle card is on top. 
    // Cards closer to the middle have higher z-index.
    const defaultZIndex = 50 - Math.abs(diff);

    // If not hovered at all (group not hovered), we can either stack them or fan them.
    // The user's 1st image says "Initial", showing them fanned out with middle on top.
    // So we will keep them fanned out as the default state.

    // If a specific card is hovered
    if (hoveredIdx !== null) {
      if (index === hoveredIdx) {
        // Hovered card pops up, scales up, comes to absolute front
        return {
          rotate: defaultRotate * 0.2, // Straighten up slightly for readability
          y: defaultY - 60, // Rise a little higher
          x: defaultX,
          scale: 1.15,
          opacity: 1,
          zIndex: 100
        };
      }

      // Other cards tilt left/right like cards in our hand
      const shiftDirection = index < hoveredIdx ? -1 : 1;
      const distFromHovered = Math.abs(index - hoveredIdx);

      return {
        rotate: defaultRotate + (shiftDirection * 8), // Tilt further away
        y: defaultY + 15, // Drop slightly so the hovered card stands out more
        x: defaultX + (shiftDirection * 20), // Push slightly away from the hovered card
        scale: 0.95,
        opacity: 1,
        zIndex: 50 - distFromHovered // Ensure they stack correctly underneath the hovered card
      };
    }

    // Initial state: Fanned out, middle card on top (like image 1)
    return {
      rotate: defaultRotate,
      y: defaultY,
      x: defaultX,
      scale: 1,
      opacity: 1,
      zIndex: defaultZIndex
    };
  };

  return (
    <section id="projects" className="py-24 px-4 w-full max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-20 text-center"
      >
        <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-4">
          Selected <span className="opacity-50 italic font-serif font-normal">Works</span>
        </h2>
        <p className={`max-w-2xl mx-auto ${theme === 'dark' ? 'text-white/70' : 'text-[#2d3032]/70'}`}>
          A showcase of my major cloud data and AI engineering projects.
        </p>
      </motion.div>

      {/* MAJOR PROJECTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
        {majorProjects.map((proj, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="h-full"
          >
            <TiltCard
              maxTilt={8}
              onClick={() => {
                setSelectedMajorProject(proj);
                playClick();
              }}
              className={`group relative overflow-hidden rounded-2xl border transition-all duration-500 ${theme === 'dark'
                ? 'border-white/10 bg-white/[0.03] hover:border-[#10b981]/50 hover:shadow-[0_20px_50px_rgba(16,185,129,0.15)]'
                : 'border-black/10 bg-black/[0.02] hover:border-black/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)]'
                } flex flex-col h-full cursor-pointer`}
            >
              <div className="aspect-[16/9] w-full overflow-hidden relative bg-[#090c10]">
                <div className={`absolute inset-0 z-10 pointer-events-none transition-opacity duration-500 group-hover:opacity-0 ${theme === 'dark' ? 'bg-black/25' : 'bg-black/10'}`} />
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-full object-cover object-center grayscale contrast-125 brightness-90 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden absolute inset-0 items-center justify-center bg-gray-200 dark:bg-gray-800 text-sm">
                  Image Placeholder
                </div>
              </div>

              <div className={`p-5 sm:p-8 ${theme === 'dark' ? 'bg-dark-surface' : 'bg-light-surface'} flex-1 flex flex-col justify-between`}>
                <div>
                  <div className="uppercase tracking-widest text-xs font-bold mb-2 opacity-60 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] opacity-0 group-hover:opacity-100 transition-opacity" />
                    {proj.role}
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl mb-3 sm:mb-4 group-hover:text-[#10b981] transition-colors">{proj.title}</h3>
                  <p className={`text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed ${theme === 'dark' ? 'text-white/70' : 'text-black/70'}`}>
                    {proj.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                    {proj.tags.map(tag => (
                      <span key={tag} className={`text-[11px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-full border transition-colors ${theme === 'dark'
                        ? 'border-white/20 group-hover:border-[#10b981]/40 text-gray-300'
                        : 'border-black/20 group-hover:border-black/40 text-[#2d3032]'
                        }`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-4 border-t w-full ${theme === 'dark' ? 'border-white/10' : 'border-black/10'}`}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedMajorProject(proj);
                    }}
                    className={`flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2
                    ${theme === 'dark'
                        ? 'bg-white/5 hover:bg-white/15 text-white border border-white/10 hover:border-white/25'
                        : 'bg-black/5 hover:bg-black/15 text-[#2d3032] border border-black/10 hover:border-black/25'}`}
                  >
                    <span>Explain Project</span>
                  </button>
                  {proj.live && proj.live !== '#' ? (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      className="flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 bg-[#10b981] hover:bg-[#059669] text-black shadow-md hover:shadow-[#10b981]/20"
                    >
                      <span>Live Demo</span>
                      <FiExternalLink size={14} />
                    </a>
                  ) : (
                    <button
                      disabled
                      className={`flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 opacity-35 cursor-not-allowed
                      ${theme === 'dark' ? 'bg-white/5 text-white border border-white/10' : 'bg-black/5 text-[#2d3032] border border-black/10'}`}
                    >
                      <span>Live Demo</span>
                      <FiExternalLink size={14} />
                    </button>
                  )}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* MINI PROJECTS FAN (Fanned out cards design on desktop, Snap-scroll Carousel on mobile) */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-3 sm:mb-4">
          Mini <span className="opacity-50 italic font-serif font-normal">Projects</span>
        </h2>
        <p className="opacity-70 mb-8 sm:mb-20 text-xs sm:text-sm uppercase tracking-widest">
          Tap or click any project to view dossier & telemetry
        </p>

        {/* Mobile Horizontal Snap-Scroll Slider */}
        <div className="flex md:hidden overflow-x-auto gap-4 px-2 pb-6 pt-1 snap-x snap-mandatory no-scrollbar">
          {miniProjects.map((proj) => (
            <motion.div
              key={proj.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                playClick();
                setSelectedMiniProject(proj);
              }}
              className={`shrink-0 snap-center w-[82vw] max-w-[300px] h-80 rounded-2xl cursor-pointer p-6 flex flex-col justify-between border shadow-xl transition-all overflow-hidden relative group ${
                theme === 'dark' ? 'bg-[#151515] border-white/15 text-white' : 'bg-white border-black/15 text-[#1a1a1a] shadow-md'
              }`}
            >
              {proj.img && (
                <div className="absolute inset-0 z-0">
                  <img src={proj.img} alt={proj.title} className="w-full h-full object-cover object-top opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                  <div className={`absolute inset-0 ${
                    theme === 'dark'
                      ? 'bg-gradient-to-t from-[#151515] via-[#151515]/85 to-[#151515]/30'
                      : 'bg-gradient-to-t from-white via-white/90 to-white/40'
                  }`} />
                </div>
              )}
              <div className="relative z-10 text-left">
                <div className="flex flex-wrap gap-1 mb-2.5">
                  {proj.tags?.slice(0, 3).map(tag => (
                    <span key={tag} className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      theme === 'dark'
                        ? 'bg-white/10 border-white/15 text-gray-200'
                        : 'bg-black/5 border-black/10 text-gray-800'
                    }`}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className={`font-display font-bold text-xl leading-tight ${
                  theme === 'dark' ? 'text-white' : 'text-gray-950'
                }`}>
                  {proj.title}
                </h3>
                <p className={`text-xs mt-2 line-clamp-3 leading-relaxed ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {proj.desc}
                </p>
              </div>
              <div className={`relative z-10 text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-between text-[#10b981] pt-3 border-t ${
                theme === 'dark' ? 'border-white/10' : 'border-black/10'
              }`}>
                <span>View Details</span>
                <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop Interactive Fan Deck */}
        <div
          className="hidden md:flex relative h-[500px] items-center justify-center cursor-pointer"
          onMouseLeave={() => setHoveredCard(null)}
        >
          {miniProjects.map((proj, idx) => {
            return (
              <motion.div
                key={proj.id}
                initial={false}
                animate={getCardTransform(idx, miniProjects.length, true, hoveredCard)}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onMouseEnter={() => setHoveredCard(idx)}
                onClick={() => setSelectedMiniProject(proj)}
                className={`absolute w-48 h-64 md:w-56 md:h-80 rounded-2xl cursor-pointer p-6 flex flex-col justify-between border shadow-xl origin-bottom transition-all overflow-hidden group ${
                  theme === 'dark'
                    ? 'bg-[#1a1a1a] border-white/15 text-white shadow-2xl'
                    : 'bg-white border-black/15 text-[#1a1a1a] shadow-[0_15px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)]'
                }`}
              >
                {proj.img && (
                  <div className="absolute inset-0 z-0">
                    <img src={proj.img} alt={proj.title} className="w-full h-full object-cover object-top opacity-40 group-hover:opacity-75 transition-opacity duration-300" />
                    <div className={`absolute inset-0 ${
                      theme === 'dark'
                        ? 'bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/85 to-[#1a1a1a]/30'
                        : 'bg-gradient-to-t from-white via-white/85 to-white/30'
                    }`} />
                  </div>
                )}
                <div className="relative z-10 text-left">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {proj.tags?.slice(0, 2).map(tag => (
                      <span key={tag} className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                        theme === 'dark'
                          ? 'bg-white/10 border-white/15 text-gray-200'
                          : 'bg-black/5 border-black/10 text-gray-800'
                      }`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className={`font-display font-bold text-xl leading-tight ${
                    theme === 'dark' ? 'text-white' : 'text-gray-950'
                  }`}>
                    {proj.title}
                  </div>
                </div>
                <div className={`relative z-10 text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-between pt-3 border-t transition-colors ${
                  theme === 'dark'
                    ? 'border-white/10 text-emerald-400 group-hover:text-emerald-300'
                    : 'border-black/10 text-emerald-600 group-hover:text-emerald-700'
                }`}>
                  <span>View Details</span>
                  <span>→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* POPUP MODAL FOR MINI PROJECTS WITH ANIMATED OUTPUT SHOWCASE */}
      <AnimatePresence>
        {selectedMiniProject && (
          <MiniProjectModal
            project={selectedMiniProject}
            onClose={() => setSelectedMiniProject(null)}
            theme={theme}
          />
        )}
      </AnimatePresence>

      {/* MAJOR PROJECT DETAIL MODAL */}
      <ProjectDetailModal
        project={selectedMajorProject}
        onClose={() => setSelectedMajorProject(null)}
        theme={theme}
      />

    </section>
  );
};

/* MINI PROJECT POPUP MODAL WITH MAX EXPANSION, OUTPUT CAROUSEL & LIGHTBOX */
const MiniProjectModal = ({ project, onClose, theme }) => {
  const outputs = project?.outputs && project.outputs.length > 0 ? project.outputs : null;
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState(null);

  // Reset active slide on project change
  useEffect(() => {
    setActiveSlide(0);
    setLightboxSrc(null);
  }, [project]);

  // Lock background body scroll and bind keyboard navigation (ESC, ArrowLeft, ArrowRight)
  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxSrc) setLightboxSrc(null);
        else onClose();
      }
      if (e.key === 'ArrowLeft') {
        if (outputs && outputs.length > 0) {
          playClick();
          setActiveSlide((prev) => (prev - 1 + outputs.length) % outputs.length);
        }
      }
      if (e.key === 'ArrowRight') {
        if (outputs && outputs.length > 0) {
          playClick();
          setActiveSlide((prev) => (prev + 1) % outputs.length);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, lightboxSrc, onClose, outputs]);

  if (!project) return null;

  const currentOutput = outputs ? (outputs[activeSlide] || outputs[0]) : null;

  const handleNext = () => {
    playClick();
    if (outputs) {
      setActiveSlide((prev) => (prev + 1) % outputs.length);
    }
  };

  const handlePrev = () => {
    playClick();
    if (outputs) {
      setActiveSlide((prev) => (prev - 1 + outputs.length) % outputs.length);
    }
  };

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl overflow-hidden"
    >
      <motion.div
        initial={{ scale: 0.94, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className={`w-[96vw] max-w-[1480px] h-[92vh] max-h-[94vh] rounded-3xl border shadow-[0_25px_80px_rgba(0,0,0,0.9)] relative overflow-hidden flex flex-col lg:flex-row my-auto ${
          theme === 'dark' ? 'bg-[#0a0c10] border-white/15 text-white' : 'bg-white border-black/15 text-[#1a1a1a]'
        }`}
      >
        {/* LEFT COLUMN: VISUAL GALLERY & OUTPUT CAROUSEL */}
        <div className={`w-full lg:w-[62%] xl:w-[65%] h-[48vh] lg:h-full flex flex-col p-4 md:p-6 border-b lg:border-b-0 lg:border-r shrink-0 overflow-hidden justify-between ${
          theme === 'dark' ? 'bg-black/50 border-white/10' : 'bg-[#f4f4f0] border-black/10'
        }`}>

          {/* Top visual control bar */}
          <div className="flex items-center justify-between pb-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400">
                <FiLayers size={16} />
              </span>
              <span className={`font-mono font-bold uppercase tracking-wider text-[11px] ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                {outputs ? `Screenshots Showcase (${outputs.length})` : 'Project Preview'}
              </span>
            </div>
            {outputs && (
              <span className="font-mono text-emerald-500 font-bold text-[11px] bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                Screen {activeSlide + 1} of {outputs.length}
              </span>
            )}
          </div>

          {/* Main Visual Display */}
          {outputs && currentOutput ? (
            <div className="flex-1 min-h-0 flex flex-col gap-3">
              <div className={`relative group flex-1 rounded-2xl overflow-hidden border flex items-center justify-center shadow-inner ${
                theme === 'dark' ? 'border-white/10 bg-[#05070a]' : 'border-black/10 bg-white'
              }`}>
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentOutput.src}
                    src={currentOutput.src}
                    alt={currentOutput.title}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    className="w-full h-full object-contain cursor-pointer"
                    onClick={() => setLightboxSrc(currentOutput.src)}
                  />
                </AnimatePresence>

                {/* Lightbox Expand Icon */}
                <button
                  onClick={() => setLightboxSrc(currentOutput.src)}
                  className="absolute top-3 right-3 p-2 rounded-lg bg-black/75 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 text-xs font-semibold hover:bg-black/95 z-10 cursor-pointer"
                >
                  <FiMaximize2 size={14} /> Fullscreen
                </button>

                {/* Navigation Arrows */}
                <button
                  onClick={handlePrev}
                  aria-label="Previous Slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 hover:bg-black text-white backdrop-blur-md transition-transform hover:scale-110 shadow-xl z-10 cursor-pointer"
                >
                  <FiChevronLeft size={22} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next Slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 hover:bg-black text-white backdrop-blur-md transition-transform hover:scale-110 shadow-xl z-10 cursor-pointer"
                >
                  <FiChevronRight size={22} />
                </button>

                {/* Bottom Overlay Title & Description */}
                <div className="absolute bottom-0 inset-x-0 p-3.5 bg-gradient-to-t from-black/95 via-black/80 to-transparent backdrop-blur-[2px]">
                  <div className="flex items-center justify-between text-xs text-white font-bold">
                    <span className="text-blue-400 font-sans tracking-wide">{currentOutput.title}</span>
                    <span className="opacity-70 font-mono text-[11px]">{activeSlide + 1} / {outputs.length}</span>
                  </div>
                  {currentOutput.desc && (
                    <p className="text-[11px] text-gray-300 mt-0.5 line-clamp-1 sm:line-clamp-none">{currentOutput.desc}</p>
                  )}
                </div>
              </div>

              {/* Thumbnails Row */}
              <div className={`grid gap-2 shrink-0 ${outputs.length > 5 ? 'grid-cols-4 sm:grid-cols-7' : 'grid-cols-4'}`}>
                {outputs.map((out, idx) => (
                  <button
                    key={out.id || idx}
                    onClick={() => {
                      playClick();
                      setActiveSlide(idx);
                    }}
                    className={`relative rounded-xl overflow-hidden h-14 lg:h-16 border-2 transition-all cursor-pointer ${
                      activeSlide === idx
                        ? 'border-blue-500 ring-2 ring-blue-500/50 scale-102 shadow-md'
                        : theme === 'dark' ? 'border-white/10 opacity-60 hover:opacity-100' : 'border-black/10 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={out.src} alt={out.title} className="w-full h-full object-cover" />
                    <div className={`absolute inset-0 transition-colors ${activeSlide === idx ? 'bg-transparent' : 'bg-black/30 hover:bg-transparent'}`} />
                    <span className="absolute bottom-1 right-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-black/85 text-white font-mono">
                      #{idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (project.modalImg || project.img) ? (
            <div className={`flex-1 w-full rounded-2xl overflow-hidden relative border flex items-center justify-center ${
              theme === 'dark' ? 'border-white/10 bg-[#05070a]' : 'border-black/10 bg-white'
            }`}>
              <img src={project.modalImg || project.img} alt={project.title} className="w-full h-full object-contain" />
            </div>
          ) : null}
        </div>

        {/* RIGHT COLUMN: PROJECT DETAILS, STAR METHOD & ACTIONS */}
        <div className={`w-full lg:w-[38%] xl:w-[35%] h-[52vh] lg:h-full flex flex-col justify-between overflow-y-auto p-6 md:p-8 shrink-0 ${
          theme === 'dark' ? 'bg-[#090b0e] text-white' : 'bg-white text-gray-900'
        }`}>
          <div>
            {/* Header with Title and Close Button */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-bold tracking-widest text-emerald-500 uppercase font-mono">
                    PROJECT DOSSIER
                  </span>
                </div>
                <h3 className={`text-2xl md:text-3xl font-display font-black uppercase tracking-tight ${
                  theme === 'dark' ? 'text-white' : 'text-gray-950'
                }`}>
                  {project.title}
                </h3>
              </div>

              <button
                onClick={() => {
                  playClick();
                  onClose();
                }}
                className={`px-3 py-1.5 rounded-xl transition-all text-xs flex items-center gap-1.5 cursor-pointer border active:scale-95 shrink-0 ${
                  theme === 'dark'
                    ? 'text-gray-300 hover:text-white bg-white/10 hover:bg-white/20 border-white/15'
                    : 'text-gray-700 hover:text-black bg-black/5 hover:bg-black/10 border-black/10'
                }`}
                title="Close (ESC)"
              >
                <FiX size={16} />
                <span className="text-[10px] uppercase font-bold tracking-wider">Close</span>
              </button>
            </div>

            {/* Description */}
            <div className="mb-6">
              <p className={`text-sm leading-relaxed ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                {project.desc}
              </p>
            </div>

            {/* STAR Breakdown if provided */}
            {project.star && (
              <div className="mb-6 space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-500 font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  STAR Method Project Highlights
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  <div className={`p-3.5 rounded-xl border text-xs ${
                    theme === 'dark' ? 'bg-white/[0.03] border-white/10 text-gray-300' : 'bg-gray-50 border-black/10 text-gray-800'
                  }`}>
                    <span className="font-bold text-emerald-500 uppercase tracking-wide block mb-1 text-[11px]">📍 Situation</span>
                    <span className="opacity-90 leading-relaxed">{project.star.situation}</span>
                  </div>
                  <div className={`p-3.5 rounded-xl border text-xs ${
                    theme === 'dark' ? 'bg-white/[0.03] border-white/10 text-gray-300' : 'bg-gray-50 border-black/10 text-gray-800'
                  }`}>
                    <span className="font-bold text-cyan-500 uppercase tracking-wide block mb-1 text-[11px]">🎯 Task</span>
                    <span className="opacity-90 leading-relaxed">{project.star.task}</span>
                  </div>
                  <div className={`p-3.5 rounded-xl border text-xs ${
                    theme === 'dark' ? 'bg-white/[0.03] border-white/10 text-gray-300' : 'bg-gray-50 border-black/10 text-gray-800'
                  }`}>
                    <span className="font-bold text-purple-500 uppercase tracking-wide block mb-1 text-[11px]">⚡ Action</span>
                    <span className="opacity-90 leading-relaxed">{project.star.action}</span>
                  </div>
                  <div className={`p-3.5 rounded-xl border text-xs ${
                    theme === 'dark' ? 'bg-white/[0.03] border-white/10 text-gray-300' : 'bg-gray-50 border-black/10 text-gray-800'
                  }`}>
                    <span className="font-bold text-amber-500 uppercase tracking-wide block mb-1 text-[11px]">🏆 Result</span>
                    <span className="opacity-90 leading-relaxed">{project.star.result}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Technologies List */}
            {project.tags && (
              <div className="mb-6">
                <div className={`text-[10px] font-mono uppercase tracking-wider font-bold mb-2 ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Technologies & Core Tools
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className={`text-xs px-3 py-1 rounded-full border ${
                        theme === 'dark'
                          ? 'border-white/20 bg-white/5 text-gray-200'
                          : 'border-black/15 bg-black/5 text-gray-800'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Links Footer */}
          <div className={`pt-4 border-t flex gap-3 shrink-0 ${
            theme === 'dark' ? 'border-white/10' : 'border-black/10'
          }`}>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClick()}
              className={`flex-1 text-center py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-transform hover:scale-102 flex items-center justify-center gap-2 ${
                theme === 'dark' ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800 shadow-md'
              }`}
            >
              <FiGithub size={16} /> GitHub Repo
            </a>
            {project.live && project.live !== project.repo && project.live !== '#' && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick()}
                className={`flex-1 text-center py-3 rounded-xl font-bold uppercase tracking-widest text-xs transition-transform hover:scale-102 border flex items-center justify-center gap-2 ${
                  theme === 'dark'
                    ? 'border-white text-white hover:bg-white/10'
                    : 'border-black text-black hover:bg-black/5'
                }`}
              >
                <span>{project.liveText || 'Live Project'}</span>
                <FiExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </motion.div>

      {/* Lightbox Zoom Overlay */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxSrc(null)}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl cursor-zoom-out"
          >
            <button
              onClick={() => setLightboxSrc(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all z-30"
            >
              <FiX size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightboxSrc}
              alt="Output High Resolution View"
              className="max-w-full max-h-[92vh] object-contain rounded-2xl shadow-2xl border border-white/20"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>,
    document.body
  );
};
