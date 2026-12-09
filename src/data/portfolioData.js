export const personalInfo = {
  name: "Harish S",
  title: "Junior AI Developer | LLMs & RAG | Machine Learning | Python",
  location: "Sattur, Tamil Nadu (Open to relocate)",
  phone: "8015206937",
  email: "harish9123456@gmail.com",
  oldPortfolioUrl: "https://harish-385.vercel.app",
  linkedin: "https://linkedin.com/in/harish385",
  github: "https://github.com/Harish-385",
  summary:
    "B.Tech AI & Data Science undergraduate with 1.5 years of hands-on experience building LLM applications, RAG, document intelligence, and ML solutions. Strong Python with FastAPI and Django REST APIs, SQL, and vector search (ChromaDB, pgvector). Experienced with LangChain, LangGraph, and LLM APIs (Gemini, Anthropic via OpenRouter). Seeking a Junior AI Developer role to build practical, production-ready AI applications.",
  metrics: [
    { label: "Hands-on Experience", value: "1.5+ Yrs", detail: "LLMs, RAG & Document Intelligence" },
    { label: "ML Model Accuracy", value: "~91%", detail: "XGBoost on Industrial Mill Data" },
    { label: "Data Records Handled", value: "10,000+", detail: "Industrial Sensor & Residue Records" },
    { label: "Academic CGPA", value: "8.47", detail: "B.Tech AI & Data Science (2027)" }
  ]
};

