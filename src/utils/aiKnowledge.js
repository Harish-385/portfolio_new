import {
  personalInfo,
  projectsData,
  experienceData,
  skillsData,
  certificationsData,
  educationData
} from "../data/portfolioData";

// Shared RAG Knowledge Base and Response Generator for Harish S.

export const HARISH_KNOWLEDGE = {
  profile: {
    name: personalInfo.name,
    title: "AI Engineer & Scalable Backend Architect",
    summary: personalInfo.summary,
    education:
      "B.Tech in Artificial Intelligence & Data Science, Ramco Institute of Technology (CGPA: 8.47, 2023–2027). Schooling at Lalitha Lal Bahadur Shastri School (CBSE Class XII: 81.4%).",
    email: personalInfo.email,
    phone: "+91 " + personalInfo.phone,
    location: personalInfo.location,
    github: personalInfo.github,
    linkedin: "https://www.linkedin.com/in/harish385",
    resumeUrl: "/Harish_Resume_AI_Engineer.pdf",
    availability:
      "Actively seeking Junior AI Developer, AI Engineer, Machine Learning, Backend API, and Cloud Data Engineering roles & internships."
  },
  internships: experienceData,
  majorProjects: projectsData,
  miniProjects: [
    {
      id: "docsinsight-engine",
      name: "DocsInsight Engine",
      desc: "Private self-hosted RAG platform for Q&A over enterprise PDFs with local Ollama Llama 3 and pgvector.",
      tags: ["RAG", "Ollama", "pgvector", "Llama 3"]
    },
    {
      id: "polabdc-dental",
      name: "POLABDC Dental SaaS",
      desc: "Clinic automation system with patient queue and diagnosis workflows.",
      tags: ["React", "Node.js", "PostgreSQL"]
    }
  ],
  skills: skillsData
};

export const PRESET_QUESTIONS = [
  { label: "What has he built?", short: "Projects" },
  { label: "What are Harish's AI & Backend skills?", short: "Skills & Tech Stack" },
  { label: "Tell me about his Ramco Cements internship", short: "Ramco Cements ML" },
  { label: "Explain StudyMate AI's RAG pipeline", short: "StudyMate AI" },
  { label: "Summarize his resume & education", short: "Resume & CGPA" },
  { label: "Is Harish open to relocate / hire?", short: "Hiring Availability" }
];

