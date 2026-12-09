import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSearch, FiMoon, FiSun, FiVolume2, FiVolumeX,
  FiFileText, FiGithub, FiLinkedin, FiMail, FiPhone, FiTerminal,
  FiCornerDownLeft, FiCpu, FiFolder, FiAward, FiX
} from 'react-icons/fi';
import { playClick, playPop, playSwitch, playSuccess } from '../utils/audio';

export const CommandPalette = ({
  isOpen,
  onClose,
  theme,
  toggleTheme,
  soundEnabled,
  toggleSound,
  onOpenResume,
  onOpenSandbox
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [cliOutput, setCliOutput] = useState([]);
  const [isCliMode, setIsCliMode] = useState(false);
  const inputRef = useRef(null);

  const actions = [
    {
      id: 'resume',
      title: 'View Resume (PDF)',
      subtitle: 'Open full interactive resume preview',
      icon: <FiFileText className="text-gray-300" />,
      category: 'Quick Actions',
      perform: () => {
        onClose();
        if (onOpenResume) onOpenResume();
        playPop();
      }
    },
    {
      id: 'ask_harish',
      title: 'Ask Harish (AI Assistant)',
      subtitle: 'Ask questions about projects, experience, skills, and resume',
      icon: <FiCpu className="text-gray-300" />,
      category: 'Quick Actions',
      perform: () => {
        onClose();
        document.getElementById('harish-ai')?.scrollIntoView({ behavior: 'smooth' });
        playPop();
      }
    },
    {
      id: 'projects',
      title: 'Navigate to Selected Works',
      subtitle: 'Deep dive into cloud & AI architecture showcases',
      icon: <FiFolder className="text-gray-300" />,
      category: 'Navigation',
      perform: () => {
        onClose();
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        playClick();
      }
    },
    {
      id: 'skills',
      title: 'Navigate to Tech Radar & Skill Matrix',
      subtitle: 'View categorized proficiencies in Cloud, AI, and Web3',
      icon: <FiCpu className="text-gray-300" />,
      category: 'Navigation',
      perform: () => {
        onClose();
        document.getElementById('skills-matrix')?.scrollIntoView({ behavior: 'smooth' });
        playClick();
      }
    },
    {
      id: 'experience',
      title: 'Navigate to Professional Experience',
      subtitle: 'Internships at Ramco Cements, Elewayte & InternPe',
      icon: <FiFolder className="text-gray-300" />,
      category: 'Navigation',
      perform: () => {
        onClose();
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        playClick();
      }
    },
    {
      id: 'about',
      title: 'Navigate to About Harish',
      subtitle: 'Background, education, and career vision',
      icon: <FiFileText className="text-gray-300" />,
      category: 'Navigation',
      perform: () => {
        onClose();
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        playClick();
      }
    },
    {
      id: 'certifications',
      title: 'Navigate to Certifications',
      subtitle: 'Cloud, AI, and developer credentials',
      icon: <FiAward className="text-gray-300" />,
      category: 'Navigation',
      perform: () => {
        onClose();
        document.getElementById('certificate')?.scrollIntoView({ behavior: 'smooth' });
        playClick();
      }
    },
    {
      id: 'theme',
      title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      subtitle: 'Toggle color scheme',
      icon: theme === 'dark' ? <FiSun className="text-gray-300" /> : <FiMoon className="text-gray-300" />,
      category: 'Preferences',
      perform: () => {
        toggleTheme();
        playSwitch();
      }
    },
    {
      id: 'sound',
      title: `${soundEnabled ? 'Mute' : 'Enable'} Sound SFX`,
      subtitle: 'Tactile Web Audio API micro-sounds',
      icon: soundEnabled ? <FiVolumeX className="text-gray-300" /> : <FiVolume2 className="text-gray-300" />,
      category: 'Preferences',
      perform: () => {
        toggleSound();
      }
    },
    {
      id: 'phone',
      title: 'Call / Copy Phone (+91 8015206937)',
      subtitle: '+91 8015206937',
      icon: <FiPhone className="text-gray-300" />,
      category: 'Connect',
      perform: () => {
        navigator.clipboard.writeText('+91 8015206937');
        playSuccess();
        alert('Copied "+91 8015206937" to clipboard!');
        onClose();
      }
    },
    {
      id: 'email',
      title: 'Copy Email Address',
      subtitle: 'harish9123456@gmail.com',
      icon: <FiMail className="text-gray-300" />,
      category: 'Connect',
      perform: () => {
        navigator.clipboard.writeText('harish9123456@gmail.com');
        playSuccess();
        alert('Copied "harish9123456@gmail.com" to clipboard!');
        onClose();
      }
    },
    {
      id: 'github',
      title: 'Open GitHub Profile',
      subtitle: 'github.com/Harish-385',
      icon: <FiGithub className="text-gray-300" />,
      category: 'Connect',
      perform: () => {
        window.open('https://github.com/Harish-385', '_blank');
        playClick();
        onClose();
      }
    },
    {
      id: 'linkedin',
      title: 'Open LinkedIn Profile',
      subtitle: 'linkedin.com/in/harish385',
      icon: <FiLinkedin className="text-gray-300" />,
      category: 'Connect',
      perform: () => {
        window.open('https://www.linkedin.com/in/harish385', '_blank');
        playClick();
        onClose();
      }
    }
  ];

  const filteredActions = actions.filter(action =>
    action.title.toLowerCase().includes(query.toLowerCase()) ||
    action.subtitle.toLowerCase().includes(query.toLowerCase()) ||
    action.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
      setQuery('');
      setCliOutput([]);
      setIsCliMode(false);
    }
  }, [isOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % (filteredActions.length || 1));
      playClick();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredActions.length) % (filteredActions.length || 1));
      playClick();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (query.startsWith('>') || isCliMode) {
        handleCliCommand(query.replace(/^>/, '').trim());
      } else if (filteredActions[selectedIndex]) {
        filteredActions[selectedIndex].perform();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const handleCliCommand = (cmd) => {
    const cleanCmd = cmd.toLowerCase().trim();
    let response = '';

    switch (cleanCmd) {
      case 'help':
        response = 'Available CLI commands:\n• whoami - About Harish\n• skills - List core technologies\n• projects - List major engineering apps\n• resume - Trigger resume viewer\n• clear - Clear output\n• exit - Close command palette';
        break;
      case 'whoami':
        response = 'Harish S. |AI Engineer\nSpecializing in scalable backend architectures, RAG pipelines, and intelligent cloud systems.';
        break;
      case 'skills':
        response = 'Backend: Python, Django REST, PostgreSQL, Redis, Flask\nAI/ML: Groq Llama 3.3, XGBoost, Scikit-Learn, LangChain\nCloud/DevOps: AWS, Docker, Git, Linux';
        break;
      case 'projects':
        response = '1. Learn2Lead AI - AI Career Readiness & ATS Platform\n2. Certora - Blockchain Certificate Management on Sepolia\n3. RIT Academic ERP - Institutional Automation Portal\n4. Mill Residue Prediction - Industrial Sensor ML Pipeline';
        break;
      case 'ai':
      case 'ask':
        onClose();
        document.getElementById('harish-ai')?.scrollIntoView({ behavior: 'smooth' });
        return;
      case 'resume':
        if (onOpenResume) onOpenResume();
        onClose();
        return;
      case 'clear':
        setCliOutput([]);
        setQuery('');
        return;
      case 'exit':
        onClose();
        return;
      default:
        response = `Command not recognized: "${cmd}". Type "help" for available commands.`;
    }

    setCliOutput(prev => [...prev, { cmd, response }]);
    setQuery('');
    setIsCliMode(true);
    playSuccess();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-start justify-center pt-10 sm:pt-20 px-3 sm:px-4 bg-black/85 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: -20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: -20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            className={`w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden ${theme === 'dark'
                ? 'bg-[#0e1217] border-white/15 text-white shadow-[0_25px_60px_rgba(0,0,0,0.8)]'
                : 'bg-white border-black/15 text-[#1a1f2c] shadow-[0_25px_60px_rgba(0,0,0,0.15)]'
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Bar */}
            <div className={`flex items-center px-4 py-4 border-b ${theme === 'dark' ? 'border-white/10 bg-white/[0.02]' : 'border-black/10 bg-black/[0.01]'}`}>
              <FiSearch className="text-gray-400 mr-3 text-lg" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command, search projects, or type '>help' for CLI..."
                className="w-full bg-transparent text-sm focus:outline-none placeholder:text-gray-500 font-sans"
              />
              <div className="flex items-center gap-2">
                <span className="text-[10px] px-2 py-0.5 rounded border border-gray-600/40 text-gray-400 font-mono">ESC</span>
                <button onClick={onClose} className="text-gray-400 hover:text-white p-1 cursor-pointer">
                  <FiX size={16} />
                </button>
              </div>
            </div>

            {/* CLI Output Area if active */}
            {cliOutput.length > 0 && (
              <div className="p-4 bg-black/60 font-mono text-xs text-white border-b border-white/10 max-h-48 overflow-y-auto space-y-3">
                {cliOutput.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="text-white/60">guest@portfolio:~$ {item.cmd}</div>
                    <div className="whitespace-pre-line text-gray-200">{item.response}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Actions List */}
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {filteredActions.length === 0 ? (
                <div className="py-12 text-center text-sm text-gray-500">
                  <p>No actions found for "{query}"</p>
                  <p className="text-xs mt-1 text-gray-600">Tip: Type <span className="text-white font-mono">&gt;help</span> to run terminal commands.</p>
                </div>
              ) : (
                filteredActions.map((action, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <motion.div
                      key={action.id}
                      onClick={() => action.perform()}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex items-center justify-between px-3.5 py-3 rounded-xl cursor-pointer transition-all ${isSelected
                          ? theme === 'dark' ? 'bg-white/10 text-white border-l-2 border-white' : 'bg-black/5 text-black border-l-2 border-black'
                          : 'text-gray-400 hover:text-white'
                        }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-white/10' : theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
                          {action.icon}
                        </div>
                        <div>
                          <div className={`text-sm font-semibold ${isSelected ? (theme === 'dark' ? 'text-white' : 'text-black') : 'text-gray-300'}`}>
                            {action.title}
                          </div>
                          <div className="text-[11px] text-gray-500">{action.subtitle}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">{action.category}</span>
                        {isSelected && <FiCornerDownLeft className="text-white text-xs" />}
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className={`px-4 py-2.5 border-t text-[11px] flex justify-between items-center text-gray-500 ${theme === 'dark' ? 'border-white/10 bg-black/30' : 'border-black/10 bg-gray-50'}`}>
              <div className="flex items-center gap-3">
                <span>Navigate <span className="font-mono text-gray-400">↑↓</span></span>
                <span>Select <span className="font-mono text-gray-400">↵</span></span>
                <span>CLI Mode <span className="font-mono text-white">&gt;command</span></span>
              </div>
              <span className="font-mono text-[10px]">Harish S. Portfolio v2.0</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
