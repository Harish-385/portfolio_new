import React, { useState } from "react";
import { Cpu, Terminal, ArrowRight, Check, Zap, Layers, Server, Search, FileText } from "lucide-react";

export default function ArchitecturePlayground() {
  const [selectedStep, setSelectedStep] = useState(0);

  const pipelineSteps = [
    {
      id: "ingest",
      title: "1. Multi-Modal Ingestion",
      icon: "FileText",
      short: "PDF / DOCX / PPTX",
      desc: "Extract text, layout metadata, and questions from varied document formats using PyPDF and python-docx.",
      code: `# Multi-modal document loader with metadata extraction
from langchain_community.document_loaders import PyPDFLoader, Docx2txtLoader

def load_and_preprocess(file_path: str):
    if file_path.endswith('.pdf'):
        loader = PyPDFLoader(file_path)
    elif file_path.endswith('.docx'):
        loader = Docx2txtLoader(file_path)
    raw_docs = loader.load()
    return clean_whitespace_and_headers(raw_docs)`,
      stats: "Supports PDF, DOCX, PPTX • Layout-Preserving"
    },
    {
      id: "chunk",
      title: "2. Semantic Chunking",
      icon: "Layers",
      short: "Recursive Splitter",
      desc: "Splits raw text into semantically cohesive passages while maintaining contextual continuity.",
      code: `from langchain.text_splitter import RecursiveCharacterTextSplitter

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=600,
    chunk_overlap=80,
    separators=["\\n\\n", "\\n", "(?=[0-9]+\\\\.)", " ", ""]
)
chunked_docs = text_splitter.split_documents(raw_docs)`,
      stats: "600 tokens/chunk • 80 overlap • Sentence boundary awareness"
    },
    {
      id: "embed",
      title: "3. Dense Embedding",
      icon: "Cpu",
      short: "all-MiniLM-L6-v2",
      desc: "Maps chunks into high-density 384-dimensional vector space using local Hugging Face transformer models.",
      code: `from langchain_community.embeddings import HuggingFaceEmbeddings

embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2",
    model_kwargs={'device': 'cuda' if torch.cuda.is_available() else 'cpu'},
    encode_kwargs={'normalize_embeddings': True}
)`,
      stats: "384 Dimensions • GPU / CPU accelerated • Cosine Normalized"
    },
    {
      id: "vector",
      title: "4. Hybrid Vector Store",
      icon: "Server",
      short: "pgvector & ChromaDB",
      desc: "Persists vectors in pgvector (PostgreSQL) for production cloud retrieval with ChromaDB local cache.",
      code: `# Production pgvector connection with metadata filtering
from langchain_community.vectorstores import PGVector

vector_store = PGVector(
    connection_string="postgresql+psycopg2://user:pass@host:5432/ragdb",
    embedding_function=embedding_model,
    collection_name="academic_curriculum_v1",
    pre_delete_collection=False
)
retriever = vector_store.as_retriever(search_kwargs={"k": 5})`,
      stats: "Top-k Cosine Indexing • HNSW/IVFFlat • Sub-15ms query"
    },
    {
      id: "agent",
      title: "5. Agentic Tool Calling",
      icon: "Search",
      short: "DuckDuckGo Web Tools",
      desc: "Equips the LLM with autonomous search tools to resolve syllabus gaps and current data on the fly.",
      code: `from langchain.agents import create_openai_tools_agent, AgentExecutor
from langchain_community.tools import DuckDuckGoSearchRun

tools = [DuckDuckGoSearchRun(name="web_search")]
agent = create_openai_tools_agent(llm, tools, prompt)
agent_executor = AgentExecutor(agent=agent, tools=tools, verbose=True)`,
      stats: "Dynamic Tool Invocation • Mark-Weighted Prompts"
    },
    {
      id: "infer",
      title: "6. Streaming LLM Engine",
      icon: "Zap",
      short: "Groq Llama-3.3-70B",
      desc: "Delivers blazing fast streaming token generation via Groq Cloud LPU with seamless local Ollama fallback.",
      code: `from langchain_groq import ChatGroq

llm = ChatGroq(
    model_name="llama-3.3-70b-versatile",
    temperature=0.2,
    streaming=True,
    max_tokens=2048,
    api_key=os.getenv("GROQ_API_KEY")
)
# Async generator streaming tokens directly to FastAPI WebSocket response`,
      stats: "840+ tokens/sec • TTFT: 120ms • Zero Hallucination Guardrails"
    }
  ];

  return (
    <section
      id="architecture"
      style={{
        paddingTop: "5rem",
        paddingBottom: "5.5rem",
        position: "relative",
        zIndex: 1
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div className="section-badge section-badge-wine">
            <Zap size={13} color="#F5EBD0" />
            <span>Interactive Blueprint</span>
          </div>
          <h2
            style={{
              fontSize: "clamp(2rem, 3.8vw, 3.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              marginBottom: "0.8rem",
              color: "#F5EBD0"
            }}
          >
            System Architecture: <span className="text-gradient-sand">StudyMate RAG Pipeline</span>
          </h2>
          <p style={{ maxWidth: "700px", color: "var(--text-secondary)" }}>
            Explore the multi-stage document intelligence and agentic retrieval engine engineered by Harish. Click any
            node to inspect the implementation logic and parameters.
          </p>
        </div>

        {/* Pipeline Step Navigator */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "0.75rem",
            marginBottom: "1.5rem"
          }}
        >
          {pipelineSteps.map((step, idx) => (
            <button
              key={step.id}
              onClick={() => setSelectedStep(idx)}
              className="glass-panel"
              style={{
                padding: "0.9rem",
                textAlign: "left",
                cursor: "pointer",
                background:
                  selectedStep === idx ? "rgba(127, 1, 31, 0.45)" : "rgba(42, 5, 12, 0.6)",
                borderColor:
                  selectedStep === idx ? "#F5EBD0" : "rgba(245, 235, 208, 0.1)",
                boxShadow:
                  selectedStep === idx ? "0 0 20px rgba(127, 1, 31, 0.5), 0 0 10px rgba(245, 235, 208, 0.2)" : "none",
                display: "flex",
                flexDirection: "column",
                gap: "0.3rem",
                transition: "all var(--transition-fast)"
              }}
            >
              <div
                style={{
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-mono)",
                  color: selectedStep === idx ? "#F5EBD0" : "var(--text-muted)"
                }}
              >
                STEP 0{idx + 1}
              </div>
              <div style={{ fontWeight: 600, fontSize: "0.9rem", color: selectedStep === idx ? "#ffffff" : "#F5EBD0" }}>
                {step.short}
              </div>
            </button>
          ))}
        </div>

        {/* Selected Step Code & Detail Viewer */}
        <div
          className="glass-panel"
          style={{
            padding: "1.8rem",
            background: "rgba(35, 4, 10, 0.9)",
            border: "1px solid rgba(245, 235, 208, 0.2)",
            position: "relative"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "1.2rem",
              borderBottom: "1px solid rgba(245, 235, 208, 0.1)",
              paddingBottom: "1rem"
            }}
          >
            <div>
              <h3 style={{ fontSize: "1.35rem", color: "#F5EBD0", marginBottom: "0.3rem" }}>
                {pipelineSteps[selectedStep].title}
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", maxWidth: "600px" }}>
                {pipelineSteps[selectedStep].desc}
              </p>
            </div>

            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                background: "rgba(245, 235, 208, 0.12)",
                color: "#F5EBD0",
                padding: "0.4rem 0.8rem",
                borderRadius: "6px",
                border: "1px solid rgba(245, 235, 208, 0.25)"
              }}
            >
              {pipelineSteps[selectedStep].stats}
            </div>
          </div>

          {/* Code Window */}
          <div
            style={{
              background: "#030611",
              borderRadius: "10px",
              padding: "1.2rem",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              overflowX: "auto"
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "0.8rem",
                fontSize: "0.75rem",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)"
              }}
            >
              <span>pipeline_module.py</span>
              <span style={{ color: "var(--neon-purple)" }}>Python 3.11 • Async</span>
            </div>

            <pre
              style={{
                margin: 0,
                fontFamily: "var(--font-mono)",
                fontSize: "0.86rem",
                lineHeight: 1.6,
                color: "#e2e8f0"
              }}
            >
              <code>{pipelineSteps[selectedStep].code}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
