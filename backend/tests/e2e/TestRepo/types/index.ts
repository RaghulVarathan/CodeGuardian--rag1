export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  github?: string;
  live?: string;
  color: string;
  position: [number, number, number];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | '3d' | 'devops';
  color: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface ScrollState {
  progress: number; // 0-1
  section: number;
}

export interface MouseState {
  x: number;
  y: number;
  normalizedX: number; // -1 to 1
  normalizedY: number; // -1 to 1
}
