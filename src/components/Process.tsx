import React from 'react';
import { Search, BookOpen, Hammer, Rocket } from 'lucide-react';

export const Process: React.FC = () => {
  const stages = [
    {
      number: "01",
      title: "DISCOVER",
      subtitle: "Understand real-world problems.",
      description: "Analyze industry challenges, frame problem statements, and scope requirements before writing any code.",
      icon: Search,
      color: "from-cyan-500 to-blue-500",
    },
    {
      number: "02",
      title: "LEARN",
      subtitle: "Build the technical foundation.",
      description: "Master modern frameworks, algorithms, data pipelines, and design patterns through guided workshops.",
      icon: BookOpen,
      color: "from-blue-500 to-violet-500",
    },
    {
      number: "03",
      title: "BUILD",
      subtitle: "Work with teams and mentors.",
      description: "Collaborate in agile sprints, write clean modular code, execute peer reviews, and construct complete systems.",
      icon: Hammer,
      color: "from-violet-500 to-purple-500",
    },
    {
      number: "04",
      title: "DEPLOY",
      subtitle: "Turn ideas into practical solutions.",
      description: "Package applications, setup CI/CD pipelines, optimize compute efficiency, and deliver functional software.",
      icon: Rocket,
      color: "from-purple-500 to-emerald-500",
    },
  ];

  return (
    <section className="py-24 bg-surface-subtle relative overflow-hidden border-y border-white/5">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
            // ENGINEERING LIFECYCLE
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            HOW WE <span className="text-gradient">WORK.</span>
          </h2>
          <p className="text-gray-400 text-sm font-light">
            A structured four-step path that turns curious students into capable, production-ready engineers.
          </p>
        </div>

        {/* Process Stages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.number}
                className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col justify-between relative group hover:border-cyan-500/40 transition-all duration-300"
              >
                {/* Top header pill & icon */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                      {stage.number}
                    </span>
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 group-hover:text-cyan-400 group-hover:bg-cyan-500/10 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono text-xl font-bold text-white tracking-wider">
                      {stage.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-300 mt-1">
                      {stage.subtitle}
                    </p>
                  </div>

                  <p className="text-gray-400 text-xs leading-relaxed font-light pt-2">
                    {stage.description}
                  </p>
                </div>

                {/* Bottom line indicator */}
                <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-gray-500">
                  <span>STAGE {index + 1} OF 4</span>
                  <span className="group-hover:text-cyan-400 transition-colors">READY →</span>
                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};
