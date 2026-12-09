import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Cpu,
  Sparkles,
  Server,
  Database,
  Code2,
  Layout,
  FileText,
  LayoutGrid,
  CheckCircle2,
  Terminal,
  Zap,
  Layers,
  Mic,
  FileSearch,
  GitBranch,
  Globe,
  ShieldCheck,
  BarChart3,
  Cloud,
  Orbit,
  ArrowUpRight
} from "lucide-react";

const SKILL_CLUSTERS = [
  {
    key: "generativeAI",
    label: "GENERATIVE AI & LLMS",
    orbitLabel: "Gen AI",
    fullName: "Generative AI & LLMs",
    icon: Sparkles,
    summary: "Production LLM reasoning pipelines, multi-modal RAG, LangChain/LangGraph agents, and Whisper STT.",
    verified: "StudyMate AI & Learn2Lead AI",
    skills: [
      {
        id: "llama-llms",
        name: "Llama 3.3 & LLMs",
        shortName: "Llama 3.3",
        pct: 96,
        track: "Production",
        badge: "Production Track",
        verified: "Learn2Lead AI & StudyMate AI",
        desc: "LLM reasoning pipelines, prompt orchestration, Groq LPU inference, and automated mock-interview evaluation.",
        icon: Sparkles
      },
      {
        id: "rag-retrieval",
        name: "RAG & Vector Retrieval",
        shortName: "RAG Search",
        pct: 94,
        track: "Advanced",
        badge: "Core Architecture",
        verified: "StudyMate AI & DocsInsight",
        desc: "Dense 384-d embeddings, semantic chunking, hybrid similarity search, context reranking, and citation grounding.",
        icon: Database
      },
      {
        id: "doc-intelligence",
        name: "Document Intelligence",
        shortName: "Doc Intel",
        pct: 93,
        track: "Production",
        badge: "Production Track",
        verified: "Learn2Lead AI & StudyMate AI",
        desc: "Layout-aware multi-modal parsing and semantic indexing across PDF, DOCX, PPTX, and unstructured ATS resumes.",
        icon: FileSearch
      },
      {
        id: "whisper-stt",
        name: "Whisper Speech-to-Text",
        shortName: "Whisper",
        pct: 90,
        track: "Integrated",
        badge: "Audio Pipeline",
        verified: "Learn2Lead AI",
        desc: "Real-time speech transcription and audio tokenization evaluating spoken technical answers and vocal clarity.",
        icon: Mic
      },
      {
        id: "prompt-eng",
        name: "Prompt Engineering",
        shortName: "Prompts",
        pct: 95,
        track: "Expert",
        badge: "Deterministic AI",
        verified: "Learn2Lead AI & StudyMate AI",
        desc: "Few-shot prompting, chain-of-thought reasoning, web-search tool calling, and structured JSON rubric outputs.",
        icon: Terminal
      },
      {
        id: "groq-edge",
        name: "Groq & Edge Inference",
        shortName: "Groq LPU",
        pct: 92,
        track: "Inference",
        badge: "Low Latency",
        verified: "StudyMate AI & DocsInsight",
        desc: "Sub-second streaming inference with Groq Llama-3.3-70B/3.1-8B and private local Ollama model fallbacks.",
        icon: Zap
      }
    ]
  },
  {
    key: "machineLearning",
    label: "AI & MACHINE LEARNING",
    orbitLabel: "AI / ML",
    fullName: "AI & Machine Learning",
    icon: Cpu,
    summary: "Industrial predictive modeling (~91% accuracy on 10K+ records), OpenCV edge vision, and closed-loop fuzzy control.",
    verified: "Ramco Cements & Raw Mill",
    skills: [
      {
        id: "xgboost",
        name: "XGBoost & Ensembles",
        shortName: "XGBoost",
        pct: 94,
        track: "Production",
        badge: "Industrial ML",
        verified: "Ramco Cements ML Intern",
        desc: "Gradient boosted regression & classification pipelines achieving ~91% validation accuracy across 10,000+ sensor records.",
        icon: Cpu
      },
      {
        id: "scikit-learn",
        name: "Scikit-Learn Modeling",
        shortName: "Scikit-Learn",
        pct: 92,
        track: "Advanced",
        badge: "Core ML",
        verified: "Ramco Cements & Elewayte",
        desc: "Supervised & unsupervised pipelines, cross-validation, ROC-AUC/F1 scoring, and hyperparameter optimization.",
        icon: Layers
      },
      {
        id: "predictive-analytics",
        name: "Predictive Analytics",
        shortName: "Predictive",
        pct: 91,
        track: "Production",
        badge: "Telemetry ML",
        verified: "Ramco Raw Mill Control",
        desc: "Time-series sensor anomaly detection and early deviation alerting, reducing manual plant monitoring by ~30%.",
        icon: BarChart3
      },
      {
        id: "opencv",
        name: "OpenCV Computer Vision",
        shortName: "OpenCV",
        pct: 88,
        track: "Applied",
        badge: "Edge Vision",
        verified: "Lane Change Detection",
        desc: "Real-time frame processing using Canny edge detection, ROI masking, and Hough Line Transforms for lane tracking.",
        icon: Sparkles
      },
      {
        id: "feature-eng",
        name: "Feature Engineering & EDA",
        shortName: "EDA & Prep",
        pct: 95,
        track: "Expert",
        badge: "Data Prep",
        verified: "Elewayte & Ramco Cements",
        desc: "Outlier detection, feature scaling, correlation analysis, and high-throughput data transformation with Pandas & NumPy.",
        icon: Code2
      },
      {
        id: "fuzzy-nlp",
        name: "Fuzzy Logic & NLP",
        shortName: "Fuzzy / NLP",
        pct: 87,
        track: "Applied",
        badge: "Hybrid Control",
        verified: "Ramco Raw Mill & StudyMate",
        desc: "Mamdani closed-loop fuzzy control tuning coupled with transformer embeddings (all-MiniLM-L6-v2).",
        icon: Cpu
      }
    ]
  },
  {
    key: "backendApis",
    label: "BACKEND & APIS",
    orbitLabel: "APIs",
    fullName: "Backend & APIs",
    icon: Layers,
    summary: "High-throughput FastAPI microservices, Django REST portals, Flask-SocketIO WebSockets, Celery queues, and JWT RBAC.",
    verified: "Learn2Lead AI, RIT ERP & Mill",
    skills: [
      {
        id: "python-arch",
        name: "Python Architecture",
        shortName: "Python",
        pct: 96,
        track: "Expert",
        badge: "Core Language",
        verified: "All Core Projects & InternPe",
        desc: "Asyncio, typed microservices, clean OOP architecture, data structures, and resilient production error handling.",
        icon: Code2
      },
      {
        id: "fastapi",
        name: "FastAPI Microservices",
        shortName: "FastAPI",
        pct: 92,
        track: "Production",
        badge: "Async REST",
        verified: "StudyMate AI",
        desc: "High-throughput asynchronous REST APIs with Pydantic validation, SSE token streaming, and OpenAPI schemas.",
        icon: Zap
      },
      {
        id: "django-drf",
        name: "Django & DRF",
        shortName: "Django REST",
        pct: 94,
        track: "Production",
        badge: "Full Backend",
        verified: "Learn2Lead AI & RIT ERP",
        desc: "Modular REST architectures, ORM query optimization, serializers, automated SMTP workflows, and admin portals.",
        icon: Server
      },
      {
        id: "flask-socketio",
        name: "Flask & SocketIO",
        shortName: "WebSockets",
        pct: 90,
        track: "Production",
        badge: "Real-Time",
        verified: "Ramco Raw Mill & Certora",
        desc: "Low-latency bi-directional WebSocket telemetry streaming (power, pressure, vibration) and lightweight REST APIs.",
        icon: Layers
      },
      {
        id: "jwt-rbac",
        name: "JWT Auth & RBAC",
        shortName: "JWT & RBAC",
        pct: 91,
        track: "Security",
        badge: "Access Control",
        verified: "Learn2Lead AI & RIT ERP",
        desc: "Stateless token authentication, role-based access control, and cryptographic receipt validation.",
        icon: ShieldCheck
      },
      {
        id: "celery-queues",
        name: "Celery & Task Queues",
        shortName: "Celery",
        pct: 88,
        track: "Async",
        badge: "Distributed Jobs",
        verified: "Learn2Lead AI & RIT ERP",
        desc: "Asynchronous background workers for PDF/DOCX parsing, ATS scoring pipelines, and batch notifications.",
        icon: Server
      }
    ]
  },
  {
    key: "vectorData",
    label: "DATA & DATABASES",
    orbitLabel: "Databases",
    fullName: "Data & Databases",
    icon: Database,
    summary: "Hybrid vector & relational persistence across PostgreSQL, pgvector, ChromaDB, Redis caching, MySQL, and Power BI.",
    verified: "StudyMate AI, Elewayte & ERP",
    skills: [
      {
        id: "postgresql",
        name: "PostgreSQL & SQL",
        shortName: "PostgreSQL",
        pct: 94,
        track: "Production",
        badge: "Relational DB",
        verified: "Learn2Lead AI & Certora",
        desc: "Relational schema architecture, complex joins, window functions, indexing, and query optimization.",
        icon: Database
      },
      {
        id: "pgvector",
        name: "pgvector Store",
        shortName: "pgvector",
        pct: 92,
        track: "Production",
        badge: "Vector Search",
        verified: "StudyMate AI & DocsInsight",
        desc: "Hybrid relational + dense vector storage inside PostgreSQL for low-latency RAG similarity retrieval.",
        icon: Sparkles
      },
      {
        id: "chromadb",
        name: "ChromaDB",
        shortName: "ChromaDB",
        pct: 91,
        track: "Advanced",
        badge: "Semantic Index",
        verified: "StudyMate AI",
        desc: "Local vector collections with metadata filtering and cosine similarity search for multi-document QA.",
        icon: Layers
      },
      {
        id: "powerbi",
        name: "Power BI & Dashboards",
        shortName: "Power BI",
        pct: 90,
        track: "Analytics",
        badge: "Business BI",
        verified: "Elewayte Data Science Intern",
        desc: "Interactive executive KPI dashboards, DAX measures, and visual operational trend reporting.",
        icon: BarChart3
      },
      {
        id: "redis",
        name: "Redis Caching",
        shortName: "Redis",
        pct: 87,
        track: "Performance",
        badge: "In-Memory",
        verified: "Learn2Lead AI",
        desc: "In-memory response caching, Celery message brokering, and fast session state management.",
        icon: Zap
      },
      {
        id: "mysql-supabase",
        name: "MySQL & Supabase",
        shortName: "Supabase",
        pct: 90,
        track: "Cloud DB",
        badge: "Persistence",
        verified: "RIT ERP & StudyMate AI",
        desc: "Managed cloud Postgres instances, row-level security, and institutional MySQL/SQLite persistence.",
        icon: Server
      }
    ]
  },
  {
    key: "frontendTools",
    label: "FRONTEND & TOOLS",
    orbitLabel: "Web & Tools",
    fullName: "Frontend & Tools",
    icon: Code2,
    summary: "Modern React/Next.js SPAs, TypeScript interfaces, Ethereum Sepolia Web3 integration, Git workflows, and dev tooling.",
    verified: "Certora, RIT & Portfolio",
    skills: [
      {
        id: "react-nextjs",
        name: "React & Next.js",
        shortName: "React",
        pct: 92,
        track: "Production",
        badge: "UI Architecture",
        verified: "Certora, StudyMate & RIT",
        desc: "Modular component systems, custom hooks, real-time streaming interfaces, and SPA/SSR web portals.",
        icon: Layout
      },
      {
        id: "ts-js",
        name: "TypeScript & JS (ES6+)",
        shortName: "TypeScript",
        pct: 89,
        track: "Proficient",
        badge: "Type-Safe UI",
        verified: "RIT Official Website",
        desc: "Type-safe state management, asynchronous REST/WebSocket clients, and interactive data visualizations.",
        icon: Code2
      },
      {
        id: "html-css",
        name: "HTML5 / CSS3 / UI",
        shortName: "UI / CSS3",
        pct: 94,
        track: "Expert",
        badge: "Visual Systems",
        verified: "Portfolio & Web Apps",
        desc: "Responsive Flexbox/Grid architecture, SVG/canvas interactive motion, and accessible dark-mode systems.",
        icon: Sparkles
      },
      {
        id: "web3-sepolia",
        name: "Web3 & Smart Contracts",
        shortName: "Web3",
        pct: 86,
        track: "Applied",
        badge: "Ethereum Sepolia",
        verified: "Certora",
        desc: "Immutable SHA-256 certificate hashing on Ethereum Sepolia testnet and QR-based instant verification.",
        icon: Globe
      },
      {
        id: "git-github",
        name: "Git & GitHub",
        shortName: "Git / Hub",
        pct: 93,
        track: "Workflow",
        badge: "Version Control",
        verified: "All Engineering Repos",
        desc: "Feature branching, PR reviews, release tagging, and collaborative multi-repo source control.",
        icon: GitBranch
      },
      {
        id: "vscode-tooling",
        name: "VS Code & Dev Tooling",
        shortName: "Tooling",
        pct: 95,
        track: "Daily Driver",
        badge: "Dev Environment",
        verified: "Full-Stack Workflow",
        desc: "Python virtualenvs, Postman API verification, Vite/npm bundlers, linters, and performance profiling.",
        icon: Cloud
      }
    ]
  }
];

