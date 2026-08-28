'use client';
import { useEffect } from 'react';
import { useStore } from '@/store/useStore';

const SECTIONS = 5; // hero, about, projects, skills, contact

export function useScrollProgress() {
  const setScrollProgress = useStore((s) => s.setScrollProgress);
  const setActiveSection = useStore((s) => s.setActiveSection);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      setScrollProgress(progress);
      setActiveSection(Math.min(Math.floor(progress * SECTIONS), SECTIONS - 1));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrollProgress, setActiveSection]);
}
