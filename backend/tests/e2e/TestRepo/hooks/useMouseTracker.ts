'use client';
import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';

export function useMouseTracker() {
  const setMouse = useStore((s) => s.setMouse);
  const rafRef = useRef<number>(0);
  const rawRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      const clientX =
        'touches' in e ? e.touches[0]?.clientX ?? 0 : e.clientX;
      const clientY =
        'touches' in e ? e.touches[0]?.clientY ?? 0 : e.clientY;
      rawRef.current = { x: clientX, y: clientY };
    };

    const update = () => {
      const { x, y } = rawRef.current;
      setMouse({
        x,
        y,
        normalizedX: (x / window.innerWidth) * 2 - 1,
        normalizedY: -((y / window.innerHeight) * 2 - 1),
      });
      rafRef.current = requestAnimationFrame(update);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('touchmove', handleMove, { passive: true });
    rafRef.current = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [setMouse]);
}