export const projectsData = [
  {
    id: "studymate-ai",
    title: "StudyMate AI",
    tagline: "GenAI & Multi-Modal Academic Assistant with RAG & Agentic Workflows",
    category: "GenAI & RAG",
    github: "https://github.com/Harish-385/Studymate_AI",
    liveUrl: null,
    badge: "Flagship GenAI",
    stats: "Multi-Modal • pgvector • Groq Llama 3.3-70B",
    description:
      "A production-grade GenAI academic copilot featuring end-to-end multi-modal document ingestion, high-precision vector search, agentic web search, and ultra-fast LLM orchestration.",
    highlights: [
      "RAG Pipeline: Engineered semantic ingestion using LangChain + Hugging Face embeddings (all-MiniLM-L6-v2) to chunk, embed, and index PDF, DOCX, and PPTX files into pgvector and ChromaDB.",
      "Agent & Tool Calling: Autonomous agentic workflow with DuckDuckGo web-search tool calling and mark-weighted prompt templates to extract and solve questions.",
      "LLM Orchestration: Groq (Llama-3.3-70B, 3.1-8B) with fallback to local Ollama for streaming responses; modular FastAPI services backed by Supabase & SQL."
    ],
    tech: ["Python", "FastAPI", "LangChain", "pgvector", "ChromaDB", "Hugging Face", "Groq (Llama 3.3/3.1)", "Ollama", "React", "Supabase"],
    architectureDetails: {
      ingestion: "Multi-format document parsing (PDF, DOCX, PPTX) with recursive character chunking and metadata preservation.",
      embeddings: "all-MiniLM-L6-v2 model mapping dense 384-dimensional embeddings.",
      storage: "Hybrid vector search across pgvector (PostgreSQL) and ChromaDB.",
      retrieval: "Top-k cosine similarity search with context reranking and token-efficient prompt synthesis.",
      generation: "Sub-second streaming token inference via Groq Cloud API with local Ollama fallback."
    }
  },
  {
    id: "learn2lead-ai",
    title: "Learn2Lead AI",
    tagline: "AI-Powered Career Readiness & Dynamic Interview Simulation Platform",
    category: "GenAI & RAG",
    github: "https://github.com/Harish-385",
    liveUrl: null,
    badge: "Career Tech AI",
    stats: "ATS Intelligence • Whisper Speech • Llama 3.3",
    description:
      "Comprehensive AI career readiness engine combining document intelligence for resume ATS scoring with conversational speech analysis for mock interviews.",
    highlights: [
      "Resume Intelligence: Built ATS scoring engine with skill extraction and algorithmic skill-gap analysis, generating personalized roadmap recommendations.",
      "AI Mock Interview System: Integrated Llama 3.3 and OpenAI Whisper to transcribe spoken candidate answers in real-time and provide actionable feedback on communication & technical depth.",
      "Backend API: Robust Django REST Framework architecture with PostgreSQL, Celery task queue, and JWT authentication."
    ],
    tech: ["Python", "Django REST Framework", "PostgreSQL", "Llama 3.3", "Whisper", "REST APIs", "JWT"],
    architectureDetails: {
      ingestion: "Resume PDF/DOC parsing with layout-aware token extraction and ATS heuristic analysis.",
      speech: "Whisper speech-to-text pipeline transcribing microphone audio with timestamp alignment.",
      evaluation: "Multi-prompt rubric assessing candidate clarity, technical accuracy, and conciseness.",
      delivery: "Modular Django REST endpoints with JWT role-based access controls."
    }
  },
  {
    id: "ramco-raw-mill",
    title: "Ramco Raw Mill Control System",
    tagline: "Industrial Predictive Control & Real-Time IoT Telemetry Dashboard",
    category: "ML & Industrial",
    github: "https://github.com/Harish-385",
    liveUrl: null,
    badge: "Industrial IoT",
    stats: "Real-time Telemetry • Fuzzy Logic • XGBoost",
    description:
      "Enterprise manufacturing IoT telemetry and predictive control system for cement raw mills, streaming sensor metrics and automating plant parameter adjustments.",
    highlights: [
      "Real-time Telemetry Dashboard: Built Flask and WebSocket-based streaming dashboard displaying mill power, vibration, pressure, and temperature with safety threshold alarms.",
      "Predictive Residue Loop: Deployed machine learning residue prediction model combined with a fuzzy-logic closed loop auto-adjusting classifier speed, roller pressure, and feed rate.",
      "Industrial Impact: Automated early deviation warnings, reducing manual monitoring latency by ~30%."
    ],
    tech: ["Python", "Flask", "Flask-SocketIO", "Machine Learning", "Fuzzy Logic", "WebSockets", "Chart.js"],
    architectureDetails: {
      telemetry: "High-frequency WebSocket events broadcasting multi-channel sensor telemetry.",
      model: "Supervised ML model predicting residue fineness from feed rate and pressure.",
      controlLoop: "Mamdani fuzzy logic controller translating residue error into classifier motor commands.",
      ui: "Low-latency dashboard with real-time gauge visualizations and audio-visual alarms."
    }
  },
  {
    id: "ramco-institute-website",
    title: "Ramco Institute of Technology — Official Website",
    tagline: "Institutional Portal Serving Thousands of Students & Faculty Members",
    category: "Full Stack",
    github: "https://github.com/Harish-385",
    liveUrl: "https://ritjpm.ac.in",
    badge: "Live Production",
    stats: "ritjpm.ac.in • React/TypeScript • Django",
    description:
      "Engineered the official responsive web platform for Ramco Institute of Technology, handling high-traffic academic announcements, department portals, and admissions.",
    highlights: [
      "Modern Frontend: Architected modular, reusable React and TypeScript components with strict styling standards and high accessibility.",
      "Full-Stack Integration: Integrated Django and PostgreSQL backend APIs for dynamic content management, exam notifications, and staff directories.",
      "Performance & SEO: Optimized asset delivery, metadata tags, and client-side caching for instant page loads."
    ],
    tech: ["React", "TypeScript", "Django", "PostgreSQL", "CSS3", "REST APIs"],
    architectureDetails: {
      frontend: "TypeScript React SPA with client-side routing and optimized bundle splitting.",
      backend: "Django REST API layer with Postgres caching and content delivery endpoints.",
      hosting: "Enterprise institutional deployment serving live traffic at ritjpm.ac.in."
    }
  },
  {
    id: "certora-blockchain",
    title: "Certora — Blockchain Certificate Management",
    tagline: "Decentralized Academic & Professional Credential Verification",
    category: "Web3 & Security",
    github: "https://github.com/Harish-385",
    liveUrl: null,
    badge: "Ethereum Sepolia",
    stats: "1,000+ Records • 60% Faster • QR Verification",
    description:
      "Tamper-proof academic credential verification system combining smart contracts on Ethereum Sepolia with rapid QR-code cryptographic authentication.",
    highlights: [
      "Instant Verification: QR-based instant certificate hash verification supporting 1,000+ records, cutting verification turnaround time by ~60%.",
      "Full-Stack Architecture: React dashboard interfacing with Flask backend APIs, PostgreSQL ledger, and Sepolia testnet contracts."
    ],
    tech: ["React", "Flask", "PostgreSQL", "Ethereum Sepolia", "Solidity", "REST APIs", "QR Systems"],
    architectureDetails: {
      blockchain: "ERC smart contract recording immutable sha256 certificate hashes on Ethereum Sepolia.",
      verification: "Instant mobile QR scanner matching cryptographic receipt against ledger state."
    }
  },
  {
    id: "lane-change-detection",
    title: "Lane Change Detection System",
    tagline: "Computer Vision & Autonomous Vehicle Driver Assistance Pipeline",
    category: "ML & Industrial",
    github: "https://github.com/Harish-385",
    liveUrl: null,
    badge: "Computer Vision",
    stats: "OpenCV • Real-Time Frame Processing",
    description:
      "Real-time edge computer vision model detecting lane boundaries and identifying vehicle lane change maneuvers from dashcam video streams.",
    highlights: [
      "Frame Processing: Implemented Canny edge detection, Region of Interest (ROI) masking, and Hough Line Transforms.",
      "Trajectory Tracking: Calculated lane deviation slope to alert for abrupt lane shifts in real time."
    ],
    tech: ["Python", "OpenCV", "NumPy", "Matplotlib"],
    architectureDetails: {
      pipeline: "Grayscale conversion -> Gaussian blur -> Canny Edge -> Hough Transform -> Angle differential."
    }
  }
];

