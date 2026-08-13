import React, { useState } from 'react';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { Layers, ArrowRight, ExternalLink, Filter, Cpu, Info } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>('ALL');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const projectsData: Project[] = [
    {
      id: "p1",
      number: "01",
      title: "Predictive Analytics Platform",
      domain: "DATA SCIENCE",
      status: "COMPLETED",
      description: "A machine learning pipeline processing time-series telemetry to forecast operational demand and detect anomalies in real-time.",
      tech: ["Python", "Pandas", "Scikit-Learn", "FastAPI", "Docker", "PostgreSQL"],
      problem: "Traditional rule-based monitoring caused high false-positive alert volumes and missed complex multi-variable drift patterns.",
      approach: "Built an automated feature store paired with gradient-boosted trees and LSTM autoencoders to continuously score streaming data.",
      architecture: [
        "Distributed Kafka Ingestion Stream",
        "FastAPI Asynchronous Inference Engine",
        "Automated Model Drift Monitoring",
        "Real-Time Telemetry Dashboard"
      ],
      outcome: "Reduced false-alarm alerts by 42% and provided predictive forecasting 6 hours ahead of anomaly occurrence."
    },
    {
      id: "p2",
      number: "02",
      title: "AI-Powered Document Intelligence",
      domain: "ARTIFICIAL INTELLIGENCE",
      status: "ONGOING",
      description: "An end-to-end OCR and LLM pipeline that extracts key entities, summarizes dense documentation, and verifies compliance rules.",
      tech: ["Python", "PyTorch", "OpenCV", "LangChain", "Transformers", "React"],
      problem: "Manual verification of heterogeneous technical contracts was time-intensive and error-prone.",
      approach: "Integrated vision transformer layout extraction with domain-tuned LLM retrieval-augmented generation (RAG).",
      architecture: [
        "LayoutLMv3 Bounding-Box Detection",
        "Vector Index Retrieval (Qdrant)",
        "Structured Schema JSON Output",
        "React Interactive Document Viewer"
      ],
      outcome: "Streamlined multi-page document audits down from 45 minutes to under 30 seconds with 94%+ accuracy."
    },
    {
      id: "p3",
      number: "03",
      title: "Scalable Student Platform",
      domain: "WEB ENGINEERING",
      status: "ONGOING",
      description: "A high-concurrency web application handling project submissions, interactive code reviews, peer feedback, and mentorship tracking.",
      tech: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Redis"],
      problem: "Legacy student portals failed under peak load during assignment submissions and lacked real-time collaborative code review.",
      approach: "Architected a serverless microservices setup with Redis caching, server-sent events for live notifications, and responsive UI.",
      architecture: [
        "Next.js App Router & Server Actions",
        "Redis Pub/Sub Event Bus",
        "Role-Based Access Control (RBAC)",
        "Optimized Edge CDN Caching"
      ],
      outcome: "Capable of handling 10,000+ concurrent requests with sub-100ms response latencies."
    },
    {
      id: "p4",
      number: "04",
      title: "Autonomous Edge Compute Hub",
      domain: "EMBEDDED AI",
      status: "RECENT",
      description: "A lightweight embedded vision module processing localized camera streams on micro-servers without cloud latency dependencies.",
      tech: ["Python", "C++", "OpenCV", "TensorRT", "MQTT", "Docker"],
      problem: "Cloud inference latency was unsuitable for real-time safety monitoring in bandwidth-constrained environments.",
      approach: "Quantized deep learning models to INT8 precision and deployed them directly on Raspberry Pi & Jetson Nano edge boards.",
      architecture: [
        "TensorRT Model Optimization",
        "Hardware-Accelerated Frame Capture",
        "Low-Bandwidth MQTT Telemetry",
        "Local Fail-Safe Control Circuit"
      ],
      outcome: "Achieved 30 FPS inference locally with less than 15ms total system latency."
    }
  ];

  const filterDomains = ['ALL', 'WEB ENGINEERING', 'DATA SCIENCE', 'ARTIFICIAL INTELLIGENCE'];

  const filteredProjects = selectedDomain === 'ALL'
    ? projectsData
    : projectsData.filter(p => p.domain === selectedDomain);

  return (
    <section id="projects" className="py-24 bg-surface-subtle relative overflow-hidden border-y border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-2">
              // PRODUCTION SYSTEMS & INITIATIVES
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              FROM CLASSROOM TO <span className="text-gradient">REAL WORLD.</span>
            </h2>
          </div>

          {/* Transparent Disclaimer Badge */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface border border-white/10 font-mono text-xs text-gray-400 max-w-md">
            <Info className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <span>
              <strong className="text-white">Note:</strong> Displaying example & demonstration project architectures illustrating DJS Compute engineering scope.
            </span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-white/10">
          <span className="font-mono text-xs text-gray-500 mr-2 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" /> FILTER:
          </span>
          {filterDomains.map((domain) => (
            <button
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              className={`px-4 py-1.5 rounded-lg font-mono text-xs tracking-wider transition-all ${
                selectedDomain === domain
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,240,255,0.15)]'
                  : 'bg-surface/50 text-gray-400 hover:text-white border border-white/5 hover:border-white/15'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveModalProject(project)}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col justify-between group cursor-pointer hover:border-cyan-500/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="space-y-6">
                
                {/* Header info */}
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-cyan-400 font-bold">PROJECT {project.number}</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300 text-[10px]">
                      {project.domain}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                        project.status === 'COMPLETED'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                          : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-mono text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                    {project.title}
                    <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-light mt-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded font-mono text-[11px] bg-white/5 border border-white/10 text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>

              {/* Card Footer Click prompt */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs text-gray-400 group-hover:text-cyan-400 transition-colors">
                <span>VIEW ARCHITECTURE & DETAILS</span>
                <span className="font-bold">EXPAND PANEL →</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Expandable Project Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
