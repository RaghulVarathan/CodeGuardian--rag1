'use client';
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COUNT = 1200;

const particleVertexShader = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aSpeed;
  
  uniform float uTime;
  uniform float uPixelRatio;
  
  varying vec3 vColor;
  varying float vAlpha;
  
  void main() {
    vColor = aColor;
    
    vec3 pos = position;
    // Gentle drift
    pos.y += sin(uTime * aSpeed + position.x * 0.5) * 0.3;
    pos.x += cos(uTime * aSpeed * 0.7 + position.z * 0.3) * 0.15;
    
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    
    // Size attenuation
    float dist = -mvPosition.z;
    gl_PointSize = aSize * uPixelRatio * (300.0 / dist);
    gl_PointSize = clamp(gl_PointSize, 0.5, 8.0);
    
    // Fade with distance
    vAlpha = clamp(1.0 - dist / 40.0, 0.0, 1.0);
  }
`;

const particleFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  
  void main() {
    // Circular soft particle
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;
    
    float alpha = (1.0 - dist * 2.0) * vAlpha * 0.8;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

export function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors, sizes, speeds } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const sz = new Float32Array(COUNT);
    const sp = new Float32Array(COUNT);

    const palette = [
      new THREE.Color('#6366f1'),
      new THREE.Color('#22d3ee'),
      new THREE.Color('#f59e0b'),
      new THREE.Color('#10b981'),
      new THREE.Color('#ec4899'),
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#06b6d4'),
    ];

    for (let i = 0; i < COUNT; i++) {
      // Spread in a wide volume
      pos[i * 3]     = (Math.random() - 0.5) * 35;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 22 - 5;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3]     = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      sz[i] = Math.random() * 2.5 + 0.5;
      sp[i] = Math.random() * 0.5 + 0.2;
    }
    return { positions: pos, colors: col, sizes: sz, speeds: sp };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    }),
    []
  );

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.018;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={particleVertexShader}
        fragmentShader={particleFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexColors
      />
    </points>
  );
}
