'use client';
import { Suspense } from 'react';
import { Environment } from '@react-three/drei';
import { SkillOrbit } from './SkillOrbit';

export function SkillsScene() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 5, 5]} intensity={1} color="#6366f1" />

      <Suspense fallback={null}>
        <Environment preset="night" />
        <SkillOrbit />
      </Suspense>
    </>
  );
}
