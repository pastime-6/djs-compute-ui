import React from 'react';
import { HeroVisual } from './HeroVisual';
import { ArrowRight, Terminal, Layers, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenJoinModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenJoinModal }) => {
  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-grid">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Top Status & Domain Pills */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-[11px] tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                ENGINEERING • AI • DATA • WEB
              </div>
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-white/10 font-mono text-[10px] text-gray-400">
                <Terminal className="w-3 h-3 text-emerald-400" />
                SYSTEM STATUS: <span className="text-emerald-400">ONLINE</span>
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                BUILD WHAT’S <br />
                <span className="text-gradient drop-shadow-[0_0_35px_rgba(0,240,255,0.3)]">
                  NEXT.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-400 max-w-2xl font-light leading-relaxed">
                DJS Compute brings students closer to real-world engineering through industry projects, mentorship, experimentation, and technology.
              </p>
            </div>

            {/* Philosophy Strip */}
            <div className="pt-2 pb-1 border-y border-white/10 flex items-center gap-2 sm:gap-4 font-mono text-xs text-gray-400 overflow-x-auto">
              <span className="text-cyan-400 font-bold">LEARN</span>
              <span className="text-gray-600">→</span>
              <span className="text-cyan-400 font-bold">BUILD</span>
              <span className="text-gray-600">→</span>
              <span className="text-cyan-400 font-bold">COLLABORATE</span>
              <span className="text-gray-600">→</span>
              <span className="text-violet-400 font-bold">DEPLOY</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#domains"
                className="relative inline-flex items-center justify-center px-7 py-3.5 text-xs font-mono font-bold tracking-widest text-black bg-cyan-400 rounded-lg overflow-hidden group hover:bg-cyan-300 transition-all duration-300 shadow-[0_0_25px_rgba(0,240,255,0.4)] active:scale-95"
              >
                <span className="flex items-center gap-2">
                  EXPLORE COMPUTE
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>

              <a
                href="#projects"
                className="px-7 py-3.5 text-xs font-mono font-bold tracking-widest text-gray-300 bg-surface/80 hover:bg-surface border border-white/15 hover:border-white/30 rounded-lg transition-all duration-300 hover:text-white flex items-center gap-2 active:scale-95"
              >
                <Layers className="w-4 h-4 text-violet-400" />
                VIEW PROJECTS
              </a>
            </div>

            {/* Micro details */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5 font-mono text-[11px] text-gray-500">
              <div>
                <div className="text-white font-semibold">STUDENT-RUN</div>
                <div>Technical Collective</div>
              </div>
              <div>
                <div className="text-white font-semibold">PRACTICAL</div>
                <div>Real-World Scope</div>
              </div>
              <div>
                <div className="text-white font-semibold">MENTORSHIP</div>
                <div>Peer & Industry</div>
              </div>
            </div>

          </div>

          {/* Right Hero Interactive Core Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl glass-panel border border-white/10 p-2 sm:p-4 overflow-hidden shadow-2xl shadow-cyan-950/30">
              <HeroVisual />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
