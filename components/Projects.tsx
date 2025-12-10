import React from 'react';
import { PROJECTS } from '../constants';
import { FolderGit2, ExternalLink, Code2, ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-left z-0 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
            <Code2 className="text-secondary" />
            Featured Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-secondary to-transparent rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <div 
              key={index} 
              className="group relative bg-surface/50 backdrop-blur-sm rounded-2xl border border-white/5 overflow-hidden hover:border-secondary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col"
            >
              <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 rounded-xl bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                    <FolderGit2 size={24} />
                  </div>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors" title="View Project">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                {project.highlight && (
                  <div className="mb-4 p-3 rounded-lg bg-white/5 border border-white/5">
                    <p className="text-xs text-secondary font-medium">✨ {project.highlight}</p>
                  </div>
                )}
              </div>

              <div className="p-6 pt-0 mt-auto">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;