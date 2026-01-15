
import React, { useEffect, useState } from 'react';

export const Cursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
      
      const target = e.target as HTMLElement;
      setIsHovering(
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') !== null || 
          target.closest('button') !== null ||
          target.classList.contains('cursor-pointer')
      );
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div 
        className="fixed inset-0 pointer-events-none z-[99999]"
        style={{ opacity: isVisible ? 1 : 0 }}
    >
        {/* The Outer Frame */}
        <div 
            className={`fixed top-0 left-0 border border-swiss-ink transition-all duration-500 ease-out flex items-center justify-center
                ${isHovering ? 'w-32 h-32 -mt-16 -ml-16 bg-white mix-blend-difference' : 'w-10 h-10 -mt-5 -ml-5 bg-transparent'}`}
            style={{ 
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
            }}
        >
            {/* The Aim lines */}
            <div className={`w-[1px] h-full bg-swiss-ink/10 absolute left-1/2 -translate-x-1/2 transition-opacity ${isHovering ? 'opacity-0' : 'opacity-100'}`}></div>
            <div className={`h-[1px] w-full bg-swiss-ink/10 absolute top-1/2 -translate-y-1/2 transition-opacity ${isHovering ? 'opacity-0' : 'opacity-100'}`}></div>
            
            {/* The Dot */}
            <div className={`w-1.5 h-1.5 transition-all duration-300 ${isHovering ? 'bg-transparent border-4 border-swiss-signal scale-150' : 'bg-swiss-ink'}`}></div>
        </div>

        {/* Global Crosshair Lines */}
        <div 
            className="fixed top-0 left-0 w-full h-[0.5px] bg-swiss-ink/5"
            style={{ transform: `translateY(${pos.y}px)` }}
        ></div>
        <div 
            className="fixed top-0 left-0 h-full w-[0.5px] bg-swiss-ink/5"
            style={{ transform: `translateX(${pos.x}px)` }}
        ></div>

        {/* Context HUD */}
        <div 
            className="fixed font-mono text-[8px] font-bold text-swiss-ink/40 tracking-widest whitespace-nowrap transition-transform duration-200"
            style={{ 
                left: pos.x + 20, 
                top: pos.y + 20,
                display: isHovering ? 'none' : 'block'
            }}
        >
            [X:{pos.x} Y:{pos.y}] <br/>
            SYS_PROTOCOL_LENS
        </div>
    </div>
  );
};
