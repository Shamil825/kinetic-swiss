
import React, { useState } from 'react';
import { Layers, Command, Info, Mail, Menu, X } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 h-24 pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
            <div className="flex flex-col">
                <span className="font-display font-black text-2xl uppercase tracking-tighter leading-none">Aaron.</span>
                <span className="font-mono text-[10px] uppercase font-bold text-swiss-signal">Systems_Architect</span>
            </div>
        </div>

        <div className="hidden md:flex gap-12 pointer-events-auto bg-white/80 backdrop-blur-md px-10 py-4 border border-swiss-ink shadow-sm">
            <a href="#landmarks" className="font-display font-black text-sm uppercase tracking-widest hover:text-swiss-signal transition-colors">Projects</a>
            <a href="#heritage" className="font-display font-black text-sm uppercase tracking-widest hover:text-swiss-signal transition-colors">Evolution</a>
            <a href="#experiences" className="font-display font-black text-sm uppercase tracking-widest hover:text-swiss-signal transition-colors">Craft</a>
            <a href="#contact" className="font-display font-black text-sm uppercase tracking-widest hover:text-swiss-signal transition-colors">Connect</a>
        </div>

        <div className="flex items-center gap-6 pointer-events-auto">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-12 h-12 bg-swiss-ink text-white flex items-center justify-center hover:bg-swiss-signal transition-colors"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </nav>

      {/* Global Menu Overlay */}
      <div className={`fixed inset-0 z-[45] glass transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
          <div className="h-full flex flex-col md:flex-row">
              <div className="flex-grow flex flex-col justify-center p-12 md:p-24 gap-4">
                  <span className="font-mono text-xs opacity-40 uppercase tracking-[0.5em] mb-4">// DIRECTORY</span>
                  {['Projects', 'Evolution', 'Craft', 'Connect'].map((item, i) => (
                      <a 
                        key={item} 
                        href={`#${item.toLowerCase()}`}
                        onClick={() => setIsOpen(false)}
                        className="font-display font-black text-6xl md:text-[8vw] uppercase leading-none hover:text-swiss-signal transition-all hover:translate-x-6 inline-block"
                        style={{ transitionDelay: `${i * 100}ms` }}
                      >
                          {item}.
                      </a>
                  ))}
              </div>
              
              <div className="w-full md:w-[30vw] bg-swiss-ink p-12 md:p-24 flex flex-col justify-between text-white">
                  <div className="flex flex-col gap-12">
                      <div className="flex flex-col gap-2">
                         <span className="font-mono text-xs opacity-50 uppercase tracking-widest">Digital Hub</span>
                         <div className="flex flex-col font-display font-bold text-2xl gap-2">
                             <a href="#" className="hover:text-swiss-yellow transition-colors">GITHUB</a>
                             <a href="#" className="hover:text-swiss-yellow transition-colors">LINKEDIN</a>
                             <a href="#" className="hover:text-swiss-yellow transition-colors">X.COM</a>
                         </div>
                      </div>
                      <div className="flex flex-col gap-2">
                         <span className="font-mono text-xs opacity-50 uppercase tracking-widest">Base Coordinates</span>
                         <p className="font-sans font-bold text-lg leading-tight">
                             Remote_Studio<br/>
                             Sector_Earth_2025
                         </p>
                      </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                      <span className="font-mono text-[9px] opacity-40 uppercase">Constructed with high-fidelity React</span>
                      <span className="font-mono text-[10px] font-bold">© AARON_ISO_PROTOTYPE_V3</span>
                  </div>
              </div>
          </div>
      </div>
    </>
  );
};
