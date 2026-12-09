import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiDownload, FiCheck, FiCopy, FiExternalLink, FiX, FiMail, FiPhone } from 'react-icons/fi';
import { playClick, playPop, playSuccess } from '../utils/audio';

export const ResumeModal = ({ isOpen, onClose, theme }) => {
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    playSuccess();
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={`relative w-full max-w-5xl h-[90vh] rounded-3xl border shadow-2xl overflow-hidden flex flex-col ${
              theme === 'dark' ? 'bg-[#0c0f14] border-white/15 text-white' : 'bg-white border-black/15 text-[#1a1f2c]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`px-4 sm:px-6 py-3 sm:py-4 border-b flex flex-wrap items-center justify-between gap-3 ${
              theme === 'dark' ? 'border-white/10 bg-[#07090c]' : 'border-black/10 bg-gray-50'
            }`}>
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="w-2.5 h-2.5 rounded-full bg-[#10b981] shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-base sm:text-lg leading-tight truncate">Harish S. — Resume</h3>
                  <span className="text-[10px] sm:text-[11px] text-gray-400 truncate block">AI Engineer</span>
                </div>
              </div>

              {/* Quick Contact & Action Buttons */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => copyToClipboard('harish9123456@gmail.com', 'email')}
                  className="hidden sm:flex px-3 py-1.5 rounded-lg text-xs font-semibold items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
                  title="Copy Email"
                >
                  {copiedField === 'email' ? <FiCheck className="text-white" /> : <FiMail />}
                  <span>{copiedField === 'email' ? 'Copied!' : 'Email'}</span>
                </button>

                <a
                  href="/Harish_Resume_AI_Engineer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:hidden p-2 rounded-lg text-xs bg-white/10 text-white border border-white/15"
                  title="Open PDF in new tab"
                >
                  <FiExternalLink size={14} />
                </a>

                <a
                  href="/Harish_Resume_AI_Engineer.pdf"
                  download="Harish_Resume_AI_Engineer.pdf"
                  onClick={() => playClick()}
                  className="px-3 sm:px-4 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 bg-white hover:bg-gray-200 text-black transition-all shadow-md cursor-pointer"
                >
                  <FiDownload size={13} />
                  <span>PDF</span>
                </a>

                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white p-1.5 sm:p-2 rounded-full hover:bg-white/10 transition-all ml-1 cursor-pointer"
                  title="Close (ESC)"
                >
                  <FiX size={18} />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewport */}
            <div className="flex-1 w-full h-full bg-[#1e293b]/20 p-2 sm:p-4 overflow-hidden relative">
              <iframe
                src="/Harish_Resume_AI_Engineer.pdf#toolbar=0&navpanes=0&scrollbar=0"
                title="Harish S Resume"
                className="w-full h-full rounded-xl border border-white/10 shadow-inner bg-white"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
