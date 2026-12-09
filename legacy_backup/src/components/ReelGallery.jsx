import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { certificatesList } from '../data/certificatesData';
import { playClick } from '../utils/audio';

const ReelColumn = ({ items, direction, speed = 1, onSelect }) => {
  return (
    <motion.div 
      animate={{ y: direction === 'up' ? ['0%', '-50%'] : ['-50%', '0%'] }}
      transition={{ ease: "linear", duration: 35 / speed, repeat: Infinity }}
      className="flex flex-col gap-5 min-w-[280px]"
    >
      {items.map((cert, i) => (
        <div 
          key={i} 
          className="group relative w-full h-[200px] rounded-2xl overflow-hidden shadow-2xl cursor-pointer border border-white/10 bg-black/40 backdrop-blur-sm transition-all duration-300 hover:scale-[1.04] hover:border-emerald-500/50 hover:shadow-emerald-500/20"
          onClick={() => {
            playClick();
            if (onSelect) {
              onSelect(cert);
            } else {
              window.open(cert.fileUrl || cert.imageUrl, '_blank');
            }
          }}
        >
          <img 
            src={cert.imageUrl} 
            alt={cert.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
            loading="lazy"
          />
          {/* Subtle gradient overlay & caption on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
            <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 bg-black/60 px-2 py-0.5 rounded w-fit mb-1 border border-emerald-500/30">
              {cert.platform}
            </span>
            <p className="text-white text-xs font-semibold line-clamp-2 leading-tight">
              {cert.title}
            </p>
          </div>
        </div>
      ))}
    </motion.div>
  );
};

const ReelGallery = ({ theme, onSelectCertificate }) => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const isDark = theme === 'dark';

  // Duplicate items to ensure smooth infinite looping
  const repeated = [...certificatesList, ...certificatesList, ...certificatesList, ...certificatesList];

  return (
    <div 
      ref={containerRef} 
      className={`relative w-full h-[120vh] min-h-[750px] overflow-hidden flex items-center justify-center ${isDark ? 'bg-[#050505]' : 'bg-[#e8e8e1]'}`}
    >
      {/* Tilted Container with 3D Perspective */}
      <div 
        className="absolute w-[160vw] h-[190vh] flex gap-5 p-8 items-center justify-center pointer-events-auto"
        style={{
          transform: 'rotateZ(-14deg) rotateX(20deg) scale(1.15)',
          transformStyle: 'preserve-3d',
          perspective: '1200px'
        }}
      >
        <ReelColumn items={repeated.slice(0, 10)} direction="up" speed={1.3} onSelect={onSelectCertificate} />
        <ReelColumn items={repeated.slice(4, 14)} direction="down" speed={1.1} onSelect={onSelectCertificate} />
        <ReelColumn items={repeated.slice(8, 18)} direction="up" speed={1.5} onSelect={onSelectCertificate} />
        <ReelColumn items={repeated.slice(2, 12)} direction="down" speed={1.2} onSelect={onSelectCertificate} />
        <ReelColumn items={repeated.slice(6, 16)} direction="up" speed={1.4} onSelect={onSelectCertificate} />
      </div>

      {/* Fade Overlays */}
      <div className={`absolute inset-0 pointer-events-none bg-gradient-to-t ${isDark ? 'from-[#050505] via-transparent to-[#050505]' : 'from-[#e8e8e1] via-transparent to-[#e8e8e1]'}`} />
      <div className={`absolute inset-0 pointer-events-none bg-gradient-to-r ${isDark ? 'from-[#050505]/80 via-transparent to-[#050505]/80' : 'from-[#e8e8e1]/80 via-transparent to-[#e8e8e1]/80'}`} />
    </div>
  );
};

export default ReelGallery;
