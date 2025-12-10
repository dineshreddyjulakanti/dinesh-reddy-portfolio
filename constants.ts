import { Project, Experience, SkillCategory, Stat } from './types';

export const PERSONAL_INFO = {
  name: "Dinesh Reddy Julakanti",
  role: "Full Stack Developer & AI Enthusiast",
  email: "dineshreddy01129@gmail.com",
  phone: "+91 8688952279",
  location: "Hyderabad, Telangana, India",
  linkedin: "https://www.linkedin.com/in/dinesh-reddy-julakanti-560b71284/",
  leetcode: "https://leetcode.com/u/dineshreddyjulakanti/",
  about: "Motivated Full-Stack Developer specializing in the MERN stack with a strong foundation in Data Structures and Algorithms. Passionate about bridging the gap between traditional web development and modern AI solutions like RAG and NLP. Currently scaling real-world applications at Copart and building a community of 30K+ subscribers on YouTube."
};

export const EXPERIENCE: Experience[] = [
  {
    company: "Copart",
    role: "Software Engineering Intern",
    duration: "Current",
    points: [
      "Implemented critical field-level and request payload validations in Spring Boot, ensuring 100% data integrity before database operations.",
      "Optimized enterprise workflows by collaborating with senior architects to refine integration points.",
      "Participated in rigorous code reviews, aligning with industry-standard clean code practices in a high-scale environment."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: "Retail Operations Enhancement",
    description: "A comprehensive digital platform for mart owners featuring a RAG-based chatbot for instant inventory querying and financial analysis dashboards.",
    technologies: ["React.js", "Node.js", "MongoDB", "NLP", "RAG", "Express.js"],
    type: "Full Stack",
    highlight: "Integrated RAG for context-aware AI responses."
  },
  {
    title: "Job Portal Application",
    description: "A scalable platform connecting job seekers with employers, featuring candidate management systems and categorized job listings (Private, Govt, Overseas).",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    type: "Web",
    highlight: "Robust candidate categorization logic."
  },
  {
    title: "Movie Review Sentiment Analysis",
    description: "Deep learning application using Simple RNN to analyze IMDB reviews with 85-90% accuracy. Deployed via Streamlit.",
    technologies: ["Python", "TensorFlow", "Keras", "Streamlit", "NumPy", "Pandas"],
    type: "AI/ML",
    highlight: "85-90% Accuracy on IMDB Dataset."
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Frontend & Web",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind", "JavaScript/ES6+"],
    icon: "Layout"
  },
  {
    name: "Backend & DB",
    skills: ["Node.js", "Express.js", "Spring Boot", "MongoDB", "Java"],
    icon: "Server"
  },
  {
    name: "AI & ML",
    skills: ["Python", "TensorFlow", "PyTorch", "RAG", "NLP", "Pandas"],
    icon: "Brain"
  },
  {
    name: "Core",
    skills: ["Data Structures", "Algorithms", "C", "System Design"],
    icon: "Code"
  }
];

export const STATS: Stat[] = [
  { label: "LeetCode Problems", value: "490+", description: "Solved & Optimized" },
  { label: "YouTube Subs", value: "30,000+", description: "Content Creation" },
  { label: "Hackathons", value: "1", description: "MECS Winner" },
  { label: "Projects", value: "10+", description: "Academic & Personal" }
];