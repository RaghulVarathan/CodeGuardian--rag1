'use client';
import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { Loader } from '@/components/ui/Loader';
import { Navbar } from '@/components/ui/Navbar';
import { ScrollIndicator } from '@/components/ui/ScrollIndicator';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { ContactModal } from '@/components/ui/ContactModal';
import { HeroOverlay } from '@/components/sections/HeroOverlay';
import { AboutSection } from '@/components/sections/AboutSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { useMouseTracker } from '@/hooks/useMouseTracker';
import { useScrollProgress } from '@/hooks/useScrollProgress';

// Dynamically import the 3D canvas — no SSR
const MainCanvas = dynamic(
  () => import('@/components/3d/MainCanvas').then((m) => m.MainCanvas),
  { ssr: false }
);

export default function Home() {
  useMouseTracker();
  useScrollProgress();

  // Track page visit via API route (non-blocking, non-critical)
  useEffect(() => {
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'page_view', metadata: { path: '/' } }),
    }).catch(() => {
      // Silently ignore analytics failures
    });
  }, []);

  return (
    <main className="relative">
      {/* Loader overlay */}
      <Loader />

      {/* Fixed 3D background canvas */}
      <MainCanvas />

      {/* Fixed UI chrome */}
      <Navbar />
      <ScrollIndicator />
      <ProjectModal />
      <ContactModal />

      {/* Scrollable content */}
      <div className="relative z-10">
        {/* Hero — full viewport */}
        <section className="relative h-screen" aria-label="Hero">
          <HeroOverlay />
        </section>

        {/* Content sections */}
        <div className="relative">
          {/* Gradient fade from transparent to dark */}
          <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-[#030712]/90 pointer-events-none z-0" />

          <div className="bg-[#030712]/85 backdrop-blur-sm">
            <AboutSection />
            <ProjectsSection />
            <SkillsSection />
            <ContactSection />
          </div>
        </div>
      </div>
    </main>
  );
}
