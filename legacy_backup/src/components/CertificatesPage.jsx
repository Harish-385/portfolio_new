import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaArrowLeft, 
  FaAward, 
  FaSearch, 
  FaExternalLinkAlt, 
  FaFilePdf, 
  FaTimes, 
  FaChevronLeft, 
  FaChevronRight, 
  FaCheckCircle, 
  FaEye, 
  FaDownload,
  FaShieldAlt,
  FaThLarge,
  FaList,
  FaCopy,
  FaCheck,
  FaStar,
  FaFilm,
  FaExpand,
  FaSearchPlus
} from 'react-icons/fa';
import { SiGooglecloud } from 'react-icons/si';
import { certificatesList } from '../data/certificatesData';
import { TiltCard } from './TiltCard';
import ReelGallery from './ReelGallery';
import { playClick, playHoverTick, playPop, playSuccess } from '../utils/audio';

const domainCategories = [
  { id: 'all', label: 'All Credentials' },
  { id: 'genai', label: 'Generative AI & LLMs' },
  { id: 'ai', label: 'Machine Learning & AI' },
  { id: 'datascience', label: 'Data Science' },
  { id: 'analytics', label: 'Analytics & BI' },
  { id: 'python', label: 'Python & Engineering' },
  { id: 'merit', label: 'National Honors' },
];

const stats = [
  { value: "13", label: "Verified Credentials", icon: <FaAward className="text-emerald-500" size={18} /> },
  { value: "5", label: "Core Tech Domains", icon: <FaShieldAlt className="text-blue-500" size={18} /> },
  { value: "100%", label: "Direct PDF / ID Proof", icon: <FaCheckCircle className="text-cyan-500" size={18} /> },
  { value: "99.71%", label: "National Merit Percentile", icon: <FaStar className="text-amber-500" size={18} /> },
];

// Interactive Spotlight Certificate Card with 3D Tilt & Specular Shine
const InteractiveCertificateCard = ({ cert, isDark, onSelect, onCopy, copiedId }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 25, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="h-full"
    >
      <TiltCard
        maxTilt={8}
        className="h-full"
        onClick={() => {
          playClick();
          onSelect(cert);
        }}
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => {
            setIsHovered(true);
            playHoverTick();
          }}
          onMouseLeave={() => setIsHovered(false)}
          className={`relative h-full rounded-2xl overflow-hidden border flex flex-col justify-between transition-all duration-300 cursor-pointer group shadow-sm ${
            isDark 
              ? 'bg-[#0e1017] border-white/10 hover:border-blue-500/50 hover:shadow-[0_10px_35px_rgba(59,130,246,0.15)]' 
              : 'bg-white border-black/10 hover:border-blue-500/50 hover:shadow-[0_12px_35px_rgba(0,0,0,0.08)]'
          }`}
        >
          {/* Dynamic Spotlight Radial Glow */}
          <div
            className={`absolute -inset-0.5 pointer-events-none transition-opacity duration-300 z-10 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background: `radial-gradient(circle 180px at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.18), transparent 80%)`
            }}
          />

          {/* Certificate Image Frame with Hover Sheen */}
          <div className="relative aspect-[16/11] bg-black/5 overflow-hidden border-b border-current/10">
            <img 
              src={cert.imageUrl} 
              alt={cert.title} 
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />

            {/* Specular Light Sweep Animation on Hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

            {/* Top Badges */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-black/80 text-white backdrop-blur-md border border-white/10 shadow-md">
                {cert.platform}
              </span>
              <span className="text-[10px] font-black px-2.5 py-0.5 rounded-lg bg-blue-600 text-white shadow-md">
                {cert.year}
              </span>
            </div>

            {/* Quick Inspect Button Pill on Hover */}
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
              <motion.span 
                initial={false}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-xl bg-white text-black text-xs font-bold shadow-2xl flex items-center gap-2"
              >
                <FaEye size={13} className="text-blue-600" />
                Inspect Credential
              </motion.span>
            </div>
          </div>

          {/* Certificate Content Body */}
          <div className="p-5 flex-1 flex flex-col justify-between relative z-20">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold text-blue-500 uppercase tracking-wider truncate">
                  {cert.domain}
                </span>

                {cert.code && (
                  <button
                    onClick={(e) => onCopy(cert.code, e)}
                    title="Click to copy credential code"
                    className={`inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-0.5 rounded-md border transition-all ${
                      copiedId === cert.code
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                        : isDark ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10' : 'bg-black/5 border-black/10 text-gray-700 hover:bg-black/10'
                    }`}
                  >
                    <span className="truncate max-w-[105px] font-semibold">{cert.code}</span>
                    {copiedId === cert.code ? <FaCheck size={9} className="text-emerald-500" /> : <FaCopy size={9} />}
                  </button>
                )}
              </div>

              <h3 className="font-bold text-sm md:text-base leading-snug mb-2 group-hover:text-blue-500 transition-colors">
                {cert.title}
              </h3>

              <p className="text-xs opacity-70 line-clamp-2 mb-4 leading-relaxed">
                {cert.description}
              </p>
            </div>

            {/* Skills & Action Footer */}
            <div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {cert.skills.slice(0, 3).map((skill, idx) => (
                  <span 
                    key={idx} 
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                      isDark ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-black/5 border-black/10 text-gray-700'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
                {cert.skills.length > 3 && (
                  <span className="text-[10px] opacity-60 font-semibold px-1 py-0.5">
                    +{cert.skills.length - 3}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between pt-3.5 border-t border-current/10 text-xs font-bold">
                <span className="text-blue-500 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                  <FaEye size={12} /> Inspect
                </span>

                <a
                  href={cert.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => {
                    e.stopPropagation();
                    playClick();
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-all hover:scale-105 ${
                    isDark 
                      ? 'border-white/15 hover:bg-white/10 text-white' 
                      : 'border-black/15 hover:bg-black/5 text-black'
                  }`}
                >
                  <FaFilePdf size={12} className="text-red-500" />
                  <span>Verify PDF</span>
                  <FaExternalLinkAlt size={9} className="opacity-60" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