// ── Build Chunked RAG Corpus ───────────────────────────────────────────────────
function buildRagCorpus() {
  const chunks = [];

  // 1. Profile & Availability Chunk
  chunks.push({
    id: "profile/overview",
    category: "profile",
    title: "Harish S — AI Engineer Profile & Availability",
    text: `${personalInfo.summary} Based in ${personalInfo.location}. Actively open for Junior AI Developer, Machine Learning Engineer, and Backend roles.`,
    keywords: [
      "harish",
      "profile",
      "about",
      "who",
      "summary",
      "bio",
      "role",
      "hire",
      "hiring",
      "available",
      "availability",
      "job",
      "relocate",
      "location",
      "sattur",
      "contact",
      "email",
      "phone",
      "github",
      "linkedin",
      "resume",
      "cv"
    ],
    tags: ["Junior AI Developer", "Open to Relocate", "1.5+ Yrs Experience", "CGPA 8.47"],
    followUps: [
      { label: "What projects has he built?", query: "What projects has Harish built?" },
      { label: "Summarize his technical skills", query: "What are Harish's technical skills?" },
      { label: "How can I contact him?", query: "How can I contact Harish?" }
    ],
    includeResumeModal: true
  });

  // 2. Project Chunks (1 chunk per project + architecture details)
  projectsData.forEach((p) => {
    const archText = p.architectureDetails
      ? Object.entries(p.architectureDetails)
          .map(([k, v]) => `${k}: ${v}`)
          .join(" ")
      : "";
    chunks.push({
      id: `projects/${p.id}`,
      category: "project",
      title: `${p.title} — ${p.tagline}`,
      text: `${p.description} Highlights: ${p.highlights.join(" ")} Architecture: ${archText}`,
      bullets: p.highlights,
      keywords: [
        p.title.toLowerCase(),
        p.id.replace(/-/g, " "),
        p.category.toLowerCase(),
        "project",
        "built",
        "build",
        "system",
        "architecture",
        "app",
        "portfolio",
        ...p.tech.map((t) => t.toLowerCase())
      ],
      tags: p.tech.slice(0, 6),
      links: [
        ...(p.liveUrl ? [{ label: `LIVE: ${p.title} ↗`, type: "link", url: p.liveUrl }] : []),
        ...(p.github ? [{ label: `GITHUB ↗`, type: "link", url: p.github }] : [])
      ],
      followUps: [
        { label: `Tech stack of ${p.title}?`, query: `What tech stack and architecture does ${p.title} use?` },
        { label: "Compare all his projects", query: "What projects has Harish built?" }
      ]
    });
  });

  // Extra Mini Projects
  HARISH_KNOWLEDGE.miniProjects.forEach((mp) => {
    chunks.push({
      id: `projects/${mp.id}`,
      category: "project",
      title: `${mp.name} — Specialized System`,
      text: mp.desc,
      bullets: [mp.desc],
      keywords: [mp.name.toLowerCase(), "project", "built", ...mp.tags.map((t) => t.toLowerCase())],
      tags: mp.tags,
      followUps: [
        { label: "Show flagship AI projects", query: "Tell me about Learn2Lead AI and StudyMate AI" }
      ]
    });
  });

  // 3. Experience / Internship Chunks
  experienceData.forEach((exp) => {
    chunks.push({
      id: `experience/${exp.company.toLowerCase().replace(/\s+/g, "-")}`,
      category: "experience",
      title: `${exp.role} @ ${exp.company}`,
      text: `${exp.company} (${exp.duration} • ${exp.period}). Key achievements: ${exp.keyAchievements.join(" ")} Metric: ${exp.highlightMetric}.`,
      bullets: exp.keyAchievements,
      keywords: [
        exp.company.toLowerCase(),
        exp.role.toLowerCase(),
        "internship",
        "intern",
        "experience",
        "work",
        "company",
        "industry",
        "accuracy",
        "records",
        ...exp.tech.map((t) => t.toLowerCase())
      ],
      tags: exp.tech,
      followUps: [
        { label: "All 3 internships summary", query: "Summarize all internships Harish has completed" },
        { label: "How does this relate to his ML skills?", query: "What are his AI and Machine Learning skills?" }
      ]
    });
  });

  // 4. Skill Cluster Chunks
  Object.entries(skillsData).forEach(([key, cluster]) => {
    const skillDetails = cluster.items.map((i) => `**${i.name}** (${i.level}): ${i.desc}`);
    chunks.push({
      id: `skills/${key}`,
      category: "skills",
      title: `${cluster.title} — Technical Capabilities`,
      text: `${cluster.title}: ${cluster.items.map((i) => `${i.name} (${i.level}) - ${i.desc}`).join(". ")}`,
      bullets: skillDetails,
      keywords: [
        "skill",
        "skills",
        "tech",
        "stack",
        "know",
        "tool",
        "tools",
        "framework",
        "language",
        cluster.title.toLowerCase(),
        ...cluster.items.flatMap((i) => [
          i.name.toLowerCase(),
          ...i.desc.toLowerCase().split(/[\s,/()]+/).filter((w) => w.length > 2)
        ])
      ],
      tags: cluster.items.map((i) => i.name).slice(0, 5),
      followUps: [
        { label: "Which projects prove these skills?", query: "Which projects demonstrate his GenAI and backend skills?" },
        { label: "Summarize his resume", query: "Summarize Harish's resume" }
      ]
    });
  });

  // 5. Education Chunk
  chunks.push({
    id: "education/academic",
    category: "education",
    title: "Academic Background & Education",
    text: educationData
      .map((e) => `${e.degree} at ${e.institution} (${e.period}) — ${e.score}. ${e.details}`)
      .join(" "),
    bullets: educationData.map((e) => `**${e.institution}** — ${e.degree} (${e.score}, ${e.period})`),
    keywords: [
      "education",
      "college",
      "university",
      "degree",
      "btech",
      "b.tech",
      "cgpa",
      "gpa",
      "marks",
      "grade",
      "school",
      "cbse",
      "ramco",
      "institute",
      "2027",
      "study",
      "qualification"
    ],
    tags: ["B.Tech AI & DS", "CGPA 8.47", "Ramco Institute of Technology", "2023–2027"],
    followUps: [
      { label: "Show his certifications", query: "What certifications does Harish hold?" },
      { label: "Summarize his resume", query: "Summarize Harish's resume" }
    ]
  });

  // 6. Certifications Chunk
  chunks.push({
    id: "certifications/verified",
    category: "certifications",
    title: "Verified Certifications & Accreditations",
    text: certificationsData
      .map((c) => `${c.title} by ${c.issuer} (${c.date}): ${c.highlight}`)
      .join(" "),
    bullets: certificationsData.map((c) => `**${c.title}** — ${c.issuer} (${c.date}): ${c.highlight}`),
    keywords: [
      "certification",
      "certifications",
      "certificate",
      "certificates",
      "badge",
      "nasscom",
      "deloitte",
      "infosys",
      "cisco",
      "great learning",
      "power bi",
      "gold",
      "97%",
      "accreditation"
    ],
    tags: ["NASSCOM Gold 97%", "Deloitte", "Infosys Power BI", "Cisco", "Great Learning"],
    followUps: [
      { label: "What internships has he done?", query: "Tell me about his internships" },
      { label: "Open his resume summary", query: "Summarize Harish's resume" }
    ]
  });

  // 7. Contact Chunk
  chunks.push({
    id: "contact/direct",
    category: "contact",
    title: "Contact & Social Profiles",
    text: `Email: ${personalInfo.email} | Phone: +91 ${personalInfo.phone} | Location: ${personalInfo.location} | GitHub: ${personalInfo.github} | LinkedIn: ${personalInfo.linkedin}`,
    bullets: [
      `**Email:** ${personalInfo.email}`,
      `**Phone:** +91 ${personalInfo.phone}`,
      `**Location:** ${personalInfo.location}`,
      `**GitHub:** github.com/Harish-385`,
      `**LinkedIn:** linkedin.com/in/harish385`
    ],
    keywords: [
      "contact",
      "email",
      "mail",
      "phone",
      "number",
      "call",
      "reach",
      "linkedin",
      "github",
      "social",
      "hire",
      "recruiter",
      "interview",
      "location",
      "relocate"
    ],
    tags: ["harish9123456@gmail.com", "+91 8015206937", "Open to Relocate"],
    links: [
      { label: "SEND EMAIL ✉", type: "link", url: `mailto:${personalInfo.email}` },
      { label: "GITHUB ↗", type: "link", url: personalInfo.github },
      { label: "LINKEDIN ↗", type: "link", url: "https://www.linkedin.com/in/harish385" }
    ],
    followUps: [
      { label: "Summarize his resume", query: "Summarize Harish's resume" },
      { label: "What projects has he built?", query: "What projects has Harish built?" }
    ]
  });

  return chunks;
}

