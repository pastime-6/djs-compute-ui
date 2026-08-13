import React, { useState } from 'react';
import { Globe, Database, Brain, ArrowUpRight, Code, Terminal, Layers } from 'lucide-react';

export const Domains: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const domains = [
    {
      id: "web",
      number: "01",
      title: "WEB ENGINEERING",
      description: "Designing scalable, responsive, and high-performance digital experiences built for speed, security, and exceptional user interaction.",
      technologies: ["React", "Next.js", "JavaScript", "TypeScript", "Node.js", "Tailwind CSS", "GraphQL", "WebSockets"],
      icon: Globe,
      accent: "cyan",
      glowColor: "rgba(0, 240, 255, 0.2)",
      borderColor: "group-hover:border-cyan-500/50",
      focusAreas: ["Frontend Architecture", "Backend APIs", "Full Stack Systems", "UI/UX Design Systems"]
    },
    {
      id: "data",
      number: "02",
      title: "DATA SCIENCE",
      description: "Turning raw information into meaningful insights, predictive analytics, and intelligent decisions through rigorous data pipelines.",
      technologies: ["Python", "Pandas", "NumPy", "SQL", "Data Visualization", "Scikit-Learn", "ETL Pipelines", "Tableau"],
      icon: Database,
      accent: "emerald",
      glowColor: "rgba(16, 185, 129, 0.2)",
      borderColor: "group-hover:border-emerald-500/50",
      focusAreas: ["Exploratory Analytics", "Predictive Modeling", "Big Data Wrangling", "Statistical Inference"]
    },
    {
      id: "ai",
      number: "03",
      title: "ARTIFICIAL INTELLIGENCE",
      description: "Exploring intelligent systems, deep neural networks, natural language processing, and computer vision models.",
      technologies: ["Python", "Machine Learning", "Deep Learning", "NLP", "Computer Vision", "PyTorch", "TensorFlow", "OpenCV"],
      icon: Brain,
      accent: "violet",
      glowColor: "rgba(139, 92, 246, 0.2)",
      borderColor: "group-hover:border-violet-500/50",
      focusAreas: ["Neural Networks", "LLM Integration", "Computer Vision", "Reinforcement Learning"]
    },
  ];

  return (
    <section id="domains" className="py-24 bg-[#030407] relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
              // TECHNICAL TRACKS
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              CHOOSE YOUR <span className="text-gradient">STACK.</span>
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md">
            Three core tracks tailored for specialized engineering mastery, hands-on experimentation, and real-world project deployment.
          </p>
        </div>

        {/* 3 Large Interactive Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {domains.map((domain) => {
            const Icon = domain.icon;
            const isHovered = hoveredCard === domain.id;

            return (
              <div
                key={domain.id}
                onMouseEnter={() => setHoveredCard(domain.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`glass-panel p-8 rounded-2xl border border-white/10 relative group transition-all duration-300 flex flex-col justify-between cursor-pointer ${domain.borderColor}`}
                style={{
                  boxShadow: isHovered ? `0 0 35px ${domain.glowColor}` : 'none',
                  transform: isHovered ? 'translateY(-4px)' : 'none',
                }}
              >
                <div>
                  {/* Top Row: Track Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-sm font-bold text-gray-500 group-hover:text-cyan-400 transition-colors">
                      CARD {domain.number}
                    </span>
                    <div
                      className={`p-3 rounded-xl border border-white/10 bg-surface/80 group-hover:scale-110 transition-transform ${
                        domain.accent === 'cyan'
                          ? 'text-cyan-400 group-hover:bg-cyan-500/10'
                          : domain.accent === 'emerald'
                          ? 'text-emerald-400 group-hover:bg-emerald-500/10'
                          : 'text-violet-400 group-hover:bg-violet-500/10'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold font-mono text-white mb-3 group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                    {domain.title}
                    <ArrowUpRight className="w-5 h-5 text-gray-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </h3>

                  <p className="text-gray-400 text-sm font-light leading-relaxed mb-6">
                    {domain.description}
                  </p>

                  {/* Focus areas */}
                  <div className="mb-6 space-y-2">
                    <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">
                      CORE FOCUS AREAS
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 font-mono text-xs text-gray-300">
                      {domain.focusAreas.map((area, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80" />
                          <span>{area}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tech Pills */}
                <div>
                  <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-3">
                    FEATURED TECHNOLOGIES
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {domain.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-md font-mono text-xs bg-white/5 border border-white/10 text-gray-300 group-hover:border-white/20 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