const CertificatesPage = ({ theme, onBack }) => {
  const isDark = theme === 'dark';
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewLayout, setViewLayout] = useState('grid'); // 'grid' | 'table' | 'reel'
  const [copiedId, setCopiedId] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const handleCopy = (code, e) => {
    e.stopPropagation();
    if (!code) return;
    navigator.clipboard.writeText(code);
    setCopiedId(code);
    playSuccess();
    setTimeout(() => setCopiedId(null), 2200);
  };

  // Filter certificates
  const filteredCerts = useMemo(() => {
    return certificatesList.filter((cert) => {
      const matchesCategory = activeCategory === 'all' || cert.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || 
        cert.title.toLowerCase().includes(query) ||
        cert.platform.toLowerCase().includes(query) ||
        cert.issuer.toLowerCase().includes(query) ||
        cert.domain.toLowerCase().includes(query) ||
        cert.skills.some(s => s.toLowerCase().includes(query)) ||
        (cert.code && cert.code.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const currentIndex = selectedCert 
    ? certificatesList.findIndex(c => c.id === selectedCert.id)
    : -1;

  const handleNext = () => {
    if (currentIndex >= 0 && currentIndex < certificatesList.length - 1) {
      playClick();
      setIsZoomed(false);
      setSelectedCert(certificatesList[currentIndex + 1]);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      playClick();
      setIsZoomed(false);
      setSelectedCert(certificatesList[currentIndex - 1]);
    }
  };

  const latestCert = certificatesList.find(c => c.id === 'genai-google-cloud');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className={`min-h-screen pt-24 pb-32 relative overflow-hidden ${
        isDark ? 'bg-[#070709] text-white' : 'bg-[#f7f7f5] text-[#161616]'
      }`}
    >
      {/* Ambient Animated Atmosphere Gradients */}
      <div className="absolute top-20 left-1/4 w-[450px] h-[450px] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Top Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-current/10">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04, x: -3 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                playClick();
                if (onBack) onBack();
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
                isDark 
                  ? 'bg-white/10 hover:bg-white/20 text-white' 
                  : 'bg-black/5 hover:bg-black/10 text-black border border-black/10'
              }`}
            >
              <FaArrowLeft size={11} />
              <span>Back to Portfolio</span>
            </motion.button>
            <span className="text-xs opacity-30">/</span>
            <span className="text-xs font-semibold opacity-70">Candidate Credentials Dossier</span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              13 Verified Credentials
            </span>
            <span className="opacity-50 hidden sm:inline">•</span>
            <span className="opacity-70 hidden sm:inline">Google Cloud • Cisco • Deloitte • Infosys</span>
          </div>
        </div>

        {/* Header with KPI Metrics */}
        <div className="mb-10 text-left">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[11px] font-bold tracking-widest uppercase mb-3 bg-blue-500/10 text-blue-500 border border-blue-500/20"
          >
            <FaShieldAlt size={12} />
            Verified Academic & Industry Accreditations
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black tracking-tight mb-3"
          >
            Certifications & Verified Qualifications
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-sm md:text-base opacity-75 max-w-3xl leading-relaxed mb-6"
          >
            Authentic industry qualifications earned by <strong className="font-bold text-blue-400">Harish S</strong>. Each credential includes authentic issuing bodies, verification codes, assessment dates, and 1-click links to verifiable PDF documents.
          </motion.p>

          {/* Quick Metrics Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8"
          >
            {stats.map((st, i) => (
              <div 
                key={i}
                className={`p-4 rounded-xl border flex items-center gap-3.5 transition-all duration-300 hover:scale-[1.02] ${
                  isDark ? 'bg-white/5 border-white/10 hover:border-blue-500/30' : 'bg-white border-black/10 shadow-sm'
                }`}
              >
                <div className={`p-2.5 rounded-lg shrink-0 ${isDark ? 'bg-black/40 border-white/5' : 'bg-gray-100'} border`}>
                  {st.icon}
                </div>
                <div>
                  <div className="font-extrabold text-lg md:text-xl leading-none mb-1">{st.value}</div>
                  <div className="text-[11px] opacity-65 font-medium">{st.label}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* FEATURED SPOTLIGHT: Google Cloud Generative AI Studio (Animated Holographic Tilt) */}
        {latestCert && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mb-12"
          >
            <div className="relative group p-[2px] rounded-3xl overflow-hidden shadow-2xl">
              {/* Rotating Rainbow/Blue Ambient Border Glow */}
              <div className="absolute inset-[-200%] bg-[conic-gradient(from_0deg,transparent_60%,#4285F4_80%,#34A853_90%,#FBBC05_95%,#EA4335_100%)] animate-[spin_8s_linear_infinite] opacity-60 group-hover:opacity-100 transition-opacity" />

              {/* Main Spotlight Container */}
              <div className={`relative rounded-3xl p-6 sm:p-8 backdrop-blur-xl ${
                isDark ? 'bg-[#0b0c10]' : 'bg-white'
              }`}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Column: Interactive 3D Preview Image */}
                  <div className="lg:col-span-5 relative">
                    <TiltCard
                      maxTilt={10}
                      onClick={() => {
                        playClick();
                        setSelectedCert(latestCert);
                      }}
                      className="cursor-pointer"
                    >
                      <div className="relative rounded-2xl overflow-hidden border border-blue-500/30 shadow-xl group/thumb">
                        <img 
                          src={latestCert.imageUrl} 
                          alt={latestCert.title} 
                          className="w-full h-auto object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                        />
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <span className="px-4 py-2 rounded-xl bg-white text-black text-xs font-bold shadow-2xl flex items-center gap-2">
                            <FaExpand size={11} className="text-blue-600" />
                            Click to Inspect Fullscreen
                          </span>
                        </div>
                      </div>
                    </TiltCard>
                  </div>

                  {/* Right Column: Key Recruiter Info */}
                  <div className="lg:col-span-7 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-blue-600 text-white shadow-md shadow-blue-600/30">
                          <SiGooglecloud size={13} />
                          Latest Verified Certification
                        </span>
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Completed Oct 14, 2026
                        </span>
                        <span className="text-xs opacity-60">
                          Issuer: <strong className="font-semibold">Google Cloud & Simplilearn SkillUp</strong>
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
                        {latestCert.title}
                      </h2>

                      <p className="text-xs sm:text-sm opacity-80 mb-4 leading-relaxed">
                        Official Declaration of Completion validating technical capabilities in Google Cloud Generative AI Studio: Designing & tuning prompts, evaluating Gemini foundation models, and orchestrating generative workflows.
                      </p>

                      {/* Credential Code Bar */}
                      <div className="flex flex-wrap items-center gap-3 mb-5 text-xs">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 font-mono">
                          <span className="opacity-60 text-[11px]">Certificate Code:</span>
                          <strong className="select-all font-bold text-blue-500">{latestCert.code}</strong>
                          <button 
                            onClick={(e) => handleCopy(latestCert.code, e)}
                            className="opacity-70 hover:opacity-100 ml-1 p-0.5"
                            title="Copy code"
                          >
                            {copiedId === latestCert.code ? <FaCheck className="text-emerald-500" size={11} /> : <FaCopy size={11} />}
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {latestCert.skills.map((skill, idx) => (
                            <span 
                              key={idx}
                              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border ${
                                isDark ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-black/5 border-black/10 text-gray-700'
                              }`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Direct Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={latestCert.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => playClick()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 transition-all"
                      >
                        <FaFilePdf size={13} />
                        View Authentic PDF
                      </motion.a>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          playClick();
                          setSelectedCert(latestCert);
                        }}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
                          isDark ? 'border-white/20 hover:bg-white/10' : 'border-black/20 hover:bg-black/5'
                        }`}
                      >
                        <FaEye size={13} />
                        Full Screen Inspector
                      </motion.button>

                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={latestCert.imageUrl}
                        download="Harish_S_Google_Cloud_Generative_AI_Studio.png"
                        onClick={() => playClick()}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border opacity-75 hover:opacity-100 transition-all ${
                          isDark ? 'border-white/10' : 'border-black/10'
                        }`}
                      >
                        <FaDownload size={11} />
                        Download Image
                      </motion.a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* HR Control Bar: Animated Tabs, Search, and 3-Way Layout Switcher */}
        <div className={`p-3.5 sm:p-4 rounded-2xl border mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4 sticky top-16 md:top-20 z-30 backdrop-blur-xl ${
          isDark ? 'bg-[#0b0c10]/90 border-white/10 shadow-2xl' : 'bg-white/95 border-black/10 shadow-lg'
        }`}>
          {/* Animated Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar relative">
            {domainCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              const count = cat.id === 'all' 
                ? certificatesList.length 
                : certificatesList.filter(c => c.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    playPop();
                    setActiveCategory(cat.id);
                  }}
                  className={`relative inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors z-10 shrink-0 ${
                    isActive 
                      ? (isDark ? 'text-black' : 'text-white') 
                      : (isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black')
                  }`}
                >
                  {/* Floating Sliding Background Pill with layoutId */}
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className={`absolute inset-0 rounded-xl shadow-md ${
                        isDark ? 'bg-white' : 'bg-black'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span className={`relative z-10 text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isActive 
                      ? (isDark ? 'bg-black/20 text-black' : 'bg-white/20 text-white')
                      : (isDark ? 'bg-white/10 text-gray-400' : 'bg-black/10 text-gray-600')
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Tools: Instant Filter & View Switcher */}
          <div className="flex items-center gap-2.5 sm:gap-3 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64 min-w-0">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={12} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills, issuers, codes..."
                className={`w-full pl-9 pr-7 py-2 rounded-xl text-xs outline-none border transition-all ${
                  isDark 
                    ? 'bg-black/40 border-white/15 text-white placeholder-gray-500 focus:border-blue-500' 
                    : 'bg-gray-50 border-black/15 text-black placeholder-gray-400 focus:border-blue-600'
                }`}
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <FaTimes size={11} />
                </button>
              )}
            </div>

            {/* View Switcher: Cards | Table | 3D Reel */}
            <div className={`flex items-center p-1 rounded-xl border text-xs shrink-0 ${
              isDark ? 'bg-black/40 border-white/10' : 'bg-gray-100 border-black/10'
            }`}>
              <button
                onClick={() => { playClick(); setViewLayout('grid'); }}
                title="3D Tilt Cards"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-bold transition-all ${
                  viewLayout === 'grid' 
                    ? (isDark ? 'bg-white text-black shadow' : 'bg-white text-black shadow')
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <FaThLarge size={12} />
                <span className="hidden sm:inline">Cards</span>
              </button>
              <button
                onClick={() => { playClick(); setViewLayout('table'); }}
                title="HR Verification Table"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-bold transition-all ${
                  viewLayout === 'table' 
                    ? (isDark ? 'bg-white text-black shadow' : 'bg-white text-black shadow')
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <FaList size={12} />
                <span className="hidden sm:inline">Audit Table</span>
              </button>
              <button
                onClick={() => { playClick(); setViewLayout('reel'); }}
                title="Cinematic 3D Reel"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg font-bold transition-all ${
                  viewLayout === 'reel' 
                    ? (isDark ? 'bg-white text-black shadow' : 'bg-white text-black shadow')
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <FaFilm size={12} />
                <span className="hidden sm:inline">3D Reel</span>
              </button>
            </div>
          </div>
        </div>

        {/* Empty Search State */}
        {filteredCerts.length === 0 && (
          <div className="text-center py-20 border border-dashed rounded-3xl border-current/20">
            <FaSearch className="mx-auto mb-3 opacity-30 text-blue-500" size={32} />
            <h3 className="font-bold text-lg mb-1">No matching credentials found</h3>
            <p className="text-xs opacity-60 mb-5 max-w-sm mx-auto">
              No certifications matched your search. Try resetting your search query or selecting "All Credentials".
            </p>
            <button
              onClick={() => {
                playClick();
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 text-white shadow-lg shadow-blue-600/30"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* VIEW 1: Interactive 3D Tilt Cards with Spotlight & Specular Sheen */}
        {viewLayout === 'grid' && filteredCerts.length > 0 && (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredCerts.map((cert) => (
                <InteractiveCertificateCard
                  key={cert.id}
                  cert={cert}
                  isDark={isDark}
                  onSelect={setSelectedCert}
                  onCopy={handleCopy}
                  copiedId={copiedId}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* VIEW 2: HR Recruiter Verification Audit Table */}
        {viewLayout === 'table' && filteredCerts.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl border overflow-hidden shadow-xl ${
              isDark ? 'bg-[#0b0c10] border-white/10' : 'bg-white border-black/10'
            }`}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className={`border-b text-[11px] font-black uppercase tracking-wider ${
                  isDark ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-gray-50 border-black/10 text-gray-700'
                }`}>
                  <tr>
                    <th className="py-3.5 px-4">Credential Title</th>
                    <th className="py-3.5 px-4">Issuing Organization</th>
                    <th className="py-3.5 px-4">Domain</th>
                    <th className="py-3.5 px-4">Date / Year</th>
                    <th className="py-3.5 px-4">Credential Code</th>
                    <th className="py-3.5 px-4">Verified Competencies</th>
                    <th className="py-3.5 px-4 text-right">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-current/10">
                  {filteredCerts.map((cert) => (
                    <tr 
                      key={cert.id} 
                      className={`transition-colors cursor-pointer group ${
                        isDark ? 'hover:bg-blue-600/10' : 'hover:bg-blue-50/70'
                      }`}
                      onClick={() => {
                        playClick();
                        setSelectedCert(cert);
                      }}
                    >
                      <td className="py-4 px-4 font-bold text-sm">
                        <div className="flex items-center gap-2.5">
                          <FaCheckCircle className="text-emerald-500 shrink-0" size={14} />
                          <span className="group-hover:text-blue-500 transition-colors">{cert.title}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-semibold opacity-90">
                        {cert.issuer}
                      </td>
                      <td className="py-4 px-4">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-500 border border-blue-500/20 whitespace-nowrap">
                          {cert.domain}
                        </span>
                      </td>
                      <td className="py-4 px-4 opacity-75 whitespace-nowrap font-medium">
                        {cert.date || cert.year}
                      </td>
                      <td className="py-4 px-4 font-mono text-[11px]">
                        {cert.code ? (
                          <button
                            onClick={(e) => handleCopy(cert.code, e)}
                            className="inline-flex items-center gap-1.5 opacity-80 hover:opacity-100 font-semibold px-2 py-0.5 rounded bg-current/5 border border-current/10"
                            title="Copy Code"
                          >
                            <span>{cert.code}</span>
                            {copiedId === cert.code ? <FaCheck className="text-emerald-500" size={10} /> : <FaCopy size={10} />}
                          </button>
                        ) : (
                          <span className="opacity-40">—</span>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {cert.skills.slice(0, 3).map((s, idx) => (
                            <span key={idx} className="text-[10px] font-medium px-2 py-0.5 rounded bg-current/5 opacity-80">
                              {s}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => {
                              playClick();
                              setSelectedCert(cert);
                            }}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-current/10 text-blue-500 transition-colors"
                          >
                            Inspect
                          </button>
                          <a
                            href={cert.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => playClick()}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-sm transition-all hover:scale-105"
                          >
                            <FaFilePdf size={11} />
                            View PDF
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* VIEW 3: Cinematic 3D Rolling Reel */}
        {viewLayout === 'reel' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl overflow-hidden border border-current/10 shadow-2xl relative"
          >
            <div className="p-4 text-center border-b border-current/10">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-500">
                Interactive 3D Perspective Reel
              </span>
              <p className="text-xs opacity-60">Click any rotating certificate to inspect full credentials.</p>
            </div>
            <ReelGallery theme={theme} onSelectCertificate={(cert) => setSelectedCert(cert)} />
          </motion.div>
        )}

      </div>

      {/* FULLSCREEN RECRUITER INSPECTOR MODAL */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
            onClick={() => {
              setIsZoomed(false);
              setSelectedCert(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl border shadow-2xl flex flex-col ${
                isDark ? 'bg-[#0d0e13] border-white/20 text-white' : 'bg-white border-black/20 text-black'
              }`}
            >
              {/* Modal Top Header */}
              <div className="flex items-center justify-between p-4 sm:p-5 border-b border-current/10 sticky top-0 bg-inherit z-30 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="p-2.5 rounded-xl bg-blue-600/10 text-blue-500 border border-blue-500/20">
                    <FaAward size={18} />
                  </span>
                  <div>
                    <h2 className="text-base sm:text-lg font-black leading-tight">
                      {selectedCert.title}
                    </h2>
                    <p className="text-xs opacity-65 font-medium">
                      {selectedCert.issuer} • {selectedCert.date || selectedCert.year}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="p-2 rounded-xl hover:bg-current/10 transition-colors"
                    title={isZoomed ? "Reset Zoom" : "Zoom In"}
                  >
                    <FaSearchPlus size={16} className={isZoomed ? "text-blue-500" : "opacity-70"} />
                  </button>

                  <button
                    onClick={() => {
                      setIsZoomed(false);
                      setSelectedCert(null);
                    }}
                    className="p-2 rounded-xl hover:bg-current/10 transition-colors"
                    aria-label="Close"
                  >
                    <FaTimes size={16} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Large Preview Image */}
                <div className="lg:col-span-8 flex flex-col items-center">
                  <div 
                    onClick={() => setIsZoomed(!isZoomed)}
                    className={`w-full rounded-2xl overflow-hidden border border-current/10 bg-black/10 shadow-xl cursor-zoom-in transition-all duration-300 ${
                      isZoomed ? 'scale-105 shadow-2xl ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <img 
                      src={selectedCert.imageUrl} 
                      alt={selectedCert.title} 
                      className="w-full h-auto object-contain max-h-[62vh] mx-auto"
                    />
                  </div>
                  <p className="text-[11px] opacity-50 mt-2.5 text-center flex items-center gap-1.5">
                    <FaSearchPlus size={10} /> Click image to toggle high-res zoom preview
                  </p>
                </div>

                {/* Recruiter Details Panel */}
                <div className="lg:col-span-4 flex flex-col justify-between h-full gap-5">
                  <div className="space-y-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider opacity-50 block mb-1">
                        Issuing Authority
                      </span>
                      <p className="font-extrabold text-sm sm:text-base">
                        {selectedCert.issuer}
                      </p>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider opacity-50 block mb-1">
                        Domain & Category
                      </span>
                      <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-500 border border-blue-500/20">
                        {selectedCert.domain}
                      </span>
                    </div>

                    {selectedCert.code && (
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-wider opacity-50 block mb-1">
                          Official Credential ID / Code
                        </span>
                        <div className="flex items-center justify-between p-2.5 rounded-xl bg-current/5 border border-current/10 font-mono text-xs">
                          <span className="font-bold select-all text-blue-500">{selectedCert.code}</span>
                          <button
                            onClick={(e) => handleCopy(selectedCert.code, e)}
                            className="opacity-75 hover:opacity-100 p-1 hover:scale-110 transition-transform"
                            title="Copy ID"
                          >
                            {copiedId === selectedCert.code ? <FaCheck className="text-emerald-500" size={12} /> : <FaCopy size={12} />}
                          </button>
                        </div>
                      </div>
                    )}

                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider opacity-50 block mb-1">
                        Credential Overview
                      </span>
                      <p className="text-xs opacity-80 leading-relaxed">
                        {selectedCert.description}
                      </p>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider opacity-50 block mb-1.5">
                        Validated Skills & Technologies
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedCert.skills.map((skill, idx) => (
                          <span 
                            key={idx}
                            className="text-[11px] px-2.5 py-1 rounded-lg font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2 pt-4 border-t border-current/10">
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      href={selectedCert.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 transition-all"
                    >
                      <FaFilePdf size={13} />
                      Open Official Document (PDF)
                    </motion.a>

                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      href={selectedCert.imageUrl}
                      download={`${selectedCert.title.replace(/\s+/g, '_')}.png`}
                      className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all ${
                        isDark ? 'border-white/15 hover:bg-white/5' : 'border-black/15 hover:bg-black/5'
                      }`}
                    >
                      <FaDownload size={11} />
                      Download High-Res Image
                    </motion.a>
                  </div>
                </div>
              </div>

              {/* Modal Navigation Footer */}
              <div className="flex items-center justify-between p-4 px-6 border-t border-current/10 bg-inherit text-xs font-bold">
                <button
                  onClick={handlePrev}
                  disabled={currentIndex <= 0}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                    currentIndex > 0 ? 'hover:bg-current/10 cursor-pointer' : 'opacity-30 cursor-not-allowed'
                  }`}
                >
                  <FaChevronLeft size={10} /> Previous
                </button>

                <span className="opacity-60 text-[11px] font-mono">
                  Credential {currentIndex + 1} of {certificatesList.length}
                </span>

                <button
                  onClick={handleNext}
                  disabled={currentIndex >= certificatesList.length - 1}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all ${
                    currentIndex < certificatesList.length - 1 ? 'hover:bg-current/10 cursor-pointer' : 'opacity-30 cursor-not-allowed'
                  }`}
                >
                  Next <FaChevronRight size={10} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default CertificatesPage;