const RAG_CORPUS = buildRagCorpus();

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "being", "have", "has", "had",
  "do", "does", "did", "will", "would", "could", "should", "may", "might", "can", "of", "in",
  "on", "at", "to", "for", "with", "by", "from", "as", "into", "about", "what", "which", "who",
  "whom", "how", "when", "where", "why", "he", "his", "him", "she", "her", "harish", "tell",
  "me", "show", "give", "find", "check", "open", "get", "know", "and", "or", "if", "of", "all",
  "any", "some", "this", "that", "these", "those", "there", "their", "please", "want", "like"
]);

const SYNONYM_MAP = {
  built: ["project", "projects", "engineered", "developed", "architected", "system"],
  build: ["project", "projects", "engineered", "developed"],
  made: ["project", "projects", "built"],
  portfolio: ["project", "projects", "skills", "experience"],
  cv: ["resume", "summary", "experience", "education"],
  pdf: ["resume", "summary"],
  resume: ["resume", "summary", "experience", "skills", "education"],
  llm: ["llama", "groq", "langchain", "langgraph", "rag", "generative", "openai", "gemini", "anthropic"],
  llms: ["llama", "groq", "langchain", "langgraph", "rag", "generative"],
  genai: ["generative", "llm", "llama", "rag", "langchain", "whisper", "prompt"],
  rag: ["pgvector", "chromadb", "vector", "retrieval", "langchain", "studymate", "docsinsight"],
  vector: ["pgvector", "chromadb", "embeddings", "rag"],
  ml: ["machine", "learning", "xgboost", "scikit", "predictive", "analytics", "opencv", "ramco"],
  ai: ["artificial", "intelligence", "llm", "rag", "machine", "learning", "studymate", "learn2lead"],
  db: ["database", "postgresql", "mysql", "sqlite", "supabase", "redis", "pgvector", "chromadb"],
  database: ["postgresql", "mysql", "sqlite", "supabase", "redis", "pgvector", "chromadb"],
  databases: ["postgresql", "mysql", "sqlite", "supabase", "redis", "pgvector", "chromadb"],
  backend: ["fastapi", "django", "flask", "api", "apis", "celery", "redis", "jwt", "rbac", "websocket"],
  frontend: ["react", "nextjs", "typescript", "javascript", "html", "css", "redux"],
  stack: ["skills", "tech", "technologies", "frameworks", "languages", "tools"],
  tech: ["skills", "stack", "technologies", "frameworks", "languages", "tools"],
  work: ["internship", "internships", "experience", "ramco", "elewayte", "internpe"],
  intern: ["internship", "internships", "experience", "ramco", "elewayte", "internpe"],
  job: ["hiring", "hire", "available", "availability", "relocate", "role", "contact"],
  hire: ["hiring", "available", "availability", "relocate", "role", "contact"],
  gpa: ["cgpa", "education", "degree", "college"],
  college: ["education", "ramco", "institute", "btech", "cgpa"],
  cert: ["certification", "certifications", "certificate"],
  certs: ["certification", "certifications", "certificate"]
};

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+_-]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function expandTokens(tokens) {
  const expanded = new Map();
  tokens.forEach((t) => {
    expanded.set(t, Math.max(expanded.get(t) || 0, 1.0));
    if (SYNONYM_MAP[t]) {
      SYNONYM_MAP[t].forEach((syn) => {
        if (!expanded.has(syn)) expanded.set(syn, 0.55);
      });
    }
  });
  return expanded;
}

