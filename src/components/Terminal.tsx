import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, Play, RefreshCw, CornerDownLeft } from 'lucide-react';
import { TerminalLog } from '../types';

interface TerminalProps {
  onOpenJoinModal: () => void;
}

export const TerminalSection: React.FC<TerminalProps> = ({ onOpenJoinModal }) => {
  const [inputVal, setInputVal] = useState('');
  const [logs, setLogs] = useState<TerminalLog[]>([
    {
      id: '1',
      command: 'compute.init()',
      output: [
        'INITIALIZING DJS COMPUTE RUNTIME v2.4...',
        'SYSTEM: ONLINE [STABLE]',
        'CONNECTING TO DOMAIN NODES...',
        'WEB_ENGINEERING ........ [READY]',
        'DATA_SCIENCE ........... [READY]',
        'ARTIFICIAL_INTELLIGENCE  [READY]',
        'ALL SYSTEMS OPERATIONAL. Type "help" for available commands.'
      ],
      timestamp: '10:00:00',
      type: 'success',
    }
  ]);

  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    const time = new Date().toLocaleTimeString();
    let newOutput: string | string[] = [];

    switch (cmd) {
      case 'help':
        newOutput = [
          'AVAILABLE COMMANDS:',
          '  domains   - View technical domain status',
          '  projects  - List active demo engineering projects',
          '  status    - Check compute cluster health metrics',
          '  join      - Trigger membership recruitment modal',
          '  matrix    - Execute matrix visual diagnostic',
          '  clear     - Clear current terminal buffer',
        ];
        break;
      case 'domains':
        newOutput = [
          'DOMAINS STATUS:',
          '  1. WEB ENGINEERING     [ONLINE] - React / Next.js / TypeScript / APIs',
          '  2. DATA SCIENCE        [ONLINE] - Python / Pandas / ETL / Analytics',
          '  3. ARTIFICIAL INTEL.   [ONLINE] - PyTorch / Vision / LLM / NLP',
        ];
        break;
      case 'projects':
        newOutput = [
          'RECENT PROJECT BLUEPRINTS:',
          '  P-01: Predictive Analytics Platform [COMPLETED]',
          '  P-02: AI-Powered Document Intelligence [ONGOING]',
          '  P-03: Scalable Student Platform [ONGOING]',
          '  P-04: Autonomous Edge Compute Hub [RECENT]',
        ];
        break;
      case 'status':
        newOutput = [
          'COMPUTE RUNTIME HEALTH:',
          '  Cluster Uptime: 99.98%',
          '  Mentorship Engine: ACTIVE',
          '  Student Pipeline: OPERATIONAL',
          '  Environment: PRODUCTION-READY',
        ];
        break;
      case 'matrix':
        newOutput = [
          '01000011 01001111 01001101 01010000 01010101 01010100 01000101',
          'FOLLOW THE WHITE RABBIT... DJS COMPUTE CORE ACTIVE',
        ];
        break;
      case 'join':
        newOutput = 'OPENING JOIN DJS COMPUTE MODAL...';
        onOpenJoinModal();
        break;
      case 'clear':
        setLogs([]);
        setInputVal('');
        return;
      default:
        newOutput = `Command not recognized: "${cmd}". Type "help" for a list of valid commands.`;
    }

    setLogs((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        command: cmd,
        output: newOutput,
        timestamp: time,
        type: cmd === 'help' || cmd === 'status' ? 'success' : 'user',
      },
    ]);

    setInputVal('');
  };

  return (
    <section className="py-24 bg-surface-subtle relative overflow-hidden border-y border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-10 space-y-3">
          <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase flex items-center justify-center gap-2">
            <TerminalIcon className="w-4 h-4 text-cyan-400" />
            INTERACTIVE SHELL
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            COMPUTE <span className="text-gradient">CONSOLE.</span>
          </h2>
          <p className="text-gray-400 text-xs font-mono">
            Execute commands directly in the simulated DJS Compute terminal shell below.
          </p>
        </div>

        {/* Terminal Window Box */}
        <div className="glass-panel bg-[#05070D] border border-white/15 rounded-2xl overflow-hidden shadow-2xl">
          
          {/* Terminal Window Top Bar */}
          <div className="px-4 py-3 bg-[#0A0D17] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="font-mono text-xs text-gray-400 ml-2">bash - djs-compute@core:~</span>
            </div>

            <div className="flex items-center gap-3 font-mono text-[10px] text-gray-400">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                CLI ACTIVE
              </span>
              <button
                onClick={() => setLogs([])}
                className="hover:text-cyan-400 transition-colors p-1"
                title="Clear buffer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Terminal Logs Output */}
          <div
            ref={logContainerRef}
            className="p-6 font-mono text-xs space-y-4 max-h-[360px] overflow-y-auto bg-black/40 selection:bg-cyan-500/30"
          >
            {logs.map((log) => (
              <div key={log.id} className="space-y-1">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                  <span>djs-compute@core:~$</span>
                  <span className="text-white">{log.command}</span>
                </div>

                {Array.isArray(log.output) ? (
                  <div className="pl-4 space-y-0.5 text-gray-300">
                    {log.output.map((line, idx) => (
                      <div
                        key={idx}
                        className={
                          line.includes('[READY]') || line.includes('OPERATIONAL')
                            ? 'text-emerald-400'
                            : line.includes('STATUS:') || line.includes('AVAILABLE')
                            ? 'text-cyan-300 font-bold'
                            : 'text-gray-400'
                        }
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="pl-4 text-emerald-400">{log.output}</div>
                )}
              </div>
            ))}
          </div>

          {/* Terminal Command Input Form */}
          <form onSubmit={handleCommandSubmit} className="p-3 bg-[#0A0D17] border-t border-white/10 flex items-center gap-3">
            <span className="font-mono text-xs text-cyan-400 font-bold pl-2">$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type 'help', 'domains', 'projects', 'status'..."
              className="w-full bg-transparent font-mono text-xs text-white placeholder-gray-500 focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 font-mono text-xs flex items-center gap-1 transition-colors"
            >
              RUN
              <CornerDownLeft className="w-3 h-3" />
            </button>
          </form>

        </div>

      </div>
    </section>
  );
};
