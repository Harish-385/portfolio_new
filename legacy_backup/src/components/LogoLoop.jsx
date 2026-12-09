import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimation, useAnimationFrame } from 'framer-motion';

const LogoLoop = ({
  logos,
  speed = 100, // Pixels per second
  direction = "left", // "left" or "right"
  logoHeight = 60,
  gap = 60,
  hoverSpeed = 0, // Speed multiplier on hover
  scaleOnHover = true,
  fadeOut = true,
  fadeOutColor = "transparent", // Use theme aware colors in parent if needed
  ariaLabel = "Logos"
}) => {
  const containerRef = useRef(null);
  const [contentWidth, setContentWidth] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const xPos = useRef(0);

  useEffect(() => {
    if (containerRef.current) {
      // Get the width of the first content block (one set of logos + gaps)
      // We assume the first child is the actual content block
      const firstChild = containerRef.current.children[0];
      if (firstChild) {
        setContentWidth(firstChild.offsetWidth);
      }
    }
  }, [logos, gap]);

  useAnimationFrame((t, delta) => {
    if (!contentWidth) return;

    // Calculate current speed
    const currentSpeed = isHovered ? speed * hoverSpeed : speed;
    
    // Pixels to move this frame
    const moveAmount = (currentSpeed * delta) / 1000;
    
    if (direction === 'left') {
      xPos.current -= moveAmount;
      if (xPos.current <= -contentWidth) {
        xPos.current += contentWidth; // Loop back seamlessly
      }
    } else {
      xPos.current += moveAmount;
      if (xPos.current >= 0) {
        xPos.current -= contentWidth; // Loop back seamlessly
      }
    }

    if (containerRef.current) {
      containerRef.current.style.transform = `translateX(${xPos.current}px)`;
    }
  });

  return (
    <div 
      className="relative flex overflow-hidden w-full items-center py-4"
      aria-label={ariaLabel}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* fadeOut overlays */}
      {fadeOut && (
        <>
          <div 
            className="absolute left-0 top-0 bottom-0 z-10 w-10 sm:w-20 md:w-32 pointer-events-none" 
            style={{ background: `linear-gradient(to right, ${fadeOutColor}, transparent)` }}
          />
          <div 
            className="absolute right-0 top-0 bottom-0 z-10 w-10 sm:w-20 md:w-32 pointer-events-none" 
            style={{ background: `linear-gradient(to left, ${fadeOutColor}, transparent)` }}
          />
        </>
      )}

      {/* Marquee container moving via Framer Motion useAnimationFrame */}
      <div 
        ref={containerRef}
        className="flex shrink-0 w-max"
        style={{ gap: `${gap}px`, transform: `translateX(0px)` }}
      >
        {/* Render 3 copies of the logos to ensure seamless looping across large screens */}
        {[0, 1, 2].map((groupIndex) => (
          <div key={groupIndex} className="flex items-center shrink-0" style={{ gap: `${gap}px` }}>
            {logos.map((logo, idx) => (
              <a
                key={`${groupIndex}-${idx}`}
                href={logo.href || '#'}
                target={logo.href ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`flex items-center justify-center transition-all duration-300 ${scaleOnHover ? 'hover:scale-125' : ''} text-current opacity-60 hover:opacity-100 hover:text-white`}
                style={{ height: `${logoHeight}px`, fontSize: `${logoHeight * 0.6}px` }}
                title={logo.title}
              >
                {logo.node ? logo.node : (logo.src ? <img src={logo.src} alt={logo.alt} style={{ height: '100%' }} /> : null)}
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoLoop;
