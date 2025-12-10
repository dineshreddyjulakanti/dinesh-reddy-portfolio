import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Mail, Phone, MapPin, Linkedin, Code } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <footer id="contact" className="py-20 bg-black/40 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Let's Create Something Extraordinary</h2>
            <p className="text-gray-400 mb-8 leading-relaxed max-w-md">
              Whether you have a question, a project proposition, or just want to discuss the latest in AI and Web Dev, I'm always open to connecting.
            </p>
            
            <div className="space-y-4">
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors group">
                <div className="p-3 rounded-full bg-white/5 group-hover:bg-primary/10 transition-colors">
                  <Mail size={20} />
                </div>
                <span>{PERSONAL_INFO.email}</span>
              </a>
              
              <div className="flex items-center gap-4 text-gray-300 group">
                <div className="p-3 rounded-full bg-white/5">
                  <Phone size={20} />
                </div>
                <span>{PERSONAL_INFO.phone}</span>
              </div>

              <div className="flex items-center gap-4 text-gray-300">
                <div className="p-3 rounded-full bg-white/5">
                  <MapPin size={20} />
                </div>
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          <div className="bg-surface p-8 rounded-2xl border border-white/5">
             <h3 className="text-white font-bold mb-6 text-xl">Find me on</h3>
             <div className="grid grid-cols-1 gap-4">
                <a 
                  href={PERSONAL_INFO.linkedin} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-[#0077b5]/20 hover:border-[#0077b5]/50 border border-transparent transition-all group"
                >
                  <span className="flex items-center gap-3 text-gray-300 group-hover:text-white">
                    <Linkedin className="group-hover:text-[#0077b5]" />
                    LinkedIn
                  </span>
                  <span className="text-xs text-gray-500 group-hover:text-white">Connect &rarr;</span>
                </a>

                <a 
                  href={PERSONAL_INFO.leetcode} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-[#ffa116]/20 hover:border-[#ffa116]/50 border border-transparent transition-all group"
                >
                  <span className="flex items-center gap-3 text-gray-300 group-hover:text-white">
                    <Code className="group-hover:text-[#ffa116]" />
                    LeetCode
                  </span>
                   <span className="text-xs text-gray-500 group-hover:text-white">View Profile &rarr;</span>
                </a>
             </div>
             
             <div className="mt-8 pt-8 border-t border-white/10 text-center">
               <p className="text-gray-500 text-sm">
                 &copy; {new Date().getFullYear()} Dinesh Reddy Julakanti. All rights reserved.
               </p>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;