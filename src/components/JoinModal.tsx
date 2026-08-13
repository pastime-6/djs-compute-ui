import React, { useState } from 'react';
import { X, CheckCircle2, Cpu, Send, Sparkles } from 'lucide-react';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JoinModal: React.FC<JoinModalProps> = ({ isOpen, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [year, setYear] = useState('FE');
  const [track, setTrack] = useState('WEB ENGINEERING');
  const [profileUrl, setProfileUrl] = useState('');
  const [statement, setStatement] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFullName('');
    setProfileUrl('');
    setStatement('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      {/* Backdrop click listener */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Dialog box */}
      <div className="relative w-full max-w-xl glass-panel bg-surface-card border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl z-10">
        
        {/* Top bar */}
        <div className="flex items-start justify-between pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 mb-1">
              <Cpu className="w-4 h-4" />
              <span>APPLY TO DJS COMPUTE</span>
            </div>
            <h3 className="text-2xl font-bold font-mono text-white">
              JOIN THE COLLECTIVE
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-surface border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal content */}
        {submitted ? (
          <div className="py-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 animate-bounce" />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-bold font-mono text-white">
                APPLICATION RECEIVED!
              </h4>
              <p className="text-xs text-gray-300 font-mono">
                Thank you, <span className="text-cyan-400">{fullName || 'Engineer'}</span>. Your recruitment interest for the <span className="text-violet-400">{track}</span> track has been registered in the system pipeline.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface/80 border border-white/10 font-mono text-xs text-gray-400 text-left space-y-1">
              <div>STATUS: <span className="text-emerald-400">QUEUED FOR PEER REVIEW</span></div>
              <div>NEXT STEP: MENTORSHIP INTERVIEW NOTIFICATION</div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3 rounded-lg bg-cyan-400 text-black font-mono font-bold text-xs tracking-wider hover:bg-cyan-300 transition-colors"
            >
              DONE & RETURN
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="py-6 space-y-4">
            
            {/* Full Name */}
            <div>
              <label className="block font-mono text-xs text-gray-300 mb-1.5">
                FULL NAME *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Alex Sharma"
                className="w-full px-4 py-2.5 rounded-lg bg-surface border border-white/10 font-sans text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
              />
            </div>

            {/* Academic Year & Track */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs text-gray-300 mb-1.5">
                  ACADEMIC YEAR *
                </label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-surface border border-white/10 font-mono text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="FE">First Year (FE)</option>
                  <option value="SE">Second Year (SE)</option>
                  <option value="TE">Third Year (TE)</option>
                  <option value="BE">Final Year (BE)</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs text-gray-300 mb-1.5">
                  PREFERRED TRACK *
                </label>
                <select
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-surface border border-white/10 font-mono text-xs text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="WEB ENGINEERING">Web Engineering</option>
                  <option value="DATA SCIENCE">Data Science</option>
                  <option value="ARTIFICIAL INTELLIGENCE">Artificial Intelligence</option>
                  <option value="ALL TRACKS">All Engineering Tracks</option>
                </select>
              </div>
            </div>

            {/* Profile URL */}
            <div>
              <label className="block font-mono text-xs text-gray-300 mb-1.5">
                GITHUB / LINKEDIN / PORTFOLIO LINK
              </label>
              <input
                type="url"
                value={profileUrl}
                onChange={(e) => setProfileUrl(e.target.value)}
                placeholder="https://github.com/your-username"
                className="w-full px-4 py-2.5 rounded-lg bg-surface border border-white/10 font-mono text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
              />
            </div>

            {/* Why Join */}
            <div>
              <label className="block font-mono text-xs text-gray-300 mb-1.5">
                WHY DO YOU WANT TO BUILD WITH DJS COMPUTE?
              </label>
              <textarea
                rows={3}
                value={statement}
                onChange={(e) => setStatement(e.target.value)}
                placeholder="Briefly describe your technical interests and project goals..."
                className="w-full px-4 py-2.5 rounded-lg bg-surface border border-white/10 font-sans text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 resize-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-cyan-400 text-black font-mono font-bold text-xs tracking-widest hover:bg-cyan-300 transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)]"
              >
                SUBMIT APPLICATION
                <Send className="w-4 h-4" />
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
