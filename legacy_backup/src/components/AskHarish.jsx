import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiSend, FiX, FiRefreshCw, FiExternalLink, FiArrowRight, 
  FiFileText, FiFolder, FiCpu, FiMail, FiCheck, FiCornerDownLeft,
  FiGithub, FiUser, FiZap, FiMaximize2, FiMinimize2
} from 'react-icons/fi';
import { HARISH_KNOWLEDGE, PRESET_QUESTIONS, queryHarishAI } from '../utils/aiKnowledge';
import FormattedMessage from './FormattedMessage';
import { playClick, playPop, playSuccess, playHoverTick } from '../utils/audio';

export const AskHarish = ({ theme = 'dark', onOpenResume }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'initial',
      sender: 'ai',
      title: 'Harish AI Assistant Online',
      text: "Hi! I'm Harish's portfolio AI assistant. Ask me about his **projects**, **skills**, **internships at Ramco Cements**, **resume**, or **work**.",
      actions: [
        { label: "WHAT HAS HE BUILT? →", type: "scroll", target: "projects" },
        { label: "CHECK SKILLS →", type: "scroll", target: "skills-matrix" },
        { label: "OPEN RESUME →", type: "modal", target: "resume" }
      ]
    }
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen, messages, isTyping]);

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
    }, 450);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    playPop();
    setMessages([
      {
        id: 'initial',
        sender: 'ai',
        title: 'Harish AI Ready',
        text: "Hi! I'm Harish's portfolio AI assistant. Ask me about his **projects**, **skills**, **internships at Ramco Cements**, **resume**, or **work**.",
        actions: [
          { label: "WHAT HAS HE BUILT? →", type: "scroll", target: "projects" },
          { label: "CHECK SKILLS →", type: "scroll", target: "skills-matrix" },
          { label: "OPEN RESUME →", type: "modal", target: "resume" }
        ]
      }
    ]);
  };

  return (
    <>
      {/* Floating Bottom-Right Trigger Button: Ultra-Visible & Glowing */}
      <motion.button
        id="ask-harish-trigger"
        onClick={() => {
          setIsOpen(!isOpen);
          playPop();
        }}
        initial={{ scale: 0, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.3 }}
        whileHover={{ scale: 1.06, y: -3 }}
        whileTap={{ scale: 0.94 }}
        className={`fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 sm:px-5 py-3.5 rounded-full border shadow-2xl transition-all cursor-pointer select-none font-mono ${
          isOpen
            ? 'bg-white text-black border-white ring-4 ring-white/30 shadow-[0_0_30px_rgba(255,255,255,0.4)]'
            : 'bg-[#000000] text-white border-white/30 hover:border-white ring-2 ring-white/10 hover:ring-white/30 shadow-[0_0_35px_rgba(255,255,255,0.18)]'
        }`}
        title="Open Ask Harish AI Assistant"
        aria-label="Ask Harish AI Assistant"
      >
        {/* Animated High-Tech Icon */}
        <div className={`p-1.5 rounded-full flex items-center justify-center ${isOpen ? 'bg-black text-white' : 'bg-white/15 text-emerald-400'}`}>
          <FiCpu className="w-4 h-4 animate-pulse" />
        </div>

        <div className="flex flex-col items-start leading-none">
          <span className="text-[11px] font-bold tracking-widest uppercase">
            {isOpen ? 'CLOSE AI' : 'ASK HARISH'}
          </span>
          {!isOpen && (
            <span className="text-[9px] text-emerald-400 font-semibold tracking-wider mt-0.5">
              ● AI ONLINE
            </span>
          )}
        </div>

        <span className="text-xs opacity-70 font-sans ml-0.5">↗</span>
      </motion.button>

      {/* Main Chat Drawer Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            className={`fixed z-50 rounded-3xl border shadow-2xl flex flex-col overflow-hidden font-sans backdrop-blur-2xl ${
              isExpanded
                ? 'bottom-4 right-4 left-4 top-16 sm:left-auto sm:top-20 sm:w-[560px] sm:h-[780px] max-h-[88vh]'
                : 'bottom-20 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[420px] h-[600px] max-h-[82vh]'
            }`}
            style={{
              backgroundColor: '#0A0A0A',
              borderColor: '#2A2A2A',
              color: '#FFFFFF'
            }}
          >
            {/* Header: Pure Dark Glass Brutalist */}
            <div
              className="px-5 py-3.5 border-b flex items-center justify-between select-none"
              style={{
                backgroundColor: '#000000',
                borderColor: '#222222'
              }}
            >
              <div className="flex items-center gap-2.5">
                {/* AI Online Status Dot */}
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                  </span>
                  <span className="text-[10px] font-mono tracking-wider font-bold text-emerald-400">
                    AI ONLINE
                  </span>
                </div>

                <div className="font-mono text-xs font-bold tracking-widest uppercase text-white">
                  HARISH AI
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex items-center gap-1 text-gray-400">
                <button
                  onClick={handleResetChat}
                  className="p-2 rounded-lg hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Clear conversation"
                >
                  <FiRefreshCw size={13} />
                </button>

                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-2 rounded-lg hover:text-white hover:bg-white/10 transition-colors hidden sm:inline-flex cursor-pointer"
                  title={isExpanded ? 'Collapse size' : 'Expand size'}
                >
                  {isExpanded ? <FiMinimize2 size={13} /> : <FiMaximize2 size={13} />}
                </button>

                <button
                  onClick={() => {
                    setIsOpen(false);
                    playClick();
                  }}
                  className="p-2 rounded-lg hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Close (ESC)"
                >
                  <FiX size={16} />
                </button>
              </div>
            </div>

            {/* Conversation Feed */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-sm scrollbar-thin scrollbar-thumb-white/15 bg-[#0A0A0A]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  {/* Sender Tag */}
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-1 px-1">
                    {msg.sender === 'user' ? 'YOU' : 'HARISH AI'}
                  </span>

                  {/* Message Bubble */}
                  <div
                    className={`p-4 rounded-2xl border leading-relaxed text-[13px] max-w-[94%] ${
                      msg.sender === 'user'
                        ? 'bg-white text-black border-white font-medium shadow-md'
                        : 'bg-[#121212] text-white border-[#222222] shadow-inner'
                    }`}
                  >
                    {msg.sender === 'user' ? (
                      <p className="font-semibold">{msg.text}</p>
                    ) : (
                      <FormattedMessage text={msg.text} />
                    )}

                    {/* Interactive Action Buttons */}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="mt-3.5 pt-3 border-t border-white/10 flex flex-wrap gap-2">
                        {msg.actions.map((act, i) => (
                          <button
                            key={i}
                            onClick={() => handleActionClick(act)}
                            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white hover:text-black text-white border border-white/20 text-xs font-mono font-bold tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                          >
                            <span>{act.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex flex-col items-start">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 mb-1 px-1">
                    HARISH AI
                  </span>
                  <div className="p-3.5 rounded-2xl border border-white/10 bg-[#121212] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce delay-100" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce delay-200" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Starter Query Pills (with hidden scrollbars) */}
            <div className="px-4 py-2.5 border-t border-white/10 bg-[#000000] overflow-x-auto no-scrollbar flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase font-bold text-gray-500 shrink-0">
                ASK:
              </span>
              {PRESET_QUESTIONS.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(sug.label)}
                  onMouseEnter={() => playHoverTick()}
                  className="px-3 py-1 rounded-full border border-white/15 hover:border-white hover:bg-white hover:text-black text-gray-300 text-xs font-mono whitespace-nowrap transition-all cursor-pointer shrink-0 bg-white/5 shadow-sm"
                >
                  {sug.short}
                </button>
              ))}
            </div>

            {/* Input Box: Pure Black & White Aesthetic */}
            <div
              className="p-3.5 border-t flex items-center gap-2.5"
              style={{
                backgroundColor: '#000000',
                borderColor: '#222222'
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything about Harish's work or experience..."
                className="flex-1 bg-[#121212] border border-white/15 focus:border-white text-white px-4 py-2.5 rounded-xl text-xs font-sans placeholder-gray-500 focus:outline-none transition-all shadow-inner"
              />

              <button
                onClick={() => handleSendMessage()}
                disabled={!query.trim() || isTyping}
                className={`p-2.5 rounded-xl border transition-all flex items-center justify-center cursor-pointer ${
                  query.trim() && !isTyping
                    ? 'bg-white text-black border-white hover:bg-gray-200 shadow-md'
                    : 'bg-[#121212] text-gray-500 border-white/10 opacity-40 cursor-not-allowed'
                }`}
                title="Send query (Enter)"
                aria-label="Send message"
              >
                <FiSend size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AskHarish;
