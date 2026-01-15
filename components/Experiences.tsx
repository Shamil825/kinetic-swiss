
import React from 'react';

const SkillModule: React.FC<{ label: string; desc: string; color: string; alignment: string }> = ({ label, desc, color, alignment }) => (
    <div className={`p-12 border-b border-r border-swiss-ink group hover:bg-white transition-all duration-500 relative overflow-hidden ${alignment}`}>
        <div className={`absolute top-0 left-0 w-2 h-0 group-hover:h-full transition-all duration-500 ${color}`}></div>
        <div className="relative z-10 flex flex-col gap-6">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-30 group-hover:opacity-100 group-hover:text-swiss-signal transition-all">Protocol_Active</span>
            <h3 className="font-display font-black text-5xl md:text-7xl uppercase leading-none tracking-tighter transition-transform group-hover:translate-x-2">{label}</h3>
            <p className="font-sans text-lg font-bold opacity-60 max-w-sm group-hover:opacity-100 transition-opacity">
                {desc}
            </p>
            <div className="mt-8 flex gap-4 overflow-hidden">
                <div className="animate-marquee whitespace-nowrap font-mono text-[9px] uppercase font-black opacity-20">
                    ENGINEERING — VISUALIZATION — ARCHITECTURE — LOGIC — DESIGN — ENGINEERING — VISUALIZATION — ARCHITECTURE — LOGIC — DESIGN —
                </div>
            </div>
        </div>
    </div>
);

export const Experiences: React.FC = () => {
  return (
    <section id="experiences" className="bg-swiss-alloy border-t-4 border-swiss-ink">
        <div className="grid grid-cols-1 md:grid-cols-2">
            <SkillModule 
                label="Frontend" 
                desc="Building deterministic, high-performance interfaces with React, Next.js, and TypeScript."
                color="bg-swiss-blueprint"
                alignment="md:border-r"
            />
            <SkillModule 
                label="Visual" 
                desc="Executing Swiss-inspired precision through modern styling engines and motion libraries."
                color="bg-swiss-signal"
                alignment=""
            />
            <SkillModule 
                label="Motion" 
                desc="Crafting organic, physics-based interactions that bridge the gap between human and machine."
                color="bg-swiss-yellow"
                alignment="md:border-r"
            />
            <SkillModule 
                label="Systems" 
                desc="Architecting scalable digital ecosystems from infrastructure to deployment."
                color="bg-swiss-ink"
                alignment=""
            />
        </div>
        
        {/* Animated Banner */}
        <div className="bg-swiss-ink text-white py-12 overflow-hidden relative">
            <div className="absolute inset-0 bg-moire-bg opacity-10"></div>
            <div className="animate-scroll-left whitespace-nowrap flex gap-12 font-display font-black text-8xl uppercase leading-none opacity-80 relative z-10">
                <span>FORM FOLLOWS LOGIC</span>
                <span className="text-transparent stroke-text" style={{ WebkitTextStroke: '2px white' }}>CODE IS POETRY</span>
                <span>ZERO LATENCY CRAFT</span>
                <span className="text-transparent stroke-text" style={{ WebkitTextStroke: '2px white' }}>KINETIC SWISS</span>
                <span>FORM FOLLOWS LOGIC</span>
                <span className="text-transparent stroke-text" style={{ WebkitTextStroke: '2px white' }}>CODE IS POETRY</span>
                <span>ZERO LATENCY CRAFT</span>
                <span className="text-transparent stroke-text" style={{ WebkitTextStroke: '2px white' }}>KINETIC SWISS</span>
            </div>
        </div>
    </section>
  );
};
