import React from 'react';
import { Cpu, Database, ArrowLeftRight, Sparkles, Network } from 'lucide-react';

export const Collaboration: React.FC = () => {
  return (
    <section className="py-20 bg-[#030407] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-violet-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Card wrapper */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 relative overflow-hidden text-center max-w-4xl mx-auto">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 font-mono text-xs uppercase tracking-widest mb-6">
            <Network className="w-3.5 h-3.5" /> SYNERGY & INITIATIVES
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            BETTER <span className="text-gradient">TOGETHER.</span>
          </h2>

          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed mb-10">
            DJS Compute collaborates closely with its sister Data Science committee on joint initiatives, interdisciplinary projects, and technical exploration.
          </p>

          {/* Visual Connection Node Flow */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 my-8 p-6 rounded-2xl bg-surface/60 border border-white/5">
            
            {/* Left Node: DJS Compute */}
            <div className="flex items-center gap-3 glass-card px-6 py-4 rounded-xl border border-cyan-500/30">
              <Cpu className="w-6 h-6 text-cyan-400" />
              <div className="text-left font-mono">
                <div className="text-sm font-bold text-white">DJS COMPUTE</div>
                <div className="text-[10px] text-cyan-400">ENGINEERING & SYSTEMS</div>
              </div>
            </div>

            {/* Connecting Animated Beam */}
            <div className="flex items-center gap-2 text-violet-400 font-mono text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              <ArrowLeftRight className="w-6 h-6 animate-pulse text-violet-400" />
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-ping"></span>
            </div>

            {/* Right Node: Sister Data Science Committee */}
            <div className="flex items-center gap-3 glass-card px-6 py-4 rounded-xl border border-violet-500/30">
              <Database className="w-6 h-6 text-violet-400" />
              <div className="text-left font-mono">
                <div className="text-sm font-bold text-white">DATA SCIENCE</div>
                <div className="text-[10px] text-violet-400">SISTER COMMITTEE</div>
              </div>
            </div>

          </div>

          <div className="pt-4 font-mono text-xs text-gray-400">
            // SHARED GOAL: EXPANDING TECHNICAL BOUNDARIES FOR ALL STUDENTS
          </div>

        </div>

      </div>
    </section>
  );
};
