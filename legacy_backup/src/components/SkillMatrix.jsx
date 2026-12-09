import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  SiPython, SiDjango, SiPostgresql, SiRedis, SiFlask, SiMysql, SiSqlite, SiCelery,
  SiScikitlearn, SiOpencv, SiPandas, SiNumpy, SiReact, SiNextdotjs, SiTypescript, 
  SiJavascript, SiHtml5, SiCss3, SiBootstrap, SiGit, SiGithub
} from 'react-icons/si';
import { 
  FiCpu, FiDatabase, FiCode, FiLayers, FiActivity, FiGrid, FiServer, FiShield, 
  FiFileText, FiMic, FiZap, FiTerminal, FiCheckCircle, FiExternalLink, FiSearch, FiArrowRight
} from 'react-icons/fi';
import { FaRobot, FaBrain, FaChartPie } from 'react-icons/fa6';
import { CenterFlow } from './CenterFlow';
import { playClick, playHoverTick, playPop } from '../utils/audio';

export const skillCategories = [
  {
    id: 'gen-ai',
    label: 'Generative AI & LLMs',
    centerLabel: 'GEN AI',
    icon: <FiCpu size={20} />,
    glowColor: '#a855f7', // Purple flow
    beamColor: 'rgba(168, 85, 247, 0.85)',
    accentClass: 'text-purple-400 border-purple-500/40 bg-purple-500/10',
    description: 'LLM integration, RAG architectures, prompt engineering, speech processing & document intelligence from resume.',
    skills: [
      { 
        id: 'llama', 
        name: 'Llama 3.3 & LLMs', 
        level: 96, 
        exp: 'Production', 
        icon: <FaRobot className="text-purple-400" />, 
        role: 'LLM reasoning pipelines, prompt orchestration, Groq LPU inference, and automated mock-interview evaluation.',
        verifiedIn: 'Learn2Lead AI & StudyMate AI',
        impact: 'Integrated Llama 3.3 via Groq API for sub-second interview feedback, rubric scoring & personalized roadmaps.',
        tags: ['Llama 3.3', 'Groq LPU', 'Inference Optimization', 'Evaluation Rubrics']
      },
      { 
        id: 'rag', 
        name: 'RAG & Vector Retrieval', 
        level: 94, 
        exp: 'Advanced', 
        icon: <FiDatabase className="text-cyan-400" />, 
        role: 'End-to-end Retrieval-Augmented Generation pipelines using pgvector and ChromaDB semantic search.',
        verifiedIn: 'StudyMate AI & Learn2Lead AI',
        impact: 'Engineered hybrid vector retrieval with grounded citations over complex academic PDFs, eliminating hallucinations.',
        tags: ['RAG', 'pgvector', 'ChromaDB', 'Embeddings', 'LangChain']
      },
      { 
        id: 'whisper', 
        name: 'Whisper Speech-to-Text', 
        level: 90, 
        exp: 'Integrated', 
        icon: <FiMic className="text-pink-400" />, 
        role: 'Audio transcription and vocal communication analysis for interactive mock interview sessions.',
        verifiedIn: 'Learn2Lead AI Platform',
        impact: 'Converted candidate audio responses into timestamped text for real-time clarity, pacing & keyword scoring.',
        tags: ['OpenAI Whisper', 'Speech-to-Text', 'Audio Telemetry', 'Vocal Analytics']
      },
      { 
        id: 'groq-ollama', 
        name: 'Groq & Edge Inference', 
        level: 92, 
        exp: 'Inference', 
        icon: <FiZap className="text-yellow-400" />, 
        role: 'Ultra-low latency cloud inference via Groq API and private local LLM deployment with Ollama.',
        verifiedIn: 'StudyMate AI & DocsInsight',
        impact: 'Achieved sub-500ms token streaming latency and zero-cloud private local document processing.',
        tags: ['Groq LPU', 'Ollama', 'Local LLMs', 'Latency Optimization']
      },
      { 
        id: 'prompt-eng', 
        name: 'Prompt Engineering', 
        level: 95, 
        exp: 'Expert', 
        icon: <FiTerminal className="text-emerald-400" />, 
        role: 'Few-shot prompting, JSON schema enforcement, reasoning chains, and deterministic output formatting.',
        verifiedIn: 'StudyMate AI & Learn2Lead AI',
        impact: 'Guaranteed structured JSON outputs for quizzes, roadmaps & ATS rubrics with strict validation.',
        tags: ['Few-Shot', 'JSON Schema', 'Chain of Thought', 'Guardrails']
      },
      { 
        id: 'doc-intel', 
        name: 'Document Intelligence', 
        level: 93, 
        exp: 'Production', 
        icon: <FiFileText className="text-amber-400" />, 
        role: 'Resume parsing, automated ATS scoring, keyword extraction, and candidate skill gap identification.',
        verifiedIn: 'Learn2Lead AI (500+ Resumes)',
        impact: 'Achieved ~90% resume parsing accuracy across varied formats; automated ATS scoring for 500+ documents.',
        tags: ['ATS Scoring', 'PDF Parsing', 'Skill Extraction', 'Information Extraction']
      }
    ]
  },
  {
    id: 'ai-ml',
    label: 'AI & Machine Learning',
    centerLabel: 'ML CORE',
    icon: <FiActivity size={20} />,
    glowColor: '#10b981', // Emerald flow
    beamColor: 'rgba(16, 185, 129, 0.85)',
    accentClass: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
    description: 'Industrial predictive modeling, computer vision, deep learning, NLP, and exploratory data analytics from resume.',
    skills: [
      { 
        id: 'xgboost', 
        name: 'XGBoost & Scikit-Learn', 
        level: 94, 
        exp: 'Production', 
        icon: <SiScikitlearn className="text-[#F7931E]" />, 
        role: 'Supervised machine learning pipelines, hyperparameter optimization & industrial time-series regression.',
        verifiedIn: 'Ramco Cements Internship',
        impact: 'Built an XGBoost pipeline achieving ~91% accuracy predicting mill residue on 10,000+ industrial records.',
        tags: ['XGBoost', 'Scikit-Learn', 'Regression', 'Cross-Validation']
      },
      { 
        id: 'opencv', 
        name: 'OpenCV Computer Vision', 
        level: 91, 
        exp: 'Real-Time', 
        icon: <SiOpencv className="text-red-400" />, 
        role: 'Real-time video frame processing, edge detection, contour analysis & traffic lane tracking.',
        verifiedIn: 'Lane Change Detection Project',
        impact: 'Built a real-time lane-change detection system using OpenCV to analyze monitoring camera feeds and flag events.',
        tags: ['OpenCV', 'Video Frames', 'Edge Detection', 'Traffic Telemetry']
      },
      { 
        id: 'nlp-dl', 
        name: 'Deep Learning & NLP', 
        level: 89, 
        exp: 'Applied', 
        icon: <FaBrain className="text-indigo-400" />, 
        role: 'Text classification, feature embeddings, TF-IDF vectorization, and neural representation learning.',
        verifiedIn: 'Email Spam Detection & Learn2Lead AI',
        impact: 'Engineered NLP text vectorization and classification models for automated email spam detection and resume matching.',
        tags: ['NLP', 'TF-IDF', 'Text Vectorization', 'Naive Bayes', 'Neural Nets']
      },
      { 
        id: 'powerbi', 
        name: 'Power BI Analytics', 
        level: 91, 
        exp: 'Dashboards', 
        icon: <FaChartPie className="text-yellow-400" />, 
        role: 'Exploratory data analysis (EDA), interactive KPI dashboards, and stakeholder trend reporting.',
        verifiedIn: 'Elewayte Internship',
        impact: 'Preprocessed 3,000-record dataset (EDA & ML prep); built 6 Power BI dashboards to communicate insights.',
        tags: ['Power BI', 'DAX', 'KPI Dashboards', 'Data Visualization']
      },
      { 
        id: 'pandas-numpy', 
        name: 'Pandas & NumPy', 
        level: 95, 
        exp: '1.5+ Years', 
        icon: <SiPandas className="text-blue-400" />, 
        role: 'High-throughput data cleaning, feature engineering, statistical transformations & array operations.',
        verifiedIn: 'Ramco Cements & Elewayte',
        impact: 'Processed and transformed 13,000+ aggregate sensor records for production machine learning consumption.',
        tags: ['Pandas', 'NumPy', 'Feature Engineering', 'EDA', 'Matrix Math']
      },
      { 
        id: 'predictive-analytics', 
        name: 'Predictive Analytics', 
        level: 92, 
        exp: 'Industry', 
        icon: <FiActivity className="text-teal-400" />, 
        role: 'Sensor parameter trend modeling, anomaly detection & automated early warning alerts.',
        verifiedIn: 'Ramco Cements & Raw Mill System',
        impact: 'Improved early detection of residue deviations, reducing manual monitoring effort by ~30%.',
        tags: ['Time Series', 'Deviation Alerts', 'Industrial IoT', 'Threshold Alarms']
      }
    ]
  },
  {
    id: 'backend-apis',
    label: 'Backend & APIs',
    centerLabel: 'API CORE',
    icon: <FiServer size={20} />,
    glowColor: '#06b6d4', // Cyan flow
    beamColor: 'rgba(6, 182, 212, 0.85)',
    accentClass: 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10',
    description: 'Django REST Framework, Flask microservices, WebSockets telemetry, Celery task queues, and secure auth.',
    skills: [
      { 
        id: 'django', 
        name: 'Django REST Framework', 
        level: 94, 
        exp: 'Production', 
        icon: <SiDjango className="text-emerald-400" />, 
        role: 'Production RESTful API architectures, serializers, viewsets, authentication & content management.',
        verifiedIn: 'Learn2Lead AI & Ramco Website',
        impact: 'Architected backend for institutional website (ritrjpm.ac.in) and Learn2Lead AI platform.',
        tags: ['Django', 'DRF', 'Serializers', 'ViewSets', 'ORM']
      },
      { 
        id: 'flask-socketio', 
        name: 'Flask & Flask-SocketIO', 
        level: 92, 
        exp: 'Real-Time', 
        icon: <SiFlask className="text-white" />, 
        role: 'Real-time WebSocket telemetry, microservices, fuzzy logic loops & live dashboard streaming.',
        verifiedIn: 'Ramco Raw Mill Control & Certora',
        impact: 'Built telemetry & predictive control for raw grinding mill using Flask & WebSockets with fuzzy logic.',
        tags: ['Flask', 'Flask-SocketIO', 'WebSockets', 'Microservices', 'Fuzzy Logic']
      },
      { 
        id: 'celery-queues', 
        name: 'Celery Task Queues', 
        level: 88, 
        exp: 'Asynchronous', 
        icon: <SiCelery className="text-lime-400" />, 
        role: 'Asynchronous background job execution, scheduled worker pipelines & offloaded processing.',
        verifiedIn: 'Document & AI Processing Workflows',
        impact: 'Offloaded heavy PDF resume parsing, speech transcription, and email notifications asynchronously.',
        tags: ['Celery', 'Async Workers', 'Task Scheduling', 'Background Jobs']
      },
      { 
        id: 'nodejs', 
        name: 'Node.js & Microservices', 
        level: 87, 
        exp: 'Applied', 
        icon: <FiCode className="text-green-400" />, 
        role: 'Event-driven backend services, asynchronous request routing & full-stack API integration.',
        verifiedIn: 'Expense Tracker & Full-Stack Projects',
        impact: 'Developed modular microservice endpoints and real-time event-driven transaction handlers.',
        tags: ['Node.js', 'Express', 'Async I/O', 'REST APIs', 'Event Loop']
      },
      { 
        id: 'python-core', 
        name: 'Python Core & OOP', 
        level: 96, 
        exp: '1.5+ Years', 
        icon: <SiPython className="text-[#3776AB]" />, 
        role: 'Clean object-oriented programming, data structures, file handling & robust exception management.',
        verifiedIn: 'InternPe Internship (4 Apps)',
        impact: 'Built 4 Python applications applying OOP, data structures, file handling, and exception handling.',
        tags: ['Python 3', 'OOP', 'Data Structures', 'Exception Handling']
      },
      { 
        id: 'jwt-rbac', 
        name: 'REST APIs & JWT/RBAC', 
        level: 93, 
        exp: 'Security', 
        icon: <FiShield className="text-amber-400" />, 
        role: 'Role-based access control (RBAC), JSON Web Token security, and tamper-resistant endpoints.',
        verifiedIn: 'Learn2Lead AI & Ramco Portal',
        impact: 'Secured multi-role platforms (students, recruiters, faculty, admin) with stateless JWT tokens.',
        tags: ['JWT', 'RBAC', 'API Security', 'Authorization', 'Tokens']
      }
    ]
  },
  {
    id: 'data-databases',
    label: 'Data & Databases',
    centerLabel: 'DATA CORE',
    icon: <FiDatabase size={20} />,
    glowColor: '#f59e0b', // Amber flow
    beamColor: 'rgba(245, 158, 11, 0.85)',
    accentClass: 'text-amber-400 border-amber-500/40 bg-amber-500/10',
    description: 'PostgreSQL, pgvector vector search, Redis caching, MySQL/SQLite, and query optimization from resume.',
    skills: [
      { 
        id: 'postgresql-pgvector', 
        name: 'PostgreSQL & pgvector', 
        level: 94, 
        exp: 'Production', 
        icon: <SiPostgresql className="text-[#4169E1]" />, 
        role: 'Relational schema design, high-dimensional vector embeddings, cosine similarity search & ACID storage.',
        verifiedIn: 'Learn2Lead AI & StudyMate AI',
        impact: 'Architected relational storage for 1,000+ records and hybrid pgvector embeddings for sub-second retrieval.',
        tags: ['PostgreSQL', 'pgvector', 'Vector Indexing', 'ACID Storage']
      },
      { 
        id: 'redis', 
        name: 'Redis In-Memory Caching', 
        level: 89, 
        exp: 'In-Memory', 
        icon: <SiRedis className="text-[#DC382D]" />, 
        role: 'In-memory key-value caching, Celery task broker, rate limiting & session state management.',
        verifiedIn: 'AI Backend Pipelines',
        impact: 'Sub-millisecond cache lookups for frequently accessed queries and Celery message queues.',
        tags: ['Redis', 'Caching', 'Message Broker', 'Key-Value', 'Pub/Sub']
      },
      { 
        id: 'mysql-sqlite', 
        name: 'MySQL & SQLite', 
        level: 90, 
        exp: 'Relational', 
        icon: <SiMysql className="text-[#00758F]" />, 
        role: 'Relational database schema modeling, foreign key constraints & lightweight embedded databases.',
        verifiedIn: 'Ramco Institutional Portal',
        impact: 'Structured institutional datasets with relational normalization, transaction safety & integrity.',
        tags: ['MySQL', 'SQLite', 'Schema Design', 'Relational Models']
      },
      { 
        id: 'data-transformation', 
        name: 'Data Transformation & ETL', 
        level: 91, 
        exp: 'Pipelines', 
        icon: <FiLayers className="text-orange-400" />, 
        role: 'Automated data transformation, ETL pipelines, schema normalization & sensor data hygiene.',
        verifiedIn: 'Elewayte & Ramco Cements',
        impact: 'Preprocessed 3,000-record dataset for ML workflows; cleaned 10k+ historical sensor records.',
        tags: ['ETL', 'Normalization', 'Data Hygiene', 'Pipelines']
      },
      { 
        id: 'sql-analytics', 
        name: 'SQL (Aggregations & Joins)', 
        level: 94, 
        exp: 'Advanced', 
        icon: <span className="font-bold text-amber-400 text-xs">SQL</span>, 
        role: 'Complex multi-table joins, window functions, CTEs, and high-performance aggregation queries.',
        verifiedIn: 'Elewayte & Ramco Cements Data Work',
        impact: 'Extracted key operational metrics and ML features from 10k+ industrial logs with optimized queries.',
        tags: ['Window Functions', 'CTEs', 'Complex Joins', 'Aggregations']
      },
      { 
        id: 'query-optimization', 
        name: 'Query Optimization', 
        level: 92, 
        exp: 'Performance', 
        icon: <FiZap className="text-yellow-400" />, 
        role: 'Database indexing strategies, EXPLAIN query planning, connection pooling & latency reduction.',
        verifiedIn: 'All Production Backends',
        impact: 'Optimized complex query execution plans, keeping database latency sub-100ms on large tables.',
        tags: ['Indexing', 'EXPLAIN ANALYZE', 'Execution Plans', 'Latency Tuning']
      }
    ]
  },
  {
    id: 'frontend-tools',
    label: 'Frontend & Tools',
    centerLabel: 'UI CORE',
    icon: <FiCode size={20} />,
    glowColor: '#3b82f6', // Blue flow
    beamColor: 'rgba(59, 130, 246, 0.85)',
    accentClass: 'text-blue-400 border-blue-500/40 bg-blue-500/10',
    description: 'React.js, TypeScript, Next.js, Redux, modern CSS, Git/GitHub, and developer tooling from resume.',
    skills: [
      { 
        id: 'react', 
        name: 'React.js', 
        level: 93, 
        exp: 'Production', 
        icon: <SiReact className="text-[#61DAFB]" />, 
        role: 'Modern functional components, custom hooks, state synchronization, Framer Motion & responsive UIs.',
        verifiedIn: 'Ramco Website & Certora',
        impact: 'Built responsive, reusable UI components using React and TypeScript for institutional website (ritrjpm.ac.in).',
        tags: ['React 18/19', 'Custom Hooks', 'State Management', 'Framer Motion']
      },
      { 
        id: 'typescript', 
        name: 'TypeScript & JavaScript', 
        level: 91, 
        exp: 'Modern ES6+', 
        icon: <SiTypescript className="text-[#3178C6]" />, 
        role: 'Strict static typing, interfaces, generic abstractions, and asynchronous event-loop architecture.',
        verifiedIn: 'Ramco Website (ritrjpm.ac.in)',
        impact: 'Developed enterprise-grade typed frontend components ensuring zero runtime type regressions.',
        tags: ['TypeScript', 'JavaScript ES6+', 'Interfaces', 'Type Safety']
      },
      { 
        id: 'nextjs-redux', 
        name: 'Next.js & Redux', 
        level: 89, 
        exp: 'Full-Stack', 
        icon: <SiNextdotjs className="text-white" />, 
        role: 'Server-side rendering, centralized predictable state stores, and scalable modular web architectures.',
        verifiedIn: 'Modern Web Applications',
        impact: 'Implemented server-rendered pages and global state containers for complex interactive workflows.',
        tags: ['Next.js', 'Redux Toolkit', 'SSR', 'State Architecture']
      },
      { 
        id: 'git-github', 
        name: 'Git & GitHub', 
        level: 93, 
        exp: 'Version Control', 
        icon: <SiGit className="text-[#F05032]" />, 
        role: 'Git workflows, clean atomic commits, branch management, collaborative PRs & repository discipline.',
        verifiedIn: '15+ Public & Private Repositories',
        impact: 'Maintained structured version control, code hygiene, and project release tracking across all projects.',
        tags: ['Git', 'GitHub', 'Branching', 'Version Control']
      },
      { 
        id: 'vscode-tooling', 
        name: 'VS Code & Dev Tools', 
        level: 96, 
        exp: 'Environment', 
        icon: <FiTerminal className="text-sky-400" />, 
        role: 'Integrated developer workflows, terminal command suites, virtual environments, linters & debugging.',
        verifiedIn: 'Daily Production Engineering',
        impact: 'Optimized development velocity with automated formatting, linting, debugging, and terminal workflows.',
        tags: ['VS Code', 'Debugging', 'Virtualenv', 'Linters']
      },
      { 
        id: 'html-css-bootstrap', 
        name: 'HTML5, CSS & Bootstrap', 
        level: 95, 
        exp: 'Core UI', 
        icon: <SiHtml5 className="text-[#E34F26]" />, 
        role: 'Semantic HTML markup, modern CSS layouts (Flexbox & Grid), Tailwind utilities & Bootstrap components.',
        verifiedIn: 'All Web Applications & Portals',
        impact: 'Engineered pixel-perfect, accessible, and high-performance user interfaces with zero layout shift.',
        tags: ['HTML5', 'CSS3', 'Bootstrap', 'Responsive Design', 'Accessibility']
      }
    ]
  }
];

