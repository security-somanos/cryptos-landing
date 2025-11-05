"use client";

import { useState, useRef, ReactNode } from "react";

interface GlowCardLightProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  glowSize?: number;
  glowIntensity?: number;
  enableShadow?: boolean;
  classNameParent?: string;
}

export function GlowCardLight({ 
  children, 
  className = "", 
  glowColor = "rgba(150, 240, 72, 0.6)", 
  glowSize = 10,
  glowIntensity = 45,
  enableShadow = true,
  classNameParent = "w-full"
}: GlowCardLightProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePosition({ x, y });
  };

  return (
    <div 
      ref={cardRef}
      className={`group relative h-full ${classNameParent}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Mouse-following glow effect - acts as border */}
      <div
        className="absolute pointer-events-none transition-all duration-400 will-change-transform rounded-2xl"
        style={{
          top: '-1px',
          left: '-1px',
          width: 'calc(100% + 2px)',
          height: 'calc(100% + 2px)',
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, ${glowColor} ${glowSize}%, transparent ${glowIntensity}%)`,
          zIndex: 0,
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden',
        }}
      />
      
      {/* Main Card with light effect */}
      <div className={`relative z-10 bg-[#101010] bg-gradient-to-br from-white/5 to-white/2 backdrop-blur-sm rounded-2xl overflow-hidden border border-[#202020] transition-all duration-300 h-full flex flex-col ${
        enableShadow 
          ? 'shadow-lg shadow-black/30 hover:shadow-[#96f048]/10' 
          : 'shadow-lg shadow-black/30'
      } ${className}`}>
        <div className="flex-1 h-full w-full">
          {children}
        </div>
      </div>
    </div>
  );
}

