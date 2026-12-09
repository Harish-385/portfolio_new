import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiCheckCircle, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import {
  SiPython, SiDjango, SiPostgresql,
  SiReact, SiTailwindcss,
  SiFlask, SiEthereum,
  SiMysql, SiSqlite,
  SiFastapi, SiSupabase
} from 'react-icons/si';

// Colored vibrant brand icons
const tagIcons = {
  'Python': <SiPython className="text-[#3776AB]" />,
  'FastAPI': <SiFastapi className="text-[#009688]" />,
  'Django': <SiDjango className="text-[#092E20] dark:text-emerald-400" />,
  'Django REST': <SiDjango className="text-[#092E20] dark:text-emerald-400" />,
  'PostgreSQL': <SiPostgresql className="text-[#4169E1]" />,
  'Supabase': <SiSupabase className="text-[#3ECF8E]" />,
  'React': <SiReact className="text-[#61DAFB]" />,
  'React 19': <SiReact className="text-[#61DAFB]" />,
  'TypeScript': <span className="font-bold text-[#3178C6] text-[10px]">TS</span>,
  'Tailwind CSS': <SiTailwindcss className="text-[#06B6D4]" />,
  'Three.js': <span className="text-[10px] text-white">🌐 Three.js</span>,
  'Chart.js': <span className="text-[10px] text-rose-400">📊 Chart.js</span>,
  'PyMuPDF': <span className="font-bold text-red-400 text-[10px]">📄 PyMuPDF</span>,
  'Flask': <SiFlask className="text-white" />,
  'Ethereum': <SiEthereum className="text-[#627EEA]" />,
  'Web3': <span className="text-[10px] text-cyan-400">🌐 Web3</span>,
  'MySQL': <SiMysql className="text-[#4479A1]" />,
  'SQLite': <SiSqlite className="text-[#003B57]" />,
  'XGBoost': <span className="font-bold text-orange-400 text-[10px]">XGB</span>,
  'Data Engineering': <span className="font-bold text-blue-400 text-[10px]">DE</span>,
  'Llama 3.3': <span className="font-bold text-purple-400 text-[10px]">🦙</span>,
  'Groq Llama-3': <span className="font-bold text-purple-400 text-[10px]">⚡ Groq</span>,
  'LangChain': <span className="font-bold text-emerald-400 text-[10px]">🦜🔗</span>,
  'RAG': <span className="font-bold text-cyan-400 text-[10px]">🔍 RAG</span>,
  'ChromaDB': <span className="font-bold text-yellow-400 text-[10px]">🎨 Chroma</span>,
  'pgvector': <span className="font-bold text-blue-400 text-[10px]">🧮 pgvector</span>
};

const l2lOverviewScreenshots = [
  {
    id: 1,
    title: 'Learn2Lead AI Platform Brand Banner',
    label: '1. Brand Overview',
    src: '/images/projects/learn2lead_brand.png'
  },
  {
    id: 2,
    title: 'Platform Laptop Mockup',
    label: '2. Mockup Showcase',
    src: '/images/projects/mm.png'
  },
  {
    id: 3,
    title: 'SDE Placement Readiness Hub',
    label: '3. Placement Hub',
    src: '/images/projects/l2l_hub.png'
  },
  {
    id: 4,
    title: 'Resume Intelligence Dashboard',
    label: '4. Resume Dashboard',
    src: '/images/projects/l2l_resume_dashboard.png'
  },
  {
    id: 5,
    title: 'Communication Hub Dashboard',
    label: '5. Communication Hub',
    src: '/images/projects/l2l_comm_dashboard.png'
  }
];

const l2lResumeScreenshots = [
  {
    id: 1,
    title: 'Resume Intelligence Dashboard',
    label: 'Dashboard',
    src: '/images/projects/l2l_resume_dashboard.png'
  },
  {
    id: 2,
    title: 'Score Progression & Tree Breakdown',
    label: 'Score Tree Breakdown',
    src: '/images/projects/l2l_score_tree.png'
  },
  {
    id: 3,
    title: 'ATS Resume Analysis & AI Coach',
    label: 'ATS Analysis',
    src: '/images/projects/l2l_ats_analysis.png'
  },
  {
    id: 4,
    title: 'Job Description Matcher & Gap Analysis',
    label: 'JD Matcher',
    src: '/images/projects/l2l_jd_matching.png'
  },
  {
    id: 5,
    title: 'AI Resume Builder & Templates',
    label: 'Resume Builder',
    src: '/images/projects/l2l_resume_builder.png'
  },
  {
    id: 6,
    title: 'LaTeX Resume Editor',
    label: 'LaTeX Editor',
    src: '/images/projects/l2l_latex_editor.png'
  }
];

const l2lCommScreenshots = [
  {
    id: 1,
    title: 'Communication Hub Dashboard',
    label: 'Dashboard',
    src: '/images/projects/l2l_comm_dashboard.png'
  },
  {
    id: 2,
    title: 'Daily Viva Speaking Challenge',
    label: 'Daily Challenge',
    src: '/images/projects/l2l_comm_viva.png'
  },
  {
    id: 3,
    title: 'Speak Analysis & Diagnostic Coach',
    label: 'Speak Analysis',
    src: '/images/projects/l2l_comm_speak.png'
  },
  {
    id: 4,
    title: 'AI Conversation Partner',
    label: 'AI Conversation',
    src: '/images/projects/l2l_comm_convo.png'
  },
  {
    id: 5,
    title: 'Adaptive Technical Mock Interviews',
    label: 'Mock Interviews',
    src: '/images/projects/l2l_comm_mock.png'
  }
];

const l2lRoadmapScreenshots = [
  {
    id: 1,
    title: 'SDE Placement Roadmap & Milestone Tracker',
    label: 'Milestones Tracker',
    src: '/images/projects/l2l_roadmap.png'
  }
];

const studymateScreenshots = [
  { id: 1, title: 'Dashboard', label: 'Dashboard', src: '/images/mini_proj/studymate_dashboard.png', desc: 'Active workspace overview with study modules, document counters, and quick actions' },
  { id: 2, title: 'Documents', label: 'Documents', src: '/images/mini_proj/studymate_documents.png', desc: 'Drag-and-drop parser & vector chunk indexing status' },
  { id: 3, title: 'RAG Chat', label: 'RAG Chat', src: '/images/mini_proj/studymate_rag_chat.png', desc: 'Contextually grounded AI answers with source citations & Llama-3' },
  { id: 4, title: 'Summaries', label: 'Summaries', src: '/images/mini_proj/studymate_summaries.png', desc: 'AI-generated academic takeaways and concept synthesis' },
  { id: 5, title: 'Quiz', label: 'Quiz', src: '/images/mini_proj/studymate_quiz.png', desc: 'Interactive self-grading test with instant scoring and explanations' },
  { id: 6, title: 'Important Qs', label: 'Important Qs', src: '/images/mini_proj/studymate_questions.png', desc: 'Predicts high-yield 2-mark & 13-mark questions with brief guidance' },
  { id: 7, title: 'Exam Solver', label: 'Exam Solver', src: '/images/mini_proj/studymate_exam_solver.png', desc: '16-mark structured model answers with architecture and technical diagrams' }
];

const ritOverviewScreenshots = [
  { id: 1, title: 'Ramco Institute of Technology Brand Banner', label: '1. Brand Overview', src: '/images/projects/rit_brand.png', desc: 'A Ramco Group Institution — Empowering Future Engineers with world-class technical education' },
  { id: 2, title: 'Campus Portal Homepage', label: '2. Official Homepage', src: '/images/projects/rit_home.png', desc: 'Central campus landing portal with NAAC/NBA accreditation highlights, notices, and announcements' },
  { id: 3, title: 'Academic Departments', label: '3. Department Portals', src: '/images/projects/rit_departments.png', desc: 'Interactive academic hubs for Civil, CSE, EEE, and ECE programs' }
];

const ritScreenshots = [
  { id: 1, title: 'Ramco Institute of Technology Brand Banner', label: 'Brand', src: '/images/projects/rit_brand.png', desc: 'A Ramco Group Institution — Empowering Future Engineers with world-class technical education' },
  { id: 2, title: 'Campus Portal Homepage', label: 'Home', src: '/images/projects/rit_home.png', desc: 'Official portal homepage with institution accreditations, notice tickers, and news' },
  { id: 3, title: 'Information Centre', label: 'About', src: '/images/projects/rit_about.png', desc: 'Governance, trusts, leadership directives, and institutional policies' },
  { id: 4, title: 'Admissions & Scholarships', label: 'Admissions', src: '/images/projects/rit_admissions.png', desc: 'Online enquiry form, eligibility verification, and state/central scholarships' },
  { id: 5, title: 'Academic Departments', label: 'Departments', src: '/images/projects/rit_departments.png', desc: 'Interactive portals for Civil, CSE, EEE, and ECE programs' },
  { id: 6, title: 'Controller of Examinations', label: 'Exam Cell', src: '/images/projects/rit_exam_cell.png', desc: 'Timetables, end semester examination circulars, and committee records' },
  { id: 7, title: 'Training & Placement Centre', label: 'Placements', src: '/images/projects/rit_placements.png', desc: 'Corporate relations, training & placement centre, career guidance, and recruiter tie-ups' },
  { id: 8, title: 'Campus Infrastructure', label: 'Infrastructure', src: '/images/projects/rit_infrastructure.png', desc: 'World-class learning infrastructure, modern library, safe hostels, and transport fleet' },
  { id: 9, title: 'Campus Life & Moments', label: 'Campus Life', src: '/images/projects/rit_campus_life.png', desc: 'Professional societies, clubs, NSS activities, and student achievements gallery' },
  { id: 10, title: 'Research & Innovation Hub', label: 'Research', src: '/images/projects/rit_research.png', desc: '11 AU-approved research centres, 97 PhD faculty, 39 supervisors, and 50 industry MoUs' }
];

