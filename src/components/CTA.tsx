import React from 'react';
import { ArrowRight, Terminal, Sparkles, Layers } from 'lucide-react';

interface CTAProps {
  onOpenJoinModal: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onOpenJoinModal }) => {
  return (
    <section id="contact" className="py-24 bg-[#030407] relative overflow-hidden bg-grid">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-cyan-500/20 to-violet-500/20 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Card Wrapper */}
        <div className="glass-panel p-10 sm:p-16 rounded-3xl border border-cyan-500/30 shadow-[0_0_50px_rgba(0,240,255,0.15)] relative overflow-hidden max-w-5xl mx-auto">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            MEMBERSHIP & ADMISSIONS 2026
          </div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-4 leading-tight">
            READY TO <span className="text-gradient">COMPUTE?</span>
          </h2>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-cyan-300 font-mono font-light tracking-wider mb-8">
            Learn. Build. Experiment. Ship.
          </p>

          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed mb-10">
            Join a collective of passionate student engineers, researchers, and developers working on real-world projects and technical mastery.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenJoinModal}
              className="relative inline-flex items-center justify-center px-8 py-4 text-xs font-mono font-bold tracking-widest text-black bg-cyan-400 rounded-xl overflow-hidden group hover:bg-cyan-300 transition-all duration-300 shadow-[0_0_30px_rgba(0,240,255,0.5)] active:scale-95"
            >
              <span className="flex items-center gap-2">
                JOIN DJS COMPUTE
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

            <a
              href="#projects"
              className="px-8 py-4 text-xs font-mono font-bold tracking-widest text-gray-300 bg-surface/80 hover:bg-surface border border-white/15 hover:border-white/30 rounded-xl transition-all duration-300 hover:text-white flex items-center gap-2 active:scale-95"
            >
              <Layers className="w-4 h-4 text-violet-400" />
              EXPLORE OUR WORK
            </a>
          </div>

          {/* Bottom Telemetry Bar */}
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-gray-400">
            <span>STATUS: <strong className="text-emerald-400">RECRUITMENT ACTIVE</strong></span>
            <span>•</span>
            <span>TRACKS: <strong className="text-cyan-400">WEB / DATA / AI</strong></span>
            <span>•</span>
            <span>SCOPE: <strong className="text-violet-400">REAL-WORLD PROJECTS</strong></span>
          </div>

        </div>

      </div>
    </section>
  );
};
