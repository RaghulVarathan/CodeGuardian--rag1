'use client';
import { useRef, useState } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';
import { Project } from '@/types';
import { lerp } from '@/utils/math';

interface ProjectCard3DProps {
  project: Project;
}

export function ProjectCard3D({ project }: ProjectCard3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const setSelectedProject = useStore((s) => s.setSelectedProject);
  const setHoveredProject = useStore((s) => s.setHoveredProject);

  const targetScale = useRef(1);
  const currentScale = useRef(1);
  const targetGlow = useRef(0);
  const currentGlow = useRef(0);

  useFrame(() => {
    if (!meshRef.current || !glowRef.current) return;

    targetScale.current = hovered ? 1.12 : 1;
    currentScale.current = lerp(currentScale.current, targetScale.current, 0.1);
    meshRef.current.scale.setScalar(currentScale.current);

    targetGlow.current = hovered ? 0.6 : 0.1;
    currentGlow.current = lerp(currentGlow.current, targetGlow.current, 0.08);
    (glowRef.current.material as THREE.MeshBasicMaterial).opacity =
      currentGlow.current;

    // Gentle float
    meshRef.current.position.y =
      project.position[1] +
      Math.sin(Date.now() * 0.001 + project.position[0]) * 0.15;
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setSelectedProject(project);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    setHoveredProject(project.id);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    setHoveredProject(null);
    document.body.style.cursor = 'auto';
  };

  return (
    <group position={project.position}>
      {/* Glow halo */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.4, 16, 16]} />
        <meshBasicMaterial
          color={project.color}
          transparent
          opacity={0.1}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Card body */}
      <RoundedBox
        ref={meshRef}
        args={[2.4, 1.4, 0.12]}
        radius={0.08}
        smoothness={4}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshStandardMaterial
          color="#0f0f1a"
          emissive={project.color}
          emissiveIntensity={hovered ? 0.15 : 0.05}
          roughness={0.1}
          metalness={0.9}
          transparent
          opacity={0.92}
        />
      </RoundedBox>

      {/* Border glow */}
      <RoundedBox args={[2.44, 1.44, 0.1]} radius={0.08} smoothness={4}>
        <meshBasicMaterial
          color={project.color}
          transparent
          opacity={hovered ? 0.5 : 0.2}
          wireframe
        />
      </RoundedBox>

      {/* Title */}
      <Text
        position={[0, 0.28, 0.08]}
        fontSize={0.22}
        color={project.color}
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
      >
        {project.title}
      </Text>

      {/* Description */}
      <Text
        position={[0, -0.05, 0.08]}
        fontSize={0.12}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
      >
        {project.description}
      </Text>

      {/* Tech tags */}
      <Text
        position={[0, -0.38, 0.08]}
        fontSize={0.09}
        color="#64748b"
        anchorX="center"
        anchorY="middle"
        maxWidth={2.2}
      >
        {project.tech.slice(0, 3).join(' · ')}
      </Text>

      {/* Point light for glow effect */}
      {hovered && (
        <pointLight color={project.color} intensity={2} distance={3} />
      )}
    </group>
  );
}
