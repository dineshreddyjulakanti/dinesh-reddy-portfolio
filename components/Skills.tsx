import React from 'react';
import { SKILL_CATEGORIES } from '../constants';
import { Cpu, Layout, Server, Database, Brain, Code } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';

const getIcon = (name: string) => {
  switch (name) {
    case 'Layout': return <Layout />;
    case 'Server': return <Server />;
    case 'Brain': return <Brain />;
    case 'Code': return <Code />;
    default: return <Cpu />;
  }
};

// Transform skills for visualization
const skillData = [
  { name: 'React', level: 90, color: '#38bdf8' },
  { name: 'Node.js', level: 85, color: '#4ade80' },
  { name: 'Python', level: 80, color: '#fbbf24' },
  { name: 'Spring', level: 75, color: '#f87171' },
  { name: 'AI/ML', level: 70, color: '#a78bfa' },
  { name: 'Java', level: 85, color: '#f97316' },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl font-bold text-white mb-4 inline-flex items-center gap-3">
            <Cpu className="text-accent" />
            Technical Arsenal
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent to-transparent rounded-full mx-auto md:mx-0"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Detailed Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((category, index) => (
              <div 
                key={index} 
                className="bg-surface p-6 rounded-xl border border-white/5 hover:border-accent/30 transition-all hover:shadow-lg hover:shadow-accent/5 group"
              >
                <div className="flex items-center gap-3 mb-4 text-accent">
                  {getIcon(category.icon)}
                  <h3 className="font-bold text-white group-hover:text-accent transition-colors">{category.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-300 border border-white/5">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Visualization */}
          <div className="h-[400px] w-full bg-surface/30 rounded-2xl p-6 border border-white/5">
             <h3 className="text-lg font-bold text-white mb-6 text-center">Top Proficiency</h3>
             <ResponsiveContainer width="100%" height="90%">
                <BarChart data={skillData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    tick={{ fill: '#94a3b8', fontSize: 12 }} 
                    width={60}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  />
                  <Bar dataKey="level" radius={[0, 4, 4, 0]} barSize={20}>
                    {skillData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;