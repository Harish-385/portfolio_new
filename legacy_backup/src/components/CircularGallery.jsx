import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const images = [
  '/images/ai_analytics_bg.png',
  '/images/cloud_security_bg.png',
  '/images/industrial_automation_bg.png',
  '/images/ai_analytics_bg.png',
  '/images/cloud_security_bg.png',
  '/images/industrial_automation_bg.png',
  '/images/ai_analytics_bg.png',
  '/images/cloud_security_bg.png',
];

const CircularGallery = ({
  bend = 1,
  textColor = "#ffffff",
  borderRadius = 0.05, // as percentage of width
  scrollEase = 0.05,
  fontUrl = "",
  font = "bold 30px Orbitron",
  scrollSpeed = 2,
  theme = 'dark'
}) => {
  const containerRef = useRef(null);
  
  // Track the scroll progress through the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Smooth out the scroll value using spring
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 15,
    stiffness: 100,
    mass: scrollEase * 10
  });

  // Map scroll progress to a 3D rotation (-180 to +180 is one full spin, but we want it to spin multiple times)
  // scrollSpeed controls how many times it spins over the scroll distance
  const rotateY = useTransform(smoothProgress, [0, 1], [-360 * scrollSpeed, 360 * scrollSpeed]);

  const total = images.length;
  // Radius of the cylinder based on bend factor. If bend is 1, radius is normal. 
  // We'll use 400px as base radius.
  const radius = 400 / Math.max(0.1, bend);

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-[600px] overflow-hidden flex flex-col items-center justify-center ${theme === 'dark' ? 'bg-[#050505]' : 'bg-[#e8e8e1]'}`}
    >
      <h2 
        className="absolute top-10 text-4xl md:text-5xl font-display uppercase tracking-widest z-0 opacity-80"
        style={{ color: textColor, font }}
      >
        Personal <span className="italic font-serif opacity-70 font-normal">Gallery</span>
      </h2>

      {/* 3D Scene Container */}
      <div 
        className="relative w-full h-full flex items-center justify-center pointer-events-none mt-10"
        style={{ perspective: '1200px' }}
      >
        <motion.div
          style={{
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {images.map((src, i) => {
            const angle = (i / total) * 360;
            return (
              <motion.div
                key={i}
                style={{
                  position: 'absolute',
                  transformStyle: 'preserve-3d',
                  // Pre-calculate fixed positions on the cylinder
                  rotateY: angle,
                  translateZ: radius,
                  borderRadius: `${borderRadius * 100}%`
                }}
                className={`w-48 md:w-64 h-72 md:h-96 overflow-hidden border ${theme === 'dark' ? 'border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.1)]' : 'border-black/20 shadow-2xl'} bg-black/50 pointer-events-auto`}
              >
                <img 
                  src={src} 
                  alt={`Gallery ${i}`}
                  className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden absolute inset-0 items-center justify-center bg-gray-800 text-white text-xs">
                  Gallery {i+1}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default CircularGallery;
