import React from 'react';

export const Marquee: React.FC = () => {
  const items = [
    "REAL-WORLD PROJECTS",
    "WEB ENGINEERING",
    "DATA SCIENCE",
    "ARTIFICIAL INTELLIGENCE",
    "MENTORSHIP",
    "INNOVATION",
    "SYSTEMS ARCHITECTURE",
    "DEEP LEARNING",
  ];

  return (
    <div className="relative py-4 bg-surface-subtle/80 border-y border-white/10 overflow-hidden select-none">
      {/* Subtle fade edges */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#030407] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#030407] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-marquee">
        {/* Render twice for continuous loop */}
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <div key={index} className="flex items-center gap-6 mx-4">
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-gray-300 hover:text-cyan-400 transition-colors">
              {item}
            </span>
            <span className="font-mono text-cyan-500/60 text-xs font-bold">//</span>
          </div>
        ))}
      </div>
    </div>
  );
};
