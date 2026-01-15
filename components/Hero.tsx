
import React, { useRef, useState, useEffect } from 'react';
import { ArrowDown, Code, Zap, Target } from 'lucide-react';

export const Hero: React.FC = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        setMouse({ x, y });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section 
        ref={containerRef}
        className="min-h-screen flex flex-col justify-end px-6 md:px-12 pb-24 relative overflow-hidden"
    >
        {/* Floating System HUD */}
        <div className="absolute top-32 left-12 flex flex-col gap-8">
            <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-swiss-signal font-bold flex items-center gap-2">
                    <span className="w-2 h-2 bg-swiss-signal animate-pulse-fast"></span> 
                    System Online
                </span>
                <span className="font-mono text-[9px] opacity-40">Build: 2025.04.12.KINETIC</span>
            </div>
            
            <div className="flex flex-col gap-4 max-w-xs">
                <div className="group">
                    <span className="font-mono text-[10px] opacity-30 group-hover:opacity-100 transition-opacity">01 / Logic</span>
                    <p className="font-sans font-bold text-sm leading-tight group-hover:translate-x-2 transition-transform">Engineering structures that withstand the friction of reality.</p>
                </div>
                <div className="group">
                    <span className="font-mono text-[10px] opacity-30 group-hover:opacity-100 transition-opacity">02 / Form</span>
                    <p className="font-sans font-bold text-sm leading-tight group-hover:translate-x-2 transition-transform">Swiss precision applied to fluid digital ecosystems.</p>
                </div>
            </div>
        </div>

        {/* Massive Typographic Splash */}
        <div className="relative select-none pointer-events-none translate-y-20">
            <h1 
                className="text-huge font-display font-black uppercase text-swiss-ink transition-transform duration-200 ease-out flex flex-col"
                style={{ 
                    transform: `skew(${mouse.x * 5}deg) translateX(${mouse.x * 20}px)`,
                }}
            >
                <span className="inline-block translate-x-[-0.05em]">AAR</span>
                <span className="inline-block text-transparent stroke-text self-end translate-x-[-0.05em]" style={{ WebkitTextStroke: '2px #080808' }}>ON.</span>
            </h1>
        </div>

        {/* Meta Interaction Footer */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-end gap-12 border-t border-swiss-ink pt-8 relative z-10">
            <div className="flex gap-12">
                 <div className="flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase font-bold text-swiss-signal">Active Protocol</span>
                    <div className="flex items-center gap-4">
                        <Code size={32} />
                        <span className="font-display font-black text-2xl uppercase tracking-tighter">Dev.Ops</span>
                    </div>
                 </div>
                 <div className="flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase font-bold text-swiss-blueprint">Target Sector</span>
                    <div className="flex items-center gap-4">
                        <Target size={32} />
                        <span className="font-display font-black text-2xl uppercase tracking-tighter">Interface</span>
                    </div>
                 </div>
            </div>

            <div className="flex flex-col items-end text-right">
                <p className="font-sans text-xs max-w-sm mb-4 opacity-60">
                    AARON is a high-bandwidth creative entity dedicated to the synthesis of radical design and deterministic engineering.
                </p>
                <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo(0, window.innerHeight)}>
                    <span className="font-display font-black uppercase text-xl group-hover:text-swiss-signal transition-colors">Begin Audit</span>
                    <div className="w-12 h-12 border-2 border-swiss-ink flex items-center justify-center group-hover:bg-swiss-ink group-hover:text-white transition-all">
                        <ArrowDown size={24} className="group-hover:translate-y-1 transition-transform" />
                    </div>
                </div>
            </div>
        </div>
        
        {/* Kinetic Texture Overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center opacity-[0.02]">
            <span className="text-[40vw] font-display font-black leading-none opacity-50 rotate-90 translate-x-1/2">SYSTEM</span>
        </div>
    </section>
  );
};
