import React from 'react';

export const Contributing: React.FC = () => {
  const steps = [
    { title: "git fork", desc: "Fork the organization's repositories to your own GitHub account.", icon: "⑂" },
    { title: "git checkout -b", desc: "Create a feature branch for your changes.", icon: "Kb" },
    { title: "git commit", desc: "Make your changes or add new templates.", icon: "✎" },
    { title: "git push", desc: "Submit a Pull Request for review.", icon: "↑" }
  ];

  return (
    <section id="contribute" className="py-20 bg-slate-950 text-white border-t border-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-3 py-1 mb-4 text-xs font-mono text-green-400 bg-green-400/10 rounded-full border border-green-400/20">
              Open Source
            </div>
            <h2 className="text-4xl font-bold mb-6 font-sans">Join the <span className="text-cyan-400">Community</span></h2>
            <p className="text-slate-400 mb-8 text-lg font-light">
              We welcome contributions from developers, designers, and community members. Help us bridge the digital divide.
            </p>
            
            <div className="bg-slate-900 p-6 rounded-lg border border-slate-800 font-mono text-sm mb-8">
              <div className="text-slate-500 mb-2"># How you can help:</div>
              <ul className="space-y-2">
                <li className="flex items-center text-slate-300">
                  <span className="text-green-500 mr-2">✓</span>
                  Report bugs via Issues
                </li>
                <li className="flex items-center text-slate-300">
                  <span className="text-green-500 mr-2">✓</span>
                  Share success stories
                </li>
                <li className="flex items-center text-slate-300">
                  <span className="text-green-500 mr-2">✓</span>
                  Improve documentation
                </li>
              </ul>
            </div>

            <a 
              href="https://github.com/Kasilam-Projects" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-4 bg-white text-slate-950 hover:bg-slate-200 rounded-lg font-bold transition-colors font-mono"
            >
              <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              github.com/kasilam-digital
            </a>
          </div>

          <div className="relative">
             {/* Visual line connecting steps */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-slate-800"></div>

            <div className="space-y-6">
              {steps.map((step, idx) => (
                <div key={idx} className="relative pl-16 group">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-900 border-2 border-slate-700 rounded-full group-hover:border-cyan-500 group-hover:bg-cyan-900 transition-colors z-10 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full group-hover:bg-cyan-400"></div>
                  </div>
                  
                  <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 group-hover:border-cyan-500/30 transition-all group-hover:-translate-y-1">
                    <div className="flex justify-between items-center mb-1">
                        <h3 className="text-lg font-bold font-mono text-cyan-400">{step.title}</h3>
                        <span className="text-xs text-slate-600 font-mono">step_0{idx + 1}</span>
                    </div>
                    <p className="text-slate-400 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};