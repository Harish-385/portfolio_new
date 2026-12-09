import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  Maximize2
} from "lucide-react";

const GithubIcon = ({ size = 15 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Screenshot datasets for deep-dive viewers
const L2L_OVERVIEW_VIEWS = [
  { id: 1, label: "Brand Overview", title: "Learn2Lead AI Platform Brand Banner", src: "/images/projects/learn2lead_brand.png" },
  { id: 2, label: "Placement Hub", title: "SDE Placement Readiness Hub", src: "/images/projects/l2l_hub.png" },
  { id: 3, label: "Resume Dashboard", title: "Resume Intelligence Dashboard", src: "/images/projects/l2l_resume_dashboard.png" },
  { id: 4, label: "Communication Hub", title: "Communication & Viva Practice", src: "/images/projects/l2l_comm_dashboard.png" }
];

const L2L_RESUME_SCREENS = [
  { id: 1, label: "Dashboard", title: "Resume Intelligence Dashboard", src: "/images/projects/l2l_resume_dashboard.png", desc: "Overall readiness metrics, scored uploads, and recommended next steps." },
  { id: 2, label: "Score Breakdown", title: "Score Progression & Tree Breakdown", src: "/images/projects/l2l_score_tree.png", desc: "Granular breakdown of formatting, relevance, and skill matching." },
  { id: 3, label: "ATS Analysis", title: "ATS Resume Analysis & AI Coach", src: "/images/projects/l2l_ats_analysis.png", desc: "Detailed keyword density, bullet evaluation, and AI-suggested rephrasing." },
  { id: 4, label: "JD Matcher", title: "Job Description Matcher & Gap Analysis", src: "/images/projects/l2l_jd_matching.png", desc: "Semantic comparison between candidate resume and employer role specs." },
  { id: 5, label: "Resume Builder", title: "AI Resume Builder & Templates", src: "/images/projects/l2l_resume_builder.png", desc: "Drag-and-drop section designer with real-time feedback." },
  { id: 6, label: "LaTeX Editor", title: "Live LaTeX Resume Editor", src: "/images/projects/l2l_latex_editor.png", desc: "Code-level control with instant server-side PDF compilation." }
];

const L2L_COMM_SCREENS = [
  { id: 1, label: "Comm Dashboard", title: "Communication Hub Dashboard", src: "/images/projects/l2l_comm_dashboard.png", desc: "Diagnostic radar tracking verbal clarity, pace, and domain fluency." },
  { id: 2, label: "Viva Challenge", title: "Daily Viva Speaking Challenge", src: "/images/projects/l2l_comm_viva.png", desc: "Audio prompt challenges testing impromptu explanation capabilities." },
  { id: 3, label: "Speech Coach", title: "Speak Analysis & Diagnostic Coach", src: "/images/projects/l2l_comm_speak.png", desc: "WPM pacing, filler word counter, and acoustic tone feedback." },
  { id: 4, label: "AI Conversation", title: "Interactive AI Conversation Partner", src: "/images/projects/l2l_comm_convo.png", desc: "Voice-driven back-and-forth technical discussions." },
  { id: 5, label: "Mock Interviews", title: "Adaptive Technical Mock Interviews", src: "/images/projects/l2l_comm_mock.png", desc: "Dynamic question routing based on candidate answers." }
];

const L2L_ROADMAP_SCREENS = [
  { id: 1, label: "Milestones Tracker", title: "SDE Placement Roadmap & Milestone Tracker", src: "/images/projects/l2l_roadmap.png", desc: "Week-by-week curriculum tailored to detected skill gaps." }
];

const CERTORA_SCREENS = [
  { id: 1, label: "Credential Verification", title: "Certora On-Chain Credential Verification", src: "/images/projects/certora.png", desc: "Instant cryptographic hash matching on Ethereum Sepolia." },
  { id: 2, label: "Platform Brand", title: "Certora Decentralized Credential Ledger", src: "/images/projects/certora_brand.png", desc: "Institutional certificate generation and student wallet integration." },
  { id: 3, label: "Smart Architecture", title: "Smart Contract & Microservices Architecture", src: "/images/projects/cer_arch.png", desc: "Flask backend orchestrating IPFS pinning and Solidity smart contracts." },
  { id: 4, label: "Issuance Workflow", title: "Batch Issuance & Verification Lifecycle", src: "/images/projects/cer_how.png", desc: "End-to-end cryptographic signing and verification process." }
];

const RIT_OVERVIEW_VIEWS = [
  { id: 1, label: "Brand Overview", title: "Ramco Institute of Technology Brand Banner", src: "/images/projects/rit_brand.png", desc: "A Ramco Group Institution — Empowering Future Engineers with World-Class Technical Education." },
  { id: 2, label: "Campus Portal", title: "Official Campus Portal Homepage", src: "/images/projects/rit_home.png", desc: "Central campus landing portal with NAAC/NBA accreditation highlights and notice board." },
  { id: 3, label: "Department Portals", title: "Academic Department Directories", src: "/images/projects/rit_departments.png", desc: "Comprehensive departmental portals for engineering disciplines." }
];

const RIT_ALL_SCREENS = [
  { id: 1, label: "Brand Banner", title: "Ramco Institute of Technology Brand Banner", src: "/images/projects/rit_brand.png", desc: "A Ramco Group Institution — Empowering Future Engineers." },
  { id: 2, label: "Homepage", title: "Campus Portal Homepage", src: "/images/projects/rit_home.png", desc: "Official portal homepage with real-time notice tickers and announcement carousels." },
  { id: 3, label: "About Institute", title: "Governance & Information Centre", src: "/images/projects/rit_about.png", desc: "Governance, leadership directives, and institutional policies." },
  { id: 4, label: "Admissions", title: "Admissions & Scholarships Portal", src: "/images/projects/rit_admissions.png", desc: "Online enquiry, eligibility verification, and scholarship modules." },
  { id: 5, label: "Departments", title: "Academic Departments Hub", src: "/images/projects/rit_departments.png", desc: "Interactive departmental portals for CSE, ECE, EEE, and Mechanical." },
  { id: 6, label: "Exam Cell", title: "Controller of Examinations", src: "/images/projects/rit_exam_cell.png", desc: "Examination circulars, semester timetables, and evaluation notices." },
  { id: 7, label: "Placements", title: "Training & Placement Centre", src: "/images/projects/rit_placements.png", desc: "Placement telemetry, corporate partners, and recruiter analytics." },
  { id: 8, label: "Infrastructure", title: "Campus Learning Infrastructure", src: "/images/projects/rit_infrastructure.png", desc: "Laboratories, research facilities, central library, and digital campus resources." },
  { id: 9, label: "Campus Life", title: "Campus Life & Professional Societies", src: "/images/projects/rit_campus_life.png", desc: "Student clubs, technical chapters, and extracurricular showcases." },
  { id: 10, label: "Research Hub", title: "Research & Innovation Centre", src: "/images/projects/rit_research.png", desc: "11 AU-approved research centres, patent disclosures, and industry MoUs." }
];

const MILL_OUTPUT_SCREENS = [
  { id: 1, label: "SCADA Cockpit", title: "SCADA Cockpit & Quality Control (MVs)", src: "/images/projects/mill_scada_cockpit.png", desc: "Real-time residue fineness prediction (25.23%), setpoint lock (26%), and manipulated variable sliders." },
  { id: 2, label: "P&ID Schematic", title: "Raw Mill P&ID Digital Twin Schematic", src: "/images/projects/mill_pid_schematic.png", desc: "Live P&ID process flow schematic showing raw hopper, mill DP choke column, grinding rollers, and separator." },
  { id: 3, label: "Fuzzy Logic", title: "Mamdani Fuzzy Logic Inference Controller", src: "/images/projects/mill_fuzzy_controller.png", desc: "Closed-loop expert system with active rule firing strengths and min-max centroid defuzzification." },
  { id: 4, label: "Data Historian", title: "Process Historian & Variable Trends", src: "/images/projects/mill_process_historian.png", desc: "High-speed historical telemetry tracking residue %, setpoint, classifier RPM, and feed rate." },
  { id: 5, label: "Disturbance Sandbox", title: "Industrial Disturbance Injection Sandbox", src: "/images/projects/mill_disturbance_sandbox.png", desc: "Stress-testing workbench for simulating hard clinker influx, wet feed surges, and motor slip." },
  { id: 6, label: "ML Soft-Sensor", title: "ML Soft-Sensor Mill Residue Estimator", src: "/images/projects/mill_soft_sensor.png", desc: "Gradient Boost Ensemble soft-sensor achieving R² of 0.9674 and MAE of 0.1944%." },
  { id: 7, label: "Operator Alerts", title: "Intelligent Operator Suggestions & Safety Interlock", src: "/images/projects/mill_operator_suggestions.png", desc: "Priority-ranked expert advisory detecting choking interlocks (Mill DP 697 mbar)." }
];

export default function ProjectDetailModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState("Overview");

  // Sub-view selectors
  const [l2lOverviewIdx, setL2lOverviewIdx] = useState(0);
  const [l2lCategory, setL2lCategory] = useState("resume");
  const [l2lResumeIdx, setL2lResumeIdx] = useState(0);
  const [l2lCommIdx, setL2lCommIdx] = useState(0);

  const [ritOverviewIdx, setRitOverviewIdx] = useState(0);
  const [ritResultIdx, setRitResultIdx] = useState(0);

  const [millOutputIdx, setMillOutputIdx] = useState(0);
  const [certoraIdx, setCertoraIdx] = useState(0);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!project) return;
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();

      if (e.key === "ArrowLeft") {
        if (project.id === "learn2lead") {
          if (activeTab === "Overview") setL2lOverviewIdx((p) => (p === 0 ? L2L_OVERVIEW_VIEWS.length - 1 : p - 1));
          else if (activeTab === "Results") {
            if (l2lCategory === "resume") setL2lResumeIdx((p) => (p === 0 ? L2L_RESUME_SCREENS.length - 1 : p - 1));
            else if (l2lCategory === "communication") setL2lCommIdx((p) => (p === 0 ? L2L_COMM_SCREENS.length - 1 : p - 1));
          }
        } else if (project.id === "ramco-clg") {
          if (activeTab === "Overview") setRitOverviewIdx((p) => (p === 0 ? RIT_OVERVIEW_VIEWS.length - 1 : p - 1));
          else if (activeTab === "Results") setRitResultIdx((p) => (p === 0 ? RIT_ALL_SCREENS.length - 1 : p - 1));
        } else if (project.id === "ramco-mill") {
          if (activeTab === "Results" || activeTab === "Overview") {
            setMillOutputIdx((p) => (p === 0 ? MILL_OUTPUT_SCREENS.length - 1 : p - 1));
          }
        } else if (project.id === "certora") {
          setCertoraIdx((p) => (p === 0 ? CERTORA_SCREENS.length - 1 : p - 1));
        }
      } else if (e.key === "ArrowRight") {
        if (project.id === "learn2lead") {
          if (activeTab === "Overview") setL2lOverviewIdx((p) => (p === L2L_OVERVIEW_VIEWS.length - 1 ? 0 : p + 1));
          else if (activeTab === "Results") {
            if (l2lCategory === "resume") setL2lResumeIdx((p) => (p === L2L_RESUME_SCREENS.length - 1 ? 0 : p + 1));
            else if (l2lCategory === "communication") setL2lCommIdx((p) => (p === L2L_COMM_SCREENS.length - 1 ? 0 : p + 1));
          }
        } else if (project.id === "ramco-clg") {
          if (activeTab === "Overview") setRitOverviewIdx((p) => (p === RIT_OVERVIEW_VIEWS.length - 1 ? 0 : p + 1));
          else if (activeTab === "Results") setRitResultIdx((p) => (p === RIT_ALL_SCREENS.length - 1 ? 0 : p + 1));
        } else if (project.id === "ramco-mill") {
          if (activeTab === "Results" || activeTab === "Overview") {
            setMillOutputIdx((p) => (p === MILL_OUTPUT_SCREENS.length - 1 ? 0 : p + 1));
          }
        } else if (project.id === "certora") {
          setCertoraIdx((p) => (p === CERTORA_SCREENS.length - 1 ? 0 : p + 1));
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = origOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, activeTab, l2lCategory]);

  if (!project) return null;

  // Project-specific rich specs
  const getSpecs = () => {
    switch (project.id) {
      case "learn2lead":
        return {
          category: "AI CAREER READINESS PLATFORM",
          role: "AI Career Readiness Platform",
          tagline: "An AI-powered platform that analyzes resumes, identifies skill gaps, and generates personalized learning roadmaps to accelerate career placement.",
          features: [
            { title: "ATS Scoring Engine", desc: "Automated semantic parser evaluating resume structure, keyword matching, and readability against target industry benchmarks." },
            { title: "Skill Gap Detection", desc: "Identifies missing technical and soft skill competencies based on targeted SDE roles and current market requirements." },
            { title: "Personalized Roadmap", desc: "Dynamic week-by-week curriculum with curated video lectures, coding challenges, and milestone roadmaps." },
            { title: "AI Mock Interviews", desc: "Real-time speech-to-text diagnostic mock interview coach scoring vocal clarity, pace, and domain answer accuracy." }
          ],
          architectureImg: "/images/projects/mm_arch.png",
          howItWorksImg: "/images/projects/mm_how.png",
          contributions: [
            "Architected full-stack platform utilizing React frontend and Django REST Framework backend.",
            "Integrated Llama 3.3 via Groq Cloud APIs for sub-second semantic resume evaluation and personalized roadmaps.",
            "Engineered high-throughput PDF parsing pipeline extracting structured career sections into PostgreSQL.",
            "Developed responsive LaTeX resume builder with real-time compilation and template customization.",
            "Built voice-enabled AI communication coach with WPM pacing analysis and acoustic confidence metrics."
          ],
          techDetails: [
            { name: "Python & Django REST", role: "High-throughput API endpoints managing user auth, resume caching, and processing tasks." },
            { name: "Groq Cloud (Llama 3.3)", role: "Ultra-low latency LLM inference delivering real-time ATS feedback and custom learning paths." },
            { name: "PostgreSQL & Redis", role: "Persistent relational storage for interview score trees, user metrics, and caching." },
            { name: "React 19 & Tailwind", role: "Modern interactive UI featuring radar diagnostic charts and live LaTeX preview." }
          ],
          metrics: [
            { label: "ATS Accuracy", val: "92%" },
            { label: "Resumes Evaluated", val: "500+" },
            { label: "Analysis Latency", val: "<850ms" }
          ]
        };

      case "certora":
        return {
          category: "BLOCKCHAIN CREDENTIAL VERIFICATION",
          role: "Blockchain Certificate Management",
          tagline: "A decentralized Web3 platform for secure, tamper-proof certificate generation and cryptographic verification on Ethereum Sepolia.",
          features: [
            { title: "Immutable Ledger", desc: "Certificates are cryptographically hashed and anchored on-chain with immutable timestamps." },
            { title: "One-Click Instant Verification", desc: "Anyone can verify credential validity in seconds by hashing a PDF and querying the Sepolia contract." },
            { title: "MetaMask Authorization", desc: "Accredited institutional issuers sign and dispatch certificates using decentralized wallet keys." },
            { title: "Decentralized Storage", desc: "Certificate digital artifacts and metadata are pinned to IPFS, ensuring permanent accessibility." }
          ],
          architectureImg: "/images/projects/cer_arch.png",
          howItWorksImg: "/images/projects/cer_how.png",
          contributions: [
            "Designed and deployed Solidity smart contracts on the Ethereum Sepolia testnet.",
            "Built Flask backend microservices for PDF metadata hashing and IPFS pinning webhooks.",
            "Engineered Web3 frontend with ethers.js and MetaMask wallet connection states.",
            "Optimized contract gas consumption for high-volume batch student diploma issuance.",
            "Implemented cryptographic QR code stamping on generated credential certificates."
          ],
          techDetails: [
            { name: "Solidity & Sepolia", role: "Decentralized smart contract ledger validating credential integrity and revocation." },
            { name: "Flask Microservice", role: "Python service handling SHA-256 document hashing and IPFS CID storage." },
            { name: "React & ethers.js", role: "Clean issuer and recipient portals interacting with smart contracts directly from browser." },
            { name: "IPFS Network", role: "Content-addressed distributed storage holding verifiable PDF certificates." }
          ],
          metrics: [
            { label: "Fraud Rate", val: "0.0%" },
            { label: "Verification Time", val: "<2 sec" },
            { label: "Network", val: "Sepolia" }
          ]
        };

      case "ramco-clg":
        return {
          category: "ACADEMIC ERP & INSTITUTIONAL PORTAL",
          role: "Campus Portal & Institutional ERP",
          tagline: "An enterprise academic ERP and campus portal featuring React 19, Django REST Framework, automated PyMuPDF/OCR document pipelines, and interactive analytics.",
          features: [
            { title: "Client Experience SPA", desc: "React 19, TypeScript, Lenis smooth scrolling, GSAP ScrollTrigger reveals, 3D research globe, and Chart.js placement analytics." },
            { title: "API Gateway & Security", desc: "15+ modular REST endpoints for departments, faculty, exam-cell, admissions, and placements with django-axes brute-force defense." },
            { title: "Document OCR Pipeline", desc: "Automated background PDF ingestion using PyMuPDF and Tesseract OCR for official circulars and faculty resumes into PostgreSQL." },
            { title: "Recruiter Telemetry", desc: "Dynamic Chart.js visualizations for recruiter statistics and salary distributions, integrated with Google Analytics 4 (GA4 API)." }
          ],
          architectureImg: "/images/projects/rit_arch.png",
          howItWorksImg: "/images/projects/rit_how.png",
          contributions: [
            "Engineered complete campus portal architecture from scratch utilizing React 19, TypeScript, and Django REST, reducing page latency by 45%.",
            "Designed and implemented 15+ secure RESTful API endpoints handling departmental directories, faculty profiles, and controller of examinations circulars.",
            "Built automated document intelligence pipeline with PyMuPDF and Tesseract OCR to parse unstructured academic syllabi directly into database records.",
            "Crafted a cinematic user experience featuring Lenis smooth scrolling, GSAP ScrollTrigger, and an interactive 3D research globe.",
            "Implemented django-axes brute-force defense, strict RBAC permissions, and tuned PostgreSQL queries for high-volume concurrent campus traffic."
          ],
          techDetails: [
            { name: "React 19 & TypeScript", role: "Modern frontend SPA architecture with Vite, Tailwind CSS, and React Three Fiber." },
            { name: "Django 5 & DRF", role: "Scalable backend gateway serving 15+ REST endpoints with token authentication." },
            { name: "PostgreSQL Database", role: "High-concurrency indexed database storing faculty credentials, student records, and notices." },
            { name: "PyMuPDF & Tesseract", role: "Background worker parsing official circulars and converting scanned documents into searchable records." }
          ],
          metrics: [
            { label: "Page Latency", val: "-45%" },
            { label: "REST Endpoints", val: "15+" },
            { label: "Research Centres", val: "11" }
          ]
        };

      case "ramco-mill":
      default:
        return {
          category: "CLOSED-LOOP FUZZY AUTOMATION & INDUSTRIAL ML",
          role: "Closed-Loop Fuzzy Automation & ML",
          tagline: "Intelligent control and ML pipeline for Ramco Cements Raw Mill 02, integrating real-time residue prediction with closed-loop fuzzy automation & SCADA digital twin telemetry.",
          features: [
            { title: "Closed-Loop Fuzzy Automation", desc: "Auto-regulates separator speed (820 RPM), roller pressure, and airflow based on dynamic residue drift." },
            { title: "ML Soft Sensor Predictor", desc: "XGBoost regression pipeline predicting 90µm residue levels with ~91% validation accuracy." },
            { title: "SCADA Digital Twin", desc: "Real-time telemetry stream connecting PLC/SCADA industrial feeds via OPC and Modbus." },
            { title: "Operator Advisory Console", desc: "React & Django monitoring console providing safety-threshold alarms and historical deviation logs." }
          ],
          architectureImg: "/images/projects/mill_arch.png",
          howItWorksImg: "/images/projects/mill_how.png",
          contributions: [
            "Engineered industrial ML pipeline with XGBoost and scikit-fuzzy control logic for Ramco Cements Raw Mill 02.",
            "Trained predictive regression model on 10,000+ historical industrial sensor records.",
            "Implemented closed-loop rule base to auto-stabilize mill fineness near the 12.0% target setpoint.",
            "Reduced manual monitoring overhead by ~30% and prevented machine choke downtime."
          ],
          techDetails: [
            { name: "XGBoost Soft Sensor", role: "High-precision gradient boosted regression forecasting 90µm residue from 13 process handles." },
            { name: "scikit-fuzzy Controller", role: "Mamdani fuzzy inference system calculating real-time control actions for separator RPM and feed rate." },
            { name: "SCADA / OPC Telemetry", role: "Real-time communication pipeline streaming mill temperature, vibration, differential pressure, and power." },
            { name: "Django & React Console", role: "Cockpit dashboard providing live telemetry trends, P&ID schematics, and operator suggestions." }
          ],
          metrics: [
            { label: "Prediction R²", val: "0.967" },
            { label: "In-Band Stability", val: "81.7%" },
            { label: "Sensor Handles", val: "13" }
          ]
        };
    }
  };

  const specs = getSpecs();
  const tabs = ["Overview", "Architecture", "How It Works", "Features", "My Contribution", "Tech Stack", "Results"];

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 99999,
          background: "rgba(4, 5, 7, 0.92)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1rem"
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 10 }}
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "relative",
            width: "96vw",
            maxWidth: "1440px",
            height: "92vh",
            maxHeight: "920px",
            background: "#08090B",
            border: "1px solid rgba(255, 201, 0, 0.25)",
            borderRadius: "26px",
            color: "#F5F3EF",
            overflow: "hidden",
            display: "flex",
            flexDirection: "row",
            boxShadow: "0 30px 100px rgba(0, 0, 0, 0.95), 0 0 40px rgba(255, 201, 0, 0.08)"
          }}
          className="modal-box-layout"
        >
          {/* ================= LEFT SIDEBAR ================= */}
          <div
            style={{
              width: "320px",
              minWidth: "300px",
              background: "#060709",
              borderRight: "1px solid rgba(255, 255, 255, 0.08)",
              padding: "1.8rem 1.6rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflowY: "auto"
            }}
            className="modal-sidebar"
          >
            <div>
              {/* Top Eyebrow */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#FFC900",
                    boxShadow: "0 0 10px #FFC900"
                  }}
                />
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontFamily: "var(--font-mono)",
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: "#FFC900",
                    textTransform: "uppercase"
                  }}
                >
                  {specs.category}
                </span>
              </div>

              {/* Title */}
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.85rem",
                  fontWeight: 900,
                  letterSpacing: "-0.03em",
                  color: "#F5F3EF",
                  margin: "0 0 0.5rem 0",
                  lineHeight: 1.15
                }}
              >
                {project.title}
                <span style={{ color: "#FFC900" }}>.</span>
              </h2>

              {/* Tagline */}
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "rgba(245, 243, 239, 0.65)",
                  lineHeight: 1.5,
                  margin: "0 0 1.25rem 0"
                }}
              >
                {specs.tagline}
              </p>

              {/* Tech Stack Pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.75rem" }}>
                {project.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      fontFamily: "var(--font-mono)",
                      color: "rgba(245, 243, 239, 0.85)",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      padding: "0.25rem 0.6rem",
                      borderRadius: "6px"
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Navigation Tabs List */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.35rem",
                  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  paddingTop: "1.25rem"
                }}
              >
                {tabs.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`pdm-tab-btn${isActive ? " active" : ""}`}
                    >
                      <span>{tab}</span>
                      {isActive && <span style={{ fontSize: "0.7rem" }}>●</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions: GitHub & Live Demo */}
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                marginTop: "1.5rem",
                paddingTop: "1.25rem",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)"
              }}
            >
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="pdm-gh-btn"
                >
                  <GithubIcon size={15} />
                  <span>GitHub</span>
                </a>
              )}

              {project.live && project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="pdm-live-btn"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>

          {/* ================= RIGHT MAIN STAGE ================= */}
          <div
            style={{
              flex: 1,
              background: "#08090B",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              overflow: "hidden"
            }}
          >
            {/* Top Bar with Title & Close Button */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "1rem 1.8rem",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                background: "rgba(10, 11, 15, 0.6)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "#FFC900", fontWeight: 700 }}>
                  TAB:
                </span>
                <span style={{ fontSize: "0.95rem", fontWeight: 800, color: "#F5F3EF", textTransform: "uppercase" }}>
                  {activeTab}
                </span>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="pdm-esc-btn"
              >
                <X size={15} />
                <span>ESC</span>
              </button>
            </div>

            {/* Stage Body */}
            <div style={{ flex: 1, overflowY: "auto", padding: "1.25rem 1.7rem" }}>
              {/* TAB 1: OVERVIEW */}
              {activeTab === "Overview" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "1050px", margin: "0 auto" }}>
                  {/* View Switcher Chips */}
                  {project.id === "learn2lead" && (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                        {L2L_OVERVIEW_VIEWS.map((v, i) => (
                          <button
                            key={v.id}
                            onClick={() => setL2lOverviewIdx(i)}
                            style={{
                              padding: "0.35rem 0.8rem",
                              borderRadius: "8px",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              fontFamily: "var(--font-mono)",
                              cursor: "pointer",
                              border: "1px solid",
                              background: l2lOverviewIdx === i ? "#FFC900" : "rgba(255, 255, 255, 0.05)",
                              borderColor: l2lOverviewIdx === i ? "#FFC900" : "rgba(255, 255, 255, 0.1)",
                              color: l2lOverviewIdx === i ? "#08090B" : "rgba(245, 243, 239, 0.75)"
                            }}
                          >
                            {v.label}
                          </button>
                        ))}
                      </div>
                      <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "rgba(245, 243, 239, 0.45)" }}>
                        {l2lOverviewIdx + 1} / {L2L_OVERVIEW_VIEWS.length} • Press ← / → to switch
                      </span>
                    </div>
                  )}

                  {project.id === "ramco-clg" && (
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem" }}>
                      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                        {RIT_OVERVIEW_VIEWS.map((v, i) => (
                          <button
                            key={v.id}
                            onClick={() => setRitOverviewIdx(i)}
                            style={{
                              padding: "0.35rem 0.8rem",
                              borderRadius: "8px",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              fontFamily: "var(--font-mono)",
                              cursor: "pointer",
                              border: "1px solid",
                              background: ritOverviewIdx === i ? "#FFC900" : "rgba(255, 255, 255, 0.05)",
                              borderColor: ritOverviewIdx === i ? "#FFC900" : "rgba(255, 255, 255, 0.1)",
                              color: ritOverviewIdx === i ? "#08090B" : "rgba(245, 243, 239, 0.75)"
                            }}
                          >
                            {v.label}
                          </button>
                        ))}
                      </div>
                      <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "rgba(245, 243, 239, 0.45)" }}>
                        {ritOverviewIdx + 1} / {RIT_OVERVIEW_VIEWS.length} • Press ← / → to switch
                      </span>
                    </div>
                  )}

                  {/* Browser Window Mockup Frame */}
                  <div
                    style={{
                      borderRadius: "16px",
                      overflow: "hidden",
                      border: "1px solid rgba(255, 201, 0, 0.25)",
                      background: "#040507",
                      boxShadow: "0 18px 45px rgba(0, 0, 0, 0.8)",
                      display: "flex",
                      flexDirection: "column",
                      position: "relative"
                    }}
                  >
                    {/* Titlebar */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "8px 14px",
                        background: "rgba(20, 22, 30, 0.95)",
                        borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
                      }}
                    >
                      <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#ff5f56" }} />
                      <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#ffbd2e" }} />
                      <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#27c93f" }} />
                      <span style={{ marginLeft: "auto", fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "rgba(245, 243, 239, 0.5)" }}>
                        app.live | {project.title.toLowerCase()}.ai
                      </span>
                    </div>

                    {/* Screenshot Container */}
                    <div
                      style={{
                        position: "relative",
                        maxHeight: "46vh",
                        overflow: "hidden",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#000"
                      }}
                    >
                      <img
                        src={
                          project.id === "learn2lead"
                            ? L2L_OVERVIEW_VIEWS[l2lOverviewIdx].src
                            : project.id === "ramco-clg"
                            ? RIT_OVERVIEW_VIEWS[ritOverviewIdx].src
                            : project.id === "ramco-mill"
                            ? "/images/projects/ramco_raw_mill_brand.png"
                            : "/images/projects/certora_brand.png"
                        }
                        alt={project.title}
                        style={{
                          width: "100%",
                          height: "auto",
                          maxHeight: "58vh",
                          objectFit: "contain",
                          display: "block"
                        }}
                      />

                      {/* Overlay Arrows */}
                      {project.id === "learn2lead" && (
                        <>
                          <button
                            onClick={() => setL2lOverviewIdx((p) => (p === 0 ? L2L_OVERVIEW_VIEWS.length - 1 : p - 1))}
                            aria-label="Previous image"
                            style={{
                              position: "absolute",
                              left: "14px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              background: "rgba(8, 9, 11, 0.75)",
                              border: "1px solid rgba(255, 255, 255, 0.2)",
                              color: "#F5F3EF",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              backdropFilter: "blur(6px)"
                            }}
                          >
                            <ChevronLeft size={22} />
                          </button>
                          <button
                            onClick={() => setL2lOverviewIdx((p) => (p === L2L_OVERVIEW_VIEWS.length - 1 ? 0 : p + 1))}
                            aria-label="Next image"
                            style={{
                              position: "absolute",
                              right: "14px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              background: "rgba(8, 9, 11, 0.75)",
                              border: "1px solid rgba(255, 255, 255, 0.2)",
                              color: "#F5F3EF",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              backdropFilter: "blur(6px)"
                            }}
                          >
                            <ChevronRight size={22} />
                          </button>
                        </>
                      )}

                      {project.id === "ramco-clg" && (
                        <>
                          <button
                            onClick={() => setRitOverviewIdx((p) => (p === 0 ? RIT_OVERVIEW_VIEWS.length - 1 : p - 1))}
                            aria-label="Previous image"
                            style={{
                              position: "absolute",
                              left: "14px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              background: "rgba(8, 9, 11, 0.75)",
                              border: "1px solid rgba(255, 255, 255, 0.2)",
                              color: "#F5F3EF",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              backdropFilter: "blur(6px)"
                            }}
                          >
                            <ChevronLeft size={22} />
                          </button>
                          <button
                            onClick={() => setRitOverviewIdx((p) => (p === RIT_OVERVIEW_VIEWS.length - 1 ? 0 : p + 1))}
                            aria-label="Next image"
                            style={{
                              position: "absolute",
                              right: "14px",
                              top: "50%",
                              transform: "translateY(-50%)",
                              width: "40px",
                              height: "40px",
                              borderRadius: "50%",
                              background: "rgba(8, 9, 11, 0.75)",
                              border: "1px solid rgba(255, 255, 255, 0.2)",
                              color: "#F5F3EF",
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              backdropFilter: "blur(6px)"
                            }}
                          >
                            <ChevronRight size={22} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Operational Metrics Cards */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
                    {specs.metrics.map((m) => (
                      <div
                        key={m.label}
                        style={{
                          background: "rgba(255, 255, 255, 0.03)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          borderRadius: "14px",
                          padding: "1rem 1.2rem"
                        }}
                      >
                        <div style={{ fontSize: "0.72rem", fontFamily: "var(--font-mono)", color: "rgba(245, 243, 239, 0.55)", textTransform: "uppercase" }}>
                          {m.label}
                        </div>
                        <div style={{ fontSize: "1.75rem", fontWeight: 900, color: "#FFC900", fontFamily: "var(--font-display)", marginTop: "4px" }}>
                          {m.val}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: ARCHITECTURE */}
              {activeTab === "Architecture" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem", maxWidth: "1050px", margin: "0 auto" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <h3 style={{ fontSize: "1.3rem", fontWeight: 800, margin: 0 }}>System Pipeline & Architecture</h3>
                      <p style={{ fontSize: "0.85rem", color: "rgba(245, 243, 239, 0.6)", margin: "4px 0 0 0" }}>
                        High-resolution engineering blueprint and decoupled microservice communication topology.
                      </p>
                    </div>
                  </div>

                  {/* Architecture Diagram Image */}
                  <div
                    style={{
                      borderRadius: "18px",
                      overflow: "hidden",
                      border: "1px solid rgba(255, 201, 0, 0.25)",
                      background: "#040507",
                      boxShadow: "0 20px 50px rgba(0, 0, 0, 0.85)",
                      padding: "1rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <img
                      src={specs.architectureImg}
                      alt={`${project.title} Architecture`}
                      style={{
                        width: "100%",
                        height: "auto",
                        maxHeight: "68vh",
                        objectFit: "contain",
                        borderRadius: "12px"
                      }}
                    />
                  </div>
                </div>
              )}

              {/* TAB 3: HOW IT WORKS */}
              {activeTab === "How It Works" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem", maxWidth: "1050px", margin: "0 auto" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <h3 style={{ fontSize: "1.3rem", fontWeight: 800, margin: 0 }}>Execution Workflow</h3>
                      <p style={{ fontSize: "0.85rem", color: "rgba(245, 243, 239, 0.6)", margin: "4px 0 0 0" }}>
                        Detailed lifecycle from client request to data ingestion, processing, and real-time response.
                      </p>
                    </div>
                  </div>

                  {/* How It Works Diagram Image */}
                  <div
                    style={{
                      borderRadius: "18px",
                      overflow: "hidden",
                      border: "1px solid rgba(255, 201, 0, 0.25)",
                      background: "#040507",
                      boxShadow: "0 20px 50px rgba(0, 0, 0, 0.85)",
                      padding: "1rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <img
                      src={specs.howItWorksImg}
                      alt={`${project.title} How It Works`}
                      style={{
                        width: "100%",
                        height: "auto",
                        maxHeight: "68vh",
                        objectFit: "contain",
                        borderRadius: "12px"
                      }}
                    />
                  </div>
                </div>
              )}

              {/* TAB 4: FEATURES */}
              {activeTab === "Features" && (
                <div style={{ maxWidth: "1050px", margin: "0 auto" }}>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 800, margin: "0 0 1.5rem 0" }}>
                    Key Engineered Capabilities
                  </h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "1.2rem" }}>
                    {specs.features.map((f, i) => (
                      <div
                        key={i}
                        style={{
                          background: "rgba(255, 255, 255, 0.03)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          borderRadius: "16px",
                          padding: "1.4rem",
                          display: "flex",
                          gap: "1rem",
                          alignItems: "flex-start",
                          transition: "border-color 0.2s"
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = "rgba(255, 201, 0, 0.4)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                        }}
                      >
                        <CheckCircle2 size={20} color="#FFC900" style={{ flexShrink: 0, marginTop: "2px" }} />
                        <div>
                          <h4 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#F5F3EF", margin: "0 0 0.4rem 0" }}>
                            {f.title}
                          </h4>
                          <p style={{ fontSize: "0.85rem", color: "rgba(245, 243, 239, 0.65)", lineHeight: 1.55, margin: 0 }}>
                            {f.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: MY CONTRIBUTION */}
              {activeTab === "My Contribution" && (
                <div style={{ maxWidth: "950px", margin: "0 auto" }}>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 800, margin: "0 0 1.5rem 0" }}>
                    Architectural & Engineering Contributions
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    {specs.contributions.map((c, i) => (
                      <div
                        key={i}
                        style={{
                          background: "rgba(255, 255, 255, 0.03)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          borderRadius: "12px",
                          padding: "1.1rem 1.3rem",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.85rem"
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontFamily: "var(--font-mono)",
                            fontWeight: 800,
                            color: "#FFC900",
                            background: "rgba(255, 201, 0, 0.12)",
                            padding: "2px 8px",
                            borderRadius: "6px",
                            flexShrink: 0
                          }}
                        >
                          0{i + 1}
                        </span>
                        <p style={{ fontSize: "0.9rem", color: "rgba(245, 243, 239, 0.85)", lineHeight: 1.6, margin: 0 }}>
                          {c}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: TECH STACK */}
              {activeTab === "Tech Stack" && (
                <div style={{ maxWidth: "950px", margin: "0 auto" }}>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 800, margin: "0 0 1.5rem 0" }}>
                    Technology Stack & Tooling Breakdown
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {specs.techDetails.map((td, i) => (
                      <div
                        key={i}
                        style={{
                          background: "rgba(255, 255, 255, 0.03)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          borderRadius: "16px",
                          padding: "1.3rem 1.5rem",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "1.2rem"
                        }}
                      >
                        <div
                          style={{
                            width: "42px",
                            height: "42px",
                            borderRadius: "12px",
                            background: "rgba(255, 201, 0, 0.1)",
                            border: "1px solid rgba(255, 201, 0, 0.25)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#FFC900",
                            flexShrink: 0
                          }}
                        >
                          <Cpu size={20} />
                        </div>
                        <div>
                          <h4 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#F5F3EF", margin: "0 0 0.35rem 0" }}>
                            {td.name}
                          </h4>
                          <p style={{ fontSize: "0.85rem", color: "rgba(245, 243, 239, 0.65)", lineHeight: 1.5, margin: 0 }}>
                            {td.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 7: RESULTS / SCREENSHOTS GALLERY */}
              {activeTab === "Results" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem", maxWidth: "1050px", margin: "0 auto" }}>
                  {/* Category Switcher for Learn2Lead */}
                  {project.id === "learn2lead" && (
                    <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                      {[
                        { id: "resume", label: "Resume Intelligence", count: "6 Screens" },
                        { id: "communication", label: "Communication Hub", count: "5 Screens" }
                      ].map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setL2lCategory(cat.id)}
                          style={{
                            padding: "0.5rem 1rem",
                            borderRadius: "10px",
                            fontSize: "0.78rem",
                            fontWeight: 800,
                            fontFamily: "var(--font-display)",
                            cursor: "pointer",
                            border: "1px solid",
                            background: l2lCategory === cat.id ? "#FFC900" : "rgba(255, 255, 255, 0.05)",
                            borderColor: l2lCategory === cat.id ? "#FFC900" : "rgba(255, 255, 255, 0.1)",
                            color: l2lCategory === cat.id ? "#08090B" : "rgba(245, 243, 239, 0.8)",
                            boxShadow: l2lCategory === cat.id ? "0 4px 14px rgba(255, 201, 0, 0.35)" : "none"
                          }}
                        >
                          {cat.label} ({cat.count})
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Active Screen Display with Left / Right Arrows */}
                  {(() => {
                    let currentList = [];
                    let currentIdx = 0;
                    let setIdx = () => {};

                    if (project.id === "learn2lead") {
                      currentList = l2lCategory === "resume" ? L2L_RESUME_SCREENS : L2L_COMM_SCREENS;
                      currentIdx = l2lCategory === "resume" ? l2lResumeIdx : l2lCommIdx;
                      setIdx = l2lCategory === "resume" ? setL2lResumeIdx : setL2lCommIdx;
                    } else if (project.id === "ramco-clg") {
                      currentList = RIT_ALL_SCREENS;
                      currentIdx = ritResultIdx;
                      setIdx = setRitResultIdx;
                    } else if (project.id === "ramco-mill") {
                      currentList = MILL_OUTPUT_SCREENS;
                      currentIdx = millOutputIdx;
                      setIdx = setMillOutputIdx;
                    } else if (project.id === "certora") {
                      currentList = CERTORA_SCREENS;
                      currentIdx = certoraIdx;
                      setIdx = setCertoraIdx;
                    }

                    const activeItem = currentList[currentIdx] || currentList[0];

                    return (
                      <>
                        <div
                          style={{
                            borderRadius: "18px",
                            overflow: "hidden",
                            border: "1px solid rgba(255, 201, 0, 0.25)",
                            background: "#040507",
                            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.85)",
                            display: "flex",
                            flexDirection: "column",
                            position: "relative"
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              maxHeight: "52vh",
                              overflow: "hidden",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: "#000"
                            }}
                          >
                            <img
                              src={activeItem.src}
                              alt={activeItem.title}
                              style={{
                                width: "100%",
                                height: "auto",
                                maxHeight: "52vh",
                                objectFit: "contain",
                                display: "block"
                              }}
                            />

                            {/* Left Arrow */}
                            <button
                              onClick={() => setIdx((p) => (p === 0 ? currentList.length - 1 : p - 1))}
                              aria-label="Previous screenshot"
                              style={{
                                position: "absolute",
                                left: "14px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                width: "42px",
                                height: "42px",
                                borderRadius: "50%",
                                background: "rgba(8, 9, 11, 0.8)",
                                border: "1px solid rgba(255, 255, 255, 0.2)",
                                color: "#F5F3EF",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backdropFilter: "blur(6px)"
                              }}
                            >
                              <ChevronLeft size={22} />
                            </button>

                            {/* Right Arrow */}
                            <button
                              onClick={() => setIdx((p) => (p === currentList.length - 1 ? 0 : p + 1))}
                              aria-label="Next screenshot"
                              style={{
                                position: "absolute",
                                right: "14px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                width: "42px",
                                height: "42px",
                                borderRadius: "50%",
                                background: "rgba(8, 9, 11, 0.8)",
                                border: "1px solid rgba(255, 255, 255, 0.2)",
                                color: "#F5F3EF",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backdropFilter: "blur(6px)"
                              }}
                            >
                              <ChevronRight size={22} />
                            </button>

                            {/* Bottom Caption Overlay */}
                            <div
                              style={{
                                position: "absolute",
                                bottom: 0,
                                insetInline: 0,
                                padding: "10px 18px",
                                background: "linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.6) 80%, transparent 100%)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between"
                              }}
                            >
                              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#F5F3EF" }}>
                                <span style={{ color: "#FFC900", fontFamily: "var(--font-mono)", marginRight: "8px" }}>
                                  #{currentIdx + 1}
                                </span>
                                {activeItem.title} {activeItem.desc ? `— ${activeItem.desc}` : ""}
                              </span>
                              <span style={{ fontSize: "0.72rem", fontFamily: "var(--font-mono)", color: "rgba(245, 243, 239, 0.6)", flexShrink: 0 }}>
                                {currentIdx + 1} / {currentList.length}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Filmstrip Thumbnails */}
                        <div
                          style={{
                            display: "flex",
                            gap: "0.6rem",
                            overflowX: "auto",
                            paddingBottom: "6px"
                          }}
                        >
                          {currentList.map((item, idx) => (
                            <button
                              key={item.id}
                              onClick={() => setIdx(idx)}
                              style={{
                                flexShrink: 0,
                                width: "110px",
                                height: "66px",
                                borderRadius: "10px",
                                overflow: "hidden",
                                border: currentIdx === idx ? "2px solid #FFC900" : "1px solid rgba(255, 255, 255, 0.12)",
                                opacity: currentIdx === idx ? 1 : 0.6,
                                cursor: "pointer",
                                padding: 0,
                                background: "#000",
                                transition: "all 0.18s",
                                transform: currentIdx === idx ? "scale(1.04)" : "scale(1)"
                              }}
                            >
                              <img src={item.src} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            </button>
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <style>{`
        .modal-box-layout {
          --pdm-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
        }
        .pdm-tab-btn {
          text-align: left;
          padding: 0.65rem 0.95rem;
          border-radius: 10px;
          font-size: 0.82rem;
          font-family: var(--font-display);
          font-weight: 600;
          letter-spacing: 0.02em;
          color: rgba(245, 243, 239, 0.72);
          background: transparent;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: color 160ms var(--pdm-ease-out), background-color 160ms var(--pdm-ease-out), transform 140ms var(--pdm-ease-out);
        }
        .pdm-tab-btn.active {
          font-weight: 800;
          color: #08090B;
          background: #FFC900;
          box-shadow: 0 4px 14px rgba(255, 201, 0, 0.35);
        }
        .pdm-gh-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #F5F3EF;
          text-decoration: none;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.8rem;
          transition: border-color 160ms var(--pdm-ease-out), color 160ms var(--pdm-ease-out), transform 140ms var(--pdm-ease-out);
        }
        .pdm-live-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem;
          border-radius: 12px;
          background: #FFC900;
          color: #08090B;
          text-decoration: none;
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 0.8rem;
          box-shadow: 0 4px 14px rgba(255, 201, 0, 0.35);
          transition: transform 160ms var(--pdm-ease-out), box-shadow 180ms var(--pdm-ease-out);
        }
        .pdm-esc-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.4rem 0.85rem;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 10px;
          color: #F5F3EF;
          cursor: pointer;
          font-size: 0.75rem;
          font-family: var(--font-mono);
          font-weight: 700;
          transition: border-color 160ms var(--pdm-ease-out), color 160ms var(--pdm-ease-out), background-color 160ms var(--pdm-ease-out), transform 140ms var(--pdm-ease-out);
        }
        .pdm-tab-btn:active,
        .pdm-gh-btn:active,
        .pdm-live-btn:active,
        .pdm-esc-btn:active {
          transform: scale(0.97);
        }
        .pdm-tab-btn:focus-visible,
        .pdm-gh-btn:focus-visible,
        .pdm-live-btn:focus-visible,
        .pdm-esc-btn:focus-visible {
          outline: 2px solid #FFC900;
          outline-offset: 2px;
        }
        @media (hover: hover) and (pointer: fine) {
          .pdm-tab-btn:not(.active):hover {
            color: #F5F3EF;
            background: rgba(255, 255, 255, 0.06);
          }
          .pdm-gh-btn:hover {
            border-color: #FFC900;
            color: #FFC900;
          }
          .pdm-live-btn:hover {
            transform: translateY(-1px);
            box-shadow: 0 6px 18px rgba(255, 201, 0, 0.5);
          }
          .pdm-esc-btn:hover {
            border-color: #FFC900;
            color: #FFC900;
            background: rgba(255, 201, 0, 0.1);
          }
        }
        @media (max-width: 860px) {
          .modal-box-layout {
            flex-direction: column !important;
            height: 95vh !important;
          }
          .modal-sidebar {
            width: 100% !important;
            min-width: 100% !important;
            height: 180px !important;
            border-right: none !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
          }
        }
      `}</style>
    </AnimatePresence>,
    document.body
  );
}

