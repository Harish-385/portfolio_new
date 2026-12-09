import React, { useRef, useEffect } from 'react';

const LightRays = ({
  raysOrigin = "top-center",
  raysColor = "#ffffff",
  raysSpeed = 1,
  lightSpread = 0.5,
  rayLength = 3,
  followMouse = true,
  mouseInfluence = 0.1,
  fadeDistance = 1,
  className = ""
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = canvas.width;
    let height = canvas.height;
    
    // Mouse tracking
    let mouseX = width / 2;
    let mouseY = 0;
    
    const handleResize = () => {
      const parent = canvas.parentElement;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width;
      canvas.height = height;
      if (raysOrigin === 'top-center') {
        mouseX = width / 2;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      if (!followMouse) return;
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    if (followMouse) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    // Generate random rays
    const numRays = 40;
    const rays = Array.from({ length: numRays }).map(() => ({
      angleOffset: (Math.random() - 0.5) * Math.PI * 1.5 * lightSpread,
      width: Math.random() * 20 + 5,
      speed: (Math.random() * 0.02 + 0.01) * raysSpeed,
      phase: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.4 + 0.1
    }));

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Determine origin based on mouse influence
      const targetOriginX = width / 2;
      const targetOriginY = -50;
      
      const currentOriginX = targetOriginX + (mouseX - targetOriginX) * mouseInfluence;
      const currentOriginY = targetOriginY + (mouseY - targetOriginY) * mouseInfluence;

      rays.forEach(ray => {
        // Slowly oscillate angle
        const currentAngle = ray.angleOffset + Math.sin(time * 0.001 * ray.speed + ray.phase) * 0.2;
        
        ctx.beginPath();
        ctx.moveTo(currentOriginX, currentOriginY);
        
        // Calculate end points based on length and angle
        const length = Math.max(width, height) * rayLength;
        const endX = currentOriginX + Math.sin(currentAngle) * length;
        const endY = currentOriginY + Math.cos(currentAngle) * length;
        
        // We draw a triangle/polygon for the ray
        const endX2 = currentOriginX + Math.sin(currentAngle + ray.width * 0.01) * length;
        const endY2 = currentOriginY + Math.cos(currentAngle + ray.width * 0.01) * length;

        ctx.lineTo(endX, endY);
        ctx.lineTo(endX2, endY2);
        ctx.closePath();

        // Gradient for fading out
        const gradient = ctx.createLinearGradient(currentOriginX, currentOriginY, endX, endY);
        
        // Parse hex color to rgb for opacity fading
        // Assuming raysColor is hex like #ffffff
        const r = parseInt(raysColor.slice(1, 3), 16) || 255;
        const g = parseInt(raysColor.slice(3, 5), 16) || 255;
        const b = parseInt(raysColor.slice(5, 7), 16) || 255;

        // Base opacity pulsates slightly
        const currentOpacity = ray.opacity * (0.8 + Math.sin(time * 0.002 + ray.phase) * 0.2);

        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${currentOpacity})`);
        gradient.addColorStop(fadeDistance, `rgba(${r}, ${g}, ${b}, 0)`);
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };
    render(0);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (followMouse) window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [raysColor, raysSpeed, lightSpread, rayLength, followMouse, mouseInfluence, fadeDistance, raysOrigin]);

  return (
    <canvas 
      ref={canvasRef} 
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  );
};

export default LightRays;
