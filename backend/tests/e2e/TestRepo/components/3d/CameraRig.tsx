'use client';
import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore } from '@/store/useStore';
import { lerp } from '@/utils/math';

// Camera positions for each section (position + lookAt target)
const CAMERA_STATES = [
  { position: new THREE.Vector3(0, 0, 8),    target: new THREE.Vector3(0, 0, 0) },   // Hero
  { position: new THREE.Vector3(-3, 1, 6),   target: new THREE.Vector3(-1, 0, 0) },  // About
  { position: new THREE.Vector3(0, 2, 5),    target: new THREE.Vector3(0, 0, 0) },   // Projects
  { position: new THREE.Vector3(2, 0, 7),    target: new THREE.Vector3(0, 0, 0) },   // Skills
  { position: new THREE.Vector3(0, -1, 6),   target: new THREE.Vector3(0, 0, 0) },   // Contact
];

// Touch drag state — shared with the canvas event listeners
const touchState = {
  isDragging: false,
  rotX: 0,
  rotY: 0,
  velX: 0,
  velY: 0,
  lastX: 0,
  lastY: 0,
};

export function CameraRig() {
  const { camera, gl } = useThree();
  const mouse = useStore((s) => s.mouse);
  const activeSection = useStore((s) => s.activeSection);

  const currentPos = useRef(new THREE.Vector3(0, 0, 8));
  const currentTarget = useRef(new THREE.Vector3(0, 0, 0));
  const lookAtTarget = useRef(new THREE.Vector3(0, 0, 0));

  // Touch drag setup
  useEffect(() => {
    const canvas = gl.domElement;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchState.isDragging = true;
      touchState.lastX = e.touches[0].clientX;
      touchState.lastY = e.touches[0].clientY;
      touchState.velX = 0;
      touchState.velY = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touchState.isDragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchState.lastX;
      const dy = e.touches[0].clientY - touchState.lastY;
      touchState.velX = dx * 0.004;
      touchState.velY = dy * 0.004;
      touchState.rotY += dx * 0.004;
      touchState.rotX += dy * 0.004;
      touchState.rotX = Math.max(-0.5, Math.min(0.5, touchState.rotX));
      touchState.lastX = e.touches[0].clientX;
      touchState.lastY = e.touches[0].clientY;
    };

    const onTouchEnd = () => {
      touchState.isDragging = false;
    };

    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, [gl]);

  useFrame(() => {
    const section = Math.min(activeSection, CAMERA_STATES.length - 1);
    const state = CAMERA_STATES[section];

    // Smooth lerp toward target section state
    const lerpSpeed = 0.035;
    currentPos.current.lerp(state.position, lerpSpeed);
    currentTarget.current.lerp(state.target, lerpSpeed);

    // Touch inertia
    if (!touchState.isDragging) {
      touchState.velX *= 0.9;
      touchState.velY *= 0.9;
      touchState.rotY += touchState.velX;
      touchState.rotX += touchState.velY;
      touchState.rotX = Math.max(-0.5, Math.min(0.5, touchState.rotX));
    }

    // Mouse parallax (desktop) + touch rotation (mobile)
    const parallaxX = mouse.normalizedX * 0.6 + touchState.rotY;
    const parallaxY = mouse.normalizedY * 0.35 + touchState.rotX;

    camera.position.set(
      currentPos.current.x + parallaxX,
      currentPos.current.y + parallaxY,
      currentPos.current.z
    );

    lookAtTarget.current.lerp(currentTarget.current, 0.06);
    camera.lookAt(lookAtTarget.current);
  });

  return null;
}
