import React from 'react';
import { ArrowRight, Download, Youtube, Code, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

const Hero: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[40%] left-[40%] w-[20%] h-[20%] bg-accent/10 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md animate-float hover:bg-white/10 transition-colors cursor-default">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="text-sm text-gray-300 font-medium">Open to Opportunities</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-tight">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary animate-shimmer bg-[length:200%_100%]">{PERSONAL_INFO.name.split(' ')[0]}</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl font-light leading-relaxed">
          {PERSONAL_INFO.role}. <br/>
          Bridging the gap between <span className="text-gray-100 font-medium">Full Stack Engineering</span> and <span className="text-gray-100 font-medium">Artificial Intelligence</span>.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a 
            href="#projects"
            onClick={(e) => handleNavClick(e, '#projects')}
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-background font-bold hover:bg-primary/90 transition-all transform hover:scale-105 hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] cursor-pointer"
          >
            View Projects
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all backdrop-blur-sm hover:border-white/20 cursor-pointer"
          >
            Contact Me
          </a>
        </div>

        {/* Social Proof Mini */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8 text-gray-400 text-sm border-t border-white/5 pt-8 w-full max-w-3xl">
          <div className="flex flex-col items-center gap-2 hover:text-white transition-colors">
            <div className="flex items-center gap-2 text-red-400">
               <Youtube size={20} />
               <span className="font-bold text-white">30K+</span>
            </div>
            <span>Subscribers</span>
          </div>
          <div className="flex flex-col items-center gap-2 hover:text-white transition-colors">
            <div className="flex items-center gap-2 text-yellow-400">
               <Code size={20} />
               <span className="font-bold text-white">490+</span>
            </div>
             <span>LeetCode Solved</span>
          </div>
          <div className="col-span-2 md:col-span-1 flex flex-col items-center gap-2 hover:text-white transition-colors">
            <div className="flex items-center gap-2 text-accent">
               <Terminal size={20} />
               <span className="font-bold text-white">MECS</span>
            </div>
             <span>Hackathon Winner</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;