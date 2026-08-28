'use client';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingObjectProps {
  position: [number, number, number];
  color: string;
  speed?: number;
  amplitude?: number;
  shape?: 'sphere' | 'torus' | 'octahedron' | 'box' | 'icosahedron' | 'cone';
  scale?: number;
  distort?: number;
  rotationAxis?: [number, number, number];
}

function FloatingObject({
  position,
  color,
  speed = 1,
  amplitude = 0.3,
  shape = 'sphere',
  scale = 1,
  distort = 0.3,
  rotationAxis = [0.3, 0.2, 0.1],
}: FloatingObjectProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);
  const baseY = position[1];

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.position.y = baseY + Math.sin(t * speed + offset) * amplitude;
    meshRef.current.rotation.x += rotationAxis[0] * 0.01 * speed;
    meshRef.current.rotation.y += rotationAxis[1] * 0.01 * speed;
    meshRef.current.rotation.z += rotationAxis[2] * 0.01 * speed;
  });

  const mat = (
    <MeshDistortMaterial
      color={color}
      emissive={color}
      emissiveIntensity={0.25}
      roughness={0.05}
      metalness={0.85}
      distort={distort}
      speed={1.5}
      transparent
      opacity={0.88}
    />
  );

  return (
    <group position={position} scale={scale}>
      <mesh ref={meshRef}>
        {shape === 'sphere' && <sphereGeometry args={[1, 32, 32]} />}
        {shape === 'torus' && <torusGeometry args={[1, 0.35, 16, 64]} />}
        {shape === 'octahedron' && <octahedronGeometry args={[1]} />}
        {shape === 'box' && <boxGeometry args={[1.5, 1.5, 1.5]} />}
        {shape === 'icosahedron' && <icosahedronGeometry args={[1, 1]} />}
        {shape === 'cone' && <coneGeometry args={[0.8, 1.6, 6]} />}
        {mat}
      </mesh>
      {/* Subtle glow halo */}
      <mesh scale={1.3}>
        {shape === 'sphere' && <sphereGeometry args={[1, 16, 16]} />}
        {shape === 'torus' && <torusGeometry args={[1, 0.35, 8, 32]} />}
        {shape === 'octahedron' && <octahedronGeometry args={[1]} />}
        {shape === 'box' && <boxGeometry args={[1.5, 1.5, 1.5]} />}
        {shape === 'icosahedron' && <icosahedronGeometry args={[1, 0]} />}
        {shape === 'cone' && <coneGeometry args={[0.8, 1.6, 6]} />}
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.04}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

const OBJECTS: FloatingObjectProps[] = [
  {
    position: [-4.5, 2.2, -3],
    color: '#6366f1',
    speed: 0.7,
    shape: 'sphere',
    scale: 0.55,
    distort: 0.4,
    rotationAxis: [0.4, 0.3, 0.1],
  },
  {
    position: [4.2, -1.2, -4],
    color: '#22d3ee',
    speed: 1.1,
    shape: 'torus',
    scale: 0.48,
    distort: 0.2,
    rotationAxis: [0.2, 0.5, 0.3],
  },
  {
    position: [-3.2, -2.5, -2.5],
    color: '#f59e0b',
    speed: 0.65,
    shape: 'octahedron',
    scale: 0.62,
    distort: 0.35,
    rotationAxis: [0.5, 0.2, 0.4],
  },
  {
    position: [3.5, 3.2, -5],
    color: '#10b981',
    speed: 0.9,
    shape: 'icosahedron',
    scale: 0.42,
    distort: 0.25,
    rotationAxis: [0.3, 0.4, 0.2],
  },
  {
    position: [0.5, -3.2, -3.5],
    color: '#ec4899',
    speed: 0.85,
    shape: 'sphere',
    scale: 0.45,
    distort: 0.45,
    rotationAxis: [0.1, 0.3, 0.5],
  },
  {
    position: [-5.5, 0.5, -6],
    color: '#8b5cf6',
    speed: 0.72,
    shape: 'torus',
    scale: 0.4,
    distort: 0.3,
    rotationAxis: [0.4, 0.1, 0.3],
  },
  {
    position: [5.2, 1.5, -5.5],
    color: '#06b6d4',
    speed: 1.05,
    shape: 'octahedron',
    scale: 0.5,
    distort: 0.28,
    rotationAxis: [0.2, 0.4, 0.1],
  },
  {
    position: [-1.5, 3.8, -4.5],
    color: '#f97316',
    speed: 0.6,
    shape: 'cone',
    scale: 0.38,
    distort: 0.15,
    rotationAxis: [0.3, 0.3, 0.3],
  },
  {
    position: [2.2, -3.8, -5],
    color: '#a78bfa',
    speed: 0.95,
    shape: 'icosahedron',
    scale: 0.35,
    distort: 0.32,
    rotationAxis: [0.5, 0.2, 0.2],
  },
];

export function FloatingGeometry() {
  return (
    <group>
      {OBJECTS.map((obj, i) => (
        <FloatingObject key={i} {...obj} />
      ))}
    </group>
  );
}
