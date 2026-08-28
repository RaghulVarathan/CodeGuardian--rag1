import { Project, Skill } from '@/types';

export const projects: Project[] = [
  {
    id: '1',
    title: 'NeuroSync AI',
    description: 'Real-time AI collaboration platform',
    longDescription:
      'A full-stack AI-powered collaboration platform with real-time document editing, AI suggestions, and team analytics. Built with Next.js, WebSockets, and OpenAI API.',
    tech: ['Next.js', 'TypeScript', 'OpenAI', 'WebSockets', 'PostgreSQL'],
    github: 'https://github.com',
    live: 'https://example.com',
    color: '#6366f1',
    position: [-3, 1, 0],
  },
  {
    id: '2',
    title: 'VoxelEngine',
    description: '3D voxel world builder in WebGL',
    longDescription:
      'A browser-based voxel world builder using Three.js and custom WebGL shaders. Supports procedural terrain generation, multiplayer, and export to GLTF.',
    tech: ['Three.js', 'WebGL', 'GLSL', 'WebSockets', 'Rust/WASM'],
    github: 'https://github.com',
    live: 'https://example.com',
    color: '#22d3ee',
    position: [0, 1.5, -1],
  },
  {
    id: '3',
    title: 'FluxDB',
    description: 'Distributed time-series database',
    longDescription:
      'A high-performance distributed time-series database written in Go with a custom query language, horizontal scaling, and sub-millisecond query times.',
    tech: ['Go', 'gRPC', 'Raft Consensus', 'Docker', 'Kubernetes'],
    github: 'https://github.com',
    color: '#f59e0b',
    position: [3, 0.5, 0],
  },
  {
    id: '4',
    title: 'CipherMesh',
    description: 'Zero-trust network security layer',
    longDescription:
      'An enterprise zero-trust network security platform with mTLS, service mesh integration, and real-time threat detection using ML anomaly detection.',
    tech: ['Rust', 'Envoy', 'Istio', 'Python', 'TensorFlow'],
    github: 'https://github.com',
    live: 'https://example.com',
    color: '#10b981',
    position: [-2, -1, 1],
  },
  {
    id: '5',
    title: 'QuantumUI',
    description: 'Next-gen design system',
    longDescription:
      'A comprehensive design system with 200+ components, dark/light themes, accessibility-first approach, and Figma integration. Used by 50+ teams.',
    tech: ['React', 'TypeScript', 'Storybook', 'Figma API', 'CSS-in-JS'],
    github: 'https://github.com',
    live: 'https://example.com',
    color: '#ec4899',
    position: [2, -1.5, -1],
  },
];

export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 98, category: 'frontend', color: '#61dafb' },
  { name: 'Next.js', level: 95, category: 'frontend', color: '#ffffff' },
  { name: 'TypeScript', level: 95, category: 'frontend', color: '#3178c6' },
  { name: 'Three.js', level: 90, category: '3d', color: '#049ef4' },
  { name: 'WebGL', level: 85, category: '3d', color: '#990000' },
  { name: 'GLSL', level: 80, category: '3d', color: '#5586a4' },
  // Backend
  { name: 'Node.js', level: 92, category: 'backend', color: '#68a063' },
  { name: 'Go', level: 85, category: 'backend', color: '#00add8' },
  { name: 'Rust', level: 75, category: 'backend', color: '#dea584' },
  { name: 'PostgreSQL', level: 90, category: 'backend', color: '#336791' },
  // DevOps
  { name: 'Docker', level: 88, category: 'devops', color: '#2496ed' },
  { name: 'Kubernetes', level: 82, category: 'devops', color: '#326ce5' },
  { name: 'AWS', level: 85, category: 'devops', color: '#ff9900' },
  { name: 'CI/CD', level: 90, category: 'devops', color: '#f05032' },
];
