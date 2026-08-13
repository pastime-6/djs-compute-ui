import React from 'react';
import { StatItem } from '../types';
import { Layers, Users, Cpu, Network, Info } from 'lucide-react';

export const Stats: React.FC = () => {
  const statsList: StatItem[] = [
    {
      id: "projects",
      label: "REAL-WORLD PROJECTS",
      value: "XX+",
      isPlaceholder: true,
      description: "Industry-aligned student technical deliverables",
    },
    {
      id: "students",
      label: "STUDENTS TRAINED",
      value: "XX+",
      isPlaceholder: true,
      description: "Mentored across Web, Data Science & AI tracks",
    },
    {
      id: "domains",
      label: "TECH DOMAINS",
      value: "03",
      isPlaceholder: false,
      description: "Web Engineering, Data Science & Artificial Intelligence",
    },
    {
      id: "collaborations",
      label: "COLLABORATIONS",
      value: "XX+",
      isPlaceholder: true,
      description: "Joint initiatives with sister committee & partners",
    },
  ];

  return (
    <section className="py-20 bg-[#030407] relative overflow-hidden border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-12 gap-4">
          <div>
            <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-1">
              // IMPACT METRICS
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-mono tracking-tight">
              THE COMPUTE <span className="text-gradient">FOOTPRINT.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-white/10 text-gray-400 font-mono text-[11px]">
            <Info className="w-3.5 h-3.5 text-cyan-400" />
            <span>Labels marked with XX+ denote placeholder metric slots</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsList.map((stat) => (
            <div
              key={stat.id}
              className="glass-panel p-8 rounded-2xl border border-white/10 relative group hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-4xl sm:text-5xl font-black text-white group-hover:text-cyan-400 transition-colors drop-shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                  {stat.value}
                </div>
                <div className="font-mono text-xs font-bold text-gray-300 tracking-wider mt-3">
                  {stat.label}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 font-sans text-xs text-gray-400 font-light">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
