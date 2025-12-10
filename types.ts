export interface Project {
  title: string;
  description: string;
  technologies: string[];
  type: 'Web' | 'AI/ML' | 'Full Stack';
  link?: string;
  highlight?: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  points: string[];
}

export interface SkillCategory {
  name: string;
  skills: string[];
  icon: string;
}

export interface Stat {
  label: string;
  value: string;
  description: string;
}