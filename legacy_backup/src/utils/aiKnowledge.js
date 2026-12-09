// Shared RAG Knowledge Base and Response Generator for Harish S.

export const HARISH_KNOWLEDGE = {
  profile: {
    name: "Harish S",
    title: "AI Engineer & Scalable Backend Architect",
    summary: "AI & Data Science undergraduate at Ramco Institute of Technology (CGPA 8.47) with 1.5+ years of hands-on experience building production AI, Machine Learning, Computer Vision, and RAG systems.",
    education: "B.Tech in Artificial Intelligence & Data Science, Ramco Institute of Technology (CGPA: 8.47). Schooling at Lalitha Lal Bahadur Shastri School (CBSE XII: 81.4%, CBSE X: 90.4%).",
    email: "harish9123456@gmail.com",
    phone: "+91 8015206937",
    location: "Sattur, Tamil Nadu (Open to Relocation / Remote)",
    github: "https://github.com/Harish-385",
    linkedin: "https://www.linkedin.com/in/harish385",
    resumeUrl: "/Harish_Resume_AI_Engineer.pdf",
    availability: "Actively seeking AI Engineer, Machine Learning, Backend API, and Cloud Data Engineering full-time roles & internships."
  },
  internships: [
    {
      company: "Ramco Cements",
      role: "Machine Learning Intern",
      duration: "3 Months",
      skills: ["Python", "XGBoost", "Scikit-Learn", "Sensor Data", "Predictive Analytics"],
      highlights: [
        "Developed an XGBoost industrial ML pipeline to predict mill residue levels with ~91% validation accuracy.",
        "Processed and transformed 10,000+ historical industrial sensor & process records.",
        "Built early residue deviation detection, reducing manual monitoring by ~30%."
      ]
    },
    {
      company: "Elewayte",
      role: "Data Science Intern",
      skills: ["Python", "Data Science", "Power BI", "EDA", "NumPy & Pandas"],
      highlights: [
        "Conducted exploratory data analysis (EDA) and dataset feature engineering for ML workflows.",
        "Designed interactive Power BI KPI dashboards and reports to visualize trends for stakeholders."
      ]
    },
    {
      company: "InternPe",
      role: "Python Development Intern",
      skills: ["Python", "OOP", "Data Structures", "Automation", "Debugging"],
      highlights: [
        "Engineered modular Python applications emphasizing OOP design and testable structure.",
        "Created automation scripts for data file handling and streamlined error handling."
      ]
    }
  ],
  majorProjects: [
    {
      id: "learn2lead",
      name: "Learn2Lead AI",
      tagline: "AI Career Readiness & Resume Intelligence Platform (Flagship)",
      tech: ["Python", "Django REST Framework", "PostgreSQL", "Llama 3.3 (Groq API)", "Whisper", "JWT"],
      desc: "Engineered an AI Resume Intelligence Engine with ~90% parsing accuracy across 500+ resumes, automated ATS scoring, personalized learning roadmaps cutting manual review by ~35%, and Whisper-powered mock interview speech feedback.",
      liveUrl: "https://learn2lead.ramcoad.com",
      githubUrl: "https://github.com/Harish-385"
    },
    {
      id: "certora",
      name: "Certora",
      tagline: "Blockchain Certificate Management & Verification System",
      tech: ["React", "Flask", "Ethereum Sepolia", "PostgreSQL", "Solidity", "Web3"],
      desc: "Full-stack certificate management platform supporting 1,000+ records with Ethereum Sepolia smart contract verification, QR-based authenticity checks, and automated PDF generation cutting verification time by ~60%.",
      liveUrl: "https://certora-ai.vercel.app",
      githubUrl: "https://github.com/Harish-385"
    },
    {
      id: "rit-erp",
      name: "RIT Academic ERP",
      tagline: "Institutional Automation & Role-Based Academic Portal",
      tech: ["Django", "MySQL", "SQLite", "Python", "Bootstrap"],
      desc: "Scalable academic ERP platform featuring role-based access control (RBAC), automated SMTP notification workflows, AI chatbot integration, and optimized database queries.",
      liveUrl: "https://ritrjpm.ac.in",
      githubUrl: "https://github.com/Harish-385"
    },
    {
      id: "ramco-raw-mill",
      name: "Ramco Raw Mill Control System",
      tagline: "Industrial Telemetry & Predictive Control System",
      tech: ["Python", "Flask", "Flask-SocketIO", "Machine Learning", "Fuzzy Logic", "WebSockets"],
      desc: "Built a real-time telemetry, automation, and predictive-analytics application for a cement raw grinding mill using Flask and WebSockets. Integrated ML models for real-time residue prediction and a fuzzy logic control loop to auto-adjust classifier speed, roller pressure, and feed rate, alongside live dashboard streaming of power, pressure, vibration, and temperature.",
      githubUrl: "https://github.com/Harish-385"
    },
    {
      id: "mill-residue",
      name: "Mill Residue Prediction",
      tagline: "Industrial Time-Series Sensor Machine Learning",
      tech: ["XGBoost", "Scikit-Learn", "Python", "Pandas", "Sensor Analytics"],
      desc: "High-accuracy predictive model built for Ramco Cements forecasting cement mill residue deviations from sensor parameters with ~91% validation accuracy.",
      githubUrl: "https://github.com/Harish-385"
    }
  ],
  miniProjects: [
    { name: "DocsInsight Engine", desc: "Private self-hosted RAG platform for Q&A over enterprise PDFs with local Ollama Llama 3.", tags: ["RAG", "Ollama", "pgvector"] },
    { name: "StudyMate AI", desc: "Intelligent academic study assistant featuring a LangChain RAG pipeline (pgvector/ChromaDB), web search grounding, and structured JSON generation (flashcards, quizzes) via FastAPI and Groq Llama-3.", tags: ["RAG", "LangChain", "ChromaDB", "pgvector", "FastAPI", "Groq Llama-3"] },
    { name: "POLABDC Dental SaaS", desc: "Clinic automation system with patient queue and diagnosis workflows.", tags: ["React", "Node", "PostgreSQL"] }
  ],
  skills: {
    "Generative AI & LLMs": ["Llama 3.3", "RAG (Retrieval-Augmented Generation)", "pgvector", "Whisper (Speech-to-Text)", "Prompt Engineering", "Document Intelligence", "Groq LPU", "Ollama"],
    "AI & Machine Learning": ["XGBoost", "Scikit-Learn", "OpenCV Computer Vision", "Deep Learning & NLP", "Pandas & NumPy", "Power BI Analytics", "Predictive Analytics", "Feature Engineering"],
    "Backend & APIs": ["Python", "Django & Django REST Framework", "Flask", "Flask-SocketIO", "Celery Task Queues", "REST APIs", "JWT Auth", "RBAC", "Node.js"],
    "Data & Databases": ["PostgreSQL", "pgvector", "Redis Caching", "MySQL", "SQLite", "Query Optimization", "Relational Schema Design", "SQL Analytics"],
    "Frontend & Tools": ["React.js", "TypeScript", "Next.js", "Redux", "HTML5", "CSS3", "Bootstrap", "Git", "GitHub", "VS Code"]
  }
};

