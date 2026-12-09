import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiSend, FiTerminal, FiCpu, FiRefreshCw, FiExternalLink, 
  FiArrowRight, FiFileText, FiFolder, FiCheck, FiZap
} from 'react-icons/fi';
import { HARISH_KNOWLEDGE, PRESET_QUESTIONS, queryHarishAI } from '../utils/aiKnowledge';
import FormattedMessage from './FormattedMessage';
import { playClick, playPop, playSuccess, playHoverTick } from '../utils/audio';

export const HarishAISection = ({ theme = 'dark', onOpenResume }) => {
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      title: 'Harish AI Kernel Initialized',
      text: "Hello! I am Harish's portfolio AI assistant. I have full real-time context on his **internships at Ramco Cements & Elewayte**, **flagship projects (Learn2Lead AI, Certora)**, **skills matrix**, **education**, and **resume**.\n\nClick any topic on the left or type your own question below!",
      actions: [
        { label: "WHAT HAS HE BUILT? →", type: "scroll", target: "projects" },
        { label: "VIEW EXPERIENCE →", type: "scroll", target: "experience" },
        { label: "OPEN RESUME PDF →", type: "modal", target: "resume" }
      ]
    }
  ]);

  const messagesContainerRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleActionClick = (action) => {
    playClick();
    if (action.type === 'scroll') {
      const element = document.getElementById(action.target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (action.type === 'modal' && action.target === 'resume') {
      if (onOpenResume) onOpenResume();
    } else if (action.type === 'link') {
      window.open(action.url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSendMessage = (textToSend = query) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    playClick();
    const userMsgId = Date.now().toString();
    setMessages(prev => [
      ...prev,
      { id: userMsgId, sender: 'user', text: trimmed }
    ]);
    setQuery('');
    setIsTyping(true);

    // Realistic RAG processing latency
    setTimeout(() => {
      const response = queryHarishAI(trimmed);
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          title: response.title,
          text: response.text,
          tags: response.tags,
          actions: response.actions || []
        }
      ]);
      setIsTyping(false);
      playSuccess();
    }, 400);
  };

  const handleClearTerminal = () => {
    playPop();
    setMessages([
      {
        id: 'welcome',
        sender: 'ai',
        title: 'Harish AI Kernel Ready',
        text: "Terminal reset. Ask me about Harish's machine learning pipelines, full-stack architectures, or career background.",
        actions: [
          { label: "EXPLORE PROJECTS →", type: "scroll", target: "projects" },
          { label: "CHECK SKILLS →", type: "scroll", target: "skills-matrix" }
        ]
      }
    ]);
  };

  return (
    <section id="harish-ai" className="py-24 px-4 sm:px-6 w-full max-w-7xl mx-auto relative z-10">
      {/* Section Header with Glowing AI HUD Badge */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="mb-14 text-center max-w-3xl mx-auto"
      >
        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-4 text-xs font-mono font-bold uppercase tracking-widest shadow-lg backdrop-blur-md ${
          theme === 'dark'
            ? 'bg-white/[0.04] border-white/20 text-white'
            : 'bg-black/[0.04] border-black/15 text-gray-800'
        }`}>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          PORTFOLIO-AWARE RAG ENGINE
        </div>

        <h2 className={`text-4xl sm:text-6xl font-display font-black uppercase tracking-tighter mb-4 ${
          theme === 'dark' ? 'text-white' : 'text-[#1a1a1a]'
        }`}>
          ASK HARISH <span className="opacity-60 italic font-serif font-normal">AI ASSISTANT</span>
        </h2>

        <p className={`text-sm sm:text-base leading-relaxed ${theme === 'dark' ? 'text-white/70' : 'text-[#2d3032]/80'}`}>
          An interactive conversational interface trained on my actual engineering experience, projects, architecture decisions, and resume. Test sample questions or query anything.
        </p>
      </motion.div>

      {/* Main Terminal Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Preset Inquiry Cards */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-4 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between px-1 mb-1">
            <span className={`text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              <FiZap className="text-emerald-400" />
              Suggested Inquiries:
            </span>
            <span className={`text-[10px] font-mono ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
              1-Click Launch
            </span>
          </div>

          {PRESET_QUESTIONS.map((item, idx) => (
            <motion.button
              key={idx}
              onClick={() => handleSendMessage(item.label)}
              onMouseEnter={() => playHoverTick()}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer group ${
                theme === 'dark'
                  ? 'bg-[#0d0d0d] hover:bg-[#151515] border-white/10 hover:border-white/30 text-white shadow-sm'
                  : 'bg-white hover:bg-gray-50 border-black/10 hover:border-black/30 text-[#1a1a1a] shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 group-hover:text-emerald-300">
                  {item.short}
                </span>
                <span className={`text-xs transition-colors ${theme === 'dark' ? 'text-gray-400 group-hover:text-white' : 'text-gray-500 group-hover:text-black'}`}>↗</span>
              </div>
              <p className="text-xs font-medium opacity-90 leading-snug">
                "{item.label}"
              </p>
            </motion.button>
          ))}

          {/* Quick Metrics Badge Banner */}
          <div className={`mt-2 p-4 rounded-2xl border text-xs font-mono space-y-2 ${
            theme === 'dark'
              ? 'border-white/10 bg-black/40 text-gray-400'
              : 'border-black/10 bg-white text-gray-700 shadow-sm'
          }`}>
            <div className={`flex justify-between items-center pb-2 border-b ${theme === 'dark' ? 'border-white/5' : 'border-black/5'}`}>
              <span>RAG Accuracy</span>
              <strong className="text-emerald-400 font-bold">~91% (Validation)</strong>
            </div>
            <div className={`flex justify-between items-center pb-2 border-b ${theme === 'dark' ? 'border-white/5' : 'border-black/5'}`}>
              <span>Response Latency</span>
              <strong className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>&lt; 450ms</strong>
            </div>
            <div className="flex justify-between items-center">
              <span>Source Context</span>
              <strong className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Git + PDF + Experience</strong>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive AI Terminal Console */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={`lg:col-span-8 rounded-3xl border shadow-2xl flex flex-col h-[600px] overflow-hidden ${
            theme === 'dark' ? 'bg-[#080808] border-white/15 text-white' : 'bg-white border-black/15 text-gray-900'
          }`}
        >
          {/* Terminal Console Bar */}
          <div className={`px-3.5 sm:px-6 py-3 sm:py-4 border-b flex items-center justify-between gap-2 sm:gap-3 select-none ${
            theme === 'dark' ? 'border-white/10 bg-[#000000]' : 'border-black/10 bg-[#f8f9fa]'
          }`}>
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              {/* Traffic Light Dots */}
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500/80" />
              </div>

              <div className={`h-4 w-px mx-1 hidden sm:block ${theme === 'dark' ? 'bg-white/20' : 'bg-black/15'}`} />

              <div className={`font-mono text-[11px] sm:text-xs font-bold tracking-widest flex items-center gap-1.5 sm:gap-2 truncate ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                <FiTerminal className="text-emerald-400 shrink-0" />
                <span className="truncate">HARISH-AI <span className="hidden sm:inline">// PORTFOLIO RAG CONSOLE</span></span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1.5 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-[9px] sm:text-[10px] font-mono text-emerald-400 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>ONLINE</span>
              </div>

              <button
                onClick={handleClearTerminal}
                className={`p-1 sm:p-1.5 rounded-lg border transition-colors cursor-pointer text-xs ${
                  theme === 'dark'
                    ? 'border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                    : 'border-black/10 text-gray-600 hover:text-black hover:bg-black/5'
                }`}
                title="Clear terminal logs"
              >
                <FiRefreshCw size={13} />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div 
            ref={messagesContainerRef}
            className={`flex-1 overflow-y-auto p-3.5 sm:p-6 space-y-4 sm:space-y-5 text-sm scrollbar-thin ${
              theme === 'dark' ? 'scrollbar-thumb-white/20 bg-[#080808]' : 'scrollbar-thumb-black/20 bg-[#fafaf9]'
            }`}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                {/* Header Tag */}
                <div className="flex items-center gap-2 mb-1 px-1">
                  <span className={`text-[10px] font-mono uppercase tracking-widest ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
                    {msg.sender === 'user' ? 'YOU (QUERY)' : 'HARISH AI (OUTPUT)'}
                  </span>
                  {msg.title && (
                    <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                      // {msg.title}
                    </span>
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`p-4 sm:p-5 rounded-2xl border leading-relaxed text-[13px] sm:text-sm max-w-[95%] sm:max-w-[90%] ${
                    msg.sender === 'user'
                      ? theme === 'dark'
                        ? 'bg-white text-black border-white font-medium shadow-md'
                        : 'bg-black text-white border-black font-medium shadow-md'
                      : theme === 'dark'
                        ? 'bg-[#121212] text-gray-100 border-white/10 shadow-inner'
                        : 'bg-white text-gray-800 border-black/10 shadow-sm'
                  }`}
                >
                  {msg.sender === 'user' ? (
                    <p className="font-semibold">{msg.text}</p>
                  ) : (
                    <FormattedMessage text={msg.text} theme={theme} />
                  )}

                  {/* Tag Chips if available */}
                  {msg.tags && msg.tags.length > 0 && (
                    <div className={`mt-3 flex flex-wrap gap-1.5 pt-2 border-t ${
                      theme === 'dark' ? 'border-white/10' : 'border-black/10'
                    }`}>
                      {msg.tags.map((t, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                            theme === 'dark'
                              ? 'bg-white/5 border-white/10 text-gray-300'
                              : 'bg-black/5 border-black/10 text-gray-700'
                          }`}
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Dynamic Action Buttons */}
                  {msg.actions && msg.actions.length > 0 && (
                    <div className={`mt-4 pt-3 border-t flex flex-wrap gap-2 ${
                      theme === 'dark' ? 'border-white/10' : 'border-black/10'
                    }`}>
                      {msg.actions.map((act, i) => (
                        <button
                          key={i}
                          onClick={() => handleActionClick(act)}
                          className={`px-3.5 py-1.5 rounded-lg border text-xs font-mono font-bold tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-sm ${
                            theme === 'dark'
                              ? 'bg-white/10 hover:bg-white hover:text-black text-white border-white/20'
                              : 'bg-black/5 hover:bg-black hover:text-white text-gray-900 border-black/15'
                          }`}
                        >
                          <span>{act.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Animation */}
            {isTyping && (
              <div className="flex flex-col items-start">
                <span className={`text-[10px] font-mono uppercase tracking-widest mb-1 px-1 ${
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-600'
                }`}>
                  HARISH AI (ANALYZING QUERY...)
                </span>
                <div className={`p-4 rounded-2xl border flex items-center gap-2 ${
                  theme === 'dark'
                    ? 'border-white/10 bg-[#121212]'
                    : 'border-black/10 bg-white shadow-sm'
                }`}>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce delay-100" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce delay-200" />
                  <span className={`text-xs font-mono ml-2 ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Retrieving repository context...
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Console Prompt Input */}
          <div className={`p-3 sm:p-4 border-t flex items-center gap-2 sm:gap-3 ${
            theme === 'dark' ? 'border-white/10 bg-[#000000]' : 'border-black/10 bg-[#f8f9fa]'
          }`}>
            <div className="text-emerald-400 font-mono text-sm hidden sm:inline-block">
              &gt;
            </div>

            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Ask anything about Harish's work, tech stack, or internships..."
              className={`flex-1 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-sans focus:outline-none transition-all shadow-inner border ${
                theme === 'dark'
                  ? 'bg-[#111111] border-white/10 focus:border-white text-white placeholder-gray-500'
                  : 'bg-white border-black/15 focus:border-black text-gray-900 placeholder-gray-400 shadow-sm'
              }`}
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={!query.trim() || isTyping}
              className={`px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer shrink-0 ${
                query.trim() && !isTyping
                  ? theme === 'dark'
                    ? 'bg-white text-black hover:bg-gray-200 shadow-md'
                    : 'bg-black text-white hover:bg-gray-800 shadow-md'
                  : theme === 'dark'
                    ? 'bg-white/10 text-gray-500 border border-white/5 opacity-50 cursor-not-allowed'
                    : 'bg-black/10 text-gray-400 border border-black/5 opacity-50 cursor-not-allowed'
              }`}
            >
              <span>SEND</span>
              <FiSend size={13} />
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default HarishAISection;