// Overview 5 Orbital Domains matching Image 2 (AI / ML, Web Dev, Databases, Tools, APIs)
const OVERVIEW_ORBIT_NODES = [
  {
    id: "overview-aiml",
    clusterKey: "machineLearning",
    name: "AI / ML & GenAI",
    shortName: "AI / ML",
    pct: 94,
    track: "Core Focus",
    badge: "LLMs, RAG & XGBoost",
    verified: "StudyMate, Learn2Lead & Ramco",
    desc: "Llama 3.3, LangChain/LangGraph RAG pipelines, XGBoost (~91% accuracy), OpenCV, and Whisper STT.",
    icon: Cpu
  },
  {
    id: "overview-webdev",
    clusterKey: "frontendTools",
    name: "Web Development",
    shortName: "Web Dev",
    pct: 92,
    track: "Full Stack",
    badge: "React, Next.js & TypeScript",
    verified: "RIT Portal, Certora & Portfolio",
    desc: "Responsive SPAs, real-time WebSocket dashboards, custom WebGL/SVG UI, and accessible dark interfaces.",
    icon: Code2
  },
  {
    id: "overview-databases",
    clusterKey: "vectorData",
    name: "Data & Databases",
    shortName: "Databases",
    pct: 92,
    track: "Hybrid Storage",
    badge: "PostgreSQL, pgvector & ChromaDB",
    verified: "StudyMate AI, Learn2Lead & Elewayte",
    desc: "Relational SQL optimization, 384-d vector similarity stores, Redis caching, and Power BI KPI dashboards.",
    icon: Database
  },
  {
    id: "overview-tools",
    clusterKey: "generativeAI",
    name: "GenAI & Cloud Tools",
    shortName: "Tools",
    pct: 94,
    track: "Ecosystem",
    badge: "Groq, Ollama, Git & Tooling",
    verified: "All Production Repos",
    desc: "Groq LPU inference, local Ollama models, Git/GitHub workflows, Postman testing, and Vite build tooling.",
    icon: Cloud
  },
  {
    id: "overview-apis",
    clusterKey: "backendApis",
    name: "APIs & Microservices",
    shortName: "APIs",
    pct: 94,
    track: "Scalable Backend",
    badge: "FastAPI, Django REST & Flask",
    verified: "Learn2Lead, StudyMate & Mill",
    desc: "Async FastAPI streaming services, Django REST backends, Flask-SocketIO telemetry, Celery queues & JWT RBAC.",
    icon: Layers
  }
];

