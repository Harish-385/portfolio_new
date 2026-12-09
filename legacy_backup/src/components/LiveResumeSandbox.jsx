import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCpu, FiCheckCircle, FiZap, FiRefreshCw, FiArrowRight } from 'react-icons/fi';
import { playClick, playSuccess, playHoverTick } from '../utils/audio';

const PRESETS = [
  {
    title: 'AI Engineer',
    text: 'Engineered Python & Django REST data pipelines integrated with PostgreSQL, Redis in-memory caching, and AWS S3 storage with Docker containerization.'
  },
  {
    title: 'Generative AI Specialist',
    text: 'Integrated Groq Llama 3.3 and LangChain RAG pipelines with custom prompt engineering and Scikit-Learn feature transformers for automated resume intelligence.'
  },
  {
    title: 'Blockchain & Full-Stack',
    text: 'Developed Solidity smart contracts on Ethereum Sepolia with React MetaMask frontend authorization and IPFS decentralized asset pinning.'
  }
];

const KNOWN_KEYWORDS = [
  'python', 'django', 'postgresql', 'redis', 'aws', 'docker',
  'llama 3.3', 'groq', 'rag', 'scikit-learn', 'xgboost', 'solidity',
  'ethereum', 'sepolia', 'ipfs', 'react', 'rest', 'api', 'etl'
];

export const LiveResumeSandbox = ({ theme }) => {
  const [inputText, setInputText] = useState(PRESETS[0].text);
  const [matchedKeywords, setMatchedKeywords] = useState([]);
  const [atsScore, setAtsScore] = useState(88);
  const [analysisTip, setAnalysisTip] = useState('');

  const analyzeResume = (text) => {
    const lower = text.toLowerCase();
    const found = KNOWN_KEYWORDS.filter(kw => lower.includes(kw));
    setMatchedKeywords(found);

    // Calculate simulated ATS score based on keyword coverage and length
    const keywordScore = Math.min(60, found.length * 10);
    const lengthScore = Math.min(30, Math.floor(text.length / 5));
    const finalScore = Math.min(98, Math.max(35, keywordScore + lengthScore + 8));
    setAtsScore(finalScore);

    if (finalScore >= 85) {
      setAnalysisTip('High ATS Match: Strong technical keywords, clear architecture stack, and quantified impact indicators detected.');
    } else if (finalScore >= 60) {
      setAnalysisTip('Moderate ATS Match: Good foundation. Consider adding specific cloud technologies (e.g. AWS, Docker, PostgreSQL) to improve ranking.');
    } else {
      setAnalysisTip('Low ATS Match: Missing key engineering competencies. Include specific framework names, languages, and database platforms.');
    }
  };

  useEffect(() => {
    analyzeResume(inputText);
  }, [inputText]);

  const loadPreset = (preset) => {
    setInputText(preset.text);
    playSuccess();
  };

  return (
    <section id="ai-sandbox" className="py-24 px-4 w-full max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        className="mb-16 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-4 text-xs font-bold uppercase tracking-widest text-[#06b6d4] bg-[#06b6d4]/10 border-[#06b6d4]/30">
          <FiZap className="text-[#06b6d4]" />
          Interactive Mini Demo
        </div>
        <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-4">
          Live AI <span className="opacity-50 italic font-serif font-normal">Resume Sandbox</span>
        </h2>
        <p className={`max-w-2xl mx-auto text-sm ${theme === 'dark' ? 'text-white/70' : 'text-[#2d3032]/70'}`}>
          Test real-time ATS keyword matching and semantic analysis powered by the same principles behind my Learn2Lead AI platform.
        </p>
      </motion.div>

      {/* Sandbox Dashboard Container */}
      <div className={`p-6 sm:p-10 rounded-3xl border shadow-2xl ${theme === 'dark' ? 'bg-[#0b0f14] border-white/10 text-white' : 'bg-white border-black/10 text-[#1a1f2c]'
        }`}>
        {/* Preset Selector Buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-500 mr-2">Try Sample Presets:</span>
          {PRESETS.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => loadPreset(preset)}
              onMouseEnter={() => playHoverTick()}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${inputText === preset.text
                ? 'bg-[#10b981]/20 text-[#10b981] border-[#10b981]/50'
                : theme === 'dark'
                  ? 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
                  : 'bg-black/5 hover:bg-black/10 text-[#2d3032] border-black/10'
                }`}
            >
              {preset.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Area (2 Columns) */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                Resume Summary / Experience Bullet Point:
              </label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={5}
                placeholder="Type or paste a resume summary here to analyze..."
                className={`w-full p-4 rounded-2xl border text-sm font-sans resize-none focus:outline-none transition-all ${theme === 'dark'
                  ? 'bg-black/40 border-white/10 text-white focus:border-[#10b981]'
                  : 'bg-gray-50 border-black/10 text-[#1a1f2c] focus:border-[#10b981]'
                  }`}
              />
            </div>

            {/* Matched Keywords Tags */}
            <div className="mt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">
                Detected Technical Keywords ({matchedKeywords.length}):
              </span>
              <div className="flex flex-wrap gap-2">
                {matchedKeywords.length === 0 ? (
                  <span className="text-xs text-gray-500 italic">No recognized engineering keywords detected yet.</span>
                ) : (
                  matchedKeywords.map((kw, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30 flex items-center gap-1"
                    >
                      <FiCheckCircle size={12} />
                      {kw.toUpperCase()}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Real-Time Metrics & Gauge (1 Column) */}
          <div className={`p-6 rounded-2xl border flex flex-col justify-between items-center text-center ${theme === 'dark' ? 'bg-white/[0.02] border-white/10' : 'bg-black/[0.02] border-black/10'
            }`}>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                Simulated ATS Score
              </div>

              {/* Circular Gauge Display */}
              <div className="relative w-32 h-32 mx-auto my-3 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-gray-700/30"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className={atsScore >= 80 ? "text-[#10b981]" : atsScore >= 60 ? "text-yellow-400" : "text-red-400"}
                    strokeDasharray={`${atsScore}, 100`}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-black font-display">{atsScore}</span>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider">/ 100</span>
                </div>
              </div>

              <div className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block ${atsScore >= 80 ? 'bg-emerald-500/20 text-emerald-400' : atsScore >= 60 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                }`}>
                {atsScore >= 80 ? '🔥 Highly Competitive' : atsScore >= 60 ? '⚡ Needs Optimization' : '⚠️ Low Keyword Match'}
              </div>
            </div>

            {/* AI Insight Box */}
            <div className="mt-4 pt-4 border-t border-white/5 text-left w-full">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#06b6d4] mb-1">
                <FiCpu />
                <span>AI Insight:</span>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                {analysisTip}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveResumeSandbox;
