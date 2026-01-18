import React, { useState, useEffect } from 'react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent ${
        isScrolled 
          ? 'bg-slate-950/80 backdrop-blur-md border-slate-800 py-3 shadow-lg shadow-cyan-900/10' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-cyan-400 font-mono text-xl font-bold">{`{`}</span>
          <div className="text-xl font-bold tracking-tight text-white font-mono">
            Kasilam<span className="text-cyan-400">.dev</span>
          </div>
          <span className="text-cyan-400 font-mono text-xl font-bold">{`}`}</span>
        </div>
        
        <nav className="hidden md:flex space-x-8">
          {['Examples', 'Mission', 'Join Us'].map((item) => (
            <a 
              key={item}
              href={`#${item === 'Examples' ? 'projects' : item === 'Mission' ? 'about' : 'contribute'}`} 
              className="text-sm font-mono text-slate-400 hover:text-cyan-400 transition-colors relative group"
            >
              <span className="text-cyan-600 mr-1 opacity-0 group-hover:opacity-100 transition-opacity">./</span>
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};