export const experienceData = [
  {
    company: "Ramco Cements",
    role: "Machine Learning Intern — Mill Residue Prediction System",
    duration: "1 Month",
    period: "Industrial Internship",
    tech: ["Python", "XGBoost", "Predictive Analytics", "Pandas", "Scikit-Learn"],
    keyAchievements: [
      "Engineered an end-to-end XGBoost machine learning pipeline to predict mill residue with ~91% accuracy on 10,000+ industrial sensor records.",
      "Identified critical deviations in early milling phases, reducing manual plant monitoring effort by ~30%."
    ],
    highlightMetric: "~91% Accuracy on 10K+ records"
  },
  {
    company: "Elewayte",
    role: "Data Science Intern",
    duration: "Internship",
    period: "Data Science & BI",
    tech: ["Python", "Machine Learning", "Power BI", "Data Wrangling", "EDA"],
    keyAchievements: [
      "Performed comprehensive data preprocessing, outlier detection, and exploratory data analysis on real-world datasets.",
      "Designed dynamic Power BI executive dashboards translating statistical findings into actionable business insights."
    ],
    highlightMetric: "Executive Power BI Dashboards"
  },
  {
    company: "InternPe",
    role: "Python Development Intern",
    duration: "Internship",
    period: "Software Engineering",
    tech: ["Python", "Object-Oriented Programming", "Data Structures", "Exception Handling"],
    keyAchievements: [
      "Developed modular Python software applications adhering to clean OOP design principles and efficient data structure implementations.",
      "Implemented resilient file handling and robust exception handling frameworks."
    ],
    highlightMetric: "Production OOP Architecture"
  }
];

