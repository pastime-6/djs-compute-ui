import React, { useState } from 'react';
import { Cpu, Globe, Database, Brain, Users, FolderGit2, Zap } from 'lucide-react';

export const DataVisual: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string>('COMPUTE');

  const nodes = [
    {
      id: "WEB",
      title: "WEB ENGINEERING",
      icon: Globe,
      color: "#00F0FF",
      description: "Delivering responsive interfaces, serverless APIs, and resilient web infrastructure.",
      angle: 0, // 0 deg (Right)
    },
    {
      id: "DATA",
      title: "DATA SCIENCE",
      icon: Database,
      color: "#10B981",
      description: "Structuring high-volume telemetry, ETL pipelines, and exploratory data analytics.",
      angle: 72, // 72 deg
    },
    {
      id: "AI",
      title: "ARTIFICIAL INTELLIGENCE",
      icon: Brain,
      color: "#8B5CF6",
      description: "Deploying machine learning models, computer vision, and NLP intelligence engines.",
      angle: 144, // 144 deg
    },
    {
      id: "PEOPLE",
      title: "STUDENTS & MENTORS",
      icon: Users,
      color: "#F59E0B",
      description: "Empowering motivated student engineers through collaborative peer mentorship.",
      angle: 216, // 216 deg
    },
    {
      id: "PROJECTS",
      title: "REAL-WORLD PROJECTS",
      icon: FolderGit2,
      color: "#EC4899",
      description: "Executing real industry challenges, client deliverables, and open-source systems.",
      angle: 288, // 288 deg
    },
  ];

  const activeNodeInfo = nodes.find(n => n.id === selectedNode) || {
    id: "COMPUTE",
    title: "DJS COMPUTE CORE",
    icon: Cpu,
    color: "#00F0FF",
    description: "The central nexus connecting students, specialized tech domains, industry challenges, and peer mentorship into an operational engine."
  };

  return (
    <section className="py-24 bg-surface-subtle relative overflow-hidden border-y border-white/5">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
            // INTERACTIVE SYSTEM MAP
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            WHERE DATA BECOMES <span className="text-gradient">POSSIBILITY.</span>
          </h2>
          <p className="text-gray-400 text-sm font-light">
            Interact with the compute network below to explore how DJS Compute unifies domains, people, and practical engineering solutions.
          </p>
        </div>

        {/* Interactive Visualization Node Graph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Node Graph Display (Left 7 Cols) */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-10 rounded-2xl border border-white/10 relative min-h-[420px] flex items-center justify-center">
            
            {/* SVG Connecting Vector Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 400">
              {/* Lines from center (250, 200) to surrounding positions */}
              <line x1="250" y1="200" x2="390" y2="200" stroke="#00F0FF" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="250" y1="200" x2="310" y2="330" stroke="#10B981" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="250" y1="200" x2="140" y2="310" stroke="#8B5CF6" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="250" y1="200" x2="130" y2="120" stroke="#F59E0B" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="250" y1="200" x2="290" y2="80" stroke="#EC4899" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="4 4" />
            </svg>

            {/* Central Node: COMPUTE */}
            <button
              onClick={() => setSelectedNode('COMPUTE')}
              className={`absolute z-20 w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 ${
                selectedNode === 'COMPUTE'
                  ? 'bg-cyan-500/20 border-2 border-cyan-400 shadow-[0_0_40px_rgba(0,240,255,0.6)] scale-110'
                  : 'bg-surface border border-white/20 hover:border-cyan-400'
              }`}
            >
              <Cpu className="w-8 h-8 text-cyan-400 animate-pulse" />
              <span className="font-mono text-[10px] font-bold text-white mt-1">COMPUTE</span>
            </button>

            {/* Node 1: WEB (Right) */}
            <button
              onClick={() => setSelectedNode('WEB')}
              className={`absolute top-1/2 -translate-y-1/2 right-6 sm:right-12 z-20 p-4 rounded-xl flex items-center gap-3 transition-all ${
                selectedNode === 'WEB'
                  ? 'bg-cyan-500/20 border border-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.4)] scale-105'
                  : 'glass-card border-white/10 hover:border-white/30'
              }`}
            >
              <Globe className="w-5 h-5 text-cyan-400" />
              <span className="font-mono text-xs font-bold text-white hidden sm:inline">WEB</span>
            </button>

            {/* Node 2: DATA (Bottom Right) */}
            <button
              onClick={() => setSelectedNode('DATA')}
              className={`absolute bottom-6 right-16 sm:right-28 z-20 p-4 rounded-xl flex items-center gap-3 transition-all ${
                selectedNode === 'DATA'
                  ? 'bg-emerald-500/20 border border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.4)] scale-105'
                  : 'glass-card border-white/10 hover:border-white/30'
              }`}
            >
              <Database className="w-5 h-5 text-emerald-400" />
              <span className="font-mono text-xs font-bold text-white hidden sm:inline">DATA</span>
            </button>

            {/* Node 3: AI (Bottom Left) */}
            <button
              onClick={() => setSelectedNode('AI')}
              className={`absolute bottom-8 left-12 sm:left-20 z-20 p-4 rounded-xl flex items-center gap-3 transition-all ${
                selectedNode === 'AI'
                  ? 'bg-violet-500/20 border border-violet-400 shadow-[0_0_25px_rgba(139,92,246,0.4)] scale-105'
                  : 'glass-card border-white/10 hover:border-white/30'
              }`}
            >
              <Brain className="w-5 h-5 text-violet-400" />
              <span className="font-mono text-xs font-bold text-white hidden sm:inline">AI</span>
            </button>

            {/* Node 4: PEOPLE (Top Left) */}
            <button
              onClick={() => setSelectedNode('PEOPLE')}
              className={`absolute top-10 left-10 sm:left-16 z-20 p-4 rounded-xl flex items-center gap-3 transition-all ${
                selectedNode === 'PEOPLE'
                  ? 'bg-amber-500/20 border border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.4)] scale-105'
                  : 'glass-card border-white/10 hover:border-white/30'
              }`}
            >
              <Users className="w-5 h-5 text-amber-400" />
              <span className="font-mono text-xs font-bold text-white hidden sm:inline">PEOPLE</span>
            </button>

            {/* Node 5: PROJECTS (Top Right) */}
            <button
              onClick={() => setSelectedNode('PROJECTS')}
              className={`absolute top-8 right-16 sm:right-24 z-20 p-4 rounded-xl flex items-center gap-3 transition-all ${
                selectedNode === 'PROJECTS'
                  ? 'bg-pink-500/20 border border-pink-400 shadow-[0_0_25px_rgba(236,72,153,0.4)] scale-105'
                  : 'glass-card border-white/10 hover:border-white/30'
              }`}
            >
              <FolderGit2 className="w-5 h-5 text-pink-400" />
              <span className="font-mono text-xs font-bold text-white hidden sm:inline">PROJECTS</span>
            </button>

          </div>

          {/* Node Inspector Info Panel (Right 5 Cols) */}
          <div className="lg:col-span-5 glass-panel p-8 rounded-2xl border border-white/10 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest">
                  // NODE TELEMETRY
                </span>
                <span className="px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono text-[10px]">
                  LINKED
                </span>
              </div>

              <h3 className="text-2xl font-bold font-mono text-white flex items-center gap-3">
                {activeNodeInfo.title}
              </h3>

              <p className="text-gray-300 text-sm font-light leading-relaxed">
                {activeNodeInfo.description}
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3 font-mono text-xs text-gray-400">
              <div className="flex justify-between">
                <span>CONNECTION PATH:</span>
                <span className="text-cyan-400">COMPUTE ↔ {activeNodeInfo.id}</span>
              </div>
              <div className="flex justify-between">
                <span>LATENCY:</span>
                <span className="text-emerald-400">&lt; 1ms (DIRECT)</span>
              </div>
              <div className="flex justify-between">
                <span>COLLABORATION:</span>
                <span className="text-white">ACTIVE</span>
              </div>
            </div>

            <div className="font-mono text-[11px] text-gray-500 text-center pt-2">
              Click any node in the map to inspect connection dynamics
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
