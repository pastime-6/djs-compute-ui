import React from 'react';
import { BookOpen, Hammer, Users, Flame, ShieldCheck } from 'lucide-react';

export const Culture: React.FC = () => {
  const cultureCards = [
    {
      title: "LEARN",
      tagline: "Stay curious.",
      description: "Continuous learning and relentless technical curiosity are our baseline.",
      icon: BookOpen,
      color: "text-cyan-400",
      borderColor: "hover:border-cyan-500/40",
    },
    {
      title: "BUILD",
      tagline: "Turn ideas into systems.",
      description: "We focus on working code, robust architectures, and shipping actual software.",
      icon: Hammer,
      color: "text-emerald-400",
      borderColor: "hover:border-emerald-500/40",
    },
    {
      title: "COLLABORATE",
      tagline: "Build with people, not alone.",
      description: "Great engineering happens when diverse minds solve problems together.",
      icon: Users,
      color: "text-violet-400",
      borderColor: "hover:border-violet-500/40",
    },
    {
      title: "EXPERIMENT",
      tagline: "Break things. Learn faster.",
      description: "Embrace failure in dev environments as the fastest path to technical mastery.",
      icon: Flame,
      color: "text-amber-400",
      borderColor: "hover:border-amber-500/40",
    },
    {
      title: "LEAD",
      tagline: "Take ownership.",
      description: "Every member is empowered to take initiative and drive project success.",
      icon: ShieldCheck,
      color: "text-pink-400",
      borderColor: "hover:border-pink-500/40",
    },
  ];

  return (
    <section id="culture" className="py-24 bg-[#030407] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
              // ORGANIZATIONAL ETHOS
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              THE COMPUTE <span className="text-gradient">CULTURE.</span>
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md">
            Our shared principles that guide how we learn, engineer, collaborate, and innovate together.
          </p>
        </div>

        {/* Culture Cards Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {cultureCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-between group transition-all duration-300 ${card.borderColor}`}
              >
                <div>
                  <div className={`p-3 rounded-xl bg-white/5 border border-white/10 w-fit mb-6 ${card.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-mono text-xl font-bold text-white mb-1">
                    {card.title}
                  </h3>

                  <div className="font-mono text-xs text-cyan-400 font-semibold mb-3">
                    "{card.tagline}"
                  </div>

                  <p className="text-gray-400 text-xs font-light leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5 mt-6 font-mono text-[10px] text-gray-500 uppercase tracking-wider">
                  ETHOS PILLAR
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
