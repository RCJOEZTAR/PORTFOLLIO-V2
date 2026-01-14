export interface TerminalProps {
  onCommand: (command: string) => void;
  commandHistory: string[];
  currentPath: string;
  isTyping: boolean;
}

export interface Command {
  name: string;
  description: string;
  action: () => void;
  autocomplete?: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'ui-ux' | 'web' | '3d';
  description: string;
  thumbnail: string;
  images: string[];
  technologies: string[];
  model3d?: string;
  link?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'design' | 'tools';
  proficiency: number; // 0-100
}
