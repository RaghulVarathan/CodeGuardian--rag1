'use client';
import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPosition;
  
  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying vec3 vPosition;

  // Simplex-style noise
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                   + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
                            dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    
    // Mouse influence
    vec2 mouseInfluence = uMouse * 0.08;
    
    // Layered noise for nebula effect
    float t = uTime * 0.12;
    float n1 = snoise(uv * 2.5 + vec2(t * 0.3, t * 0.2) + mouseInfluence);
    float n2 = snoise(uv * 5.0 + vec2(-t * 0.2, t * 0.4) + mouseInfluence * 0.5);
    float n3 = snoise(uv * 10.0 + vec2(t * 0.5, -t * 0.3));
    
    float noise = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;
    noise = noise * 0.5 + 0.5; // remap to 0-1
    
    // Color palette: deep space
    vec3 col1 = vec3(0.012, 0.027, 0.071); // deep navy
    vec3 col2 = vec3(0.039, 0.027, 0.118); // deep purple
    vec3 col3 = vec3(0.008, 0.055, 0.098); // deep teal
    vec3 col4 = vec3(0.012, 0.027, 0.044); // near black
    
    vec3 color = mix(col1, col2, noise);
    color = mix(color, col3, snoise(uv * 3.0 + t * 0.1) * 0.5 + 0.5);
    
    // Vignette
    float vignette = 1.0 - length(uv - 0.5) * 1.4;
    vignette = clamp(vignette, 0.0, 1.0);
    color *= vignette * 0.7 + 0.3;
    
    // Subtle glow at center
    float centerGlow = 1.0 - length(uv - 0.5) * 2.0;
    centerGlow = max(0.0, centerGlow);
    color += vec3(0.02, 0.01, 0.06) * centerGlow * centerGlow;
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

export function ShaderBackground() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame(({ clock, pointer }) => {
    uniforms.uTime.value = clock.getElapsedTime();
    uniforms.uMouse.value.set(pointer.x, pointer.y);
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -10]} scale={[40, 25, 1]}>
      <planeGeometry args={[1, 1, 1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}
