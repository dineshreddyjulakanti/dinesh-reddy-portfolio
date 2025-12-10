import React from 'react';
import { EXPERIENCE } from '../constants';
import { Briefcase } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-4 flex items-center gap-3">
            <Briefcase className="text-primary" />
            Work Experience
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-transparent rounded-full"></div>
        </div>

        <div className="space-y-12">
          {EXPERIENCE.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-0">
              {/* Timeline Line (Desktop) */}
              <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-white/10 -translate-x-1/2"></div>
              
              <div className={`md:flex items-center justify-between gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-[50%] top-0 w-4 h-4 rounded-full bg-accent border-4 border-background -translate-x-1/2 md:translate-y-2"></div>

                {/* Content Card */}
                <div className="w-full md:w-[45%] bg-surface p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all hover:shadow-[0_0_30px_rgba(56,189,248,0.1)]">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <h4 className="text-lg text-primary">{exp.company}</h4>
                    </div>
                    <span className="mt-2 sm:mt-0 px-3 py-1 rounded-full bg-white/5 text-xs text-gray-400 font-mono border border-white/5">
                      {exp.duration}
                    </span>
                  </div>
                  
                  <ul className="space-y-3">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex gap-3 text-gray-400 text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-600 flex-shrink-0"></span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Empty Space for alignment */}
                <div className="hidden md:block w-[45%]"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;