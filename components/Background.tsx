
import React, { useEffect, useState, useRef } from 'react';

export const Background: React.FC = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden bg-swiss-alloy transition-colors duration-700">
        
        {/* Dynamic Moiré Pattern */}
        <div 
            className="absolute inset-0 opacity-[0.03] moire-bg transition-transform duration-300 ease-out"
            style={{ 
                transform: `translate(${mouse.x * 0.02}px, ${mouse.y * 0.02}px) scale(1.1)`,
            }}
        ></div>

        {/* Large Geometric Shadows */}
        <div 
            className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-swiss-signal opacity-[0.03] blur-[150px] transition-transform duration-1000"
            style={{ transform: `translate(${mouse.x * 0.05}px, ${mouse.y * 0.05}px)` }}
        ></div>
        <div 
            className="absolute -bottom-[10%] -right-[10%] w-[50vw] h-[50vw] rounded-full bg-swiss-blueprint opacity-[0.03] blur-[150px] transition-transform duration-1000"
            style={{ transform: `translate(${mouse.x * -0.05}px, ${mouse.y * -0.05}px)` }}
        ></div>

        {/* Vertical Axis Lines */}
        <div className="absolute left-1/4 h-full w-[1px] bg-swiss-ink opacity-[0.05]"></div>
        <div className="absolute left-2/4 h-full w-[1px] bg-swiss-ink opacity-[0.05]"></div>
        <div className="absolute left-3/4 h-full w-[1px] bg-swiss-ink opacity-[0.05]"></div>

        {/* Noise Overlay */}
        <div className="absolute inset-0 opacity-[0.15] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
    </div>
  );
};
