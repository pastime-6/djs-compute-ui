import React from 'react';
import { Cpu, Github, Linkedin, Instagram, Terminal, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Domains', href: '#domains' },
    { name: 'Projects', href: '#projects' },
    { name: 'Culture', href: '#culture' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#020305] border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info (5 Cols) */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-surface border border-white/10">
                <Cpu className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="font-mono text-base font-bold text-white tracking-wider">
                DJS COMPUTE
              </div>
            </a>

            <p className="text-gray-400 text-sm font-light leading-relaxed max-w-sm">
              Building the engineers of tomorrow through real-world projects, technical mentorship, experimentation, and modern technology.
            </p>

            {/* System status indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-white/10 font-mono text-xs text-gray-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>SYSTEM STATUS: <strong className="text-emerald-400">OPERATIONAL</strong></span>
            </div>
          </div>

          {/* Nav Links (4 Cols) */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest">
              // NAVIGATION
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs text-gray-400">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-cyan-400 transition-colors py-1 flex items-center gap-1.5"
                >
                  <span className="text-gray-600">›</span> {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Placeholders & Back to Top (3 Cols) */}
          <div className="md:col-span-3 space-y-4 flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest mb-3">
                // CONNECT
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-surface border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400 transition-colors"
                  aria-label="GitHub Placeholder"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-surface border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400 transition-colors"
                  aria-label="LinkedIn Placeholder"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-lg bg-surface border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400 transition-colors"
                  aria-label="Instagram Placeholder"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="px-4 py-2 rounded-lg glass-panel border border-white/10 font-mono text-xs text-gray-400 hover:text-cyan-400 hover:border-cyan-500/40 transition-all flex items-center justify-between w-fit gap-2"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between font-mono text-xs text-gray-400 gap-4">
          <div>
            © 2026 DJS Compute. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>BUILD WHAT'S NEXT</span>
            <span>•</span>
            <span>STUDENT TECHNICAL COMMITTEE</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
