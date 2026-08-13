import React, { useEffect, useRef } from 'react';
import { Terminal, Cpu, Zap, Activity } from 'lucide-react';

export const HeroVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 500);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 500);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Nodes for the compute core
    interface Node {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      label: string;
    }

    const labels = ['DATA', 'AI', 'CODE', 'NETWORKS', 'SYSTEMS', 'COMPUTE', 'MODEL', 'PIPELINE'];
    const nodes: Node[] = [];

    const numNodes = 24;
    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 3 + 2,
        color: i % 3 === 0 ? '#00F0FF' : i % 3 === 1 ? '#8B5CF6' : '#10B981',
        label: labels[i % labels.length],
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw central glowing core ring
      const centerX = width / 2;
      const centerY = height / 2;

      angle += 0.008;

      // Outer rotating ring 1
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle);
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, 140, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Outer rotating ring 2
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(-angle * 1.5);
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.2)';
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 14]);
      ctx.beginPath();
      ctx.arc(0, 0, 190, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Central core radial glow
      const gradient = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, 120);
      gradient.addColorStop(0, 'rgba(0, 240, 255, 0.25)');
      gradient.addColorStop(0.5, 'rgba(139, 92, 246, 0.1)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 120, 0, Math.PI * 2);
      ctx.fill();

      // Draw connecting lines between nodes
      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];
        
        // Move nodes
        nodeA.x += nodeA.vx;
        nodeA.y += nodeA.vy;

        // Bounce off bounds
        if (nodeA.x < 20 || nodeA.x > width - 20) nodeA.vx *= -1;
        if (nodeA.y < 20 || nodeA.y > height - 20) nodeA.vy *= -1;

        // Mouse attraction
        const dxMouse = mouseX - nodeA.x;
        const dyMouse = mouseY - nodeA.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < 120) {
          nodeA.x += (dxMouse / distMouse) * 0.4;
          nodeA.y += (dyMouse / distMouse) * 0.4;
        }

        // Draw connections
        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const dx = nodeB.x - nodeA.x;
          const dy = nodeB.y - nodeA.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.35;
            ctx.strokeStyle = nodeA.color === '#00F0FF' 
              ? `rgba(0, 240, 255, ${alpha})` 
              : `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes and labels
      nodes.forEach((node, idx) => {
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw small tech labels for specific nodes
        if (idx % 3 === 0) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
          ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillText(node.label, node.x + 8, node.y + 3);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (canvas) canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-[450px] sm:h-[500px] lg:h-[550px] flex items-center justify-center">
      {/* Canvas container */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full cursor-crosshair z-0" />

      {/* Floating HUD Badges & Telemetry */}
      <div className="absolute top-6 left-4 sm:left-8 glass-card p-3 rounded-lg border border-cyan-500/20 shadow-lg z-10 animate-float">
        <div className="flex items-center gap-2 font-mono text-[10px] text-cyan-400">
          <Activity className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
          <span>COMPUTE_CORE: ACTIVE</span>
        </div>
        <div className="font-mono text-xs font-semibold text-white mt-1">
          THROUGHPUT: <span className="text-emerald-400">99.8%</span>
        </div>
      </div>

      <div className="absolute bottom-10 right-4 sm:right-8 glass-card p-3.5 rounded-lg border border-violet-500/20 shadow-lg z-10 animate-float" style={{ animationDelay: '2s' }}>
        <div className="flex items-center gap-2 font-mono text-[10px] text-violet-400">
          <Terminal className="w-3.5 h-3.5" />
          <span>DEPLOYMENT_STREAM</span>
        </div>
        <div className="font-mono text-xs text-gray-300 mt-1 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          REAL-WORLD PIPELINE READY
        </div>
      </div>

      {/* Floating Code Snippet Card */}
      <div className="hidden sm:block absolute bottom-6 left-12 glass-card p-3 rounded-lg border border-white/10 z-10 max-w-[220px]">
        <div className="font-mono text-[9px] text-gray-500 mb-1">// DJS Compute Runtime</div>
        <div className="font-mono text-[11px] text-cyan-300">
          <span className="text-violet-400">const</span> engine = <span className="text-emerald-300">initCore</span>();
        </div>
        <div className="font-mono text-[11px] text-gray-400">
          engine.<span className="text-yellow-400">deploy</span>(<span className="text-cyan-400">'STUDENT_LAB'</span>);
        </div>
      </div>
    </div>
  );
};
