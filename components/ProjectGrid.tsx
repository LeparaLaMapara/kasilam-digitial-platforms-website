import React, { useEffect, useState } from 'react';
import { Project } from '../types';
import { fetchProjects } from '../services/projectService';

export const ProjectGrid: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        console.error("Failed to fetch projects", err);
      } finally {
        setLoading(false);
      }
    };
    loadProjects();
  }, []);

  return (
    <section id="projects" className="py-20 bg-slate-950 border-b border-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-4 font-mono">
            <span className="text-cyan-500">const</span> projects = [
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12 bg-slate-900 rounded-lg border border-slate-800 border-dashed max-w-2xl mx-auto">
            <p className="text-slate-400 font-mono text-lg">// TODO: Deploy first project</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="group bg-slate-900 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden flex flex-col h-full hover:shadow-lg hover:shadow-cyan-900/20"
              >
                {/* Browser bar mock */}
                <div className="h-8 bg-slate-800 border-b border-slate-700 flex items-center px-4 space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                    <div className="ml-4 flex-1 h-4 bg-slate-900 rounded text-[10px] text-slate-500 font-mono flex items-center px-2 truncate opacity-50">
                        {project.url}
                    </div>
                </div>

                <div className="h-48 overflow-hidden bg-slate-800 relative group-hover:opacity-90 transition-opacity">
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.name} 
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-600 font-mono">
                      <span>404: Preview Not Found</span>
                    </div>
                  )}
                </div>
                
                <div className="p-6 flex flex-col flex-grow relative">
                  <div className="absolute top-0 right-0 -mt-3 mr-4">
                      <span className="bg-cyan-900/30 text-cyan-400 text-xs font-mono px-2 py-1 rounded border border-cyan-900/50">Static Site</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 font-mono group-hover:text-cyan-400 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-slate-400 mb-6 flex-grow leading-relaxed text-sm">
                    {project.description}
                  </p>
                  <a 
                    href={project.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-cyan-500 font-semibold hover:text-cyan-400 transition-colors font-mono text-sm"
                  >
                    <span>visit_site()</span>
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="mt-8">
            <h2 className="text-3xl font-bold text-white font-mono">];</h2>
        </div>
      </div>
    </section>
  );
};