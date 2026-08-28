'use client';
import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';
import { skills } from '@/lib/data';
import { lerp } from '@/utils/math';

interface SkillNodeProps {
  name: string;
  color: string;
  level: number;
  angle: number;
  radius: number;
  orbitSpeed: number;
  orbitOffset: number;
}

function SkillNode({ name, color, level, angle, radius, orbitSpeed, orbitOffset }: SkillNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const currentAngle = useRef(angle);
  const targetScale = useRef(1);
  const currentScale = useRef(1);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    currentAngle.current = angle + t * orbitSpeed + orbitOffset;

    groupRef.current.position.x = Math.cos(currentAngle.current) * radius;
    groupRef.current.position.z = Math.sin(currentAngle.current) * radius;
    groupRef.current.position.y = Math.sin(t * 0.5 + orbitOffset) * 0.3;

    // Always face camera
    groupRef.current.rotation.y = -currentAngle.current;

    targetScale.current = hovered ? 1.4 : 1;
    currentScale.current = lerp(currentScale.current, targetScale.current, 0.1);
    groupRef.current.scale.setScalar(currentScale.current);
  });

  const nodeSize = 0.08 + (level / 100) * 0.12;

  return (
    <group ref={groupRef}>
      <Sphere
        args={[nodeSize, 16, 16]}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.8 : 0.3}
          roughness={0.1}
          metalness={0.9}
        />
      </Sphere>
      {hovered && (
        <>
          <Text
            position={[0, nodeSize + 0.15, 0]}
            fontSize={0.12}
            color={color}
            anchorX="center"
            anchorY="bottom"
          >
            {name}
          </Text>
          <Text
            position={[0, nodeSize + 0.28, 0]}
            fontSize={0.09}
            color="#94a3b8"
            anchorX="center"
            anchorY="bottom"
          >
            {level}%
          </Text>
          <pointLight color={color} intensity={1.5} distance={1.5} />
        </>
      )}
    </group>
  );
}

export function SkillOrbit() {
  const coreRef = useRef<THREE.Mesh>(null);

  // Build orbit rings
  const rings = useMemo(() => {
    const categories = ['frontend', 'backend', '3d', 'devops'] as const;
    return categories.map((cat, ci) => ({
      category: cat,
      radius: 1.5 + ci * 0.9,
      skills: skills.filter((s) => s.category === cat),
      speed: 0.12 - ci * 0.02,
    }));
  }, []);

  // Orbit ring lines
  const ringPoints = useMemo(() =>
    rings.map((ring) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * ring.radius, 0, Math.sin(a) * ring.radius));
      }
      return pts;
    }), [rings]);

  useFrame(({ clock }) => {
    if (!coreRef.current) return;
    coreRef.current.rotation.y = clock.getElapsedTime() * 0.5;
    coreRef.current.rotation.x = clock.getElapsedTime() * 0.3;
  });

  return (
    <group>
      {/* Core sphere */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.4, 2]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={0.5}
          wireframe
        />
      </mesh>
      <pointLight color="#6366f1" intensity={2} distance={3} />

      {/* Orbit rings */}
      {rings.map((ring, ri) => (
        <group key={ring.category}>
          <Line
            points={ringPoints[ri]}
            color="#1e293b"
            lineWidth={1}
            transparent
            opacity={0.4}
          />
          {ring.skills.map((skill, si) => (
            <SkillNode
              key={skill.name}
              name={skill.name}
              color={skill.color}
              level={skill.level}
              angle={(si / ring.skills.length) * Math.PI * 2}
              radius={ring.radius}
              orbitSpeed={ring.speed}
              orbitOffset={si * 0.5}
            />
          ))}
        </group>
      ))}
    </group>
  );
}
