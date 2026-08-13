import React from 'react';
import { X, ExternalLink, Terminal, CheckCircle2, Cpu, Code, Layers } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Backdrop click listener */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Dialog Content */}
      <div className="relative w-full max-w-3xl glass-panel bg-surface-card border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto">
        
        {/* Modal Top Bar */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs mb-2">
              <span className="text-cyan-400 font-bold">PROJECT {project.number}</span>
              <span className="text-gray-500">•</span>
              <span className="px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300">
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
            <h3 className="text-2xl sm:text-3xl font-bold text-white font-mono">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-surface border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="py-6 space-y-6">
          
          {/* Overview */}
          <div>
            <div className="font-mono text-xs text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              SYSTEM OVERVIEW
            </div>
            <p className="text-gray-300 text-sm leading-relaxed font-light">
              {project.description}
            </p>
          </div>

          {/* Problem & Approach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-4 rounded-xl bg-surface/80 border border-white/5">
              <div className="font-mono text-xs text-violet-400 font-semibold mb-2">
                01. THE PROBLEM
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface/80 border border-white/5">
              <div className="font-mono text-xs text-cyan-400 font-semibold mb-2">
                02. THE APPROACH
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {project.approach}
              </p>
            </div>
          </div>

          {/* Architecture Highlights */}
          <div className="p-4 rounded-xl bg-surface-subtle border border-white/10 space-y-3">
            <div className="font-mono text-xs text-emerald-400 font-semibold flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              SYSTEM ARCHITECTURE HIGHLIGHTS
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs text-gray-300">
              {project.architecture.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div>
            <div className="font-mono text-xs text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400" />
              TECHNOLOGY STACK
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Expected / Achieved Outcome */}
          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30">
            <div className="font-mono text-xs text-cyan-400 font-bold mb-1">
              EXPECTED OUTCOME & IMPACT
            </div>
            <p className="text-xs text-gray-200 font-light leading-relaxed">
              {project.outcome}
            </p>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>DEMO ARCHITECTURE PREVIEW</span>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-surface border border-white/15 text-white hover:bg-white/10 transition-colors"
          >
            CLOSE PANEL
          </button>
        </div>

      </div>
    </div>
  );
};
