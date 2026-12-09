import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaCalendarAlt, FaStar, FaBrain, FaDatabase, FaChartBar, FaExternalLinkAlt } from 'react-icons/fa';
import { BsGrid1X2Fill } from 'react-icons/bs';
import { TiltCard } from './TiltCard';
import { playClick, playHoverTick } from '../utils/audio';
import {
  SiPython,
  SiCisco,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiGooglecloud
} from 'react-icons/si';

const stats = [
  { icon: <FaAward size={20} className="text-emerald-500" />, value: "13+", label: "Verified Credentials" },
  { icon: <BsGrid1X2Fill size={20} className="text-blue-500" />, value: "5", label: "Core Tech Domains" },
  { icon: <FaCalendarAlt size={20} className="text-amber-500" />, value: "2023 - 2026", label: "Timeline" },
  { icon: <FaStar size={20} className="text-purple-500" />, value: "25+", label: "Skills Validated" },
];

const certificates = [
  {
    title: "Introduction to Generative AI Studio",
    platform: "Google Cloud | Simplilearn",
    year: "2026",
    domain: "Generative AI & LLMs",
    fileUrl: "/images/certificates/Harish_GenAI_GoogleCloud.pdf",
    icon: <SiGooglecloud size={42} className="text-[#4285F4]" />,
    smallIcon: <FaBrain size={16} className="text-[#4285F4]" />
  },
  {
    title: "Artificial Intelligence Specialization",
    platform: "Great Learning",
    year: "2024",
    domain: "AI / Deep Learning",
    fileUrl: "/images/certificates/Harish_AI_GL.jpeg",
    icon: <SiTensorflow size={40} className="text-[#FF6F00]" />,
    smallIcon: <FaBrain size={16} className="text-[#FF6F00]" />
  },
  {
    title: "Data Analytics Job Simulation",
    platform: "Deloitte (Forage)",
    year: "2026",
    domain: "Forensic Analytics",
    fileUrl: "/images/certificates/Harish_Deloitte.pdf",
    icon: <FaAward size={40} className="text-[#86BC25]" />,
    smallIcon: <FaAward size={16} className="text-[#86BC25]" />
  },
  {
    title: "AI in Agriculture: Precision Farming",
    platform: "Infosys Springboard",
    year: "2026",
    domain: "Applied AI & IoT",
    fileUrl: "/images/certificates/Harish_AI_Agri_Infosys.pdf",
    icon: <FaBrain size={40} className="text-[#007CC3]" />,
    smallIcon: <FaBrain size={16} className="text-[#007CC3]" />
  },
  {
    title: "Data Science Essentials & Analytics",
    platform: "Cisco Networking Academy",
    year: "2024",
    domain: "Data Science",
    fileUrl: "/images/certificates/Harish_DS_cisco.jpeg",
    icon: <SiCisco size={44} className="text-[#1BA0D7]" />,
    smallIcon: <SiCisco size={16} className="text-[#1BA0D7]" />
  },
  {
    title: "Python Programming for Data Science & AI",
    platform: "Cisco Networking Academy",
    year: "2024",
    domain: "Python & Algorithms",
    fileUrl: "/images/certificates/Harish_Python_cisco.jpeg",
    icon: <SiPython size={40} className="text-[#3776AB]" />,
    smallIcon: <SiPython size={16} className="text-[#3776AB]" />
  },
  {
    title: "Advanced Data Science & Analytics",
    platform: "NASSCOM & FutureSkills Prime",
    year: "2024",
    domain: "Data Science & Big Data",
    fileUrl: "/images/certificates/Harish_futureskillls_DS.pdf",
    icon: <SiScikitlearn size={40} className="text-[#F7931E]" />,
    smallIcon: <FaDatabase size={16} className="text-[#F7931E]" />
  },
  {
    title: "Power BI Data Analytics & Visualization",
    platform: "Infosys Springboard",
    year: "2023",
    domain: "Data Visualization",
    fileUrl: "/images/certificates/Harish_powerbi_infosys.pdf",
    icon: <FaChartBar size={40} className="text-[#F2C811]" />,
    smallIcon: <FaChartBar size={16} className="text-[#F2C811]" />
  }
];

