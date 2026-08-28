'use client';
import { Suspense } from 'react';
import { Stars } from '@react-three/drei';
import { FloatingGeometry } from './FloatingGeometry';
import { ParticleField } from './ParticleField';
import { CameraRig } from './CameraRig';
import { ShaderBackground } from './ShaderBackground';

export function HeroScene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} color="#6366f1" />
      <directionalLight position={[-5, -5, -5]} intensity={0.25} color="#22d3ee" />
      <pointLight position={[0, 0, 5]} intensity={0.9} color="#ffffff" />
      <pointLight position={[3, -2, 2]} intensity={0.4} color="#ec4899" />

      {/* Custom GLSL shader background — reacts to mouse */}
      <ShaderBackground />

      {/* Background stars on top of shader */}
      <Stars
        radius={80}
        depth={50}
        count={2500}
        factor={3}
        saturation={0.6}
        fade
        speed={0.4}
      />

      {/* Particle field */}
      <ParticleField />

      {/* Floating 3D objects */}
      <Suspense fallback={null}>
        <FloatingGeometry />
      </Suspense>

      {/* Camera controller (includes touch drag) */}
      <CameraRig />
    </>
  );
}
