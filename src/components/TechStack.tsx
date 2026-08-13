import React, { useState } from 'react';
import { Cpu, Terminal, Sparkles, Filter } from 'lucide-react';

export const TechStack: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const techItems = [
    { name: 'REACT', category: 'WEB', desc: 'Component Architecture & UI State' },
    { name: 'NEXT.JS', category: 'WEB', desc: 'SSR, Server Actions & Edge Performance' },
    { name: 'TYPESCRIPT', category: 'LANGUAGES', desc: 'Type-Safe Software Engineering' },
    { name: 'PYTHON', category: 'LANGUAGES', desc: 'Data Science, ML & Scripting' },
    { name: 'NODE.JS', category: 'WEB', desc: 'Scalable Asynchronous Microservices' },
    { name: 'JAVA', category: 'LANGUAGES', desc: 'Object-Oriented Enterprise Logic' },
    { name: 'PANDAS', category: 'DATA', desc: 'High-Performance Data Wrangling' },
    { name: 'NUMPY', category: 'DATA', desc: 'Vectorized Numerical Computation' },
    { name: 'TENSORFLOW', category: 'AI', desc: 'Deep Learning & Neural Networks' },
    { name: 'PYTORCH', category: 'AI', desc: 'Dynamic Graph Deep Learning' },
    { name: 'SQL', category: 'DATA', desc: 'Relational Database Queries & Schema' },
    { name: 'FASTAPI', category: 'WEB', desc: 'High-Speed Async Python APIs' },
    { name: 'DOCKER', category: 'INFRA', desc: 'Containerized Microservice Runtime' },
    { name: 'GIT', category: 'TOOLS', desc: 'Distributed Version Control' },
    { name: 'GITHUB', category: 'TOOLS', desc: 'Collaborative CI/CD & Code Audits' },
    { name: 'OPENCV', category: 'AI', desc: 'Real-Time Computer Vision' },
    { name: 'REDIS', category: 'INFRA', desc: 'In-Memory Data Structure Store' },
    { name: 'TAILWIND', category: 'WEB', desc: 'Utility-First Design System' },
  ];

  const categories = ['ALL', 'LANGUAGES', 'WEB', 'DATA', 'AI', 'INFRA', 'TOOLS'];

  const filteredTech = activeCategory === 'ALL'
    ? techItems
    : techItems.filter(t => t.category === activeCategory);

  return (
    <section className="py-24 bg-[#030407] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-violet-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
            // TOOLING & ECOSYSTEM
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            THE TECH <span className="text-gradient">STACK.</span>
          </h2>
          <p className="text-gray-400 text-sm font-light">
            Modern, industry-standard technologies utilized across our projects, workshops, and student mentorship labs.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full font-mono text-xs tracking-wider transition-all ${
                activeCategory === cat
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                  : 'bg-surface/50 text-gray-400 hover:text-white border border-white/5 hover:border-white/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech Grid Tag Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredTech.map((tech) => (
            <div
              key={tech.name}
              className="glass-card p-4 rounded-xl border border-white/10 flex flex-col justify-between group hover:border-cyan-500/50 hover:bg-surface-card transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-center justify-between font-mono text-[9px] text-gray-500 mb-2">
                <span>{tech.category}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="font-mono text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                {tech.name}
              </div>

              <div className="text-[10px] text-gray-400 mt-2 font-light line-clamp-2">
                {tech.desc}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