const CertificateCard = ({ cert, i, isDark }) => {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = React.useState(false);
  const cardRef = React.useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1 }}
      className="h-full"
    >
      <TiltCard
        maxTilt={10}
        onClick={() => {
          playClick();
          if (cert.fileUrl) {
            window.open(cert.fileUrl, '_blank');
          }
        }}
        className="h-full"
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => {
            setIsHovering(true);
            playHoverTick();
          }}
          onMouseLeave={() => setIsHovering(false)}
          className="relative h-full rounded-xl group cursor-pointer"
        >
          {/* Live Spotlight Glow */}
          <div
            className={`absolute -inset-0.5 rounded-xl transition-opacity duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
            style={{
              background: `radial-gradient(circle 150px at ${mousePosition.x}px ${mousePosition.y}px, rgba(16, 185, 129, 0.6), transparent 100%)`
            }}
          />

          {/* Main Card Content */}
          <div className={`relative h-full rounded-xl overflow-hidden border flex flex-col transition-all duration-300 ${isDark
            ? 'border-white/20 bg-[#0a0a0a] shadow-[0_0_20px_rgba(255,255,255,0.02)]'
            : 'border-black/20 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.05)]'
            }`}>
            {/* Inner Certificate Area */}
            <div className={`flex-1 p-5 flex flex-col items-center justify-between text-center relative border-4 m-2 rounded-lg ${isDark ? 'border-white/5 bg-gradient-to-b from-[#e0e0e0] to-[#f5f5f0]' : 'border-[#2d3032]/5 bg-gradient-to-b from-[#f5f5f0] to-white'}`}>

              {/* Vintage Corner Ornaments */}
              <div className={`absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 ${isDark ? 'border-black/20' : 'border-[#2d3032]/20'}`}></div>
              <div className={`absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 ${isDark ? 'border-black/20' : 'border-[#2d3032]/20'}`}></div>
              <div className={`absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 ${isDark ? 'border-black/20' : 'border-[#2d3032]/20'}`}></div>
              <div className={`absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 ${isDark ? 'border-black/20' : 'border-[#2d3032]/20'}`}></div>

              {/* Domain Pill */}
              <div className="w-full flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                <span className="bg-black/10 px-2 py-0.5 rounded text-gray-700">{cert.domain}</span>
                <FaExternalLinkAlt className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-700" size={10} />
              </div>

              <div className="my-2">
                {cert.icon}
              </div>
              <h3 className="text-black font-bold text-sm leading-snug px-1 mb-2">
                {cert.title}
              </h3>
            </div>

            {/* Footer */}
            <div className={`px-4 py-3 flex items-center justify-between text-xs font-semibold ${isDark ? 'bg-black text-white' : 'bg-[#151515] text-white'}`}>
              <div className="flex items-center gap-2">
                {cert.smallIcon}
                <span className="opacity-80 truncate max-w-[120px]">{cert.platform}</span>
              </div>
              <div className="opacity-60">{cert.year}</div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

const CertificationsSection = ({ theme, onViewAll }) => {
  const isDark = theme === 'dark';

  return (
    <section id="certifications" className={`relative w-full py-24 ${isDark ? 'bg-[#050505] text-white' : 'bg-[#e8e8e1] text-[#2d3032]'}`}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] opacity-60 mb-2 font-semibold"
          >
            My Achievements
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-wider mb-4"
          >
            All My Certificates
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative inline-block pb-4"
          >
            <p className="text-xs sm:text-sm opacity-70 max-w-xl mx-auto">
              A collection of my professional certifications and achievements.
            </p>
            {/* Elegant glowing blue underline */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_8px_rgba(59,130,246,0.8)]"></div>
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className={`grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 p-4 sm:p-6 rounded-2xl border ${isDark ? 'border-white/10 bg-[#0a0a0a]' : 'border-black/10 bg-white/50'} mb-12 sm:mb-16 shadow-lg max-w-5xl mx-auto`}
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex items-center gap-2.5 sm:gap-3.5">
              <div className={`p-2.5 sm:p-3 rounded-xl shrink-0 ${isDark ? 'bg-[#151515] border-white/5' : 'bg-[#f5f5f0] border-black/5'} border`}>
                {stat.icon}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-base sm:text-lg md:text-xl leading-tight">{stat.value}</span>
                <span className="text-[10px] sm:text-xs opacity-65 truncate">{stat.label}</span>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, i) => (
            <CertificateCard key={i} cert={cert} i={i} isDark={isDark} />
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-16 flex justify-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group rounded-full overflow-hidden p-[2px] cursor-pointer shadow-[0_0_20px_rgba(59,130,246,0.1)]"
            onClick={onViewAll}
          >
            {/* The running neon glow */}
            <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_70%,#e879f9_80%,#3b82f6_100%)] animate-[spin_2s_linear_infinite]" />
            <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_70%,#e879f9_80%,#3b82f6_100%)] animate-[spin_2s_linear_infinite] blur-md" />

            {/* The actual button inside */}
            <div
              className={`relative flex items-center gap-3 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all duration-300 ${isDark
                ? 'bg-[#0a0a0a] text-white hover:bg-[#111] hover:shadow-[inset_0_0_20px_rgba(59,130,246,0.2)]'
                : 'bg-[#f5f5f0] text-black hover:bg-white hover:shadow-[inset_0_0_20px_rgba(59,130,246,0.2)]'
                }`}
            >
              <FaStar size={16} className="transition-colors group-hover:text-blue-500" />
              View All Certificates
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default CertificationsSection;
