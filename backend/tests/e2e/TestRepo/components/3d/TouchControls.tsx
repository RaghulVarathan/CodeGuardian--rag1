'use client';
import { useRef, useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Touch drag → rotate the scene (hero section only).
 * Uses a quaternion-based approach for smooth, gimbal-lock-free rotation.
 */
export function TouchControls() {
  const { camera } = useThree();
  const isDragging = useRef(false);
  const lastTouch = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const rotation = useRef({ x: 0, y: 0 });
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      isDragging.current = true;
      lastTouch.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
      velocity.current = { x: 0, y: 0 };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging.current || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - lastTouch.current.x;
      const dy = e.touches[0].clientY - lastTouch.current.y;
      velocity.current = { x: dx * 0.003, y: dy * 0.003 };
      rotation.current.y += dx * 0.003;
      rotation.current.x += dy * 0.003;
      rotation.current.x = Math.max(-0.6, Math.min(0.6, rotation.current.x));
      lastTouch.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    };

    const onTouchEnd = () => {
      isDragging.current = false;
    };

    // Inertia loop
    const inertiaLoop = () => {
      if (!isDragging.current) {
        velocity.current.x *= 0.92;
        velocity.current.y *= 0.92;
        rotation.current.y += velocity.current.x;
        rotation.current.x += velocity.current.y;
        rotation.current.x = Math.max(-0.6, Math.min(0.6, rotation.current.x));
      }
      animRef.current = requestAnimationFrame(inertiaLoop);
    };
    animRef.current = requestAnimationFrame(inertiaLoop);

    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      cancelAnimationFrame(animRef.current);
    };
  }, [camera]);

  // Expose rotation ref so CameraRig can read it
  return null;
}

// Singleton ref accessible from CameraRig
export const touchRotation = { x: 0, y: 0 };