export const skillsData = {
  generativeAI: {
    title: "Generative AI & LLMs",
    icon: "BrainCircuit",
    items: [
      { name: "LLM APIs (Gemini, Anthropic)", level: "Advanced", desc: "OpenRouter & direct API integrations, function calling" },
      { name: "Llama 3.3 / 3.1 & Groq", level: "Advanced", desc: "High-speed inference, quantization, streaming responses" },
      { name: "RAG Architecture", level: "Expert", desc: "Chunking, vector embeddings, hybrid search & reranking" },
      { name: "LangChain & LangGraph", level: "Advanced", desc: "Stateful agentic graphs, tool use, sequential pipelines" },
      { name: "Document Intelligence", level: "Advanced", desc: "PDF/DOCX multi-modal parsing & semantic indexing" },
      { name: "Whisper (Speech-to-Text)", level: "Proficient", desc: "Real-time speech transcription & audio tokenization" },
      { name: "Prompt Engineering", level: "Expert", desc: "Few-shot prompting, chain-of-thought, structured JSON outputs" }
    ]
  },
  machineLearning: {
    title: "AI & Machine Learning",
    icon: "Cpu",
    items: [
      { name: "Machine Learning (Supervised/Unsupervised)", level: "Advanced", desc: "XGBoost, Random Forest, Regression, Clustering" },
      { name: "Deep Learning & NLP", level: "Proficient", desc: "Neural networks, tokenizers, transformers, sentiment analysis" },
      { name: "Predictive Analytics", level: "Advanced", desc: "Time series, industrial anomaly detection, sensor telemetry" },
      { name: "Feature Engineering & EDA", level: "Expert", desc: "Data cleaning, feature scaling, PCA, correlation matrices" },
      { name: "Model Evaluation", level: "Advanced", desc: "Cross-validation, precision, recall, F1, ROC-AUC, confusion matrix" }
    ]
  },
  backendApis: {
    title: "Backend & Systems",
    icon: "Server",
    items: [
      { name: "FastAPI", level: "Advanced", desc: "High-performance async microservices, Pydantic, OpenAPI docs" },
      { name: "Django & Django REST Framework", level: "Advanced", desc: "Full-stack apps, ORM, serializers, middleware" },
      { name: "Flask & Flask-SocketIO", level: "Proficient", desc: "Real-time bi-directional WebSocket telemetry services" },
      { name: "REST APIs & Architecture", level: "Expert", desc: "Clean RESTful design, rate limiting, error schemas" },
      { name: "Celery & Redis", level: "Proficient", desc: "Asynchronous background task processing & message queues" },
      { name: "JWT Auth & RBAC", level: "Advanced", desc: "Secure token authentication, role-based authorization" }
    ]
  },
  vectorData: {
    title: "Data & Vector DBs",
    icon: "Database",
    items: [
      { name: "ChromaDB", level: "Advanced", desc: "Local vector collections, metadata filtering, cosine similarity" },
      { name: "pgvector (PostgreSQL)", level: "Advanced", desc: "Production vector store with SQL hybrid querying" },
      { name: "PostgreSQL & MySQL", level: "Advanced", desc: "Relational schema design, indexes, query optimization" },
      { name: "Supabase & SQLite", level: "Advanced", desc: "Cloud Postgres, row-level security, lightweight local DBs" },
      { name: "Redis", level: "Proficient", desc: "In-memory caching and session state management" }
    ]
  },
  languages: {
    title: "Programming Languages",
    icon: "Code",
    items: [
      { name: "Python", level: "Expert", desc: "Asyncio, typing, OOP, data processing, model deployment" },
      { name: "SQL", level: "Advanced", desc: "Complex joins, window functions, aggregations, indexing" },
      { name: "JavaScript / TypeScript", level: "Proficient", desc: "ES6+, modern async/await, DOM, type definitions" },
      { name: "Java", level: "Proficient", desc: "Object-oriented programming, data structures, algorithms" }
    ]
  },
  frontendTools: {
    title: "Frontend & Dev Tools",
    icon: "Layout",
    items: [
      { name: "React & Next.js", level: "Advanced", desc: "Hooks, component lifecycles, state management, SSR/SSG" },
      { name: "Redux & State Management", level: "Proficient", desc: "Predictable state containers and store middleware" },
      { name: "HTML5 / CSS3 / Vanilla CSS", level: "Expert", desc: "Responsive layouts, Flexbox/Grid, animations, glassmorphism" },
      { name: "Git & GitHub", level: "Advanced", desc: "Branching workflows, PR reviews, CI/CD, release management" },
      { name: "VS Code & Development Tools", level: "Expert", desc: "Virtual environments, linters, debuggers, Postman" }
    ]
  }
};