function GoldenCubeIcon({ size = 46 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {/* Top face */}
      <polygon points="32,6 56,19 32,32 8,19" fill="#FFE047" />
      {/* Left face */}
      <polygon points="8,19 32,32 32,58 8,45" fill="#FFC900" />
      {/* Right face */}
      <polygon points="32,32 56,19 56,45 32,58" fill="#D4A300" />
      {/* Subtle crisp seam highlights */}
      <polyline points="8,19 32,32 56,19" stroke="#08090B" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="32" y1="32" x2="32" y2="58" stroke="#08090B" strokeWidth="1.8" />
    </svg>
  );
}

export default function SkillMatrix({ onOpenResume }) {
  const [activeTab, setActiveTab] = useState("orbital"); // "orbital" or any cluster.key
  const [viewMode, setViewMode] = useState("orbital"); // "orbital" | "grid"
  const [selectedId, setSelectedId] = useState("overview-aiml");

  const activeCluster =
    activeTab === "orbital"
      ? null
      : SKILL_CLUSTERS.find((c) => c.key === activeTab) || SKILL_CLUSTERS[0];

  const activeNodes = activeTab === "orbital" ? OVERVIEW_ORBIT_NODES : activeCluster.skills;

  const selectedNode =
    activeNodes.find((n) => n.id === selectedId) || activeNodes[0];

  const handleTabChange = (tabKey) => {
    setActiveTab(tabKey);
    if (tabKey === "orbital") {
      setSelectedId(OVERVIEW_ORBIT_NODES[0].id);
    } else {
      const cluster = SKILL_CLUSTERS.find((c) => c.key === tabKey);
      if (cluster) setSelectedId(cluster.skills[0].id);
    }
  };

  const handleOrbitNodeClick = (node) => {
    if (activeTab === "orbital" && selectedId === node.id && node.clusterKey) {
      // Second click on an overview medallion drills straight into that domain tab!
      handleTabChange(node.clusterKey);
      return;
    }
    setSelectedId(node.id);
  };

  const SelectedIcon = selectedNode.icon;

  // Radial positioning inside 430x430 coordinate system (center 215, 215)
  const center = 215;
  const orbitRadius = 152;
  const nodeCount = activeNodes.length;

  return (
    <section id="skills" className="skills-v3">
      <style>{`
        .skills-v3 {
          --skills-ease-out: cubic-bezier(0.23, 1, 0.32, 1);
          background: #08090B;
          color: #F5F3EF;
          padding: clamp(3.3rem, 4.5vw, 4.25rem) 1.5rem;
          position: relative;
          overflow: hidden;
        }

        .skills-v3-wrap {
          max-width: 1240px;
          margin: 0 auto;
          width: 100%;
        }

        /* ── Section Heading ── */
        .skills-v3-header {
          text-align: center;
          margin-bottom: 1rem;
        }
        .skills-v3-kicker {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #FFC900;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }
        .skills-v3-title {
          margin: 0 0 0.75rem 0;
          font-family: 'Outfit', sans-serif;
          font-size: clamp(1.9rem, 3.6vw, 2.75rem);
          font-weight: 900;
          letter-spacing: -0.04em;
          color: #F5F3EF;
          line-height: 1.05;
        }
        .skills-v3-title span {
          color: #FFC900;
          font-style: italic;
        }

        /* ── Top Summary Pills ── */
        .skills-v3-kpis {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 0.95rem;
        }
        .skills-kpi-pill {
          padding: 0.34rem 0.9rem;
          border-radius: 9999px;
          font-family: var(--font-mono);
          font-size: 0.71rem;
          font-weight: 700;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.03);
          color: rgba(245, 243, 239, 0.85);
          letter-spacing: 0.02em;
        }
        .skills-kpi-pill.gold {
          border-color: rgba(255, 201, 0, 0.42);
          background: rgba(255, 201, 0, 0.1);
          color: #FFC900;
        }

        /* ── Category Tab Navigation Bar ── */
        .skills-tabs-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }
        .skills-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.42rem;
          padding: 0.56rem 0.84rem;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: #0D0F14;
          color: rgba(245, 243, 239, 0.68);
          font-family: var(--font-mono);
          font-size: 0.69rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .skills-tab-btn:hover {
          border-color: rgba(255, 201, 0, 0.45);
          color: #F5F3EF;
        }
        .skills-tab-btn.active {
          background: #F5F3EF;
          color: #08090B;
          border-color: #F5F3EF;
          box-shadow: 0 6px 24px rgba(245, 243, 239, 0.18), 0 0 18px rgba(255, 201, 0, 0.22);
        }
        .skills-tab-count {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 20px;
          height: 20px;
          padding: 0 5px;
          border-radius: 9999px;
          font-size: 0.66rem;
          font-weight: 800;
          background: rgba(255, 255, 255, 0.08);
          color: rgba(245, 243, 239, 0.65);
        }
        .skills-tab-btn.active .skills-tab-count {
          background: rgba(8, 9, 11, 0.14);
          color: #08090B;
        }

        /* ── Sub-Toolbar ── */
        .skills-subbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }
        .skills-subbar-left {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          flex-wrap: wrap;
        }
        .skills-mode-group {
          display: inline-flex;
          align-items: center;
          background: #0D0F14;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 9px;
          padding: 3px;
          gap: 3px;
        }
        .skills-mode-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.42rem 0.85rem;
          border-radius: 7px;
          border: none;
          background: transparent;
          color: rgba(245, 243, 239, 0.6);
          font-family: 'Outfit', sans-serif;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          transition: color 160ms var(--skills-ease-out), background-color 160ms var(--skills-ease-out), border-color 160ms var(--skills-ease-out), transform 140ms var(--skills-ease-out);
        }
        .skills-mode-btn:active,
        .skills-resume-btn:active,
        .skills-tab-btn:active,
        .detail-drill-btn:active {
          transform: scale(0.97);
        }
        .skills-mode-btn:hover { color: #F5F3EF; }
        .skills-mode-btn.active {
          background: #1A1D26;
          color: #FFC900;
          border: 1px solid rgba(255, 201, 0, 0.3);
        }
        .skills-resume-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.48rem 0.95rem;
          border-radius: 9px;
          background: rgba(255, 201, 0, 0.1);
          border: 1px solid rgba(255, 201, 0, 0.35);
          color: #FFC900;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          cursor: pointer;
          transition: background-color 160ms var(--skills-ease-out), color 160ms var(--skills-ease-out), transform 140ms var(--skills-ease-out);
        }
        @media (hover: hover) and (pointer: fine) {
          .skills-resume-btn:hover {
            background: #FFC900;
            color: #08090B;
          }
        }

        /* ── Orbital Skill Map Stage (Compact 2-Column Single-Viewport Layout) ── */
        .orbital-stage-card {
          position: relative;
          background: #0B0D12;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 18px;
          padding: 1.25rem 1.75rem 1.35rem;
          overflow: hidden;
          background-image: radial-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px);
          background-size: 24px 24px;
          box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
        }

        .orbital-card-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.85rem;
          margin-bottom: 0.65rem;
        }
        .orbital-header-controls {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.65rem;
        }
        .orbital-split-layout {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 2.25rem;
          align-items: center;
        }
        .orbital-inspector-panel {
          background: rgba(13, 15, 20, 0.88);
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 14px;
          padding: 1.35rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          min-width: 0;
        }
        .orbital-inspector-progress {
          height: 5px;
          width: 100%;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }
        .orbital-inspector-progress-fill {
          height: 100%;
          border-radius: 9999px;
          background: #FFC900;
          transition: width 280ms var(--skills-ease-out);
        }
        .orbital-inspector-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.85rem;
          padding-top: 0.85rem;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }
        .orbital-title-block h3 {
          margin: 0;
          font-family: 'Outfit', sans-serif;
          font-size: 1.15rem;
          font-weight: 800;
          color: #F5F3EF;
          letter-spacing: -0.02em;
        }
        .orbital-title-underline {
          width: 34px;
          height: 3px;
          background: #FFC900;
          border-radius: 2px;
          margin-top: 0.45rem;
        }
        .orbital-hint {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: rgba(245, 243, 239, 0.48);
        }

        /* 430x430 Circular Orbital Diagram */
        .orbital-canvas-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        }
        .orbital-arena {
          position: relative;
          width: 430px;
          height: 430px;
          flex-shrink: 0;
        }

        /* Concentric Orbital Rings */
        .orbit-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          pointer-events: none;
        }
        .orbit-ring-inner {
          width: 136px;
          height: 136px;
          border: 1.5px solid rgba(255, 201, 0, 0.5);
          background: radial-gradient(circle, rgba(255, 201, 0, 0.1) 0%, transparent 72%);
          box-shadow: 0 0 38px rgba(255, 201, 0, 0.16);
          z-index: 3;
        }
        .orbit-ring-mid {
          width: 228px;
          height: 228px;
          border: 1px dashed rgba(245, 243, 239, 0.25);
          animation: orbitSlowSpin 48s linear infinite reverse;
        }
        .orbit-ring-outer {
          width: 304px;
          height: 304px;
          border: 1.5px solid rgba(255, 201, 0, 0.22);
          box-shadow: 0 0 24px rgba(255, 201, 0, 0.08);
        }

        /* Luminous lighty sweep along outer circular orbital path edge */
        .orbit-edge-light {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 312px;
          height: 312px;
          border-radius: 50%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg 200deg,
            rgba(255, 201, 0, 0.18) 265deg,
            rgba(255, 201, 0, 0.75) 325deg,
            #FFF7CC 352deg,
            transparent 360deg
          );
          -webkit-mask: radial-gradient(circle, transparent 149px, #000 151px, #000 154px, transparent 156px);
          mask: radial-gradient(circle, transparent 149px, #000 151px, #000 154px, transparent 156px);
          filter: drop-shadow(0 0 10px rgba(255, 201, 0, 0.7));
          pointer-events: none;
          z-index: 2;
          animation: orbitSweepSpin 6s linear infinite;
        }

        @keyframes orbitSweepSpin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        /* Synchronized rotating container for spokes, dots & orbiting nodes */
        .orbit-rotator {
          position: absolute;
          inset: 0;
          animation: orbitNodesSpin 36s linear infinite;
          transform-origin: center center;
          z-index: 3;
        }

        @keyframes orbitNodesSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes orbitCounterSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        /* Pause orbit cleanly while hovering a node for effortless clicking */
        .orbital-arena:has(.orbit-node-btn:hover) .orbit-rotator,
        .orbital-arena:has(.orbit-node-btn:hover) .orbit-node-upright {
          animation-play-state: paused;
        }

        /* SVG Spoke Edge Layer inside rotator */
        .orbit-spokes-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }
        .orbit-spoke-active-flow {
          stroke-dasharray: 8 10;
          animation: orbitEdgeFlow 1s linear infinite;
        }
        @keyframes orbitEdgeFlow {
          to { stroke-dashoffset: -36; }
        }

        @keyframes orbitSlowSpin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        /* Golden Orbit Dots between medallions */
        .orbit-dot-marker {
          position: absolute;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #FFC900;
          box-shadow: 0 0 12px rgba(255, 201, 0, 0.9);
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 2;
        }

        /* Center Cube + "My Skills" Medallion */
        .orbit-center-core {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 128px;
          height: 128px;
          border-radius: 50%;
          background: #0B0D12;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          z-index: 6;
          text-align: center;
          pointer-events: none;
        }
        .orbit-center-text {
          font-family: 'Outfit', sans-serif;
          font-size: 0.98rem;
          font-weight: 800;
          color: #F5F3EF;
          letter-spacing: -0.02em;
        }

        /* Circular Orbital Medallion Nodes */
        .orbit-node-btn {
          position: absolute;
          transform: translate(-50%, -50%);
          width: 92px;
          height: 92px;
          border-radius: 50%;
          background: #0A0B0E;
          border: 1.8px solid rgba(245, 243, 239, 0.72);
          color: #F5F3EF;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.4rem;
          cursor: pointer;
          z-index: 5;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.75);
        }
        .orbit-node-btn:hover {
          border-color: #FFC900;
          box-shadow: 0 0 30px rgba(255, 201, 0, 0.45), 0 12px 26px rgba(0, 0, 0, 0.85);
        }
        .orbit-node-btn.active {
          background: #FFC900;
          color: #08090B;
          border-color: #FFF4B8;
          box-shadow: 0 0 38px rgba(255, 201, 0, 0.65), 0 12px 28px rgba(0, 0, 0, 0.85);
        }
        .orbit-node-upright {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.32rem;
          animation: orbitCounterSpin 36s linear infinite;
        }
        .orbit-node-label {
          font-family: 'Outfit', sans-serif;
          font-size: 0.74rem;
          font-weight: 800;
          line-height: 1.15;
          text-align: center;
        }

        /* ── Bottom Selected Detail Bar ── */
        .skill-detail-bar {
          margin-top: 1.15rem;
          background: #0D0F14;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 14px;
          padding: 1.2rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        .skill-detail-left {
          display: flex;
          align-items: center;
          gap: 1.1rem;
          flex: 1;
          min-width: 280px;
        }
        .skill-detail-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: rgba(255, 201, 0, 0.14);
          border: 1px solid rgba(255, 201, 0, 0.4);
          color: #FFC900;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .skill-detail-badges {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 0.35rem;
        }
        .skill-detail-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.08rem;
          font-weight: 800;
          color: #F5F3EF;
          margin-right: 0.2rem;
        }
        .detail-pill {
          padding: 0.18rem 0.6rem;
          border-radius: 9999px;
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 700;
        }
        .detail-pill.mastery {
          background: rgba(255, 201, 0, 0.16);
          color: #FFC900;
          border: 1px solid rgba(255, 201, 0, 0.35);
        }
        .detail-pill.track {
          background: rgba(245, 243, 239, 0.08);
          color: #F5F3EF;
          border: 1px solid rgba(245, 243, 239, 0.15);
        }
        .detail-pill.verified {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(16, 185, 129, 0.12);
          color: #34d399;
          border: 1px solid rgba(16, 185, 129, 0.32);
        }
        .skill-detail-desc {
          margin: 0;
          font-family: 'Outfit', sans-serif;
          font-size: 0.88rem;
          color: rgba(245, 243, 239, 0.72);
          line-height: 1.55;
        }
        .skill-detail-right {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-shrink: 0;
        }
        .detail-drill-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.5rem 0.9rem;
          border-radius: 8px;
          background: #FFC900;
          color: #08090B;
          border: none;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 800;
          cursor: pointer;
          transition: transform 0.16s, box-shadow 0.16s;
        }
        .detail-drill-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(255, 201, 0, 0.4);
        }
        .detail-cluster-label {
          font-family: var(--font-mono);
          font-size: 0.64rem;
          letter-spacing: 0.14em;
          color: rgba(245, 243, 239, 0.45);
          text-transform: uppercase;
        }
        .detail-cluster-val {
          font-family: 'Outfit', sans-serif;
          font-size: 0.92rem;
          font-weight: 800;
          color: #FFC900;
          margin-top: 2px;
        }

        /* ── Matrix Grid View ── */
        .skills-matrix-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.1rem;
        }
        .matrix-card {
          background: #0D0F14;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 14px;
          padding: 1.35rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .matrix-card:hover, .matrix-card.active {
          border-color: rgba(255, 201, 0, 0.55);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }
        .matrix-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .matrix-node-icon {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: rgba(255, 201, 0, 0.12);
          border: 1px solid rgba(255, 201, 0, 0.25);
          color: #FFC900;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .matrix-progress-track {
          height: 4px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.08);
          overflow: hidden;
        }
        .matrix-progress-fill {
          height: 100%;
          border-radius: 9999px;
          background: #FFC900;
        }

        /* ── Responsive Orbital Scaling ── */
        @media (max-width: 960px) {
          .orbital-split-layout {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
          .skills-matrix-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .orbital-stage-card {
            padding: 1.25rem 0.9rem 1.5rem;
          }
          .orbital-arena {
            transform: scale(0.66);
            margin: -75px 0;
          }
          .orbital-hint { display: none; }
          .skills-matrix-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .orbit-rotator,
          .orbit-node-upright,
          .orbit-edge-light,
          .orbit-ring-mid,
          .orbit-spoke-active-flow {
            animation: none !important;
          }
        }
      `}</style>

      <div className="skills-v3-wrap" id="skills-matrix">
        {/* Heading + KPI Summary Pills */}
        <motion.div
          className="skills-v3-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="skills-v3-kicker">
            <Orbit size={14} />
            <span>01 ORBITAL SKILL MAP // VERIFIED STACK</span>
          </div>
          <h2 className="skills-v3-title">
            Technical <span>Capabilities.</span>
          </h2>

          <div className="skills-v3-kpis">
            <span className="skills-kpi-pill">30 Verified Skills</span>
            <span className="skills-kpi-pill">5 Core Engineering Clusters</span>
            <span className="skills-kpi-pill">3 Industry Internships</span>
            <span className="skills-kpi-pill gold">100% Resume-Backed</span>
          </div>
        </motion.div>

        {/* Category Tab Navigation */}
        <div className="skills-tabs-bar" role="tablist" aria-label="Skill clusters">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "orbital"}
            onClick={() => handleTabChange("orbital")}
            className={`skills-tab-btn${activeTab === "orbital" ? " active" : ""}`}
          >
            <Orbit size={15} />
            <span>ORBITAL MAP</span>
            <span className="skills-tab-count">5</span>
          </button>

          {SKILL_CLUSTERS.map((cluster) => {
            const TabIcon = cluster.icon;
            const isActive = cluster.key === activeTab;
            return (
              <button
                key={cluster.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(cluster.key)}
                className={`skills-tab-btn${isActive ? " active" : ""}`}
              >
                <TabIcon size={15} />
                <span>{cluster.label}</span>
                <span className="skills-tab-count">{cluster.skills.length}</span>
              </button>
            );
          })}
        </div>

        {/* View Mode Switcher (only standalone when in Matrix Grid; inline inside Orbital card otherwise) */}
        {viewMode === "grid" && (
          <div className="skills-subbar">
            <div className="skills-subbar-left">
              <div className="skills-mode-group">
                <button
                  type="button"
                  onClick={() => setViewMode("orbital")}
                  className={`skills-mode-btn${viewMode === "orbital" ? " active" : ""}`}
                >
                  <Orbit size={14} />
                  <span>Orbital Map</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`skills-mode-btn${viewMode === "grid" ? " active" : ""}`}
                >
                  <LayoutGrid size={14} />
                  <span>Matrix Grid</span>
                </button>
              </div>

              {onOpenResume && (
                <button type="button" onClick={onOpenResume} className="skills-resume-btn">
                  <FileText size={14} />
                  <span>FULL RESUME</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Main Stage: Compact 2-Column Orbital Skill Map OR Matrix Grid */}
        {viewMode === "orbital" ? (
          <div className="orbital-stage-card">
            <div className="orbital-card-heading">
              <div className="orbital-title-block">
                <h3>
                  {activeTab === "orbital"
                    ? "01 Orbital Skill Map"
                    : `01 Orbital Skill Map — ${activeCluster.fullName}`}
                </h3>
                <div className="orbital-title-underline" />
              </div>

              <div className="orbital-header-controls">
                <div className="skills-mode-group">
                  <button
                    type="button"
                    onClick={() => setViewMode("orbital")}
                    className={`skills-mode-btn${viewMode === "orbital" ? " active" : ""}`}
                  >
                    <Orbit size={14} />
                    <span>Orbital Map</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className={`skills-mode-btn${viewMode === "grid" ? " active" : ""}`}
                  >
                    <LayoutGrid size={14} />
                    <span>Matrix Grid</span>
                  </button>
                </div>

                {onOpenResume && (
                  <button type="button" onClick={onOpenResume} className="skills-resume-btn">
                    <FileText size={14} />
                    <span>FULL RESUME</span>
                  </button>
                )}
              </div>
            </div>

            <div className="orbital-split-layout">
              <div className="orbital-canvas-wrap">
                <div className="orbital-arena">
                {/* Concentric Rings + Luminous Orbital Edge Comet */}
                <div className="orbit-ring orbit-ring-outer" />
                <div className="orbit-edge-light" aria-hidden="true" />
                <div className="orbit-ring orbit-ring-mid" />
                <div className="orbit-ring orbit-ring-inner" />

                {/* Synchronized Spinning Orbital Group (Edge Spokes + Dots + Upright Nodes) */}
                <div className="orbit-rotator">
                  {/* Glowing Radial Edge Paths from Center to Orbiting Nodes */}
                  <svg
                    className="orbit-spokes-svg"
                    viewBox="0 0 430 430"
                    aria-hidden="true"
                  >
                    <defs>
                      <filter id="orbitEdgeGlow" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="3.5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {activeNodes.map((node, i) => {
                      const angleDeg = -90 + (i * 360) / nodeCount;
                      const rad = (angleDeg * Math.PI) / 180;
                      const nx = center + orbitRadius * Math.cos(rad);
                      const ny = center + orbitRadius * Math.sin(rad);
                      const isSelected = node.id === selectedNode.id;

                      return (
                        <g key={`edge-${node.id}`}>
                          <line
                            x1={center}
                            y1={center}
                            x2={nx}
                            y2={ny}
                            stroke={isSelected ? "rgba(255, 201, 0, 0.45)" : "rgba(245, 243, 239, 0.14)"}
                            strokeWidth={isSelected ? "2" : "1"}
                          />
                          {isSelected && (
                            <line
                              x1={center}
                              y1={center}
                              x2={nx}
                              y2={ny}
                              stroke="#FFC900"
                              strokeWidth="2.6"
                              filter="url(#orbitEdgeGlow)"
                              className="orbit-spoke-active-flow"
                            />
                          )}
                        </g>
                      );
                    })}
                  </svg>

                  {/* Golden Dots placed midway between nodes along outer ring */}
                  {activeNodes.map((_, i) => {
                    const angleDeg = -90 + ((i + 0.5) * 360) / nodeCount;
                    const rad = (angleDeg * Math.PI) / 180;
                    const dx = center + orbitRadius * Math.cos(rad);
                    const dy = center + orbitRadius * Math.sin(rad);
                    return (
                      <span
                        key={`dot-${i}`}
                        className="orbit-dot-marker"
                        style={{ left: `${dx}px`, top: `${dy}px` }}
                        aria-hidden="true"
                      />
                    );
                  })}

                  {/* Circular Orbital Medallion Nodes (counter-rotated inner content stays upright) */}
                  {activeNodes.map((node, i) => {
                    const angleDeg = -90 + (i * 360) / nodeCount;
                    const rad = (angleDeg * Math.PI) / 180;
                    const nx = center + orbitRadius * Math.cos(rad);
                    const ny = center + orbitRadius * Math.sin(rad);
                    const Icon = node.icon;
                    const isSelected = node.id === selectedNode.id;

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => handleOrbitNodeClick(node)}
                        className={`orbit-node-btn${isSelected ? " active" : ""}`}
                        style={{ left: `${nx}px`, top: `${ny}px` }}
                        title={node.name}
                      >
                        <div className="orbit-node-upright">
                          <Icon size={21} strokeWidth={2.1} />
                          <span className="orbit-node-label">{node.shortName}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Fixed Center Golden Isometric Cube + Label */}
                <div className="orbit-center-core">
                  <GoldenCubeIcon size={46} />
                  <span className="orbit-center-text">
                    {activeTab === "orbital" ? "My Skills" : activeCluster.orbitLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Inspector Panel inside Orbital Card */}
            <div className="orbital-inspector-panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
                  style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
                    <div className="skill-detail-icon">
                      <SelectedIcon size={22} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="skill-detail-badges" style={{ marginBottom: 0 }}>
                        <span className="skill-detail-title">{selectedNode.name}</span>
                        <span className="detail-pill mastery">{selectedNode.pct}% Mastery</span>
                      </div>
                    </div>
                  </div>

                  <div className="skill-detail-badges" style={{ marginBottom: 0 }}>
                    <span className="detail-pill track">{selectedNode.badge}</span>
                    <span className="detail-pill verified">
                      <CheckCircle2 size={12} />
                      <span>Verified: {selectedNode.verified}</span>
                    </span>
                  </div>

                  <div className="orbital-inspector-progress">
                    <div
                      className="orbital-inspector-progress-fill"
                      style={{ width: `${selectedNode.pct}%` }}
                    />
                  </div>

                  <p className="skill-detail-desc">{selectedNode.desc}</p>

                  <div className="orbital-inspector-footer">
                    <div>
                      <div className="detail-cluster-label">DOMAIN CLUSTER</div>
                      <div className="detail-cluster-val">
                        {activeTab === "orbital" ? selectedNode.name : activeCluster.fullName}
                      </div>
                    </div>

                    {activeTab === "orbital" && selectedNode.clusterKey && (
                      <button
                        type="button"
                        onClick={() => handleTabChange(selectedNode.clusterKey)}
                        className="detail-drill-btn"
                      >
                        <span>Explore 6 Skills</span>
                        <ArrowUpRight size={14} />
                      </button>
                    )}
                  </div>

                  <span className="orbital-hint">
                    {activeTab === "orbital"
                      ? "Click node to inspect • Click again to explore cluster"
                      : "Click any orbiting node to inspect skill metrics"}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
            </div>
          </div>
        ) : (
          <div className="skills-matrix-grid">
            {activeNodes.map((node) => {
              const Icon = node.icon;
              const isSelected = node.id === selectedNode.id;
              return (
                <div
                  key={node.id}
                  onClick={() => handleOrbitNodeClick(node)}
                  className={`matrix-card${isSelected ? " active" : ""}`}
                >
                  <div className="matrix-card-top">
                    <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                      <div className="matrix-node-icon">
                        <Icon size={16} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: "0.92rem" }}>{node.name}</div>
                        <div style={{ fontSize: "0.7rem", color: "rgba(245,243,239,0.55)", fontFamily: "var(--font-mono)" }}>
                          {node.badge}
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.78rem",
                        fontWeight: 800,
                        color: "#FFC900"
                      }}
                    >
                      {node.pct}%
                    </span>
                  </div>

                  <p className="skill-detail-desc" style={{ fontSize: "0.8rem" }}>
                    {node.desc}
                  </p>

                  <div className="matrix-progress-track">
                    <div className="matrix-progress-fill" style={{ width: `${node.pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Selected Node Detail Bar (only shown in Matrix Grid view) */}
        {viewMode === "grid" && (
        <div className="skill-detail-bar">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1.5rem",
                flexWrap: "wrap",
                width: "100%"
              }}
            >
              <div className="skill-detail-left">
                <div className="skill-detail-icon">
                  <SelectedIcon size={22} />
                </div>
                <div>
                  <div className="skill-detail-badges">
                    <span className="skill-detail-title">{selectedNode.name}</span>
                    <span className="detail-pill mastery">{selectedNode.pct}% Mastery</span>
                    <span className="detail-pill track">{selectedNode.badge}</span>
                    <span className="detail-pill verified">
                      <CheckCircle2 size={12} />
                      <span>Verified: {selectedNode.verified}</span>
                    </span>
                  </div>
                  <p className="skill-detail-desc">{selectedNode.desc}</p>
                </div>
              </div>

              <div className="skill-detail-right">
                {activeTab === "orbital" && selectedNode.clusterKey && (
                  <button
                    type="button"
                    onClick={() => handleTabChange(selectedNode.clusterKey)}
                    className="detail-drill-btn"
                  >
                    <span>Explore 6 Skills</span>
                    <ArrowUpRight size={14} />
                  </button>
                )}
                <div style={{ textAlign: "right" }}>
                  <div className="detail-cluster-label">DOMAIN CLUSTER</div>
                  <div className="detail-cluster-val">
                    {activeTab === "orbital" ? selectedNode.name : activeCluster.fullName}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        )}
      </div>
    </section>
  );
}