export const SkillMatrix = ({ theme, onOpenResume }) => {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);
  const [selectedSkill, setSelectedSkill] = useState(skillCategories[0].skills[0]);
  const [viewMode, setViewMode] = useState('graph'); // 'graph' | 'matrix'
  const [matrixFilter, setMatrixFilter] = useState('current'); // 'current' | 'all'
  const [searchQuery, setSearchQuery] = useState('');

  // Auto-switch to matrix view on mobile devices for optimal readability
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setViewMode('matrix');
    }
  }, []);

  const currentCategory = useMemo(() => {
    return skillCategories.find(c => c.id === activeCategory) || skillCategories[0];
  }, [activeCategory]);

  // Auto-sync selected skill when switching category in graph mode
  useEffect(() => {
    if (currentCategory.skills.length > 0) {
      setSelectedSkill(currentCategory.skills[0]);
    }
  }, [activeCategory]);

  // All 30 skills flattened for search / all view
  const allSkills = useMemo(() => {
    return skillCategories.flatMap(cat => 
      cat.skills.map(s => ({ ...s, categoryLabel: cat.label, categoryGlow: cat.glowColor }))
    );
  }, []);

  // Filtered skills for Matrix view
  const displayedMatrixSkills = useMemo(() => {
    let list = matrixFilter === 'all' 
      ? allSkills 
      : currentCategory.skills.map(s => ({ ...s, categoryLabel: currentCategory.label, categoryGlow: currentCategory.glowColor }));

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(s => 
        s.name.toLowerCase().includes(q) ||
        s.role.toLowerCase().includes(q) ||
        s.verifiedIn.toLowerCase().includes(q) ||
        s.impact.toLowerCase().includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return list;
  }, [matrixFilter, currentCategory, allSkills, searchQuery]);

  return (
    <section id="skills-matrix" className="py-24 px-4 w-full max-w-7xl mx-auto relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="mb-12 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-4 text-xs font-bold uppercase tracking-widest text-[#10b981] bg-[#10b981]/10 border-[#10b981]/30">
          <FiActivity className="text-[#10b981] animate-pulse" />
          <span>Resume-Verified Tech Radar</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-4">
          Tech Radar & <span className="opacity-50 italic font-serif font-normal">Skill Graph</span>
        </h2>
        <p className={`max-w-2xl mx-auto text-sm ${theme === 'dark' ? 'text-white/70' : 'text-[#2d3032]/70'} mb-6`}>
          An interactive topological network mapped directly from Harish S's resume — covering Generative AI, RAG pipelines, Machine Learning, scalable Django backends, and databases.
        </p>

        {/* Quick Metrics Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
          <span className="px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 font-mono font-bold">
            30 Verified Skills
          </span>
          <span className="px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-mono font-bold">
            5 Core Engineering Clusters
          </span>
          <span className="px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 font-mono font-bold">
            3 Industry Internships
          </span>
          <span className="px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 font-mono font-bold">
            100% Resume-Backed
          </span>
        </div>
      </motion.div>

      {/* Category Tab Switcher & View Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center sm:justify-start gap-2 mx-auto sm:mx-0">
          {skillCategories.map(cat => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  playClick();
                }}
                onMouseEnter={() => playHoverTick()}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-white text-black shadow-lg scale-105'
                    : theme === 'dark'
                      ? 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                      : 'bg-black/5 hover:bg-black/10 text-[#2d3032] border border-black/10'
                }`}
              >
                <span className="shrink-0">{cat.icon}</span>
                <span>{cat.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                  isActive ? 'bg-black/15 text-black font-mono' : 'bg-white/10 text-gray-400 font-mono'
                }`}>
                  6
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Controls: View Mode & Resume Button */}
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              onClick={() => {
                setViewMode('graph');
                playClick();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'graph' ? 'bg-white/15 text-white shadow-sm' : 'text-gray-400 hover:text-white'
              }`}
              title="Graph View"
            >
              <FiActivity size={13} />
              <span className="hidden sm:inline">Center Flow</span>
            </button>
            <button
              onClick={() => {
                setViewMode('matrix');
                playClick();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === 'matrix' ? 'bg-white/15 text-white shadow-sm' : 'text-gray-400 hover:text-white'
              }`}
              title="Matrix Grid View"
            >
              <FiGrid size={13} />
              <span className="hidden sm:inline">Matrix Grid</span>
            </button>
          </div>

          {/* Quick Resume PDF Action */}
          {onOpenResume && (
            <button
              onClick={() => {
                onOpenResume();
                playPop();
              }}
              className="px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all cursor-pointer shadow-sm"
              title="Inspect Full Resume PDF"
            >
              <FiFileText size={13} className="text-purple-400" />
              <span className="hidden md:inline">Full Resume</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Graph Container */}
      <div className={`relative rounded-3xl border shadow-2xl overflow-hidden transition-all duration-500 ${
        theme === 'dark' 
          ? 'bg-[#06080c] border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.9)]' 
          : 'bg-[#fcfcfb] border-black/10 shadow-[0_30px_100px_rgba(0,0,0,0.06)]'
      }`}>
        {viewMode === 'graph' ? (
          /* RADIAL CENTER FLOW COMPONENT */
          <CenterFlow
            centerNode={{
              icon: currentCategory.icon,
              label: currentCategory.centerLabel || 'CORE'
            }}
            satelliteNodes={currentCategory.skills}
            activeColor={currentCategory.glowColor}
            beamColor={currentCategory.beamColor}
            selectedNodeId={selectedSkill?.id}
            onSelectNode={(node) => setSelectedSkill(node)}
            theme={theme}
          />
        ) : (
          /* MATRIX GRID VIEW WITH SEARCH & EXPAND */
          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className={`text-xl font-bold font-display uppercase tracking-wide mb-1 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-950'
                }`}>
                  {matrixFilter === 'all' ? 'All Resume Technical Skills (30)' : currentCategory.label}
                </h3>
                <p className={`text-xs max-w-xl ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {matrixFilter === 'all' 
                    ? 'Complete technical spectrum from Harish S\'s resume spanning AI, ML, Backend, Data & Frontend.' 
                    : currentCategory.description}
                </p>
              </div>

              {/* Matrix Controls: Toggle All vs Category & Search */}
              <div className="flex flex-wrap items-center gap-2">
                <div className={`flex items-center gap-1 p-1 rounded-xl border text-xs font-semibold ${
                  theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'
                }`}>
                  <button
                    onClick={() => { setMatrixFilter('current'); playClick(); }}
                    className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                      matrixFilter === 'current'
                        ? theme === 'dark' ? 'bg-white/15 text-white' : 'bg-white text-gray-950 shadow-sm'
                        : theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    Current (6)
                  </button>
                  <button
                    onClick={() => { setMatrixFilter('all'); playClick(); }}
                    className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                      matrixFilter === 'all'
                        ? theme === 'dark' ? 'bg-white/15 text-white' : 'bg-white text-gray-950 shadow-sm'
                        : theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'
                    }`}
                  >
                    All Skills (30)
                  </button>
                </div>

                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search skills, tags, projects..."
                    className={`pl-8 pr-3 py-1.5 rounded-xl border text-xs focus:outline-none transition-all w-48 sm:w-56 ${
                      theme === 'dark'
                        ? 'bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-white/30'
                        : 'bg-white border-black/15 text-gray-950 placeholder-gray-400 focus:border-black/30 shadow-sm'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Matrix Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[560px] overflow-y-auto pr-1">
              {displayedMatrixSkills.map((skill, idx) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  onClick={() => {
                    setSelectedSkill(skill);
                    playClick();
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    selectedSkill?.id === skill.id
                      ? theme === 'dark' ? 'bg-white/10 border-white/40 shadow-lg' : 'bg-black/5 border-black/40 shadow-md'
                      : theme === 'dark' 
                        ? 'bg-white/[0.02] border-white/5 hover:border-white/30 hover:bg-white/[0.04]' 
                        : 'bg-white border-black/10 hover:border-black/30 shadow-sm'
                  }`}
                >
                  <div>
                    {/* Card Top Row */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-lg border text-base flex items-center justify-center shrink-0 ${
                          theme === 'dark' ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-gray-900'
                        }`}>
                          {skill.icon}
                        </div>
                        <div>
                          <span className={`font-bold text-sm block leading-tight ${
                            theme === 'dark' ? 'text-white' : 'text-gray-950'
                          }`}>{skill.name}</span>
                          <span className="text-[10px] text-gray-400 font-mono">({skill.exp})</span>
                        </div>
                      </div>
                      <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded-full border ${
                        theme === 'dark'
                          ? 'text-white bg-white/10 border-white/10'
                          : 'text-gray-900 bg-black/5 border-black/10'
                      }`}>
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className={`w-full h-1.5 rounded-full overflow-hidden mb-2.5 ${
                      theme === 'dark' ? 'bg-gray-700/30' : 'bg-gray-200'
                    }`}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: idx * 0.03, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: skill.categoryGlow || currentCategory.glowColor }}
                      />
                    </div>

                    {/* Architectural Role */}
                    <p className={`text-[11px] leading-tight mb-2 line-clamp-2 ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {skill.role}
                    </p>
                  </div>

                  {/* Card Bottom: Verified Pill */}
                  <div className={`pt-2 border-t flex items-center justify-between gap-2 mt-auto ${
                    theme === 'dark' ? 'border-white/5' : 'border-black/5'
                  }`}>
                    <span className="text-[10px] font-semibold text-emerald-500 truncate flex items-center gap-1">
                      <FiCheckCircle size={10} className="shrink-0" />
                      <span className="truncate">{skill.verifiedIn}</span>
                    </span>
                    {skill.categoryLabel && (
                      <span className="text-[9px] text-gray-500 font-mono uppercase tracking-wider shrink-0">
                        {skill.categoryLabel.split(' ')[0]}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}

              {displayedMatrixSkills.length === 0 && (
                <div className="col-span-full py-12 text-center text-gray-400 text-xs">
                  No skills matching "{searchQuery}". Try searching for "RAG", "XGBoost", "Python", "Telemetry", or "PostgreSQL".
                </div>
              )}
            </div>
          </div>
        )}

        {/* Selected Skill Live Deep-Dive Inspector Banner */}
        <div className={`p-4 sm:p-6 border-t ${
          theme === 'dark' ? 'border-white/10 bg-[#080b10]' : 'border-black/10 bg-[#f8f8f6]'
        }`}>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6">
            
            {/* Left: Skill Identity & Resume Impact Highlight */}
            <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4 w-full lg:max-w-3xl">
              <div 
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-xl sm:text-2xl border shadow-inner shrink-0 mt-0.5"
                style={{
                  backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
                  borderColor: currentCategory.glowColor,
                  boxShadow: `0 0 20px ${currentCategory.beamColor}`
                }}
              >
                {selectedSkill?.icon}
              </div>

              <div className="flex-1 min-w-0">
                {/* Name & Mastery Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className={`text-base sm:text-lg font-bold font-display ${
                    theme === 'dark' ? 'text-white' : 'text-gray-950'
                  }`}>
                    {selectedSkill?.name}
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold border ${
                    theme === 'dark'
                      ? 'bg-white/10 text-white border-white/15'
                      : 'bg-black/5 text-gray-900 border-black/15'
                  }`}>
                    {selectedSkill?.level}% Mastery
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    {selectedSkill?.exp} Track
                  </span>
                  {selectedSkill?.verifiedIn && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
                      <FiCheckCircle size={10} />
                      <span>Verified: {selectedSkill.verifiedIn}</span>
                    </span>
                  )}
                </div>

                {/* Role description */}
                <p className={`text-xs mb-2 leading-relaxed ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {selectedSkill?.role}
                </p>

                {/* Resume Impact Callout */}
                {selectedSkill?.impact && (
                  <div className={`p-2.5 rounded-xl border text-[11px] flex items-start gap-2 mb-2.5 ${
                    theme === 'dark'
                      ? 'bg-white/[0.03] border-white/10 text-gray-300'
                      : 'bg-white border-black/10 text-gray-800 shadow-sm'
                  }`}>
                    <span className="text-emerald-500 font-bold shrink-0 mt-0.5">⚡ Impact:</span>
                    <span className="leading-relaxed">{selectedSkill.impact}</span>
                  </div>
                )}

                {/* Sub-competency tags */}
                {selectedSkill?.tags && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[9px] uppercase tracking-wider font-mono text-gray-500 mr-1">
                      Key Competencies:
                    </span>
                    {selectedSkill.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx}
                        className={`text-[10px] px-2 py-0.5 rounded-md border font-mono ${
                          theme === 'dark'
                            ? 'bg-white/5 border-white/10 text-gray-300'
                            : 'bg-black/5 border-black/10 text-gray-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Cluster Domain & Action Links */}
            <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between w-full lg:w-auto gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-white/5 shrink-0">
              <div className="text-left lg:text-right">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block font-mono">Domain Cluster</span>
                <span className="text-xs font-bold" style={{ color: currentCategory.glowColor }}>
                  {currentCategory.label}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="#projects"
                  onClick={() => playClick()}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                      : 'bg-black/5 hover:bg-black/10 border-black/15 text-gray-900'
                  }`}
                >
                  <span>Explore Projects</span>
                  <FiArrowRight size={12} />
                </a>

                {onOpenResume && (
                  <button
                    onClick={() => {
                      onOpenResume();
                      playPop();
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/30 text-purple-400 transition-all cursor-pointer"
                  >
                    <span>View Resume</span>
                    <FiExternalLink size={12} />
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillMatrix;
