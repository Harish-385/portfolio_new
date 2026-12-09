import React from "react";
import { personalInfo } from "../data/portfolioData";
import { X, Download, Mail } from "lucide-react";

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1000,
        background: "rgba(0, 0, 0, 0.88)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.2rem"
      }}
      onClick={onClose}
    >
      <style>{`
        .resume-modal-shell {
          width: min(1080px, 94vw);
          height: 90vh;
          max-height: 940px;
          display: flex;
          flex-direction: column;
          background: #0D0F12;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 25px 70px rgba(0, 0, 0, 0.95);
          overflow: hidden;
        }

        /* Top Header Bar */
        .resume-top-bar {
          background: #0D0F12;
          padding: 0.85rem 1.6rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          flex-shrink: 0;
        }

        .resume-header-status {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 6px rgba(16, 185, 129, 0.5);
          flex-shrink: 0;
        }

        .header-title-text {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 0.95rem;
          font-weight: 700;
          color: #f8fafc;
          line-height: 1.2;
        }

        .header-subtitle-text {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 0.76rem;
          color: #94a3b8;
          margin-top: 1px;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .btn-email {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: #191B22;
          color: #f1f5f9;
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 0.42rem 0.95rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.15s, border-color 0.15s;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .btn-email:hover {
          background: #252833;
          border-color: rgba(255, 255, 255, 0.25);
          color: #ffffff;
        }

        .btn-pdf {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: #ffffff;
          color: #0f172a;
          border: none;
          padding: 0.42rem 1.05rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s, transform 0.1s;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .btn-pdf:hover {
          background: #e2e8f0;
          transform: translateY(-1px);
        }

        .btn-close {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          background: transparent;
          color: #94a3b8;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: color 0.15s, background 0.15s;
          margin-left: 0.2rem;
        }
        .btn-close:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.08);
        }

        /* Viewport - Block container so child can grow naturally without clipping */
        .resume-content-viewport {
          flex: 1;
          overflow-y: auto;
          background: #090A0D;
          padding: 2.2rem 1.5rem 3.5rem 1.5rem;
          box-sizing: border-box;
        }

        .resume-content-viewport::-webkit-scrollbar {
          width: 8px;
        }
        .resume-content-viewport::-webkit-scrollbar-track {
          background: #090A0D;
        }
        .resume-content-viewport::-webkit-scrollbar-thumb {
          background: #272B35;
          border-radius: 4px;
        }
        .resume-content-viewport::-webkit-scrollbar-thumb:hover {
          background: #3B4252;
        }

        /* The Centered White Resume Paper */
        .resume-paper {
          width: 100%;
          max-width: 840px;
          margin: 0 auto;
          background: #ffffff;
          color: #1e293b;
          padding: 3rem 3.6rem 3.5rem 3.6rem;
          border-radius: 4px;
          box-shadow: 0 10px 45px rgba(0, 0, 0, 0.55);
          font-family: Georgia, "Times New Roman", "Cambria", serif;
          line-height: 1.48;
          font-size: 0.88rem;
          box-sizing: border-box;
        }

        /* Candidate Header */
        .resume-paper h1 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 1.7rem;
          font-weight: 700;
          color: #1e3a8a;
          margin: 0 0 0.25rem 0;
          text-align: center;
          letter-spacing: 0.04em;
        }

        .resume-paper .candidate-subtitle {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          color: #0f172a;
          text-align: center;
          margin-bottom: 0.35rem;
        }

        .resume-paper .candidate-contact {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 0.78rem;
          color: #475569;
          text-align: center;
          padding-bottom: 0.75rem;
          margin-bottom: 0.9rem;
          border-bottom: 1.5px solid #1e3a8a;
        }

        .resume-paper .candidate-contact a {
          color: #1e3a8a;
          text-decoration: none;
        }
        .resume-paper .candidate-contact a:hover {
          text-decoration: underline;
        }

        /* Section Headings */
        .resume-paper .section-heading {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.96rem;
          font-weight: 700;
          color: #1e3a8a;
          border-bottom: 1.5px solid #1e3a8a;
          padding-bottom: 0.15rem;
          margin-top: 1.15rem;
          margin-bottom: 0.55rem;
        }

        .resume-paper p {
          margin: 0 0 0.5rem 0;
          font-family: Georgia, "Times New Roman", serif;
          color: #334155;
          font-size: 0.86rem;
          line-height: 1.5;
        }

        .resume-paper ul {
          margin: 0.25rem 0 0.6rem 0;
          padding-left: 1.35rem;
        }

        .resume-paper li {
          margin-bottom: 0.28rem;
          font-family: Georgia, "Times New Roman", serif;
          color: #334155;
          font-size: 0.85rem;
          line-height: 1.48;
        }

        .resume-paper strong {
          color: #0f172a;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 0.84rem;
        }

        /* Header Rows for Experience & Education */
        .resume-paper .item-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          font-size: 0.87rem;
          font-weight: 700;
          color: #0f172a;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        .resume-paper .item-subline {
          font-size: 0.8rem;
          color: #64748b;
          font-style: italic;
          margin-bottom: 0.3rem;
          font-family: Georgia, "Times New Roman", serif;
        }

        /* Technical Skills List */
        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 0.85rem;
          color: #334155;
          line-height: 1.48;
        }

        .skills-item {
          display: flex;
          align-items: flex-start;
          gap: 0.35rem;
        }

        .skills-bullet {
          color: #0f172a;
          flex-shrink: 0;
        }

        @media print {
          body * {
            visibility: hidden !important;
          }
          .resume-paper, .resume-paper * {
            visibility: visible !important;
          }
          .resume-paper {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 1.5cm !important;
            box-shadow: none !important;
            border-radius: 0 !important;
          }
        }
      `}</style>

      {/* Outer Modal Shell (Deep Dark Matte Frame matching Image 3) */}
      <div className="resume-modal-shell" onClick={(e) => e.stopPropagation()}>
        {/* Header Toolbar */}
        <div className="resume-top-bar">
          <div className="resume-header-status">
            <div className="status-dot" />
            <div>
              <div className="header-title-text">Harish S. — Resume</div>
              <div className="header-subtitle-text">AI &amp; Cloud Data Engineer</div>
            </div>
          </div>

          <div className="header-actions">
            <a href="mailto:harish9123456@gmail.com" className="btn-email">
              <Mail size={13} />
              <span>Email</span>
            </a>

            <button onClick={handlePrint} className="btn-pdf">
              <Download size={13} strokeWidth={2.5} />
              <span>PDF</span>
            </button>

            <button onClick={onClose} className="btn-close" title="Close (ESC)">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Viewport with Centered White Paper Document */}
        <div className="resume-content-viewport">
          <div className="resume-paper" id="official-ats-paper">
            {/* Header */}
            <h1>HARISH S</h1>
            <div className="candidate-subtitle">
              AI Engineer | Machine Learning | Computer Vision | LLMs | Data Science
            </div>
            <div className="candidate-contact">
              Sattur, Tamil Nadu &nbsp;|&nbsp; 8015206937 &nbsp;|&nbsp;{" "}
              <a href="mailto:harish9123456@gmail.com">harish9123456@gmail.com</a> &nbsp;|&nbsp;{" "}
              <a href="https://linkedin.com/in/harish385" target="_blank" rel="noreferrer">
                linkedin.com/in/harish385
              </a>
            </div>

            {/* Professional Summary */}
            <div className="section-heading">Professional Summary</div>
            <p>
              AI &amp; Data Science undergraduate with 1.5 years of hands-on experience building real-world AI, Machine Learning, Computer Vision, and Data Science projects, including LLM integration, NLP, predictive analytics, and Power BI-driven data analysis. Proficient in Python, REST API development with Django REST Framework, and relational databases (PostgreSQL/MySQL). Seeking to join Infosys as an AI Engineer to apply this hands-on project experience to enterprise-scale AI solutions.
            </p>

            {/* Technical Skills */}
            <div className="section-heading">Technical Skills</div>
            <div className="skills-list">
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>Programming:</strong> Python, SQL, Java, JavaScript, C</div>
              </div>
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>Data Analytics &amp; BI:</strong> Power BI, Data Visualization, Dashboarding, Predictive Analytics, Exploratory Data Analysis</div>
              </div>
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>AI &amp; Machine Learning:</strong> Machine Learning, Deep Learning, Predictive Analytics, Data Preprocessing, Feature Engineering, Model Development, Model Evaluation, Recommendation Systems, NLP, AI Model Integration</div>
              </div>
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>Computer Vision:</strong> OpenCV, Real-Time Video Processing, Object Detection, Image Processing</div>
              </div>
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>Generative AI &amp; LLM:</strong> Large Language Models (LLMs), LLM Integration, Prompt Engineering, AI-powered Applications, Speech-to-Text (Whisper), Document Intelligence</div>
              </div>
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>AI Tools &amp; Platforms:</strong> ChatGPT, Claude, Gemini, Perplexity AI, Kiro, Antigravity, Groq, Ollama</div>
              </div>
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>ML Libraries:</strong> Scikit-learn, XGBoost, NumPy, Pandas, OpenCV</div>
              </div>
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>Data &amp; Databases:</strong> PostgreSQL, MySQL, SQLite, SQL, pgvector, Relational Database Design, Query Optimization, Data Transformation</div>
              </div>
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>Backend &amp; APIs:</strong> Django, Django REST Framework, Flask, REST APIs, JWT Authentication, RBAC</div>
              </div>
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>Frontend:</strong> React, HTML, CSS, Bootstrap</div>
              </div>
              <div className="skills-item">
                <span className="skills-bullet">•</span>
                <div><strong>Tools:</strong> Git, GitHub, VS Code</div>
              </div>
            </div>

            {/* Internship Experience */}
            <div className="section-heading">Internship Experience</div>

            <div style={{ marginBottom: "0.85rem" }}>
              <div className="item-header">
                <span>Machine Learning Intern — Mill Residue Prediction System | Ramco Cements</span>
                <span style={{ fontWeight: 500, fontSize: "0.82rem", color: "#64748b" }}>(3 Months)</span>
              </div>
              <div className="item-subline">Machine Learning | XGBoost | Python | Predictive Analytics</div>
              <ul>
                <li>Developed a machine learning pipeline using XGBoost to predict industrial mill residue levels from process parameters, achieving ~91% prediction accuracy on validation data.</li>
                <li>Improved early detection of parameter deviations, reducing manual monitoring effort by ~30% and supporting proactive process optimization.</li>
              </ul>
            </div>

            <div style={{ marginBottom: "0.85rem" }}>
              <div className="item-header">
                <span>Data Science Intern | Elewayte</span>
                <span style={{ fontWeight: 500, fontSize: "0.82rem", color: "#64748b" }}>(1 Month)</span>
              </div>
              <div className="item-subline">Python | Machine Learning | Power BI</div>
              <ul>
                <li>Performed data preprocessing, exploratory data analysis (EDA), and predictive modeling on structured datasets to extract actionable business insights.</li>
                <li>Built interactive Power BI dashboards visualizing operational KPIs to support business decision-making.</li>
              </ul>
            </div>

            <div style={{ marginBottom: "0.85rem" }}>
              <div className="item-header">
                <span>Python Development Intern | InternPe</span>
                <span style={{ fontWeight: 500, fontSize: "0.82rem", color: "#64748b" }}>(1 Month)</span>
              </div>
              <div className="item-subline">Python | Application Development</div>
              <ul>
                <li>Built core Python applications applying object-oriented design, dynamic data structures, and modular error handling.</li>
              </ul>
            </div>

            {/* Projects */}
            <div className="section-heading">Projects</div>

            <div style={{ marginBottom: "0.85rem" }}>
              <div className="item-header">
                <span>Learn2Lead AI — Premium Career Readiness &amp; Skill Progression SaaS</span>
              </div>
              <div className="item-subline">Python, Django REST Framework, PostgreSQL, Llama 3.3, Whisper, REST APIs</div>
              <ul>
                <li>Built an automated ATS resume scoring and semantic skill extraction engine mapped into a personalized learning roadmap.</li>
                <li>Implemented AI mock interview evaluations with Groq Llama 3.3 and Whisper audio tokenization providing real-time feedback.</li>
              </ul>
            </div>

            <div style={{ marginBottom: "0.85rem" }}>
              <div className="item-header">
                <span>StudyMate AI — Context-Aware Academic Intelligence System</span>
              </div>
              <div className="item-subline">FastAPI, LangChain, pgvector, ChromaDB, Hugging Face, Groq Llama 3.3, React</div>
              <ul>
                <li>Engineered a full RAG pipeline parsing, chunking, and semantically indexing documents into pgvector and ChromaDB.</li>
                <li>Implemented agentic tool calling with web search fallback and sub-second streaming inference for question paper answering.</li>
              </ul>
            </div>

            <div style={{ marginBottom: "0.85rem" }}>
              <div className="item-header">
                <span>Certora — Smart Contract Vulnerability Detection &amp; Formal Verification</span>
              </div>
              <div className="item-subline">React, Flask, PostgreSQL, Blockchain, Ethereum Sepolia</div>
              <ul>
                <li>Built an immutable QR-based verification engine on Ethereum Sepolia, reducing credential authentication latency by ~60%.</li>
              </ul>
            </div>

            <div style={{ marginBottom: "0.85rem" }}>
              <div className="item-header">
                <span>Ramco Institute of Technology — Official Website</span>
              </div>
              <div className="item-subline">React, TypeScript, Django, PostgreSQL</div>
              <ul>
                <li>Engineered a full-stack institutional portal with responsive component architecture and secure administrative workflows.</li>
              </ul>
            </div>

            {/* Education */}
            <div className="section-heading">Education</div>
            <div style={{ marginBottom: "0.5rem" }}>
              <div className="item-header">
                <span>Ramco Institute of Technology</span>
                <span style={{ fontWeight: 600, color: "#1e3a8a", fontSize: "0.84rem" }}>CGPA: 8.47 | 2023 - 2027</span>
              </div>
              <div style={{ fontSize: "0.82rem", color: "#475569" }}>B.Tech in Artificial Intelligence &amp; Data Science</div>
            </div>
            <div style={{ marginBottom: "0.5rem" }}>
              <div className="item-header">
                <span>Lalitha Lal Bahadur Shastri School</span>
                <span style={{ fontWeight: 600, color: "#1e3a8a", fontSize: "0.84rem" }}>81.4% | Class XII</span>
              </div>
              <div style={{ fontSize: "0.82rem", color: "#475569" }}>Central Board of Secondary Education (CBSE)</div>
            </div>

            {/* Certifications */}
            <div className="section-heading">Certifications</div>
            <ul>
              <li><strong>AI with Python</strong> — Great Learning Academy (Nov 2024)</li>
              <li><strong>Data Science for Beginners</strong> — NASSCOM FutureSkills Prime, Gold (97%) (Jul 2026)</li>
              <li><strong>Data Science for Beginners</strong> — Board Infinity (Apr 2026)</li>
              <li><strong>Microsoft Power BI</strong> — Infosys Wingspan (Apr 2026)</li>
              <li><strong>Data Analytics Job Simulation</strong> — Deloitte (Jan 2026)</li>
              <li><strong>Python Essentials 1 &amp; Data Analytics Essentials</strong> — Cisco Networking Academy</li>
              <li><strong>Python Data Structures</strong> — Great Learning (Apr 2024)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