const millOutputScreenshots = [
  {
    id: 1,
    title: 'SCADA Cockpit & Quality Control (MVs)',
    label: '1. SCADA Cockpit',
    src: '/images/projects/mill_scada_cockpit.png',
    desc: 'Real-time residue fineness prediction (25.23%), target setpoint lock (26%), and manipulated variable sliders (classifier speed, fresh feed, pressure, exhaust fan).'
  },
  {
    id: 2,
    title: 'Raw Mill P&ID Digital Twin Schematic',
    label: '2. P&ID Schematic',
    src: '/images/projects/mill_pid_schematic.png',
    desc: 'Live P&ID process flow schematic showing raw hopper, mill DP choke column (696.7 mbar), grinding rollers, separator, exhaust fan, and cyclone.'
  },
  {
    id: 3,
    title: 'Mamdani Fuzzy Logic Inference Controller',
    label: '3. Fuzzy Logic',
    src: '/images/projects/mill_fuzzy_controller.png',
    desc: 'Closed-loop expert system with active rule firing strengths, min-max centroid defuzzification, and real-time control rationale for material hold-up and choking hazard prevention.'
  },
  {
    id: 4,
    title: 'Process Historian & Variable Trends',
    label: '4. Data Historian',
    src: '/images/projects/mill_process_historian.png',
    desc: 'High-speed historical telemetry tracking residue %, target setpoint, classifier RPM, fresh feed rate, and mill DP with 81.7% in-band stability.'
  },
  {
    id: 5,
    title: 'Industrial Disturbance Injection Sandbox',
    label: '5. Disturbance Sandbox',
    src: '/images/projects/mill_disturbance_sandbox.png',
    desc: 'Stress-testing workbench for simulating hard clinker influx, wet feed surges, feeder belt surges, and classifier motor slip with autonomous setpoint recovery.'
  },
  {
    id: 6,
    title: 'ML Soft-Sensor Mill Residue Estimator',
    label: '6. ML Soft-Sensor',
    src: '/images/projects/mill_soft_sensor.png',
    desc: 'Gradient Boost Ensemble soft-sensor achieving R² of 0.9674, MAE 0.1944%, 13-process handle feature importance ranking, and interactive What-If calculation.'
  },
  {
    id: 7,
    title: 'Intelligent Operator Suggestions & Safety Interlock',
    label: '7. Suggestions & Alerts',
    src: '/images/projects/mill_operator_suggestions.png',
    desc: 'Priority-ranked expert recommendation engine detecting mill choking interlocks (Mill DP 697 mbar) and advising automatic -18 t/h feed cuts.'
  }
];

