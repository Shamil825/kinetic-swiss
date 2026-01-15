
import React, { useRef, useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const ProjectSlice: React.FC<{
    title: string;
    category: string;
    image: string;
    index: number;
}> = ({ title, category, image, index }) => {
    return (
        <div className="min-w-[80vw] md:min-w-[45vw] h-[60vh] md:h-[70vh] relative group overflow-hidden border-r border-swiss-ink bg-white flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-swiss-ink">
                <span className="font-mono text-[10px] font-bold">PROJECT_ID_0{index + 1}</span>
                <span className="font-mono text-[10px] opacity-40 uppercase">{category}</span>
            </div>
            
            <div className="flex-grow relative overflow-hidden">
                <img 
                    src={image} 
                    alt={title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-swiss-void/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full border border-white flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                        <ArrowUpRight size={48} className="text-white" />
                    </div>
                </div>
            </div>

            <div className="p-6 md:p-10 bg-white group-hover:bg-swiss-ink group-hover:text-white transition-colors duration-500 flex flex-col gap-2">
                <h3 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tighter leading-none">{title}</h3>
                <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <p className="font-sans text-xs font-bold uppercase tracking-widest">Full Case Study — Archive Available</p>
                    <span className="font-mono text-[10px]">2025 // REV.03</span>
                </div>
            </div>
        </div>
    );
};

export const Landmarks: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollX, setScrollX] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
        if (!scrollRef.current) return;
        const top = scrollRef.current.getBoundingClientRect().top;
        const height = scrollRef.current.offsetHeight;
        const progress = Math.min(Math.max(-top / (height - window.innerHeight), 0), 1);
        setScrollX(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    { title: "Neo-Core", category: "OS Architecture", image: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1200" },
    { title: "Fluid Mesh", category: "WebGL Interaction", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200" },
    { title: "Axiom UI", category: "Design System", image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200" },
    { title: "Prism Dev", category: "Full Stack Build", image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200" },
  ];

  return (
    <section id="landmarks" ref={scrollRef} className="relative h-[400vh] bg-swiss-alloy">
        <div className="sticky top-0 h-screen w-full flex flex-col overflow-hidden border-t-4 border-swiss-ink">
            
            {/* Header Data Strip */}
            <div className="p-4 md:px-12 bg-white border-b border-swiss-ink flex justify-between items-center z-20">
                <div className="flex gap-12">
                    <div className="flex flex-col">
                        <span className="font-mono text-[9px] font-bold opacity-30">SECTION</span>
                        <span className="font-display font-black text-xl uppercase">The Project Matrix</span>
                    </div>
                    <div className="hidden md:flex flex-col">
                        <span className="font-mono text-[9px] font-bold opacity-30">PROTOCOL</span>
                        <span className="font-mono text-[11px] font-bold uppercase">Archive_Access_Horizontal</span>
                    </div>
                </div>
                <div className="font-mono text-[10px] font-bold flex gap-4">
                    <span>X_COORD: {Math.floor(scrollX * 100)}%</span>
                    <span className="text-swiss-signal">SCANNING...</span>
                </div>
            </div>

            {/* Horizontal Gallery Wrapper */}
            <div 
                className="flex-grow flex items-center transition-transform duration-100 ease-out"
                style={{ transform: `translateX(${-scrollX * (projects.length * 45 - 100)}vw)` }}
            >
                {projects.map((p, i) => (
                    <ProjectSlice key={i} {...p} index={i} />
                ))}
            </div>

            {/* Navigation Indicators */}
            <div className="p-8 flex justify-center gap-2 bg-white border-t border-swiss-ink">
                {projects.map((_, i) => (
                    <div 
                        key={i} 
                        className={`h-1 transition-all duration-300 ${scrollX * projects.length > i && scrollX * projects.length < i + 1 ? 'w-24 bg-swiss-signal' : 'w-8 bg-swiss-ink/10'}`}
                    ></div>
                ))}
            </div>
        </div>
    </section>
  );
};
