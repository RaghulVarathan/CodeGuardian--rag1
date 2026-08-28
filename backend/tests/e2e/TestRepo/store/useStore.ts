import { create } from 'zustand';
import { Project, MouseState } from '@/types';

interface AppState {
  // Scroll
  scrollProgress: number;
  activeSection: number;
  setScrollProgress: (p: number) => void;
  setActiveSection: (s: number) => void;

  // Mouse
  mouse: MouseState;
  setMouse: (m: MouseState) => void;

  // Projects
  selectedProject: Project | null;
  hoveredProject: string | null;
  setSelectedProject: (p: Project | null) => void;
  setHoveredProject: (id: string | null) => void;

  // UI
  isLoading: boolean;
  setIsLoading: (v: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;

  // Contact
  contactOpen: boolean;
  setContactOpen: (v: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  scrollProgress: 0,
  activeSection: 0,
  setScrollProgress: (p) => set({ scrollProgress: p }),
  setActiveSection: (s) => set({ activeSection: s }),

  mouse: { x: 0, y: 0, normalizedX: 0, normalizedY: 0 },
  setMouse: (m) => set({ mouse: m }),

  selectedProject: null,
  hoveredProject: null,
  setSelectedProject: (p) => set({ selectedProject: p }),
  setHoveredProject: (id) => set({ hoveredProject: id }),

  isLoading: true,
  setIsLoading: (v) => set({ isLoading: v }),
  menuOpen: false,
  setMenuOpen: (v) => set({ menuOpen: v }),

  contactOpen: false,
  setContactOpen: (v) => set({ contactOpen: v }),
}));
