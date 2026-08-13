import React, { useState } from 'react';
import { Target, Users, Code, Cpu, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  const [activePillar, setActivePillar] = useState<number>(0);

  const pillars = [
    {
      number: "01",
      title: "REAL-WORLD PROJECTS",
      short: "Bridging campus knowledge and production engineering",
      description: "DJS Compute acquires external company projects and engineering problems, allowing students to design, implement, and deploy production-ready solutions.",
      icon: Target,
    },
    {
      number: "02",
      title: "MENTORSHIP",
      short: "Structured growth from senior peers and industry mentors",
      description: "Hands-on guidance and regular feedback loops empower junior students to master modern stacks, overcome technical roadblocks, and write clean code.",
      icon: Users,
    },
    {
      number: "03",
      title: "TECHNICAL EXCELLENCE",
      short: "High standards in architecture, code quality, and performance",
      description: "We emphasize sound software principles, robust system design, optimized algorithms, and continuous integration across all domains.",
      icon: Code,
    },
    {
      number: "04",
      title: "COLLABORATION",
      short: "Cross-functional teams building complex systems together",
      description: "Engineers, data scientists, and AI researchers collaborate seamlessly in agile sprints to tackle complex end-to-end challenges.",
      icon: Cpu,
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#030407] relative overflow-hidden">
      {/* Glow ambient background */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
              // ABOUT DJS COMPUTE
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              MORE THAN A <span className="text-gradient">COMMITTEE.</span>
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md">
            A student-run engineering lab bridging academic learning with production-grade technology delivery.
          </p>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column Statement Card */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-panel p-8 sm:p-10 rounded-2xl border border-white/10 space-y-8 relative overflow-hidden group">
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl group-hover:bg-cyan-500/20 transition-all duration-500" />
            
            <div className="space-y-6">
              <span className="inline-block font-mono text-[10px] px-3 py-1 rounded bg-white/5 border border-white/10 text-cyan-400 uppercase tracking-widest">
                CORE MANIFESTO
              </span>

              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                Where students transition from classroom theory to practical, production-grade engineering.
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed font-light">
                DJS Compute brings real-world external projects from organizations to students. We train and mentor students across Web Engineering, Data Science, and Artificial Intelligence through experimentation, teamwork, and technical rigor.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3 font-mono text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Industry-Standard Project Workflows</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Peer & Specialist Mentorship</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>End-to-End System Deployment</span>
              </div>
            </div>
          </div>

          {/* Right Column Pillars */}
          <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const isSelected = activePillar === index;

              return (
                <div
                  key={pillar.number}
                  onMouseEnter={() => setActivePillar(index)}
                  className={`p-6 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'glass-card border-cyan-500/50 bg-surface-card shadow-[0_0_30px_rgba(0,240,255,0.1)]'
                      : 'bg-surface/50 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-sm font-bold text-cyan-400 pt-0.5">
                        {pillar.number}
                      </span>
                      <div>
                        <h4 className="font-mono text-base font-bold text-white tracking-wider flex items-center gap-2">
                          {pillar.title}
                        </h4>
                        <p className="text-xs text-gray-400 mt-1 font-sans">
                          {pillar.short}
                        </p>
                      </div>
                    </div>

                    <div className={`p-2 rounded-lg border ${isSelected ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400' : 'bg-white/5 border-white/10 text-gray-400'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {isSelected && (
                    <div className="mt-4 pt-4 border-t border-white/10 text-xs text-gray-300 font-light leading-relaxed animate-fadeIn">
                      {pillar.description}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
