import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playClick, playHoverTick, playPop } from '../utils/audio';

/**
 * CenterFlow — Unified SVG Radial Flowing Network
 * All spokes, laser pulses, hub, and satellite cards share the identical SVG coordinate space.
 */
export const CenterFlow = ({
  centerNode,
  satelliteNodes = [],
  activeColor = '#a855f7',
  beamColor = 'rgba(168, 85, 247, 0.85)',
  selectedNodeId,
  onSelectNode,
  className = '',
  theme = 'dark'
}) => {
  const [hoveredId, setHoveredId] = useState(null);

  // Unified SVG Canvas Dimensions (1000 x 600)
  const cx = 500;
  const cy = 300;
  const cardW = 210;
  const cardH = 56;

  // Calculate balanced symmetrical positions for the satellite cards (branching like Image 3)
  const getNodeCoordinates = (index, total) => {
    const rx = 345;
    const topY = cy - 155;
    const midY = cy;
    const botY = cy + 155;

    if (total === 6) {
      // 3 Left, 3 Right balanced circuit layout (identical to Image 3)
      const positions = [
        { x: cx - rx, y: topY },    // 0: Top-Left
        { x: cx + rx, y: topY },    // 1: Top-Right
        { x: cx + rx, y: midY },    // 2: Mid-Right
        { x: cx + rx, y: botY },    // 3: Bottom-Right
        { x: cx - rx, y: botY },    // 4: Bottom-Left
        { x: cx - rx, y: midY }     // 5: Mid-Left
      ];
      return positions[index] || { x: cx, y: cy };
    } else if (total === 7) {
      // 7-node layout
      const positions = [
        { x: cx - rx, y: topY },    // 0: Top-Left
        { x: cx + rx, y: topY },    // 1: Top-Right
        { x: cx + rx, y: midY },    // 2: Mid-Right
        { x: cx + rx, y: botY },    // 3: Bottom-Right
        { x: cx - rx, y: botY },    // 4: Bottom-Left
        { x: cx - rx, y: midY },    // 5: Mid-Left
        { x: cx, y: cy - 195 }      // 6: Top-Center
      ];
      return positions[index] || { x: cx, y: cy };
    } else if (total === 4) {
      // 4-node 2-left 2-right layout
      const positions = [
        { x: cx - rx, y: topY + 40 },
        { x: cx + rx, y: topY + 40 },
        { x: cx + rx, y: botY - 40 },
        { x: cx - rx, y: botY - 40 }
      ];
      return positions[index] || { x: cx, y: cy };
    } else {
      // General even distribution
      const angle = (index / total) * (2 * Math.PI) - Math.PI / 2;
      return {
        x: cx + 330 * Math.cos(angle),
        y: cy + 185 * Math.sin(angle)
      };
    }
  };

  const computedNodes = satelliteNodes.map((node, index) => {
    const coords = getNodeCoordinates(index, satelliteNodes.length);
    return {
      ...node,
      x: coords.x,
      y: coords.y
    };
  });

  return (
    <div className={`relative w-full h-[520px] sm:h-[600px] flex items-center justify-center overflow-hidden select-none ${className}`}>
      {/* Background Matrix Grid Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at center, ${activeColor} 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* Central Ambient Glow Field */}
      <div 
        className="absolute w-[400px] h-[400px] rounded-full pointer-events-none transition-all duration-700 blur-3xl opacity-25"
        style={{
          backgroundColor: activeColor,
          transform: 'translate(-50%, -50%)',
          left: '50%',
          top: '50%'
        }}
      />

      {/* Radial Flowing Shockwave Pulses */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border pointer-events-none"
            style={{
              borderColor: activeColor,
              width: '160px',
              height: '160px'
            }}
            animate={{
              scale: [1, 3.4],
              opacity: [0.4, 0]
            }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              delay: i * 1.2,
              ease: "easeOut"
            }}
          />
        ))}
        {/* Static Concentric Orbit Rings */}
        <div className={`w-[300px] h-[300px] rounded-full border absolute transition-colors ${
          theme === 'dark' ? 'border-white/5' : 'border-black/10'
        }`} />
        <div className={`w-[540px] h-[380px] rounded-[100%] border absolute transition-colors ${
          theme === 'dark' ? 'border-white/5' : 'border-black/10'
        }`} />
      </div>

      {/* Unified Master SVG (Spokes, Traveling Lasers, Hub, and Cards) */}
      <svg 
        viewBox="0 0 1000 600" 
        className="w-full h-full relative z-10 overflow-visible"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Laser Glow Filter */}
          <filter id="center-flow-laser-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. Spoke Connector Wires & Flowing Lasers */}
        {computedNodes.map((node, index) => {
          const isSelected = selectedNodeId === node.id;
          const isHovered = hoveredId === node.id;
          const isActive = isSelected || isHovered;

          // Smooth bended Bezier curve (like circuit conduits / neural synapses in Image 3)
          const dx = node.x - cx;
          const dy = node.y - cy;
          
          let pathD = '';
          if (Math.abs(dx) < 20) {
            // Vertical node (Top or Bottom)
            pathD = `M ${cx} ${cy} L ${node.x} ${node.y}`;
          } else {
            // Elegant S-curve / branching conduit: leaves center horizontally, bends smoothly to node level
            const cp1x = cx + dx * 0.52;
            const cp1y = cy;
            const cp2x = cx + dx * 0.48;
            const cp2y = node.y;
            pathD = `M ${cx} ${cy} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${node.x} ${node.y}`;
          }

          return (
            <g key={`spoke-${node.id}`}>
              {/* Base Wire */}
              <path
                d={pathD}
                fill="none"
                stroke={isActive ? activeColor : (theme === 'dark' ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.15)')}
                strokeWidth={isActive ? '2.5' : '1.2'}
                style={{
                  filter: isActive ? `drop-shadow(0 0 8px ${activeColor})` : 'none'
                }}
                className="transition-all duration-300"
              />

              {/* Continuous Radial Flowing Laser Dash */}
              <path
                d={pathD}
                fill="none"
                stroke={activeColor}
                strokeWidth={isActive ? '3.5' : '2'}
                strokeDasharray="40 160"
                filter="url(#center-flow-laser-glow)"
                style={{
                  animation: `centerRadialFlow ${2.2 + index * 0.15}s linear infinite`,
                  animationDelay: `${index * 0.25}s`
                }}
              />

              {/* High-Energy Traveling Particle Bead */}
              <motion.circle
                r={isActive ? "4.5" : "3"}
                fill={theme === 'dark' ? '#ffffff' : activeColor}
                filter="url(#center-flow-laser-glow)"
                initial={{ offsetDistance: "0%" }}
                animate={{
                  offsetDistance: ["0%", "100%"],
                  opacity: [0, 1, 1, 0]
                }}
                transition={{
                  duration: 2.0 + (index * 0.12),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.2
                }}
                style={{
                  offsetPath: `path("${pathD}")`
                }}
              />

              {/* Terminal Anchor Point on the Spoke End */}
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? "5" : "3.5"}
                fill={isActive ? activeColor : (theme === 'dark' ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.3)')}
                style={{
                  filter: isActive ? `drop-shadow(0 0 10px ${activeColor})` : 'none'
                }}
              />
            </g>
          );
        })}

        {/* 2. Central Core Hub Node */}
        <foreignObject 
          x={cx - 56} 
          y={cy - 56} 
          width={112} 
          height={112} 
          className="overflow-visible"
        >
          <div className="w-full h-full flex items-center justify-center p-1">
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => playPop()}
              className={`w-full h-full rounded-3xl border flex flex-col items-center justify-center cursor-pointer shadow-2xl backdrop-blur-2xl transition-all duration-300 ${
                theme === 'dark'
                  ? 'bg-[#0e1219]/95 border-white/25'
                  : 'bg-white/95 border-black/25'
              }`}
              style={{
                boxShadow: `0 0 45px ${beamColor}`
              }}
            >
              <div 
                className="text-2xl mb-1 transition-transform duration-300"
                style={{ color: activeColor }}
              >
                {centerNode?.icon}
              </div>
              <span className={`text-[9px] font-bold tracking-widest uppercase font-mono text-center px-1 ${
                theme === 'dark' ? 'text-white/90' : 'text-gray-900'
              }`}>
                {centerNode?.label || 'CORE'}
              </span>

              <div 
                className="absolute -inset-1 rounded-3xl opacity-35 animate-pulse pointer-events-none"
                style={{ border: `2px solid ${activeColor}` }}
              />
            </motion.div>
          </div>
        </foreignObject>

        {/* 3. Satellite Skill Cards (Centered on Exact (node.x, node.y) Coordinates) */}
        {computedNodes.map((node, index) => {
          const isSelected = selectedNodeId === node.id;
          const isHovered = hoveredId === node.id;
          const isActive = isSelected || isHovered;

          return (
            <foreignObject
              key={node.id}
              x={node.x - cardW / 2}
              y={node.y - cardH / 2}
              width={cardW}
              height={cardH}
              className="overflow-visible"
            >
              <div 
                className="w-full h-full flex items-center justify-center cursor-pointer"
                onMouseEnter={() => {
                  setHoveredId(node.id);
                  playHoverTick();
                }}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => {
                  if (onSelectNode) onSelectNode(node);
                  playClick();
                }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: isActive ? 1.06 : 1,
                      boxShadow: isActive 
                        ? `0 0 35px ${activeColor}` 
                        : (theme === 'dark' ? '0 0 10px rgba(0,0,0,0.6)' : '0 4px 15px rgba(0,0,0,0.06)')
                    }}
                    className={`w-full h-full px-3 py-2 rounded-2xl border backdrop-blur-md transition-all duration-300 flex items-center gap-2.5 ${
                      isActive
                        ? 'bg-white text-black border-white shadow-2xl'
                        : theme === 'dark'
                          ? 'bg-[#0f141d]/95 text-white border-white/15 hover:border-white/40'
                          : 'bg-white/95 text-[#1a1f2c] border-black/15 hover:border-black/40 shadow-sm'
                    }`}
                  >
                    {/* Node Icon Container */}
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm shrink-0 transition-colors ${
                      isActive 
                        ? 'bg-black/10 text-black' 
                        : theme === 'dark' 
                          ? 'bg-white/5 text-white' 
                          : 'bg-black/5 text-[#1a1f2c]'
                    }`}>
                      {node.icon}
                    </div>

                    {/* Skill Name & Experience */}
                    <div className="flex flex-col text-left overflow-hidden">
                      <div className="text-[11px] font-bold leading-tight font-display truncate">
                        {node.name}
                      </div>
                      <div className="flex items-center gap-1.5 text-[9px] opacity-70 font-mono mt-0.5">
                        <span>{node.level}%</span>
                        <span>•</span>
                        <span>{node.exp}</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Active Radar Ping */}
                  {isActive && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3 pointer-events-none">
                      <span 
                        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                        style={{ backgroundColor: activeColor }}
                      />
                      <span 
                        className="relative inline-flex rounded-full h-3 w-3"
                        style={{ backgroundColor: activeColor }}
                      />
                    </span>
                  )}
                </div>
              </div>
            </foreignObject>
          );
        })}
      </svg>

      {/* Global CSS Keyframes for Radial Laser Flow */}
      <style>{`
        @keyframes centerRadialFlow {
          0% {
            stroke-dashoffset: 200;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default CenterFlow;
