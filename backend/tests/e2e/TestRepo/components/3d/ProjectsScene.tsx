'use client';
import { Suspense } from 'react';
import { Environment } from '@react-three/drei';
import { ProjectCard3D } from './ProjectCard3D';
import { projects } from '@/lib/data';

export function ProjectsScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 5]} intensity={1} color="#6366f1" />
      <pointLight position={[0, -5, 5]} intensity={0.5} color="#22d3ee" />

      <Suspense fallback={null}>
        <Environment preset="night" />
        {projects.map((project) => (
          <ProjectCard3D key={project.id} project={project} />
        ))}
      </Suspense>
    </>
  );
}
