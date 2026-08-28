'use client';
import { Suspense, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr, AdaptiveEvents, Preload } from '@react-three/drei';
import { HeroScene } from './HeroScene';
import { useStore } from '@/store/useStore';

export function MainCanvas() {
  const setIsLoading = useStore((s) => s.setIsLoading);

  // Dismiss loader once the GL context is ready + a short grace period
  const handleCreated = useCallback(() => {
    const timer = setTimeout(() => setIsLoading(false), 1600);
    return () => clearTimeout(timer);
  }, [setIsLoading]);

  // Fallback: always dismiss after 4s even if onCreated never fires
  useEffect(() => {
    const fallback = setTimeout(() => setIsLoading(false), 4000);
    return () => clearTimeout(fallback);
  }, [setIsLoading]);

  return (
    <div className="fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60, near: 0.1, far: 200 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
          // Tone mapping for better color
          toneMapping: 4, // THREE.ACESFilmicToneMapping
          toneMappingExposure: 1.0,
        }}
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
        style={{ background: '#030712' }}
        onCreated={handleCreated}
        frameloop="always"
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Suspense fallback={null}>
          <HeroScene />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