// Preset suggestions for the UI
export const PRESET_QUESTIONS = [
  { label: "What did Harish build at Ramco Cements?", short: "Ramco Cements ML" },
  { label: "Explain Certora's blockchain architecture", short: "Certora Project" },
  { label: "What is Learn2Lead AI & ATS parsing?", short: "Learn2Lead AI" },
  { label: "What are Harish's AI & Backend skills?", short: "Skills & Tech Stack" },
  { label: "Show me Harish's GitHub & Resume", short: "GitHub & Resume" },
  { label: "Is Harish looking for internships / roles?", short: "Hiring Availability" }
];

// NLP Knowledge Query Matcher
export const queryHarishAI = (inputText) => {
  const q = inputText.toLowerCase().trim();

  // 1. Ramco Cements / Residue
  if (q.includes('ramco') || q.includes('residue') || q.includes('cement') || q.includes('mill')) {
    return {
      title: "Ramco Cements — Machine Learning Internship",
      text: `At **Ramco Cements**, Harish developed an industrial ML forecasting system:\n\n• **Model & Accuracy:** Trained an **XGBoost regressor** achieving **~91% validation accuracy** predicting industrial mill residue.\n• **Data Engineering:** Cleaned and transformed **10,000+ historical process records** from multi-parameter industrial sensor feeds.\n• **Business Impact:** Enabled automated early anomaly warnings, cutting manual operator monitoring by **~30%** and delivering actionable control suggestions.`,
      tags: ["XGBoost", "Python", "Industrial ML", "Time-Series", "Sensor Data"],
      actions: [
        { label: "VIEW EXPERIENCE SECTION →", type: "scroll", target: "experience" },
        { label: "VIEW GITHUB REPOS ↗", type: "link", url: "https://github.com/Harish-385" },
        { label: "OPEN RESUME →", type: "modal", target: "resume" }
      ]
    };
  }

  // 2. All Internships / Experience
  if (q.includes('intern') || q.includes('experience') || q.includes('work') || q.includes('elewayte') || q.includes('internpe')) {
    return {
      title: "Professional Industry Experience (3 Internships)",
      text: `Harish has completed 3 engineering internships spanning Machine Learning, Data Science, and Backend Systems:\n\n1. **Ramco Cements (ML Intern):** XGBoost residue prediction (~91% accuracy) on 10k+ sensor logs, cutting monitoring time by 30%.\n2. **Elewayte (Data Science Intern):** Dataset preprocessing, exploratory data analysis, and interactive Power BI KPI dashboards.\n3. **InternPe (Python Intern):** Modular object-oriented backend programming, exception handling, and automation utilities.`,
      tags: ["Machine Learning", "Data Science", "Python", "Power BI", "Django"],
      actions: [
        { label: "VIEW EXPERIENCE →", type: "scroll", target: "experience" },
        { label: "OPEN RESUME PDF →", type: "modal", target: "resume" }
      ]
    };
  }

  // Certifications / Accreditations / Google Cloud
  if ((q.includes('certif') && !q.includes('certora')) || q.includes('credential') || q.includes('google cloud') || q.includes('simplilearn') || q.includes('generative ai studio')) {
    return {
      title: "Harish's Verified Certifications & Accreditations (13+)",
      text: `Harish holds **13+ industry-accredited certifications** spanning Generative AI, Machine Learning, Data Science, and Analytics:\n\n• **Google Cloud & Simplilearn:** *Introduction to Generative AI Studio* (Issued Oct 14, 2026, Code: 10889541) — Gemini models & prompt engineering.\n• **Deloitte (Forage):** *Data Analytics Job Simulation* — Forensic analytics & client case modeling.\n• **Infosys Springboard:** *AI in Agriculture & Precision Farming* & *Power BI Analytics*.\n• **Cisco Networking Academy:** *Data Science Essentials* & *Python Programming for AI*.\n• **NASSCOM FutureSkills Prime:** *Advanced Data Science & Predictive Analytics*.\n• **Great Learning:** *Artificial Intelligence Specialization* & *Python Master*.\n• **Naukri Campus Young Turks:** Ranked in the **top 99.71% percentile** nationwide.`,
      tags: ["Google Cloud", "Generative AI", "Data Science", "Cisco", "Deloitte", "NASSCOM"],
      actions: [
        { label: "EXPLORE CERTIFICATE VAULT →", type: "scroll", target: "certifications" },
        { label: "OPEN RESUME PDF →", type: "modal", target: "resume" }
      ]
    };
  }

  // 3. Certora
  if (q.includes('certora') || q.includes('blockchain') || q.includes('sepolia') || q.includes('solidity')) {
    return {
      title: "Certora — Blockchain Certificate Management",
      text: `**Certora** is a decentralized certificate generation and verification platform:\n\n• **Core Stack:** React, Flask, PostgreSQL, Ethereum Sepolia testnet, Solidity smart contracts, Web3.\n• **Cryptographic Verification:** Eliminates credential tampering by publishing verifiable cryptographic hash receipts on Ethereum.\n• **Automated Pipeline:** Instant QR verification and automated PNG/PDF generation, reducing institutional verification time by **~60%** across 1,000+ records.`,
      tags: ["Ethereum Sepolia", "Solidity", "React", "Flask", "PostgreSQL"],
      actions: [
        { label: "VIEW PROJECT IN SHOWCASE →", type: "scroll", target: "projects" },
        { label: "OPEN LIVE PLATFORM ↗", type: "link", url: "https://certora-ai.vercel.app" },
        { label: "INSPECT GITHUB CODE ↗", type: "link", url: "https://github.com/Harish-385" }
      ]
    };
  }

  // 4. Learn2Lead AI
  if (q.includes('learn2lead') || q.includes('ats') || q.includes('resume intelligence') || q.includes('whisper') || q.includes('mock') || q.includes('career')) {
    return {
      title: "Learn2Lead AI — Career Readiness Platform",
      text: `**Learn2Lead AI** is Harish's flagship generative AI career platform:\n\n• **Architecture:** Python, Django REST Framework, PostgreSQL, Llama 3.3 (via Groq API), OpenAI Whisper, and JWT auth.\n• **AI Resume Parser:** Transforms unstructured PDF/DOCX resumes into structured metadata with **~90% parsing accuracy** across 500+ resumes.\n• **Personalized Roadmaps:** Dynamic skill gap identification and learning roadmap generator, cutting manual mentor review by **~35%**.\n• **Speech Mock Interviews:** Automated speech-to-text evaluation via Whisper for vocal clarity and keyword fluency.`,
      tags: ["Llama 3.3", "Groq API", "Whisper", "Django REST", "PostgreSQL"],
      actions: [
        { label: "VIEW PROJECT IN SHOWCASE →", type: "scroll", target: "projects" },
        { label: "VISIT LIVE PLATFORM ↗", type: "link", url: "https://learn2lead.ramcoad.com" },
        { label: "VIEW GITHUB REPOS ↗", type: "link", url: "https://github.com/Harish-385" }
      ]
    };
  }

  // 4b. StudyMate AI
  if (q.includes('studymate') || q.includes('study mate') || q.includes('langchain') || q.includes('chromadb')) {
    return {
      title: "StudyMate AI — Contextual Academic RAG & Study Assistant",
      text: `**StudyMate AI** is an intelligent academic study assistant architected using the **STAR** method:\n\n• **Situation & Task:** Built to help students parse complex unstructured syllabi & notes, ground answers in verified citations, and automate exam answer generation.\n• **Action (AI Pipeline):** Implemented an end-to-end **LangChain RAG pipeline** using **pgvector** and **ChromaDB** for semantic document retrieval.\n• **Agentic Workflows:** Formatted prompts for zero-shot/few-shot task adherence, web-search tool calling for grounding, and structured JSON outputs for flashcards, quizzes, and summaries.\n• **Backend & Cloud:** Developed asynchronous **FastAPI** REST APIs connected to Supabase/PostgreSQL with sub-second inference on **Groq Llama-3** models.`,
      tags: ["LangChain", "FastAPI", "RAG", "pgvector", "ChromaDB", "Groq Llama-3", "Supabase"],
      actions: [
        { label: "VIEW PROJECT IN SHOWCASE →", type: "scroll", target: "projects" },
        { label: "INSPECT GITHUB CODE ↗", type: "link", url: "https://github.com/Harish-385/Studymate_AI" }
      ]
    };
  }

  // 5. Projects Overview
  if (q.includes('project') || q.includes('built') || q.includes('apps') || q.includes('portfolio') || q.includes('code') || q.includes('what has he built')) {
    return {
      title: "Engineering Projects & Architectures",
      text: `Harish has architected major production systems and specialized AI tools:\n\n• **StudyMate AI:** Academic RAG copilot with LangChain, pgvector/ChromaDB, web grounding & Groq Llama-3.\n• **Learn2Lead AI:** AI Resume parsing (~90% accuracy), ATS matching & Whisper mock interviews.\n• **Certora:** Ethereum Sepolia blockchain certificate verification platform.\n• **RIT Academic ERP:** Full-stack campus ERP with RBAC dashboards and SMTP automation.\n• **Mill Residue ML Model:** XGBoost time-series pipeline for industrial sensor prediction (~91% accuracy).\n• **DocsInsight Engine:** Private local RAG system using Ollama and pgvector.`,
      tags: ["GenAI", "LangChain", "FastAPI", "Blockchain", "XGBoost", "Django REST"],
      actions: [
        { label: "EXPLORE ALL PROJECTS →", type: "scroll", target: "projects" },
        { label: "VIEW GITHUB (@Harish-385) ↗", type: "link", url: "https://github.com/Harish-385" }
      ]
    };
  }

  // 5b. Ramco Raw Mill Control System
  if (q.includes('raw mill') || q.includes('fuzzy') || q.includes('telemetry') || q.includes('socketio') || q.includes('grinding mill')) {
    return {
      title: "Ramco Raw Mill Control System — Industrial Telemetry & Predictive Control",
      text: `**Ramco Raw Mill Control System** is an industrial telemetry, automation, and predictive-control application built with Python, Flask, and Flask-SocketIO:\n\n• **Real-Time Telemetry:** Streams live mill power, pressure, vibration, and temperature over WebSockets with dynamic safety-threshold alarms.\n• **Predictive ML & Fuzzy Logic:** Integrates real-time residue prediction ML models with a fuzzy logic feedback loop that automatically regulates classifier speed, roller pressure, and material feed rate.\n• **Industrial Impact:** Reduces operational downtime and stabilizes grinding efficiency through proactive deviation alerting.`,
      tags: ["Python", "Flask-SocketIO", "Fuzzy Logic", "WebSockets", "Machine Learning", "Industrial IoT"],
      actions: [
        { label: "EXPLORE IN PROJECTS →", type: "scroll", target: "projects" },
        { label: "VIEW GITHUB REPOS ↗", type: "link", url: "https://github.com/Harish-385" }
      ]
    };
  }

  // 6. Skills & Tech Stack
  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('language') || q.includes('know') || q.includes('python') || q.includes('ai') || q.includes('rag')) {
    return {
      title: "Categorized Technical Skills & Architecture Stack (Resume-Verified)",
      text: `Harish's skills directly verified from his engineering resume across 5 clusters:\n\n• **Generative AI & LLMs:** Llama 3.3, RAG & Vector Retrieval (pgvector, ChromaDB), Whisper (Speech-to-Text), Prompt Engineering, Document Intelligence, Groq LPU, Ollama.\n• **AI & Machine Learning:** XGBoost, Scikit-Learn (~91% accuracy across 10k+ records), OpenCV Computer Vision (lane-change detection), Deep Learning & NLP, Pandas, NumPy, Power BI Analytics (6 dashboards).\n• **Backend & APIs:** Python, Django & Django REST Framework, Flask, Flask-SocketIO (WebSockets telemetry), Celery Task Queues, REST APIs, JWT Auth, RBAC, Node.js.\n• **Data & Databases:** PostgreSQL, pgvector, Redis Caching, MySQL, SQLite, Relational Schema Design, Query Optimization, SQL Analytics.\n• **Frontend & Tools:** React.js, TypeScript, Next.js, Redux, HTML5, CSS3, Bootstrap, Git, GitHub, VS Code.`,
      tags: ["Llama 3.3", "RAG", "XGBoost", "Django REST", "PostgreSQL", "Flask-SocketIO"],
      actions: [
        { label: "VIEW INTERACTIVE TECH RADAR →", type: "scroll", target: "skills-matrix" },
        { label: "OPEN RESUME PDF →", type: "modal", target: "resume" }
      ]
    };
  }

  // 7. Resume
  if (q.includes('resume') || q.includes('cv') || q.includes('pdf') || q.includes('download')) {
    return {
      title: "Harish S — AI Engineer Resume",
      text: `Harish's comprehensive 1-page engineering resume is available for instant preview or direct PDF download:`,
      tags: ["AI Engineer", "Machine Learning", "Backend APIs", "Cloud Pipelines"],
      actions: [
        { label: "OPEN INTERACTIVE RESUME PREVIEW →", type: "modal", target: "resume" },
        { label: "DOWNLOAD PDF RESUME ↓", type: "link", url: "/Harish_Resume_AI_Engineer.pdf" }
      ]
    };
  }

  // 8. GitHub
  if (q.includes('git') || q.includes('github') || q.includes('repo')) {
    return {
      title: "GitHub Portfolio — Harish-385",
      text: `You can review Harish's open-source projects, ML workflows, and backend API repositories directly on GitHub: **github.com/Harish-385**`,
      tags: ["GitHub", "Open Source", "Repositories"],
      actions: [
        { label: "OPEN GITHUB (@Harish-385) ↗", type: "link", url: "https://github.com/Harish-385" },
        { label: "VIEW PROJECTS ON SITE →", type: "scroll", target: "projects" }
      ]
    };
  }

  // 9. Availability / Hiring / Contact
  if (q.includes('hire') || q.includes('availab') || q.includes('job') || q.includes('role') || q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach')) {
    return {
      title: "Career Status: Open for Opportunities",
      text: `**Yes! Harish is actively seeking AI Engineer, Machine Learning, Backend, and Cloud Data Engineering roles & internships.**\n\n• **Email:** harish9123456@gmail.com\n• **Phone:** +91 8015206937\n• **Location:** Sattur, Tamil Nadu (Open to Relocation / Remote)\n• **LinkedIn:** linkedin.com/in/harish385`,
      tags: ["AI Engineer", "ML Engineer", "Backend Developer", "Cloud Data"],
      actions: [
        { label: "SCROLL TO CONTACT FORM →", type: "scroll", target: "contact" },
        { label: "SEND DIRECT EMAIL ✉", type: "link", url: "mailto:harish9123456@gmail.com" },
        { label: "CONNECT ON LINKEDIN ↗", type: "link", url: "https://www.linkedin.com/in/harish385" }
      ]
    };
  }

  // 10. Education / College
  if (q.includes('education') || q.includes('college') || q.includes('rit') || q.includes('cgpa') || q.includes('degree') || q.includes('school')) {
    return {
      title: "Academic Background & Qualifications",
      text: `**Academic Excellence:**\n\n• **Ramco Institute of Technology:** B.Tech in Artificial Intelligence & Data Science — **CGPA: 8.47**\n• **Lalitha Lal Bahadur Shastri School:**\n  - CBSE Class XII: **81.4%**\n  - CBSE Class X: **90.4%**`,
      tags: ["Ramco Institute of Technology", "B.Tech AI & Data Science", "CGPA 8.47"],
      actions: [
        { label: "ABOUT HARISH →", type: "scroll", target: "about" },
        { label: "OPEN RESUME PDF →", type: "modal", target: "resume" }
      ]
    };
  }

  // Default Fallback
  return {
    title: "Harish S — AI & Backend Engineer",
    text: `Harish is an AI & Data Science engineer specializing in machine learning (XGBoost, Llama 3.3, Scikit-Learn), scalable backend APIs (Django REST, PostgreSQL), and cloud data pipelines.\n\nSelect a sample topic or ask anything specific about his projects, internships, code repos, or resume!`,
    tags: ["AI Engineering", "Machine Learning", "Cloud Pipelines", "Full-Stack"],
    actions: [
      { label: "WHAT HAS HE BUILT? →", type: "scroll", target: "projects" },
      { label: "VIEW EXPERIENCE →", type: "scroll", target: "experience" },
      { label: "OPEN RESUME PDF →", type: "modal", target: "resume" }
    ]
  };
};
