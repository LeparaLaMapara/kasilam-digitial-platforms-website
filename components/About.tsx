import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-slate-950 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section 01: The Problem */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24 md:mb-32">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-red-500/10 text-red-500 font-mono font-bold border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.2)]">01</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">The Problem</h3>
            </div>
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-light">
              Many amazing businesses in our townships are invisible. They don't have websites because it's usually <span className="text-red-400 font-normal">too expensive</span> or <span className="text-red-400 font-normal">too complicated</span>. This means they miss out on customers who are searching online.
            </p>
          </div>
          
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md aspect-[4/3] bg-slate-900/50 rounded-2xl border border-slate-800 flex items-center justify-center overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/90 z-10"></div>
              {/* SVG: Silhouette / Invisible Business */}
              <svg viewBox="0 0 200 150" className="w-full h-full opacity-60">
                <defs>
                  <linearGradient id="fadeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#475569" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                </defs>
                {/* Silhouette Person */}
                <path d="M100 40 C 110 40, 115 50, 115 60 C 115 75, 108 80, 100 80 C 92 80, 85 75, 85 60 C 85 50, 90 40, 100 40" fill="url(#fadeGrad)" />
                <path d="M70 150 L 70 100 C 70 90, 80 85, 100 85 C 120 85, 130 90, 130 100 L 130 150" fill="url(#fadeGrad)" />
                
                {/* Background Shop Outline */}
                <rect x="40" y="50" width="120" height="80" rx="2" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="4 4"/>
                <rect x="50" y="20" width="100" height="20" rx="2" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="4 4"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Section 02: Our Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24 md:mb-32">
           <div className="order-2 lg:order-2">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 font-mono font-bold border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.2)]">02</span>
              <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Our Solution</h3>
            </div>
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-light">
              We change this by giving them professional websites for <span className="text-cyan-400 font-bold bg-cyan-900/20 px-1 rounded">free</span>. We use simple tools that don't cost a cent to run, so the business owner never has to worry about monthly fees.
            </p>
          </div>

          <div className="order-1 lg:order-1 flex justify-center lg:justify-start">
             <div className="relative w-full max-w-md aspect-[4/3] bg-slate-900 rounded-2xl border border-slate-800 flex items-center justify-center overflow-hidden shadow-2xl group hover:border-cyan-500/30 transition-colors">
                {/* SVG: Bright Digital Shop */}
                <svg viewBox="0 0 200 150" className="w-3/4 h-3/4 drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                  {/* Awning */}
                  <path d="M40 50 L 160 50 L 170 70 L 30 70 Z" fill="#f97316" />
                  <path d="M40 50 L 53 70 L 66 50 M 66 50 L 79 70 L 92 50 M 92 50 L 105 70 L 118 50 M 118 50 L 131 70 L 144 50 M 144 50 L 157 70 L 160 50" stroke="#fff" strokeWidth="1" fill="none"/>
                  
                  {/* Storefront */}
                  <rect x="40" y="70" width="120" height="80" fill="#1e293b" stroke="#334155" strokeWidth="2"/>
                  {/* Door */}
                  <rect x="90" y="90" width="20" height="60" fill="#f97316" />
                  <rect x="93" y="95" width="14" height="20" fill="#fb923c" opacity="0.8"/>
                  {/* Windows */}
                  <rect x="50" y="85" width="30" height="40" fill="#bae6fd" opacity="0.8"/>
                  <rect x="120" y="85" width="30" height="40" fill="#bae6fd" opacity="0.8"/>
                  <path d="M50 85 L 80 125 M 50 125 L 80 85" stroke="#fff" strokeWidth="0.5" opacity="0.5"/>
                  
                  {/* Signage */}
                  <rect x="65" y="25" width="70" height="15" rx="2" fill="#fff" />
                  <text x="100" y="36" fontSize="8" textAnchor="middle" fill="#0f172a" fontWeight="bold" fontFamily="monospace">FREE WEBSITE</text>
                  
                  {/* Glow effect behind */}
                   <circle cx="100" cy="100" r="60" fill="url(#glowGradient)" opacity="0.2" className="animate-pulse" />
                   <defs>
                     <radialGradient id="glowGradient">
                       <stop offset="0%" stopColor="#22d3ee" />
                       <stop offset="100%" stopColor="transparent" />
                     </radialGradient>
                   </defs>
                </svg>
             </div>
          </div>
        </div>

        {/* Section: The Result */}
        <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/10 to-blue-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">
              <div>
                 <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">The Result:</span>
                 </h3>
                 <p className="text-xl text-slate-300 font-light leading-relaxed">
                   When local businesses grow, they <strong className="text-white font-semibold">hire local people</strong>. The community, and families get stronger.
                 </p>
              </div>

              <div className="flex justify-center md:justify-end">
                  {/* SVG: Community Street */}
                  <svg viewBox="0 0 300 150" className="w-full max-w-sm rounded-lg">
                    {/* Sky/Background */}
                    <rect width="300" height="150" fill="transparent"/>
                    
                    {/* Street Buildings Left */}
                    <rect x="10" y="60" width="60" height="90" fill="#0ea5e9" opacity="0.8"/>
                    <rect x="20" y="70" width="15" height="20" fill="#e0f2fe"/>
                    <rect x="45" y="70" width="15" height="20" fill="#e0f2fe"/>
                    
                    <rect x="80" y="40" width="50" height="110" fill="#ec4899" opacity="0.8"/>
                    <rect x="90" y="55" width="30" height="15" fill="#fce7f3"/>
                    
                    {/* Street Buildings Right */}
                    <rect x="230" y="50" width="60" height="100" fill="#eab308" opacity="0.8"/>
                    <rect x="240" y="100" width="40" height="50" fill="#fef08a"/>
                    
                    {/* Graph Line representing growth */}
                    <path d="M 0 150 L 300 150" stroke="#334155" strokeWidth="2"/>
                    <polyline points="120,130 150,110 180,115 210,80 240,60" fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-lg">
                       <animate attributeName="stroke-dasharray" from="0, 500" to="500, 0" dur="2s" fill="freeze" />
                    </polyline>
                    <circle cx="240" cy="60" r="4" fill="#fff" />
                    
                    {/* Little people silhouettes */}
                    <circle cx="150" cy="140" r="5" fill="#94a3b8" />
                    <rect x="148" y="145" width="4" height="10" fill="#94a3b8" />
                    
                    <circle cx="170" cy="138" r="4" fill="#94a3b8" />
                    <rect x="168" y="142" width="4" height="10" fill="#94a3b8" />
                    
                     <circle cx="190" cy="140" r="5" fill="#94a3b8" />
                    <rect x="188" y="145" width="4" height="10" fill="#94a3b8" />
                  </svg>
              </div>
           </div>
        </div>

      </div>
    </section>
  );
};