export const certificationsData = [
  {
    title: "AI with Python",
    issuer: "Great Learning Academy",
    date: "Nov 2024",
    highlight: "Core Artificial Intelligence & Python mastery"
  },
  {
    title: "Data Science for Beginners — Gold Medal (97%)",
    issuer: "NASSCOM FutureSkills Prime",
    date: "Jul 2026",
    highlight: "Top 97% percentile achievement in national assessment"
  },
  {
    title: "Data Science for Beginners",
    issuer: "Board Infinity",
    date: "Apr 2026",
    highlight: "Statistical analysis & foundational machine learning"
  },
  {
    title: "Microsoft Power BI",
    issuer: "Infosys Wingspan",
    date: "Apr 2026",
    highlight: "Business intelligence & interactive enterprise reporting"
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    date: "Jan 2026",
    highlight: "Industry-standard analytics, data modeling & reporting"
  },
  {
    title: "Python Essentials 1 & Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    date: "Certified",
    highlight: "Certified programming fundamentals & exploratory analytics"
  },
  {
    title: "Python Data Structures",
    issuer: "Great Learning",
    date: "Apr 2024",
    highlight: "Algorithms, arrays, hash maps & tree structures"
  }
];

export const educationData = [
  {
    degree: "B.Tech in Artificial Intelligence & Data Science",
    institution: "Ramco Institute of Technology",
    period: "2023 – 2027",
    score: "CGPA: 8.47 / 10",
    details: "Specializing in Machine Learning, Deep Learning, Generative AI, and Distributed Data Systems."
  },
  {
    degree: "Higher Secondary Certificate (CBSE, Class XII)",
    institution: "Lalitha Lal Bahadur Shastri School",
    period: "Completed",
    score: "81.4%",
    details: "Strong foundational coursework in Mathematics, Physics, Chemistry, and Computer Science."
  }
];

export const copilotKnowledgeBase = [
  {
    keywords: ["rag", "studymate", "retrieval", "vector", "chromadb", "pgvector"],
    question: "How did Harish build his RAG pipeline in StudyMate AI?",
    answer:
      "In StudyMate AI, Harish engineered a multi-modal RAG pipeline using LangChain. Documents (PDF, DOCX, PPTX) are chunked and converted into 384-dimensional dense vectors using Hugging Face's all-MiniLM-L6-v2 model. These embeddings are stored and queried across pgvector and ChromaDB for semantic search. The system pairs top-k context retrieval with Groq Llama-3.3-70B for lightning-fast token streaming, with automatic fallback to local Ollama."
  },
  {
    keywords: ["experience", "internship", "ramco", "cement", "xgboost", "accuracy"],
    question: "What did Harish achieve during his Ramco Cements internship?",
    answer:
      "At Ramco Cements, Harish served as a Machine Learning Intern building the Mill Residue Prediction System. He trained an XGBoost pipeline across 10,000+ industrial records, achieving ~91% accuracy. This system enabled early detection of production deviations, slashing manual monitoring overhead by ~30%."
  },
  {
    keywords: ["skills", "stack", "tech", "python", "fastapi", "django"],
    question: "What is Harish's primary technical stack?",
    answer:
      "Harish specializes in Python (FastAPI, Django REST, Flask), Generative AI (LangChain, LangGraph, Llama 3.3, Gemini/Anthropic APIs), Vector Databases (ChromaDB, pgvector), SQL/PostgreSQL, and Machine Learning (XGBoost, NLP). On the frontend, he builds responsive SPAs using React, JavaScript/TypeScript, and modern CSS."
  },
  {
    keywords: ["relocate", "hire", "job", "status", "role", "junior"],
    question: "Is Harish available for hire and open to relocate?",
    answer:
      "Yes! Harish is actively seeking a Junior AI Developer role. He is based in Sattur, Tamil Nadu, and is 100% open to relocate. He brings 1.5+ years of practical experience building production AI, RAG architectures, and ML microservices."
  },
  {
    keywords: ["contact", "email", "phone", "reach", "linkedin", "github"],
    question: "How can I contact Harish directly?",
    answer:
      "You can reach Harish via email at harish9123456@gmail.com, phone at +91 8015206937, LinkedIn at linkedin.com/in/harish385, or GitHub at github.com/Harish-385."
  }
];
