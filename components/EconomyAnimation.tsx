import React, { useMemo } from 'react';

// Actual coordinates for specific townships
const TOWNSHIPS = [
  { id: 'gauteng', name: 'Soshanguve (Gauteng)', lat: -26.2485, lng: 27.8540, type: 'hub' },
  { id: 'cpt', name: 'Khayelitsha (Cape Town)', lat: -33.0496, lng: 20.6656, type: 'hub' },
  { id: 'dbn', name: 'KwaMashu (Durban)', lat: -29.7644, lng: 27.9856, type: 'hub' },
  { id: 'ec', name: 'Mdantsane (East London)', lat: -32.9342, lng: 24.7011, type: 'node' },
  { id: 'lim', name: 'Seshego (Polokwane)', lat: -24.8436, lng: 27.4121, type: 'node' },
];

// Map configuration to align SVG with Google Maps z=5
const MAP_CONFIG = {
  center: { lat: -29.0, lng: 24.0 }, // Visual center of the map
  scale: 35, // Pixels per degree (calibrated for 800x500 SVG at zoom 5)
  offset: { x: 400, y: 250 } // Center of the SVG viewBox
};

export const EconomyAnimation: React.FC = () => {
  
  // Linear projection helper: Lat/Lng -> SVG x/y
  const project = (lat: number, lng: number) => {
    const x = (lng - MAP_CONFIG.center.lng) * MAP_CONFIG.scale + MAP_CONFIG.offset.x;
    const y = (lat - MAP_CONFIG.center.lat) * -MAP_CONFIG.scale + MAP_CONFIG.offset.y; // Invert Y for latitude
    return { x, y };
  };

  // Pre-calculate positions
  const positions = useMemo(() => {
    return TOWNSHIPS.reduce((acc, township) => {
      acc[township.id] = project(township.lat, township.lng);
      return acc;
    }, {} as Record<string, { x: number, y: number }>);
  }, []);

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden border-b border-slate-900">
      {/* Warm Earth Tone Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-900/20 via-slate-950 to-slate-950 z-0"></div>
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
        <div className="h-full w-full bg-[linear-gradient(to_right,#7c2d12_1px,transparent_1px),linear-gradient(to_bottom,#7c2d12_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 font-sans tracking-tight">
            Building a <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-200">Better Local Economy</span>
          </h2>
          
          <div className="relative w-full max-w-5xl mx-auto h-[400px] md:h-[500px] bg-slate-900/40 rounded-3xl border border-slate-800/50 shadow-2xl backdrop-blur-sm mb-10 overflow-hidden group flex items-center justify-center">
            
            {/* Embedded Google Map - Centered explicitly to match our projection */}
            <iframe 
              className="w-full h-full filter grayscale invert brightness-90 contrast-125 opacity-60 transition-opacity duration-700"
              frameBorder="0" 
              scrolling="no" 
              marginHeight={0} 
              marginWidth={0} 
              src={`https://maps.google.com/maps?q=${MAP_CONFIG.center.lat},${MAP_CONFIG.center.lng}&z=5&ie=UTF8&iwloc=&output=embed`}
              title="Kasilam Network Map"
            ></iframe>

            {/* Network Overlay */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none z-10" 
              viewBox="0 0 800 500" 
              preserveAspectRatio="none"
            >
              <defs>
                <filter id="glow-node">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
                <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(251, 146, 60, 0)" />
                  <stop offset="50%" stopColor="rgba(251, 146, 60, 0.8)" />
                  <stop offset="100%" stopColor="rgba(251, 146, 60, 0)" />
                </linearGradient>
              </defs>

              {/* Connecting Lines (Digital Infrastructure) - Calculated dynamically */}
              
              {/* Gauteng (Soweto) to Cape Town (Khayelitsha) */}
              <path 
                d={`M${positions.gauteng.x},${positions.gauteng.y} Q${positions.gauteng.x - 100},${positions.cpt.y - 50} ${positions.cpt.x},${positions.cpt.y}`} 
                fill="none" 
                stroke="url(#connectionGradient)" 
                strokeWidth="2" 
                strokeDasharray="8 8"
                opacity="0.6"
              >
                 <animate attributeName="stroke-dashoffset" from="100" to="0" dur="3s" repeatCount="indefinite" />
              </path>

              {/* Gauteng (Soweto) to Durban (KwaMashu) */}
              <path 
                d={`M${positions.gauteng.x},${positions.gauteng.y} Q${(positions.gauteng.x + positions.dbn.x)/2},${positions.gauteng.y + 20} ${positions.dbn.x},${positions.dbn.y}`}
                fill="none" 
                stroke="rgba(251, 146, 60, 0.5)" 
                strokeWidth="1.5" 
              >
                <animate attributeName="stroke-dasharray" values="0,500;500,0;0,500" dur="4s" repeatCount="indefinite" />
              </path>

              {/* Cape Town to EC (Mdantsane) */}
              <path 
                d={`M${positions.cpt.x},${positions.cpt.y} Q${(positions.cpt.x + positions.ec.x)/2},${positions.ec.y + 40} ${positions.ec.x},${positions.ec.y}`} 
                fill="none" 
                stroke="rgba(251, 146, 60, 0.3)" 
                strokeWidth="1" 
                strokeDasharray="4 4"
              />

              {/* Gauteng to Limpopo (Seshego) */}
              <path 
                d={`M${positions.gauteng.x},${positions.gauteng.y} L${positions.lim.x},${positions.lim.y}`} 
                fill="none" 
                stroke="rgba(251, 146, 60, 0.4)" 
                strokeWidth="1" 
              />
              
              {/* Durban to EC */}
              <path 
                d={`M${positions.dbn.x},${positions.dbn.y} L${positions.ec.x},${positions.ec.y}`} 
                fill="none" 
                stroke="rgba(251, 146, 60, 0.2)" 
                strokeWidth="1" 
                opacity="0.4"
              />

              {/* Render Nodes */}
              {TOWNSHIPS.map((town) => {
                const pos = positions[town.id];
                const isHub = town.type === 'hub';
                
                return (
                  <g key={town.id} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle r={isHub ? 6 : 4} fill="#fb923c" filter="url(#glow-node)">
                      {isHub && <animate attributeName="opacity" values="1;0.6;1" dur="2s" repeatCount="indefinite" />}
                    </circle>
                    
                    {isHub && (
                      <>
                        <circle r="30" fill="none" stroke="#fb923c" strokeWidth="1" opacity="0.3">
                          <animate attributeName="r" values="10;40" dur="2s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.6;0" dur="2s" repeatCount="indefinite" />
                        </circle>
                        {/* Label */}
                        <text 
                          x={15} 
                          y={-5} 
                          fill="white" 
                          fontSize="10" 
                          fontFamily="monospace" 
                          fontWeight="bold" 
                          style={{textShadow: "1px 1px 3px rgba(0,0,0,0.9)", pointerEvents: 'none'}}
                          className="bg-slate-900/50"
                        >
                          {town.name}
                        </text>
                      </>
                    )}
                    
                    {!isHub && (
                       <text 
                          x={8} 
                          y={3} 
                          fill="rgba(255,255,255,0.7)" 
                          fontSize="9" 
                          fontFamily="monospace" 
                          style={{textShadow: "1px 1px 2px black"}}
                        >
                          {town.name.split(' ')[0]}
                        </text>
                    )}
                  </g>
                );
              })}

              {/* Data Packets Animation (Gauteng Hub) */}
              <g transform={`translate(${positions.gauteng.x}, ${positions.gauteng.y})`}>
                  <circle r="2" fill="white">
                     <animateMotion dur="1.5s" repeatCount="indefinite" path="M0,0 L-40,40" />
                     <animate attributeName="opacity" values="1;0" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                  <circle r="2" fill="white">
                     <animateMotion dur="2s" repeatCount="indefinite" path="M0,0 L30,20" />
                     <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite" />
                  </circle>
              </g>

            </svg>

            {/* Overlay Grid to integrate map into tech theme */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.1)_2px,transparent_2px),linear-gradient(90deg,rgba(15,23,42,0.1)_2px,transparent_2px)] bg-[size:40px_40px] pointer-events-none"></div>

            {/* Overlay Status Badge */}
            <div className="absolute bottom-4 right-6 bg-slate-950/90 backdrop-blur px-4 py-2 rounded-full border border-orange-500/30 text-xs font-mono text-orange-400 shadow-lg pointer-events-none z-20 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                Network: <span className="text-white">Connecting Townships</span>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-slate-200 font-light leading-relaxed max-w-2xl mx-auto">
            By connecting and digitizing township businesses, we create a new economy that serves the people who already live here <span className="text-red-500 inline-block animate-bounce">❤️</span>
          </p>
        </div>
      </div>
    </section>
  );
};