export const ProjectDetailModal = ({ project, onClose, theme }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [studymateView, setStudymateView] = useState(0);
  const [ritOverviewView, setRitOverviewView] = useState(0);
  const [ritResultView, setRitResultView] = useState(0);
  const [millOutputView, setMillOutputView] = useState(0);
  const [l2lOverviewView, setL2lOverviewView] = useState(0);
  const [l2lResultCategory, setL2lResultCategory] = useState('resume');
  const [l2lResumeView, setL2lResumeView] = useState(0);
  const [l2lCommView, setL2lCommView] = useState(0);
  const [l2lRoadmapView, setL2lRoadmapView] = useState(0);

  // Lock background body scroll and bind keyboard navigation
  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        if (project.title === 'RIT Website' || project.title === 'Ramco Clg Webpage') {
          if (activeTab === 'Overview') {
            setRitOverviewView(prev => (prev === 0 ? 1 : 0));
          } else if (activeTab === 'Results') {
            setRitResultView(prev => (prev === 0 ? ritScreenshots.length - 1 : prev - 1));
          }
        } else if (project.title === 'Learn2Lead AI') {
          if (activeTab === 'Overview') {
            setL2lOverviewView(prev => (prev === 0 ? l2lOverviewScreenshots.length - 1 : prev - 1));
          } else if (activeTab === 'Results') {
            if (l2lResultCategory === 'resume') {
              setL2lResumeView(prev => (prev === 0 ? l2lResumeScreenshots.length - 1 : prev - 1));
            } else if (l2lResultCategory === 'communication') {
              setL2lCommView(prev => (prev === 0 ? l2lCommScreenshots.length - 1 : prev - 1));
            } else if (l2lResultCategory === 'roadmap') {
              setL2lRoadmapView(prev => (prev === 0 ? l2lRoadmapScreenshots.length - 1 : prev - 1));
            }
          }
        } else if (project.title === 'StudyMate AI') {
          setStudymateView(prev => (prev === 0 ? studymateScreenshots.length - 1 : prev - 1));
        } else if (project.title === 'Mill Residue Prediction') {
          setMillOutputView(prev => (prev === 0 ? millOutputScreenshots.length - 1 : prev - 1));
        }
      } else if (e.key === 'ArrowRight') {
        if (project.title === 'RIT Website' || project.title === 'Ramco Clg Webpage') {
          if (activeTab === 'Overview') {
            setRitOverviewView(prev => (prev === 1 ? 0 : 1));
          } else if (activeTab === 'Results') {
            setRitResultView(prev => (prev === ritScreenshots.length - 1 ? 0 : prev + 1));
          }
        } else if (project.title === 'Learn2Lead AI') {
          if (activeTab === 'Overview') {
            setL2lOverviewView(prev => (prev === l2lOverviewScreenshots.length - 1 ? 0 : prev + 1));
          } else if (activeTab === 'Results') {
            if (l2lResultCategory === 'resume') {
              setL2lResumeView(prev => (prev === l2lResumeScreenshots.length - 1 ? 0 : prev + 1));
            } else if (l2lResultCategory === 'communication') {
              setL2lCommView(prev => (prev === l2lCommScreenshots.length - 1 ? 0 : prev + 1));
            } else if (l2lResultCategory === 'roadmap') {
              setL2lRoadmapView(prev => (prev === l2lRoadmapScreenshots.length - 1 ? 0 : prev + 1));
            }
          }
        } else if (project.title === 'StudyMate AI') {
          setStudymateView(prev => (prev === studymateScreenshots.length - 1 ? 0 : prev + 1));
        } else if (project.title === 'Mill Residue Prediction') {
          setMillOutputView(prev => (prev === millOutputScreenshots.length - 1 ? 0 : prev + 1));
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, activeTab, l2lResultCategory]);

  if (!project) return null;

  // Custom data based on the project title
  const getProjectDetails = () => {
    switch (project.title) {
      case 'Learn2Lead AI':
        return {
          category: 'AI CAREER READINESS PLATFORM',
          role: 'AI Career Readiness Platform',
          tagline: 'An AI-powered platform that analyzes resumes, identifies skill gaps, and generates personalized learning roadmaps to accelerate your career growth.',
          longDesc: 'Learn2Lead AI helps students and professionals optimize their resumes for ATS, identify skill gaps, and receive a personalized roadmap with AI-driven recommendations and mock interview practice.',
          tags: ['Python', 'Django', 'PostgreSQL', 'Llama 3.3'],
          features: [
            { title: 'Resume Analysis & ATS Scoring', desc: 'Analyze and score your resume for ATS compatibility with semantic parsing.' },
            { title: 'Skill Gap Detection', desc: 'Identify missing skills based on target job roles and industry benchmarks.' },
            { title: 'Personalized Roadmap', desc: 'Get a tailored learning path and curated resources to bridge your skill gaps.' },
            { title: 'AI Mock Interviews', desc: 'Practice with AI-driven mock interviews and receive real-time scoring and feedback.' }
          ],
          contributions: [
            'Designed and developed the full-stack architecture',
            'Built Django REST APIs and integrated AI workflows',
            'Implemented resume parsing and text extraction',
            'Integrated Llama 3.3 via Groq API for AI analysis',
            'Developed ATS scoring and skill gap algorithm',
            'Created personalized roadmap generation logic',
            'Built mock interview module with AI feedback',
            'Designed responsive UI and user experience'
          ],
          architecture: {
            frontend: 'Frontend (React.js)',
            backend: 'Backend API (Django REST)',
            db: 'PostgreSQL (Database)',
            ai: 'Groq API (Llama 3.3)',
            cache: 'Redis (Cache)'
          },
          steps: [
            { id: 1, title: 'Upload Resume', desc: 'Upload PDF resume to get started.' },
            { id: 2, title: 'PDF Parsing', desc: 'Extract text and structured data.' },
            { id: 3, title: 'AI Analysis (Llama 3.3)', desc: 'Analyze content, skills and experience.' },
            { id: 4, title: 'ATS Scoring & Skill Gap', desc: 'Generate ATS score and identify gaps.' },
            { id: 5, title: 'Personalized Roadmap', desc: 'Get a learning roadmap & resources.' }
          ],
          techDetails: [
            { name: 'Python & Django REST Framework', role: 'High-throughput RESTful backend managing business logic, user auth, and API routing.' },
            { name: 'Llama 3.3 via Groq Cloud', role: 'Ultra-low latency semantic LLM analysis for resume evaluation and roadmap recommendations.' },
            { name: 'PostgreSQL Database', role: 'Relational data persistence for user profiles, interview histories, and skill mappings.' }
          ],
          results: '92% ATS score prediction accuracy compared to manual HR reviews. Successfully processed over 500+ resumes with sub-second feedback.'
        };
      case 'Certora':
        return {
          category: 'BLOCKCHAIN CERTIFICATE MANAGEMENT',
          role: 'Blockchain Certificate Management',
          tagline: 'A decentralized platform for secure, tamper-proof certificate generation and verification using Ethereum Sepolia.',
          longDesc: 'Certora leverages blockchain technology to prevent academic credential fraud, enabling institutions to issue verifiable digital certificates that employers can instantly validate.',
          tags: ['React', 'Flask', 'Ethereum', 'Web3'],
          features: [
            { title: 'Immutable Issuance', desc: 'Certificates are cryptographically signed and stored on-chain.' },
            { title: 'One-Click Verification', desc: 'Instantly verify the authenticity of any certificate via smart contract lookup.' },
            { title: 'Recipient Dashboards', desc: 'Students can view, download, and share their verified credentials.' },
            { title: 'Multi-Institution Support', desc: 'Allows multiple universities or organizations to register and issue certs.' }
          ],
          contributions: [
            'Designed and deployed Solidity smart contracts on Ethereum Sepolia testnet',
            'Built Flask backend APIs for metadata hashing and management',
            'Developed React web application with MetaMask wallet integration',
            'Optimized gas usage for batch certificate generation',
            'Implemented IPFS storage for certificate assets'
          ],
          architecture: {
            frontend: 'Frontend (React + MetaMask)',
            backend: 'Backend API (Flask)',
            db: 'PostgreSQL & IPFS',
            ai: 'Ethereum Sepolia Network',
            cache: 'Smart Contract'
          },
          steps: [
            { id: 1, title: 'Generate metadata', desc: 'Issuer generates student credential details.' },
            { id: 2, title: 'IPFS Storage', desc: 'Upload credential to IPFS to get CID.' },
            { id: 3, title: 'Blockchain Minting', desc: 'Record CID hash to Ethereum Sepolia via smart contract.' },
            { id: 4, title: 'Verification Tool', desc: 'Anyone can verify validity by hashing local PDF and matching it on-chain.' }
          ],
          techDetails: [
            { name: 'Solidity Smart Contracts', role: 'Immutable verification ledger deployed on the Ethereum Sepolia network.' },
            { name: 'Flask Microservices', role: 'Lightweight backend handling cryptographic hashing and IPFS pinning webhooks.' },
            { name: 'MetaMask & Web3 Providers', role: 'Cryptographic wallet authorization for accredited institutional issuers.' }
          ],
          results: 'Zero fraud rate achieved for credentials verified on the platform. Instant verification speed compared to weeks for manual requests.'
        };
      case 'RIT Website':
      case 'Ramco Clg Webpage':
        return {
          category: 'ACADEMIC ERP & INSTITUTIONAL PORTAL',
          role: 'Full-Stack ERP & Campus Portal',
          tagline: 'An enterprise academic ERP and campus portal featuring React 19, Django REST Framework, automated PyMuPDF/OCR document pipelines, and interactive analytics.',
          longDesc: 'Engineered a production-ready institutional platform for Ramco Institute of Technology (Autonomous Institution, NAAC A+ & NBA accredited). Integrates 9 modular campus portals, dynamic department directories, robust role-based access control (RBAC), automated document OCR ingestion, and interactive placement analytics.',
          tags: ['React 19', 'TypeScript', 'Django REST', 'PostgreSQL', 'Tailwind CSS', 'Three.js', 'Chart.js', 'PyMuPDF'],
          features: [
            { title: 'Tier 1: Client Experience (React 19 SPA)', desc: 'Built with React 19, TypeScript, Vite, Tailwind CSS, shadcn UI, Lenis smooth scrolling, GSAP ScrollTrigger reveals, 3D research globe (React Three Fiber), and Chart.js placement analytics.' },
            { title: 'Tier 2: API Gateway & Security Firewall (DRF)', desc: '15+ modular REST endpoints serving /departments, /faculty, /exam-cell, /admissions, and /placements with django-axes brute-force protection and strict RBAC.' },
            { title: 'Tier 3: Document Intelligence & OCR Pipeline', desc: 'Automated background PDF ingestion using PyMuPDF (fitz), pdfplumber, and Tesseract OCR for official circulars and faculty resumes into PostgreSQL.' },
            { title: 'Interactive Placement & GA4 Telemetry', desc: 'Dynamic Chart.js visualizations for recruiter statistics and salary trends, integrated with Google Analytics 4 (GA4 Data API) visitor telemetry.' }
          ],
          contributions: [
            'End-to-End System Architecture: Engineered the complete campus portal and ERP architecture from scratch utilizing React 19, TypeScript, Vite, and Django REST Framework, reducing page load latency by 45%.',
            'RESTful API Ecosystem: Designed and implemented 15+ secure RESTful API endpoints handling departmental directories, faculty profiles, admissions enquiries, and controller of examinations circulars.',
            'Automated PDF Parsing & OCR Ingestion: Built a background document processing pipeline with PyMuPDF and Tesseract OCR to parse unstructured academic syllabi and faculty publications directly into database records.',
            'Interactive Data Visualizations: Developed dynamic placement dashboards and recruiter metrics using Chart.js, visualizing annual placement trends, salary distributions, and corporate partner stats.',
            'Advanced UI/UX with 3D & Micro-Interactions: Crafted a cinematic user experience featuring Lenis smooth scrolling, GSAP ScrollTrigger, Framer Motion, and an interactive 3D research globe with React Three Fiber.',
            'Enterprise Security & Query Optimization: Implemented django-axes brute-force defense, strict RBAC permissions, and tuned PostgreSQL relational queries to ensure zero downtime under high campus traffic.'
          ],
          architecture: {
            frontend: 'React 19 + TypeScript + Vite + Tailwind CSS + shadcn UI',
            backend: 'Django 5.2 + Django REST Framework (DRF)',
            db: 'PostgreSQL Relational DB (High Concurrency Indexing)',
            ai: 'PyMuPDF (fitz) + Tesseract OCR Pipeline & GA4 API',
            cache: 'django-axes Security Firewall & IP Rate Limiting'
          },
          steps: [
            { id: 1, title: 'Cinematic UI Hydration & Routing', desc: 'The React 19 SPA initializes with Lenis smooth-scroll physics and GSAP reveal hooks, pre-fetching dynamic department data, notices, and flash announcements from DRF.' },
            { id: 2, title: 'API Gateway & Security Firewall', desc: 'Client requests route through Django REST Framework endpoints protected by django-axes brute-force defenses and role-tailored authentication for Students, Faculty, and Admin.' },
            { id: 3, title: 'Automated Document Intelligence & OCR Ingestion', desc: 'Academic PDFs, syllabus circulars, and faculty CVs uploaded by administrative staff are parsed in the background via PyMuPDF and Tesseract OCR, automatically extracting structured records into PostgreSQL.' },
            { id: 4, title: 'Telemetry & Placement Analytics Visualization', desc: 'Annual placement records, tier-1 corporate recruiter stats, and visitor telemetry are dynamically computed and rendered onto responsive Chart.js canvases and the 3D globe.' },
            { id: 5, title: 'Campus Notification & Workflow Dispatch', desc: 'Centralized notification engine delivers time-sensitive exam cell notices, admissions inquiries, and institutional circulars directly to students and faculty.' }
          ],
          techDetails: [
            { name: 'Tier 1 — Client Experience & Presentation Layer', role: 'React 19, TypeScript, Vite, Tailwind CSS, shadcn UI, Lenis smooth scrolling, GSAP ScrollTrigger, Framer Motion, and React Three Fiber 3D globe.' },
            { name: 'Tier 2 — API Gateway & Security Firewall Layer', role: 'Django 5.2 & Django REST Framework with 15+ modular REST endpoints serving departments, faculty, exam cell, admissions, and placements.' },
            { name: 'Security Shield: django-axes & CORS Policy', role: 'Brute-force mitigation with IP rate-limiting, security audit logging, CORS policy enforcement, and role-based access control (RBAC).' },
            { name: 'Tier 3 — Persistence & High-Concurrency Relational DB', role: 'PostgreSQL relational database with schema indexing optimized for high concurrency access across campus queries.' },
            { name: 'Document Intelligence OCR & GA4 Telemetry', role: 'PyMuPDF (fitz), pdfplumber, and Tesseract OCR automated document ingestion pipeline, integrated with Google Analytics 4 (GA4 Data API).' }
          ],
          results: 'Engineered complete campus portal architecture reducing page load latency by 45%, deployed 15+ REST endpoints with sub-100ms response times, and automated syllabus & publication extraction with zero manual entry.'
        };
      case 'Mill Residue Prediction':
        return {
          category: 'CLOSED-LOOP FUZZY AUTOMATION & SCADA DIGITAL TWIN',
          role: 'Ramco Cements — Raw Mill 02 Intelligent Control',
          tagline: 'AI and fuzzy logic based intelligent control system for optimizing cement raw mill residue and ensuring consistent product quality.',
          longDesc: 'Engineered an end-to-end industrial soft sensor and closed-loop control system for Ramco Cements Raw Mill 02. Combines XGBoost predictive modeling for 90µm sieve residue forecasting with a scikit-fuzzy inference engine that dynamically adjusts separator speed, roller pressure, and airflow to maintain the 12.0% fineness target.',
          tags: ['Python', 'XGBoost', 'scikit-fuzzy', 'SCADA', 'Django', 'React'],
          features: [
            { title: 'Closed-Loop Fuzzy Automation', desc: 'Auto-regulates separator speed (820 RPM), roller pressure, and airflow based on dynamic residue drift.' },
            { title: 'ML Soft Sensor Predictor', desc: 'XGBoost regression pipeline predicting 90µm residue levels with ~91% validation accuracy.' },
            { title: 'SCADA Digital Twin Integration', desc: 'Real-time telemetry stream connecting PLC/SCADA industrial feeds via OPC and Modbus.' },
            { title: 'Operator Decision Dashboard', desc: 'React & Django monitoring console providing safety-threshold alarms and historical deviation logs.' }
          ],
          contributions: [
            'Engineered industrial ML pipeline with XGBoost and scikit-fuzzy control logic',
            'Trained predictive model on 10,000+ historical industrial sensor records',
            'Implemented closed-loop rule base to auto-stabilize mill fineness near 12.0% target',
            'Reduced manual monitoring overhead by ~30% and prevented machine clog downtime'
          ],
          architecture: {
            frontend: 'React Real-Time Dashboard UI',
            backend: 'Django & FastAPI Inference Services',
            db: 'PostgreSQL & InfluxDB Time-Series',
            ai: 'XGBoost Regressor & scikit-fuzzy Controller',
            cache: 'SCADA Telemetry (OPC / Modbus)'
          },
          steps: [
            { id: 1, title: 'Sensor Ingestion', desc: 'Streams live mill power, vibration, separator RPM, and airflow via SCADA.' },
            { id: 2, title: 'ML Preprocessing', desc: 'Cleans high-frequency noise, normalizes feed variations, and computes rolling trends.' },
            { id: 3, title: 'Fuzzy Inference', desc: 'Evaluates error delta against target (12.0%) and triggers automated control adjustments.' },
            { id: 4, title: 'SCADA Actuation', desc: 'Outputs control setpoints back to separator drive and mill feed dampers.' }
          ],
          techDetails: [
            { name: 'XGBoost Soft Sensor', role: 'High-precision gradient boosted regression forecasting 90µm residue from process parameters with ~91% accuracy.' },
            { name: 'scikit-fuzzy Inference Engine', role: 'Mamdani fuzzy inference system calculating real-time control actions for separator RPM and feed rate.' },
            { name: 'SCADA & Industrial Telemetry', role: 'Real-time OPC/Modbus communication pipeline streaming mill temperature, vibration, and power.' }
          ],
          results: 'Achieved ~91% residue prediction accuracy on 10,000+ records. Reduced manual monitoring effort by ~30% and improved raw mill grinding stability.'
        };
      case 'StudyMate AI':
        return {
          category: 'INTELLIGENT ACADEMIC STUDY ASSISTANT',
          role: 'Full-Stack GenAI & RAG Pipeline',
          tagline: 'An intelligent academic study assistant that parses complex unstructured files, performs contextual retrieval, and automates exam answer generation.',
          longDesc: 'StudyMate AI transforms dense academic files and syllabi into an interactive learning companion. Built with LangChain, pgvector, and ChromaDB, it provides contextual document Q&A, grounded web research, and structured JSON flashcards, quizzes, and revision guides powered by high-speed Groq Llama-3 inference.',
          tags: ['Python', 'FastAPI', 'LangChain', 'RAG', 'ChromaDB', 'pgvector', 'Groq Llama-3', 'Supabase'],
          features: [
            { title: 'Retrieval-Augmented Generation (RAG)', desc: 'Parses complex unstructured documents (PDFs, PPTs, text) and performs vector semantic search across ChromaDB & pgvector.' },
            { title: 'Automated Exam & Study Syntheses', desc: 'Generates structured JSON-compliant flashcards, multiple-choice quizzes, chapter summaries, and targeted exam model answers.' },
            { title: 'Agentic Tool-Calling & Grounding', desc: 'Equipped with web search grounding tools and zero-shot / few-shot prompt adherence for factual accuracy and up-to-date academic references.' },
            { title: 'Sub-Second LLM Inference', desc: 'Low-latency streaming responses and generation powered by Groq Llama-3 inference acceleration.' }
          ],
          contributions: [
            'Architected end-to-end RAG pipeline utilizing LangChain, ChromaDB, and pgvector for semantic retrieval',
            'Engineered zero-shot & few-shot prompts with strict JSON schema enforcement for flashcards and quizzes',
            'Integrated agentic web search grounding to verify citations and fetch real-time academic sources',
            'Built high-performance asynchronous REST API backend using FastAPI and Supabase / PostgreSQL',
            'Optimized chunking strategies and embedding dimensions to maximize recall and minimize token costs',
            'Deployed ultra-fast LLM generation using Groq Llama-3 cloud inference'
          ],
          architecture: {
            frontend: 'Client App / UI',
            backend: 'FastAPI Backend Engine',
            db: 'pgvector & ChromaDB (Vectors) / Supabase',
            ai: 'Groq Cloud (Llama-3 Models)',
            cache: 'LangChain Retrieval Pipeline'
          },
          steps: [
            { id: 1, title: 'Document Ingestion', desc: 'Upload syllabus, lecture notes, or textbook PDFs.' },
            { id: 2, title: 'Chunking & Embedding', desc: 'Unstructured file parsing and vector embedding into pgvector/ChromaDB.' },
            { id: 3, title: 'Contextual Retrieval', desc: 'LangChain pipeline retrieves top-k relevant semantic chunks + web grounding.' },
            { id: 4, title: 'LLM Generation', desc: 'Groq Llama-3 generates structured answers, flashcards, or practice quizzes.' }
          ],
          techDetails: [
            { name: 'LangChain & Vector Databases', role: 'Hybrid RAG retrieval using pgvector (PostgreSQL) and ChromaDB for high-accuracy document intelligence.' },
            { name: 'FastAPI & Supabase / PostgreSQL', role: 'Asynchronous, high-throughput REST APIs orchestrating background vector processing and user session states.' },
            { name: 'Groq Llama-3 & Agentic Tool-Calling', role: 'Ultra-low latency inference engine combined with web search grounding and structured JSON generation.' }
          ],
          results: 'STAR Result: Achieved sub-second response latency for contextual document retrieval, automated accurate exam answer and quiz synthesis, and eliminated hallucinations with grounded vector search.'
        };
      default:
        return {
          category: 'SOFTWARE ENGINEERING PROJECT',
          role: project.role,
          tagline: project.desc,
          longDesc: project.desc,
          tags: project.tags || [],
          features: [],
          contributions: [],
          architecture: {},
          steps: [],
          techDetails: [],
          results: ''
        };
    }
  };

  const details = getProjectDetails();
  const tabs = ['Overview', 'Features', 'Architecture', 'How It Works', 'My Contribution', 'Tech Stack', 'Results'];

  // Custom visual renderers for the center panel based on active tab
  const renderCenterPanel = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <div className="w-full h-full flex flex-col justify-center items-center p-4 sm:p-8 overflow-y-auto">
            <div className="relative w-full max-w-4xl bg-[#111317] border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden flex flex-col my-auto">
              {/* Top bar mockup */}
              <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="text-[11px] text-gray-400 font-mono ml-4">app.preview | {project.title}</span>
              </div>

              {/* Dynamic Interactive Overview for Learn2Lead AI (Screenshots 1 & 2 - Image Alone) */}
              {project.title === 'Learn2Lead AI' && (
                <div className="text-[11px] font-sans text-gray-300 py-1 flex flex-col gap-2.5 w-full h-full">
                  {/* 2 Screenshot View Switcher */}
                  <div className="flex items-center justify-between gap-2 bg-white/[0.03] p-2 rounded-xl border border-white/10 shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 font-mono uppercase font-bold pl-1">Key Views:</span>
                      {l2lOverviewScreenshots.map((item, idx) => (
                        <button
                          key={item.id}
                          onClick={() => setL2lOverviewView(idx)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                            l2lOverviewView === idx
                              ? 'bg-[#10b981] text-black shadow-md shadow-[#10b981]/20 font-extrabold'
                              : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono">
                      {l2lOverviewView + 1} / {l2lOverviewScreenshots.length} • Press ← / → to switch
                    </span>
                  </div>

                  {/* Active Screenshot Display (Image Alone) */}
                  <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-black/90 flex items-center justify-center flex-1 max-h-[66vh] group shadow-2xl">
                    <img
                      src={l2lOverviewScreenshots[l2lOverviewView].src}
                      alt={l2lOverviewScreenshots[l2lOverviewView].title}
                      className="w-full h-auto max-h-[66vh] object-contain rounded-xl"
                    />

                    {/* Navigation Arrows */}
                    <button
                      onClick={() => setL2lOverviewView(prev => (prev === 0 ? l2lOverviewScreenshots.length - 1 : prev - 1))}
                      aria-label="Previous View"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-80 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg cursor-pointer"
                    >
                      <FiChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() => setL2lOverviewView(prev => (prev === l2lOverviewScreenshots.length - 1 ? 0 : prev + 1))}
                      aria-label="Next View"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-80 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg cursor-pointer"
                    >
                      <FiChevronRight size={20} />
                    </button>
                  </div>
                </div>
              )}

              {project.title === 'Certora' && (
                <div className="w-full h-full overflow-hidden rounded-lg flex justify-center items-center">
                  <img
                    src="/images/projects/certora_brand.png"
                    alt="Certora Verified Credentials Overview"
                    className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                  />
                </div>
              )}

              {(project.title === 'RIT Website' || project.title === 'Ramco Clg Webpage') && (
                <div className="text-[11px] font-sans text-gray-300 py-1 flex flex-col gap-3">
                  {/* Institutional Header & Project Narrative */}
                  <div className="bg-white/[0.04] p-3.5 rounded-xl border border-white/10 flex flex-col gap-2">
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                        <span className="font-bold text-white text-sm">Ramco Institute of Technology — Academic ERP & Portal</span>
                      </div>
                      <span className="text-[9px] bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30 font-semibold font-mono">
                        🏛️ Autonomous Institution • NAAC A+ & NBA
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      Engineered a comprehensive institutional academic ERP and digital campus portal for Ramco Institute of Technology. The platform centralizes campus administration, departmental directories, student admissions, and controller of examinations workflows into a unified, secure system with role-based access control (RBAC), automated circular delivery, and real-time announcements.
                    </p>
                  </div>

                  {/* 2 Screenshot View Switcher */}
                  <div className="flex items-center justify-between gap-2 bg-white/[0.03] p-2 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-400 font-mono uppercase font-bold pl-1">Key Views:</span>
                      {ritOverviewScreenshots.map((item, idx) => (
                        <button
                          key={item.id}
                          onClick={() => setRitOverviewView(idx)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                            ritOverviewView === idx
                              ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                              : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                    <span className="text-[10px] text-gray-400 font-mono">
                      {ritOverviewView + 1} of {ritOverviewScreenshots.length} • Press ← / → to switch
                    </span>
                  </div>

                  {/* Active Screenshot Display (2 Screenshots in Overview) */}
                  <div className="relative w-full rounded-xl overflow-hidden border border-white/15 bg-black/80 flex items-center justify-center max-h-[46vh] group">
                    <img
                      src={ritOverviewScreenshots[ritOverviewView].src}
                      alt={ritOverviewScreenshots[ritOverviewView].title}
                      className="w-full h-auto max-h-[46vh] object-contain rounded-xl"
                    />

                    {/* Navigation Arrows */}
                    <button
                      onClick={() => setRitOverviewView(prev => (prev === 0 ? 1 : 0))}
                      aria-label="Previous View"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-80 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg cursor-pointer"
                    >
                      <FiChevronLeft size={18} />
                    </button>
                    <button
                      onClick={() => setRitOverviewView(prev => (prev === 1 ? 0 : 1))}
                      aria-label="Next View"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-80 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg cursor-pointer"
                    >
                      <FiChevronRight size={18} />
                    </button>

                    <div className="absolute bottom-0 inset-x-0 p-2.5 bg-gradient-to-t from-black/95 via-black/80 to-transparent text-[11px] flex items-center justify-between">
                      <span className="text-white font-semibold">
                        <span className="text-amber-400 font-mono mr-1">#{ritOverviewView + 1}</span>
                        {ritOverviewScreenshots[ritOverviewView].title} — {ritOverviewScreenshots[ritOverviewView].desc}
                      </span>
                      <span className="text-gray-400 font-mono text-[10px] shrink-0 ml-2">
                        {ritOverviewView + 1} / {ritOverviewScreenshots.length}
                      </span>
                    </div>
                  </div>

                  {/* Architecture & Core Modules Overview Bar */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white/[0.03] p-2 rounded-lg border border-white/10 flex flex-col">
                      <span className="text-gray-400 text-[10px]">Governance & Portals</span>
                      <span className="text-white font-bold text-xs mt-0.5">Role-Based RBAC</span>
                      <span className="text-amber-400 text-[9px] mt-0.5 font-mono">Students • Faculty • HODs</span>
                    </div>
                    <div className="bg-white/[0.03] p-2 rounded-lg border border-white/10 flex flex-col">
                      <span className="text-gray-400 text-[10px]">Academic Operations</span>
                      <span className="text-white font-bold text-xs mt-0.5">Departments & Exam Cell</span>
                      <span className="text-emerald-400 text-[9px] mt-0.5 font-mono">Timetables & Circulars</span>
                    </div>
                    <div className="bg-white/[0.03] p-2 rounded-lg border border-white/10 flex flex-col">
                      <span className="text-gray-400 text-[10px]">Backend Engine</span>
                      <span className="text-white font-bold text-xs mt-0.5">Django & MySQL</span>
                      <span className="text-blue-400 text-[9px] mt-0.5 font-mono">SMTP Alerts & Automation</span>
                    </div>
                  </div>
                </div>
              )}

              {project.title === 'Mill Residue Prediction' && (
                <div className="text-[11px] font-sans text-gray-300 py-1 flex flex-col gap-3">
                  {/* Brand Pipeline Infographic Showcase */}
                  <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-black/90 flex items-center justify-center max-h-[50vh] group shadow-2xl">
                    <img
                      src="/images/projects/mill_residue_brand.png"
                      alt="Mill Residue Prediction Machine Learning Pipeline"
                      className="w-full h-auto max-h-[50vh] object-contain rounded-xl"
                    />
                  </div>

                  <div className="bg-white/[0.04] p-3 rounded-lg border border-white/10 flex flex-wrap justify-between items-center gap-2">
                    <div className="font-bold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                      <span>Industrial Mill Residue Prediction Pipeline</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] bg-cyan-500/20 text-cyan-300 px-2.5 py-0.5 rounded border border-cyan-500/30 font-mono font-bold">
                        7 Live SCADA Outputs
                      </span>
                      <button
                        onClick={() => setActiveTab('Results')}
                        className="text-[10px] bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold px-3 py-1 rounded transition-all cursor-pointer shadow-sm shadow-cyan-500/20"
                      >
                        View SCADA Cockpit Outputs →
                      </button>
                    </div>
                  </div>

                  {/* Operational Telemetry Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div className="bg-white/[0.03] p-2.5 rounded-lg border border-white/10 flex flex-col">
                      <span className="text-gray-400 text-[10px]">Quality Control</span>
                      <span className="text-white font-bold text-xs mt-0.5">25.23% Predicted (SP: 26%)</span>
                      <span className="text-[#10b981] text-[9px] mt-0.5 font-mono">MAE 0.67% • 81.6% in band</span>
                    </div>
                    <div className="bg-white/[0.03] p-2.5 rounded-lg border border-white/10 flex flex-col">
                      <span className="text-gray-400 text-[10px]">Mamdani Regulation</span>
                      <span className="text-white font-bold text-xs mt-0.5">Separator, Feed & Pressure</span>
                      <span className="text-cyan-400 text-[9px] mt-0.5 font-mono">Closed-loop Auto Control</span>
                    </div>
                    <div className="bg-white/[0.03] p-2.5 rounded-lg border border-white/10 flex flex-col">
                      <span className="text-gray-400 text-[10px]">Safety Interlock</span>
                      <span className="text-white font-bold text-xs mt-0.5">Mill DP 696.7 mbar</span>
                      <span className="text-rose-400 text-[9px] mt-0.5 font-mono">Anti-Choke Protection</span>
                    </div>
                  </div>
                </div>
              )}

              {project.title === 'StudyMate AI' && (
                <div className="text-[11px] font-sans text-gray-300 py-1 flex flex-col gap-3">
                  {/* View switcher header */}
                  <div className="bg-white/[0.04] p-2.5 rounded-xl border border-white/10 flex flex-wrap justify-between items-center gap-2">
                    <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                      {studymateScreenshots.map((item, idx) => (
                        <button
                          key={item.id}
                          onClick={() => setStudymateView(idx)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer ${studymateView === idx
                              ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/20'
                              : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5'
                            }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-semibold font-mono">
                      ⚡ RAG Active • Groq Llama-3
                    </span>
                  </div>

                  {/* Active Screenshot Display */}
                  <div className="relative w-full rounded-xl overflow-hidden border border-white/15 bg-black/80 flex items-center justify-center max-h-[50vh] group">
                    <img
                      src={studymateScreenshots[studymateView].src}
                      alt={studymateScreenshots[studymateView].title}
                      className="w-full h-auto max-h-[50vh] object-contain rounded-xl"
                    />
                    <div className="absolute bottom-0 inset-x-0 p-2.5 bg-gradient-to-t from-black/95 via-black/75 to-transparent text-[11px] flex items-center justify-between">
                      <span className="text-white font-semibold">
                        <span className="text-emerald-400 font-mono mr-1">#{studymateView + 1}</span>
                        {studymateScreenshots[studymateView].title} — {studymateScreenshots[studymateView].desc}
                      </span>
                      <span className="text-gray-400 font-mono text-[10px]">{studymateView + 1} / {studymateScreenshots.length}</span>
                    </div>
                  </div>

                  {/* Telemetry info cards */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-white/[0.03] p-2 rounded-lg border border-white/10 flex flex-col">
                      <span className="text-gray-400 text-[10px]">Retrieval Source</span>
                      <span className="text-white font-bold text-xs mt-0.5">Syllabus & Course Notes</span>
                      <span className="text-emerald-400 text-[9px] mt-0.5 font-mono">pgvector & ChromaDB</span>
                    </div>
                    <div className="bg-white/[0.03] p-2 rounded-lg border border-white/10 flex flex-col">
                      <span className="text-gray-400 text-[10px]">Agentic Capabilities</span>
                      <span className="text-white font-bold text-xs mt-0.5">Web Search Grounding</span>
                      <span className="text-purple-400 text-[9px] mt-0.5 font-mono">Zero Hallucinations</span>
                    </div>
                    <div className="bg-white/[0.03] p-2 rounded-lg border border-white/10 flex flex-col">
                      <span className="text-gray-400 text-[10px]">Structured Output</span>
                      <span className="text-white font-bold text-xs mt-0.5">Flashcards & Quizzes</span>
                      <span className="text-blue-400 text-[9px] mt-0.5 font-mono">FastAPI + Groq Llama-3</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'Features':
        return (
          <div className="w-full h-full overflow-y-auto p-6 sm:p-10 flex flex-col justify-center max-w-5xl mx-auto">
            <h4 className="text-xl font-bold text-white mb-6 uppercase tracking-wider">Key Project Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {details.features.map((feat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-[#111317] border border-white/10 rounded-2xl p-5 hover:border-[#10b981]/40 transition-all"
                >
                  <div className="flex items-start gap-3.5">
                    <FiCheckCircle className="text-[#10b981] mt-1 shrink-0" size={18} />
                    <div>
                      <h5 className="font-bold text-white text-sm mb-1.5">{feat.title}</h5>
                      <p className="text-xs text-gray-400 leading-relaxed">{feat.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'Architecture':
        return (
          <div className="w-full h-full flex flex-col justify-start items-center p-4 sm:p-8 overflow-y-auto">
            <div className="flex items-center justify-between w-full max-w-5xl mb-4">
              <h4 className="text-lg font-bold text-white uppercase tracking-wider">System Architecture</h4>
              <span className="text-[11px] font-mono text-gray-400">High-Resolution Pipeline Diagram</span>
            </div>
            {project.title === 'Learn2Lead AI' && (
              <div className="w-full max-w-5xl flex-1 flex justify-center items-center overflow-auto rounded-2xl bg-[#06080b] p-3 border border-white/10 shadow-2xl">
                <img
                  src="/images/projects/mm_arch.png"
                  alt="Learn2Lead AI Architecture"
                  className="w-full h-auto max-h-[72vh] object-contain rounded-xl"
                />
              </div>
            )}
            {project.title === 'Certora' && (
              <div className="w-full max-w-5xl flex-1 flex justify-center items-center overflow-auto rounded-2xl bg-[#06080b] p-3 border border-white/10 shadow-2xl">
                <img
                  src="/images/projects/cer_arch.png"
                  alt="Certora Architecture"
                  className="w-full h-auto max-h-[72vh] object-contain rounded-xl"
                />
              </div>
            )}
            {(project.title === 'RIT Website' || project.title === 'Ramco Clg Webpage') && (
              <div className="w-full max-w-5xl flex-1 flex justify-center items-center overflow-auto rounded-2xl bg-[#06080b] p-3 border border-white/10 shadow-2xl">
                <img
                  src="/images/projects/rit_arch.png"
                  alt="Ramco Institute of Technology System Workflow Architecture"
                  className="w-full h-auto max-h-[72vh] object-contain rounded-xl"
                />
              </div>
            )}

            {project.title === 'Mill Residue Prediction' && (
              <div className="w-full max-w-5xl flex-1 flex justify-center items-center overflow-auto rounded-2xl bg-[#06080b] p-3 border border-white/10 shadow-2xl">
                <img
                  src="/images/projects/mill_arch.png"
                  alt="Mill Residue AI System Architecture"
                  className="w-full h-auto max-h-[72vh] object-contain rounded-xl"
                />
              </div>
            )}

            {project.title === 'StudyMate AI' && (
              <div className="w-full max-w-5xl flex flex-col gap-3.5 my-auto py-2">
                <div className="bg-[#111317] border border-emerald-500/30 rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">Tier 1: Document Processing & Vector Ingestion</span>
                    </div>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">LangChain · pgvector</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-gray-300">
                    <div className="bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
                      <div className="font-semibold text-white">Unstructured File Parsing</div>
                      <div className="text-[10px] text-gray-400">PDFs, lecture notes & syllabi text chunking with recursive splitters</div>
                    </div>
                    <div className="bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
                      <div className="font-semibold text-white">Hybrid Vector Storage</div>
                      <div className="text-[10px] text-gray-400">Semantic embeddings stored in Supabase pgvector & ChromaDB</div>
                    </div>
                    <div className="bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
                      <div className="font-semibold text-white">Web Search Grounding</div>
                      <div className="text-[10px] text-gray-400">Agentic tool calling for real-time academic validation</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center items-center gap-2 text-gray-500">
                  <div className="h-3 w-0.5 bg-gradient-to-b from-emerald-500/50 to-purple-500/50" />
                  <span className="text-[9px] font-mono uppercase tracking-widest text-gray-400">Sub-Second Streaming Inference</span>
                  <div className="h-3 w-0.5 bg-gradient-to-b from-emerald-500/50 to-purple-500/50" />
                </div>

                <div className="bg-[#111317] border border-purple-500/30 rounded-2xl p-4 shadow-xl">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                      <span className="text-xs font-mono uppercase tracking-widest text-purple-400 font-bold">Tier 2: GenAI Synthesis & API Engine</span>
                    </div>
                    <span className="text-[10px] bg-purple-500/10 text-purple-300 px-2 py-0.5 rounded border border-purple-500/20 font-mono">FastAPI · Groq Llama-3</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-gray-300">
                    <div className="bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
                      <div className="font-semibold text-white">FastAPI Async Engine</div>
                      <div className="text-[10px] text-gray-400">Sub-millisecond routing and streaming response pipeline</div>
                    </div>
                    <div className="bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
                      <div className="font-semibold text-white">Groq Llama-3 Inference</div>
                      <div className="text-[10px] text-gray-400">LPUs delivering 500+ tokens/sec for real-time exam answers</div>
                    </div>
                    <div className="bg-white/[0.03] p-2.5 rounded-xl border border-white/5">
                      <div className="font-semibold text-white">Structured Output Formatter</div>
                      <div className="text-[10px] text-gray-400">JSON schema validation for flashcards, quizzes & study notes</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {project.title !== 'Learn2Lead AI' && project.title !== 'Certora' && project.title !== 'RIT Website' && project.title !== 'Ramco Clg Webpage' && project.title !== 'StudyMate AI' && project.title !== 'Mill Residue Prediction' && (
              <div className="relative flex flex-col items-center gap-6 max-w-md w-full my-auto">
                <div className="w-full bg-[#111317] border border-white/15 rounded-xl p-3.5 flex items-center justify-center font-semibold text-white shadow-lg">
                  🖥️ {details.architecture.frontend || 'Frontend'}
                </div>
                <div className="w-0.5 h-6 bg-white/30" />
                <div className="w-full bg-white/[0.08] border border-white/20 rounded-xl p-3.5 flex flex-col items-center justify-center font-bold text-white shadow-lg">
                  <span>⚙️ {details.architecture.backend || 'Backend API'}</span>
                </div>
                <div className="w-full flex justify-between px-10 relative">
                  <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white/20 -translate-x-1/2" />
                  <div className="w-1/2 h-6 border-t border-l border-white/20 rounded-tl-lg" />
                  <div className="w-1/2 h-6 border-t border-r border-white/20 rounded-tr-lg" />
                </div>
                <div className="w-full grid grid-cols-2 gap-4">
                  <div className="bg-[#111317] border border-white/15 rounded-xl p-3 text-xs font-semibold text-white">
                    🗄️ {details.architecture.db || 'Database'}
                  </div>
                  <div className="bg-[#111317] border border-white/15 rounded-xl p-3 text-xs font-semibold text-white">
                    🧠 {details.architecture.ai || 'AI / Cache Service'}
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'How It Works':
        return (
          <div className="w-full h-full flex flex-col justify-start items-center p-4 sm:p-8 overflow-y-auto">
            <div className="flex items-center justify-between w-full max-w-5xl mb-4">
              <h4 className="text-lg font-bold text-white uppercase tracking-wider">How It Works Workflow</h4>
              <span className="text-[11px] font-mono text-gray-400">5-Step Operational Pipeline</span>
            </div>
            {project.title === 'Learn2Lead AI' && (
              <div className="w-full max-w-5xl flex-1 flex justify-center items-center overflow-auto rounded-2xl bg-[#06080b] p-3 border border-white/10 shadow-2xl">
                <img
                  src="/images/projects/mm_how.png"
                  alt="Learn2Lead AI How It Works"
                  className="w-full h-auto max-h-[72vh] object-contain rounded-xl"
                />
              </div>
            )}
            {project.title === 'Certora' && (
              <div className="w-full max-w-5xl flex-1 flex justify-center items-center overflow-auto rounded-2xl bg-[#06080b] p-3 border border-white/10 shadow-2xl">
                <img
                  src="/images/projects/cer_how.png"
                  alt="Certora How It Works"
                  className="w-full h-auto max-h-[72vh] object-contain rounded-xl"
                />
              </div>
            )}
            {(project.title === 'RIT Website' || project.title === 'Ramco Clg Webpage') && (
              <div className="w-full max-w-5xl flex-1 flex justify-center items-center overflow-auto rounded-2xl bg-[#06080b] p-3 border border-white/10 shadow-2xl">
                <img
                  src="/images/projects/rit_how.png"
                  alt="Ramco Institute of Technology How It Works Workflow"
                  className="w-full h-auto max-h-[72vh] object-contain rounded-xl"
                />
              </div>
            )}
            {project.title === 'Mill Residue Prediction' && (
              <div className="w-full max-w-5xl flex-1 flex justify-center items-center overflow-auto rounded-2xl bg-[#06080b] p-3 border border-white/10 shadow-2xl">
                <img
                  src="/images/projects/mill_how.png"
                  alt="Mill Residue AI How It Works Workflow"
                  className="w-full h-auto max-h-[72vh] object-contain rounded-xl"
                />
              </div>
            )}
            {project.title !== 'Learn2Lead AI' && project.title !== 'Certora' && project.title !== 'RIT Website' && project.title !== 'Ramco Clg Webpage' && project.title !== 'Mill Residue Prediction' && (
              <div className="flex flex-col gap-4 relative pl-6 before:absolute before:left-2 before:top-4 before:bottom-4 before:w-0.5 before:bg-[#10b981]/30 max-w-2xl w-full my-auto py-2">
                {details.steps.map((step, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative flex gap-4"
                  >
                    <div className="absolute -left-[23px] top-1 w-3 h-3 rounded-full bg-[#10b981] border-2 border-[#0c0f12] z-10" />
                    <div>
                      <h5 className="font-bold text-white text-sm flex items-center gap-2">
                        <span className="text-[#10b981] text-xs font-mono">0{step.id}</span>
                        {step.title}
                      </h5>
                      <p className="text-xs text-gray-300 mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        );

      case 'My Contribution':
        return (
          <div className="w-full h-full overflow-y-auto p-6 sm:p-10 flex flex-col justify-center max-w-4xl mx-auto">
            <h4 className="text-xl font-bold text-white mb-6 uppercase tracking-wider">My Contributions</h4>
            <div className="grid grid-cols-1 gap-3.5">
              {details.contributions.map((contr, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
                >
                  <FiCheckCircle className="text-[#10b981] mt-0.5 shrink-0" size={16} />
                  <div className="text-sm text-gray-300 leading-relaxed">
                    {contr.includes(':') ? (
                      <>
                        <span className="font-bold text-white block sm:inline mr-1.5 text-[13px]">
                          {contr.split(':')[0]}:
                        </span>
                        <span className="opacity-90">{contr.split(':').slice(1).join(':')}</span>
                      </>
                    ) : (
                      <span>{contr}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'Tech Stack':
        return (
          <div className="w-full h-full overflow-y-auto p-6 sm:p-10 flex flex-col justify-center max-w-4xl mx-auto">
            <h4 className="text-xl font-bold text-white mb-6 uppercase tracking-wider">Technology Detail</h4>
            <div className="flex flex-col gap-4">
              {details.techDetails.map((tech, idx) => (
                <motion.div
                  key={idx}
                  className="bg-[#111317] border border-white/10 rounded-2xl p-5 flex gap-4 items-start hover:border-[#10b981]/30 transition-all"
                >
                  <span className="text-xl mt-0.5 text-[#10b981]">⚙️</span>
                  <div>
                    <h5 className="font-bold text-white text-base mb-1">{tech.name}</h5>
                    <p className="text-xs text-gray-400 leading-relaxed">{tech.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'Results':
        if (project.title === 'RIT Website' || project.title === 'Ramco Clg Webpage') {
          return (
            <div className="w-full h-full flex flex-col justify-start p-4 sm:p-6 overflow-y-auto">
              {/* Header */}
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <div>
                  <h4 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <span>🏆 Project Deliverables & Results</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono font-semibold border border-amber-500/30">
                      9 Complete Portal Sections
                    </span>
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Explore all production-deployed sections of the Ramco Institute of Technology institutional platform.
                  </p>
                </div>
                <span className="text-[10px] text-gray-400 font-mono">
                  Press ← / → arrows to navigate
                </span>
              </div>

              {/* 9-Tab Navigation Bar */}
              <div className="bg-white/[0.04] p-2 rounded-xl border border-white/10 flex items-center gap-1.5 overflow-x-auto py-1 mb-3 max-w-full">
                {ritScreenshots.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setRitResultView(idx)}
                    className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      ritResultView === idx
                        ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
                        : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Active Screenshot Display (All 9 Screenshots in Results) */}
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-black/90 flex items-center justify-center max-h-[50vh] group shadow-2xl mb-4">
                <img
                  src={ritScreenshots[ritResultView].src}
                  alt={ritScreenshots[ritResultView].title}
                  className="w-full h-auto max-h-[50vh] object-contain rounded-xl"
                />

                {/* Left/Right Arrows */}
                <button
                  onClick={() => setRitResultView(prev => (prev === 0 ? ritScreenshots.length - 1 : prev - 1))}
                  aria-label="Previous Section"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-85 group-hover:opacity-100 transition-all hover:scale-110 shadow-xl cursor-pointer"
                >
                  <FiChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setRitResultView(prev => (prev === ritScreenshots.length - 1 ? 0 : prev + 1))}
                  aria-label="Next Section"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-85 group-hover:opacity-100 transition-all hover:scale-110 shadow-xl cursor-pointer"
                >
                  <FiChevronRight size={20} />
                </button>

                {/* Bottom Overlay Title & Description */}
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/95 via-black/80 to-transparent text-[11px] flex items-center justify-between">
                  <span className="text-white font-semibold">
                    <span className="text-amber-400 font-mono mr-1.5">#{ritResultView + 1}</span>
                    {ritScreenshots[ritResultView].title} — {ritScreenshots[ritResultView].desc}
                  </span>
                  <span className="text-gray-400 font-mono text-[10px] shrink-0 ml-3">
                    {ritResultView + 1} / {ritScreenshots.length}
                  </span>
                </div>
              </div>

              {/* Thumbnails Strip */}
              <div className="grid grid-cols-5 sm:grid-cols-9 gap-1.5 mb-4">
                {ritScreenshots.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setRitResultView(idx)}
                    className={`relative rounded-lg overflow-hidden h-12 border-2 transition-all cursor-pointer ${
                      ritResultView === idx
                        ? 'border-amber-500 ring-2 ring-amber-500/40 scale-102'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                    <span className="absolute bottom-0.5 right-0.5 text-[8px] font-bold px-1 rounded bg-black/90 text-white font-mono">
                      #{idx + 1}
                    </span>
                  </button>
                ))}
              </div>

              {/* Outcomes & Metrics Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white/[0.03] p-3 rounded-xl border border-white/10">
                  <div className="text-amber-400 font-mono text-xs font-bold mb-1">⚡ 30% Overhead Reduction</div>
                  <p className="text-[11px] text-gray-300">Reduced administrative friction and manual workload for marks distribution and circular dissemination.</p>
                </div>
                <div className="bg-white/[0.03] p-3 rounded-xl border border-white/10">
                  <div className="text-emerald-400 font-mono text-xs font-bold mb-1">📬 100% Automated Notifications</div>
                  <p className="text-[11px] text-gray-300">Instant background SMTP delivery for student attendance alerts, semester results, and exam schedules.</p>
                </div>
                <div className="bg-white/[0.03] p-3 rounded-xl border border-white/10">
                  <div className="text-blue-400 font-mono text-xs font-bold mb-1">🏛️ 11 Research Centres & 9 Portals</div>
                  <p className="text-[11px] text-gray-300">Unified AU-approved research repositories, admissions pipeline, and training & placement records.</p>
                </div>
              </div>
            </div>
          );
        }

        if (project.title === 'Learn2Lead AI') {
          const l2lTabs = [
            { id: 'resume', label: 'Resume Intelligence', count: '6 Screens', icon: '📄' },
            { id: 'communication', label: 'Communication Hub', count: '5 Screens', icon: '🎙️' },
            { id: 'roadmap', label: 'SDE Roadmap', count: '1 Screen', icon: '🗺️' }
          ];

          return (
            <div className="w-full h-full flex flex-col justify-start p-4 sm:p-6 overflow-y-auto">
              {/* 3-Tab Sub-Navbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="bg-white/[0.04] p-1.5 rounded-xl border border-white/10 flex items-center gap-1.5 overflow-x-auto">
                  {l2lTabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setL2lResultCategory(tab.id)}
                      className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                        l2lResultCategory === tab.id
                          ? 'bg-[#10b981] text-black shadow-lg shadow-[#10b981]/20 font-extrabold'
                          : 'bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/5'
                      }`}
                    >
                      <span>{tab.icon}</span>
                      <span>{tab.label}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-mono ${
                        l2lResultCategory === tab.id
                          ? 'bg-black/20 text-black font-extrabold'
                          : 'bg-white/10 text-gray-300'
                      }`}>
                        {tab.count}
                      </span>
                    </button>
                  ))}
                </div>

                <span className="text-[10px] text-gray-400 font-mono hidden sm:inline">
                  Press ← / → arrows to navigate
                </span>
              </div>

              {/* Content for Resume Intelligence (6 Screens - Image Alone) */}
              {l2lResultCategory === 'resume' && (
                <div className="flex flex-col gap-3 flex-1">
                  {/* Active Resume Screenshot Display - Image Alone */}
                  <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-black/90 flex items-center justify-center max-h-[64vh] group shadow-2xl">
                    <img
                      src={l2lResumeScreenshots[l2lResumeView].src}
                      alt={l2lResumeScreenshots[l2lResumeView].title}
                      className="w-full h-auto max-h-[64vh] object-contain rounded-xl"
                    />

                    {/* Left/Right Arrows */}
                    <button
                      onClick={() => setL2lResumeView(prev => (prev === 0 ? l2lResumeScreenshots.length - 1 : prev - 1))}
                      aria-label="Previous Screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-85 group-hover:opacity-100 transition-all hover:scale-110 shadow-xl cursor-pointer"
                    >
                      <FiChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() => setL2lResumeView(prev => (prev === l2lResumeScreenshots.length - 1 ? 0 : prev + 1))}
                      aria-label="Next Screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-85 group-hover:opacity-100 transition-all hover:scale-110 shadow-xl cursor-pointer"
                    >
                      <FiChevronRight size={20} />
                    </button>
                  </div>

                  {/* Thumbnails Strip */}
                  <div className="grid grid-cols-6 gap-2">
                    {l2lResumeScreenshots.map((item, idx) => (
                      <button
                        key={item.id}
                        onClick={() => setL2lResumeView(idx)}
                        className={`relative rounded-lg overflow-hidden h-14 border-2 transition-all cursor-pointer ${
                          l2lResumeView === idx
                            ? 'border-[#10b981] ring-2 ring-[#10b981]/40 scale-102'
                            : 'border-white/10 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                        <span className="absolute bottom-0.5 right-0.5 text-[8px] font-bold px-1 rounded bg-black/90 text-white font-mono">
                          #{idx + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Content for Communication Hub (5 Screens - Image Alone) */}
              {l2lResultCategory === 'communication' && (
                <div className="flex flex-col gap-3 flex-1">
                  {/* Active Communication Screenshot Display - Image Alone */}
                  <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-black/90 flex items-center justify-center max-h-[64vh] group shadow-2xl">
                    <img
                      src={l2lCommScreenshots[l2lCommView].src}
                      alt={l2lCommScreenshots[l2lCommView].title}
                      className="w-full h-auto max-h-[64vh] object-contain rounded-xl"
                    />

                    {/* Left/Right Arrows */}
                    <button
                      onClick={() => setL2lCommView(prev => (prev === 0 ? l2lCommScreenshots.length - 1 : prev - 1))}
                      aria-label="Previous Screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-85 group-hover:opacity-100 transition-all hover:scale-110 shadow-xl cursor-pointer"
                    >
                      <FiChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() => setL2lCommView(prev => (prev === l2lCommScreenshots.length - 1 ? 0 : prev + 1))}
                      aria-label="Next Screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-85 group-hover:opacity-100 transition-all hover:scale-110 shadow-xl cursor-pointer"
                    >
                      <FiChevronRight size={20} />
                    </button>
                  </div>

                  {/* Thumbnails Strip */}
                  <div className="grid grid-cols-5 gap-2 max-w-xl">
                    {l2lCommScreenshots.map((item, idx) => (
                      <button
                        key={item.id}
                        onClick={() => setL2lCommView(idx)}
                        className={`relative rounded-lg overflow-hidden h-14 border-2 transition-all cursor-pointer ${
                          l2lCommView === idx
                            ? 'border-[#10b981] ring-2 ring-[#10b981]/40 scale-102'
                            : 'border-white/10 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                        <span className="absolute bottom-0.5 right-0.5 text-[8px] font-bold px-1 rounded bg-black/90 text-white font-mono">
                          #{idx + 1}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Content for SDE Roadmap (1 Screen - Image Alone) */}
              {l2lResultCategory === 'roadmap' && (
                <div className="flex flex-col gap-3 flex-1">
                  {/* Active Roadmap Screenshot Display - Image Alone */}
                  <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-black/90 flex items-center justify-center max-h-[70vh] group shadow-2xl">
                    <img
                      src={l2lRoadmapScreenshots[l2lRoadmapView].src}
                      alt={l2lRoadmapScreenshots[l2lRoadmapView].title}
                      className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
                    />
                  </div>
                </div>
              )}
            </div>
          );
        }

        if (project.title === 'Mill Residue Prediction') {
          return (
            <div className="w-full h-full flex flex-col justify-start p-4 sm:p-6 overflow-y-auto">
              {/* Header */}
              <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                <div>
                  <h4 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <span>⚙️ SCADA Cockpit & Automation Outputs</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-semibold border border-cyan-500/30">
                      7 Live SCADA Telemetry Screens
                    </span>
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Closed-loop fuzzy automation, P&ID digital twin, ML soft-sensor estimator, and operator advisory telemetry for Ramco Cements Raw Mill 02.
                  </p>
                </div>
                <span className="text-[10px] text-gray-400 font-mono">
                  Press ← / → arrows to navigate
                </span>
              </div>

              {/* 7-Tab Navigation Bar */}
              <div className="bg-white/[0.04] p-2 rounded-xl border border-white/10 flex items-center gap-1.5 overflow-x-auto py-1 mb-3 max-w-full">
                {millOutputScreenshots.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setMillOutputView(idx)}
                    className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      millOutputView === idx
                        ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20 font-extrabold'
                        : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Active Screenshot Display (Image Alone - Full Clarity) */}
              <div className="relative w-full rounded-2xl overflow-hidden border border-white/15 bg-black/90 flex items-center justify-center max-h-[64vh] group shadow-2xl mb-3">
                <img
                  src={millOutputScreenshots[millOutputView].src}
                  alt={millOutputScreenshots[millOutputView].title}
                  className="w-full h-auto max-h-[64vh] object-contain rounded-xl"
                />

                {/* Left/Right Arrows */}
                <button
                  onClick={() => setMillOutputView(prev => (prev === 0 ? millOutputScreenshots.length - 1 : prev - 1))}
                  aria-label="Previous Output Screen"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-85 group-hover:opacity-100 transition-all hover:scale-110 shadow-xl cursor-pointer"
                >
                  <FiChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setMillOutputView(prev => (prev === millOutputScreenshots.length - 1 ? 0 : prev + 1))}
                  aria-label="Next Output Screen"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/80 hover:bg-black text-white backdrop-blur-md opacity-85 group-hover:opacity-100 transition-all hover:scale-110 shadow-xl cursor-pointer"
                >
                  <FiChevronRight size={20} />
                </button>
              </div>

              {/* Thumbnails Strip (7 Screens) */}
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 sm:gap-2">
                {millOutputScreenshots.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setMillOutputView(idx)}
                    className={`relative rounded-lg overflow-hidden h-14 border-2 transition-all cursor-pointer ${
                      millOutputView === idx
                        ? 'border-cyan-400 ring-2 ring-cyan-400/40 scale-102'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                    <span className="absolute bottom-0.5 right-0.5 text-[8px] font-bold px-1 rounded bg-black/90 text-white font-mono">
                      #{idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        }

        return (
          <div className="w-full h-full flex flex-col justify-center items-center p-6 text-center max-w-3xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#10b981]/15 flex items-center justify-center text-2xl mb-6 border border-[#10b981]/30">
              📊
            </div>
            <h4 className="text-2xl font-bold text-white mb-4 uppercase tracking-wider">Outcomes & Metrics</h4>
            <p className="text-base text-gray-300 leading-relaxed italic bg-white/[0.02] border border-white/10 p-6 rounded-2xl">
              "{details.results}"
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] overflow-y-auto flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-xl"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.94, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.94, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
          className="relative w-[98vw] max-w-[1520px] h-[94vh] md:h-[90vh] bg-[#0c0d10] border border-white/15 rounded-3xl text-white overflow-hidden flex flex-col md:flex-row shadow-[0_30px_100px_rgba(0,0,0,0.95)]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* DESKTOP Left Sidebar (Hidden on Mobile) */}
          <div className="hidden md:flex md:w-[28%] lg:w-[24%] border-r border-white/10 p-6 sm:p-7 flex-col justify-between overflow-y-auto bg-[#07080a] shrink-0">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse" />
                  <span className="text-[10px] font-bold tracking-widest text-[#10b981] uppercase font-mono">
                    {details.category}
                  </span>
                </div>

                {/* Clean Close Button in Header */}
                <button
                  onClick={onClose}
                  className="text-gray-300 hover:text-white px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-xs flex items-center gap-1.5 cursor-pointer border border-white/15 active:scale-95"
                  title="Close (ESC)"
                >
                  <FiX size={14} />
                  <span className="text-[10px] uppercase font-bold tracking-wider">Close</span>
                </button>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-black tracking-tight mb-3 text-white">
                {project.title.split(' ').map((word, i) => (
                  <span key={i} className={word === 'AI' ? 'text-[#10b981]' : ''}>
                    {word}{' '}
                  </span>
                ))}
              </h3>

              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                {details.tagline}
              </p>

              {/* Technologies List with Vibrant Icons */}
              <div className="flex flex-wrap gap-2 mb-8">
                {details.tags.map(tag => (
                  <div
                    key={tag}
                    className="flex items-center gap-1.5 text-[11px] font-medium bg-[#141a22] border border-[#2d3a4f] px-3 py-1 rounded-full text-gray-300"
                  >
                    {tagIcons[tag] || null}
                    <span>{tag}</span>
                  </div>
                ))}
              </div>

              {/* Navigation Menu */}
              <div className="flex flex-col gap-1 border-t border-white/10 pt-5">
                {tabs.map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-between cursor-pointer
                      ${activeTab === tab
                        ? 'bg-[#10b981]/15 text-[#10b981] font-bold border-l-2 border-[#10b981]'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                  >
                    <span>{tab}</span>
                    {activeTab === tab && <span className="text-[8px]">●</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom buttons */}
            <div className="flex gap-3 mt-6 pt-4 border-t border-white/10">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors bg-[#141a22] hover:bg-[#1a232f] border border-[#2d3a4f] text-white"
                >
                  <FiGithub size={14} />
                  <span>GitHub</span>
                </a>
              )}
              {project.live && project.live !== '#' && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors bg-[#10b981] hover:bg-[#059669] text-black shadow-lg shadow-[#10b981]/25"
                >
                  <span>Live Demo</span>
                  <FiExternalLink size={14} />
                </a>
              )}
            </div>
          </div>

          {/* MOBILE Header Bar with Horizontal Tabs Strip (Visible only on Mobile) */}
          <div className="flex md:hidden flex-col bg-[#07080a] border-b border-white/10 p-4 shrink-0">
            <div className="flex items-center justify-between gap-3 mb-2">
              <div className="min-w-0">
                <span className="text-[9px] font-bold tracking-widest text-[#10b981] uppercase font-mono block truncate">
                  {details.category}
                </span>
                <h3 className="text-lg font-display font-black text-white truncate">
                  {project.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {project.live && project.live !== '#' && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-[#10b981] text-black"
                    title="Live Demo"
                  >
                    <FiExternalLink size={14} />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-white/10 text-white border border-white/15"
                    title="GitHub"
                  >
                    <FiGithub size={14} />
                  </a>
                )}
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg bg-white/15 text-white cursor-pointer active:scale-95"
                  title="Close"
                >
                  <FiX size={16} />
                </button>
              </div>
            </div>

            {/* Horizontal Scrollable Tabs Strip */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all shrink-0 ${
                    activeTab === tab
                      ? 'bg-[#10b981] text-black font-extrabold shadow-sm'
                      : 'bg-white/5 text-gray-300 hover:text-white border border-white/10'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column / Content Details */}
          <div className="flex-1 bg-[#090a0d] flex flex-col justify-between overflow-hidden relative">
            <div className="flex-1 overflow-hidden relative">
              {renderCenterPanel()}
            </div>

            {/* Sub-footer */}
            <div className="p-4 px-6 border-t border-white/10 bg-[#07080a] flex justify-between items-center text-[10px] text-gray-500 font-mono">
              <span>PROJECT SHOWCASE</span>
              <span>© HARISH S.</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
};