// Compute IDF across chunks
const IDF_CACHE = (() => {
  const df = new Map();
  RAG_CORPUS.forEach((chunk) => {
    const docTokens = new Set([
      ...tokenize(chunk.title),
      ...tokenize(chunk.text),
      ...chunk.keywords.flatMap((k) => tokenize(k))
    ]);
    docTokens.forEach((t) => df.set(t, (df.get(t) || 0) + 1));
  });
  const N = RAG_CORPUS.length;
  const idf = new Map();
  df.forEach((count, term) => {
    idf.set(term, Math.log(1 + (N - count + 0.5) / (count + 0.5)));
  });
  return idf;
})();

/**
 * Retrieve top-K grounded chunks from RAG_CORPUS and synthesize an intelligent answer.
 */
export const queryHarishAI = (inputText) => {
  const raw = (inputText || "").trim();
  const lower = raw.toLowerCase();

  // 0. Conversational Greetings, Small Talk & Identity Handling
  const isGreeting =
    /^(h+i+|h+e+y+|h+e+l+o+|y+o+|hola|namaste|sup|wassup|what'?s\s*up|howdy|good\s*(morning|afternoon|evening|day)|how\s+are\s+you)[\s!.,?]*$/i.test(
      raw
    );
  if (isGreeting) {
    return {
      title: "Harish AI Copilot • Ready",
      text:
        `Hey! 👋 I'm Harish's RAG-grounded AI assistant.\n\n` +
        `Ask me anything about **Harish S** — his **GenAI & RAG systems** (StudyMate AI, Learn2Lead AI), **industrial ML internship** at Ramco Cements (~91% accuracy), **30 verified technical skills**, **education**, or **resume**.`,
      tags: ["RAG Grounded", "Portfolio Aware"],
      sources: ["profile/overview"],
      followUps: [
        { label: "What has he built?", query: "What has he built?" },
        { label: "Check his tech stack", query: "What are Harish's skills and tech stack?" },
        { label: "Ramco Cements internship", query: "What did Harish build at Ramco Cements?" }
      ]
    };
  }

  const isThanksOrBye =
    /^(thanks|thank\s*you|thx|ty|cool|nice|awesome|great|ok|okay|got\s*it|bye|goodbye|see\s*ya)[\s!.,?]*$/i.test(
      raw
    );
  if (isThanksOrBye) {
    return {
      title: "Harish AI Copilot • Glad to Help",
      text:
        `You're welcome! Let me know if you'd like to inspect Harish's **resume**, explore a specific **project architecture**, or get his **direct contact details**.`,
      tags: ["Always Online", "Open to Roles"],
      sources: ["contact/direct"],
      followUps: [
        { label: "Summarize his resume", query: "Summarize Harish's resume" },
        { label: "How to contact Harish?", query: "How can I contact Harish?" }
      ]
    };
  }

  const isBotIdentityOrHelp =
    /\b(who\s+are\s+you|what\s+are\s+you|what\s+can\s+you\s+do|help|how\s+do\s+you\s+work)\b/i.test(
      lower
    );
  if (isBotIdentityOrHelp) {
    return {
      title: "About Harish AI Copilot (RAG Engine)",
      text:
        `I'm an interactive **Retrieval-Augmented Generation (RAG)** assistant grounded directly on Harish's engineering portfolio:\n\n` +
        `• **Projects Indexed:** StudyMate AI, Learn2Lead AI, Ramco Raw Mill Control, Certora, RIT Portal, Lane Change Detection\n` +
        `• **Experience & Skills:** 3 internships (Ramco Cements, Elewayte, InternPe) + 5 technical skill clusters\n` +
        `• **Try Asking:** *"How did he build StudyMate AI's RAG pipeline?"* or *"Why should we hire Harish?"*`,
      tags: ["Client-Side RAG", "TF-IDF Retrieval", "Verified Corpus"],
      sources: ["profile/overview"],
      followUps: [
        { label: "Why hire Harish?", query: "Why should we hire Harish?" },
        { label: "What has he built?", query: "What has he built?" }
      ]
    };
  }

  const isWhyHire =
    /\b(why\s+(should\s+we\s+)?hire|why\s+harish|strengths|stand\s*out|what\s+makes\s+him|best\s+thing)\b/i.test(
      lower
    );
  if (isWhyHire) {
    return {
      title: "Why Harish S — Engineering Differentiators",
      text:
        `Harish combines **production GenAI systems**, **real industrial ML impact**, and **full-stack backend execution**:\n\n` +
        `• **Proven ML Accuracy:** Built an XGBoost pipeline at **Ramco Cements** (~91% accuracy on 10,000+ sensor records), cutting manual monitoring by ~30%.\n` +
        `• **Production RAG & LLMs:** Engineered **StudyMate AI** (LangChain + pgvector/ChromaDB + Groq Llama 3.3) and **Learn2Lead AI** (~90% ATS parsing across 500+ resumes + Whisper interviews).\n` +
        `• **Strong Fundamentals:** B.Tech AI & DS (**CGPA 8.47**), clean FastAPI/Django REST architectures, and 100% open to relocate.`,
      tags: ["~91% ML Accuracy", "Production RAG", "FastAPI & Django", "CGPA 8.47"],
      sources: ["profile/overview", "experience/ramco-cements", "projects/studymate-ai"],
      followUps: [
        { label: "Summarize his resume", query: "Summarize Harish's resume" },
        { label: "How to contact him?", query: "How can I contact Harish?" }
      ],
      actions: [{ label: "OPEN INTERACTIVE RESUME PDF →", type: "modal", target: "resume" }]
    };
  }

  const baseTokens = tokenize(raw);
  const queryTerms = expandTokens(baseTokens);

  // Detect high-level intent shortcuts so broad overview queries synthesize across multiple chunks
  const isProjectsOverview =
    (/\b(project|projects|built|build|apps|made|created|work)\b/.test(lower) &&
      !lower.includes("studymate") &&
      !lower.includes("learn2lead") &&
      !lower.includes("certora") &&
      !lower.includes("raw mill") &&
      !lower.includes("lane") &&
      !lower.includes("rit") &&
      !lower.includes("docsinsight")) ||
    lower === "what has he built?";

  const isSkillsOverview =
    (/\b(skill|skills|stack|tech|tools|capabilities|languages)\b/.test(lower) &&
      !lower.includes("learn2lead") &&
      !lower.includes("studymate") &&
      !lower.includes("certora")) ||
    lower.includes("check skills");

  const isResumeQuery = /\b(resume|cv|pdf|qualifications|summary)\b/.test(lower);

  const isExperienceOverview =
    (/\b(intern|interns|internship|internships|experience)\b/.test(lower) &&
      !lower.includes("ramco") &&
      !lower.includes("elewayte") &&
      !lower.includes("internpe"));

  // Score every chunk using BM25-inspired TF-IDF + exact phrase boosts
  const scoredChunks = RAG_CORPUS.map((chunk) => {
    const titleStr = chunk.title.toLowerCase();
    const bodyStr = chunk.text.toLowerCase();
    const kwStr = chunk.keywords.join(" ").toLowerCase();

    let score = 0;

    // Exact multi-word phrase boosts
    if (lower.length >= 4) {
      if (titleStr.includes(lower)) score += 12;
      if (kwStr.includes(lower)) score += 9;
    }

    // Token-level TF-IDF scoring
    queryTerms.forEach((weight, term) => {
      const idf = IDF_CACHE.get(term) || 1.2;
      let tf = 0;
      if (titleStr.includes(term)) tf += 3.0;
      if (kwStr.includes(term)) tf += 2.2;
      if (bodyStr.includes(term)) tf += 1.4;
      if (tf > 0) {
        score += weight * idf * (tf / (tf + 1.1));
      }
    });

    // Category boosts for overview queries
    if (isProjectsOverview && chunk.category === "project") score += 4.5;
    if (isSkillsOverview && chunk.category === "skills") score += 4.5;
    if (isExperienceOverview && chunk.category === "experience") score += 4.5;
    if (isResumeQuery && ["profile", "experience", "education", "skills"].includes(chunk.category)) {
      score += 3.0;
    }

    return { chunk, score };
  })
    .filter((entry) => entry.score > 0.4)
    .sort((a, b) => b.score - a.score);

  // 1. Handle Broad Overview Synthesis (multi-chunk RAG aggregation)
  if (isProjectsOverview) {
    const topProjects = RAG_CORPUS.filter((c) => c.category === "project").slice(0, 5);
    return {
      title: "RAG Synthesis: Engineering Projects & Systems",
      text:
        `Based on Harish's portfolio knowledge base, here are the core AI & full-stack systems he has engineered:\n\n` +
        topProjects
          .map((p) => `• **${p.title.split(" — ")[0]}:** ${p.bullets?.[0] || p.text.slice(0, 140)}`)
          .join("\n"),
      tags: ["StudyMate AI", "Learn2Lead AI", "Ramco Raw Mill", "Certora", "RIT Portal"],
      sources: topProjects.map((p) => p.id),
      followUps: [
        { label: "Deep-dive into StudyMate AI", query: "Explain StudyMate AI's RAG pipeline" },
        { label: "How does Learn2Lead AI work?", query: "Tell me about Learn2Lead AI" },
        { label: "Explain Certora blockchain", query: "How does Certora verify certificates?" }
      ],
      actions: [{ label: "GITHUB (@Harish-385) ↗", type: "link", url: personalInfo.github }]
    };
  }

  if (isSkillsOverview) {
    const skillChunks = RAG_CORPUS.filter((c) => c.category === "skills");
    return {
      title: "RAG Synthesis: 30 Resume-Verified Technical Skills",
      text:
        `Harish's engineering toolkit spans **5 core domains** verified across production apps and internships:\n\n` +
        skillChunks
          .map((c) => {
            const name = c.title.split(" — ")[0];
            return `• **${name}:** ${c.tags.join(", ")}`;
          })
          .join("\n") +
        `\n\nAsk me about any specific technology (e.g., *LangGraph*, *XGBoost*, *FastAPI*, *pgvector*, *OpenCV*) to see where he applied it.`,
      tags: ["Llama 3.3 & RAG", "XGBoost & ML", "FastAPI & Django", "pgvector & ChromaDB", "React"],
      sources: skillChunks.map((c) => c.id),
      followUps: [
        { label: "Where did he use pgvector & RAG?", query: "How did Harish use pgvector and LangChain?" },
        { label: "Tell me about his ML accuracy", query: "What accuracy did his XGBoost model achieve?" },
        { label: "Show his backend stack", query: "What backend frameworks and APIs does he use?" }
      ]
    };
  }

  if (isResumeQuery) {
    const expChunks = RAG_CORPUS.filter((c) => c.category === "experience");
    return {
      title: "RAG Synthesis: Harish S — Official Resume Summary",
      text:
        `**${personalInfo.name}** — *${personalInfo.title}*\n` +
        `${personalInfo.summary}\n\n` +
        `• **Education:** B.Tech AI & Data Science @ Ramco Institute of Technology (**CGPA: 8.47**, 2023–2027)\n` +
        `• **Experience:** ${expChunks.map((e) => e.title.replace(" — Mill Residue Prediction System", "")).join(" | ")}\n` +
        `• **Key Metrics:** ~91% ML accuracy (10K+ records), ~90% ATS resume parsing, ~60% faster credential verification\n` +
        `• **Contact:** ${personalInfo.email} · +91 ${personalInfo.phone} · ${personalInfo.location}`,
      tags: ["CGPA 8.47", "3 Internships", "LLMs & RAG", "Open to Relocate"],
      sources: ["profile/overview", "education/academic", ...expChunks.map((e) => e.id)],
      followUps: [
        { label: "List his certifications", query: "What certifications does Harish hold?" },
        { label: "What projects has he built?", query: "What projects has Harish built?" }
      ],
      actions: [{ label: "OPEN INTERACTIVE RESUME PDF →", type: "modal", target: "resume" }]
    };
  }

  if (isExperienceOverview) {
    const expChunks = RAG_CORPUS.filter((c) => c.category === "experience");
    return {
      title: "RAG Synthesis: Industry Internships (3 Roles)",
      text:
        `Harish has completed **3 engineering internships** across Industrial ML, Data Science, and Python Development:\n\n` +
        expChunks
          .map((e, idx) => `${idx + 1}. **${e.title}:** ${e.bullets?.[0] || e.text}`)
          .join("\n"),
      tags: ["Ramco Cements (~91%)", "Elewayte (Power BI)", "InternPe (Python OOP)"],
      sources: expChunks.map((e) => e.id),
      followUps: [
        { label: "Ramco Cements ML details", query: "What did Harish build at Ramco Cements?" },
        { label: "What skills did he use?", query: "What are Harish's AI and ML skills?" }
      ]
    };
  }

  // 2. Top-K Chunk Retrieval & Grounded Answer Synthesis
  if (scoredChunks.length > 0) {
    const topK = scoredChunks.slice(0, 3);
    const primary = topK[0].chunk;
    const secondary = topK.slice(1).filter((s) => s.score >= topK[0].score * 0.45);

    let synthesizedText = "";

    if (primary.bullets && primary.bullets.length > 0) {
      synthesizedText += primary.bullets.slice(0, 3).map((b) => `• ${b}`).join("\n");
    } else {
      synthesizedText += primary.text;
    }

    if (secondary.length > 0) {
      synthesizedText += "\n\n**Related Context Retrieved:**\n";
      synthesizedText += secondary
        .map((s) => `• **${s.chunk.title.split(" — ")[0]}:** ${s.chunk.bullets ? s.chunk.bullets[0] : s.chunk.text.slice(0, 150)}`)
        .join("\n");
    }

    const combinedTags = Array.from(
      new Set([...(primary.tags || []), ...secondary.flatMap((s) => s.chunk.tags || [])])
    ).slice(0, 6);

    const actions = [
      ...(primary.links || []),
      ...(primary.includeResumeModal ? [{ label: "OPEN INTERACTIVE RESUME PDF →", type: "modal", target: "resume" }] : [])
    ];

    return {
      title: primary.title,
      text: synthesizedText,
      tags: combinedTags,
      sources: topK.map((t) => t.chunk.id),
      followUps: primary.followUps || [
        { label: "What projects has he built?", query: "What projects has Harish built?" },
        { label: "Summarize his skills", query: "What are Harish's skills?" }
      ],
      actions
    };
  }

  // 3. Conversational Fallback when query is broad or off-corpus
  return {
    title: "Harish AI Copilot • Portfolio Overview",
    text:
      `Here is a quick overview of **Harish S** based on his portfolio knowledge base — feel free to ask something more specific!\n\n` +
      `• **Flagship Projects:** StudyMate AI (LangChain RAG + pgvector), Learn2Lead AI (Llama 3.3 + Whisper), Ramco Raw Mill Control, Certora (Web3), Lane Change Detection (OpenCV)\n` +
      `• **Internships:** Ramco Cements (ML Intern, ~91% accuracy), Elewayte (Data Science & Power BI), InternPe (Python Dev)\n` +
      `• **Education & Contact:** B.Tech AI & DS (CGPA 8.47) · ${personalInfo.email}`,
    tags: ["RAG Grounded", "5 Skill Clusters", "6+ Projects", "3 Internships"],
    sources: ["profile/overview"],
    followUps: [
      { label: "What has he built?", query: "What has he built?" },
      { label: "Check his tech stack", query: "What are Harish's skills and tech stack?" },
      { label: "Summarize his resume", query: "Summarize Harish's resume" }
    ]
  };
};
