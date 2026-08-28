'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 1.8 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: EASE },
  },
};

// Animated counter
function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1800;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (ref.current) ref.current.textContent = Math.floor(eased * end) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export function HeroOverlay() {
  const setContactOpen = useStore((s) => s.setContactOpen);

  // Magnetic button effect
  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const springX = useSpring(btnX, { stiffness: 200, damping: 20 });
  const springY = useSpring(btnY, { stiffness: 200, damping: 20 });

  const handleMagnet = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    btnX.set((e.clientX - cx) * 0.35);
    btnY.set((e.clientY - cy) * 0.35);
  };
  const resetMagnet = () => {
    btnX.set(0);
    btnY.set(0);
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <motion.div
        className="text-center px-6 pointer-events-auto max-w-4xl mx-auto"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Status badge */}
        <motion.div variants={item} className="inline-flex items-center gap-2 mb-8">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            <span className="text-xs text-slate-300 tracking-wider font-medium">
              Available for new projects
            </span>
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.div variants={item} className="mb-6">
          <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tight">
            <span className="block">Senior</span>
            <span className="block bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Frontend
            </span>
            <span className="block">Engineer</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Crafting immersive 3D web experiences, high-performance systems,
          and products that feel{' '}
          <span className="text-slate-200 italic">genuinely alive</span>.
        </motion.p>

        {/* CTA buttons */}
        <motion.div variants={item} className="flex items-center justify-center gap-4 mb-16">
          {/* Primary — magnetic */}
          <motion.button
            className="relative px-7 py-3.5 bg-indigo-600 text-white font-semibold rounded-full overflow-hidden group"
            style={{ x: springX, y: springY }}
            onMouseMove={handleMagnet}
            onMouseLeave={resetMagnet}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              const docHeight =
                document.documentElement.scrollHeight - window.innerHeight;
              window.scrollTo({ top: docHeight * 0.38, behavior: 'smooth' });
            }}
          >
            {/* Shimmer */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative flex items-center gap-2">
              View Projects
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </motion.button>

          {/* Secondary */}
          <motion.button
            className="px-7 py-3.5 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/25 text-white font-semibold rounded-full transition-all duration-300 backdrop-blur-sm"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setContactOpen(true)}
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={item}
          className="flex items-center justify-center gap-8 md:gap-12"
        >
          {[
            { value: 7, suffix: '+', label: 'Years' },
            { value: 50, suffix: '+', label: 'Projects' },
            { value: 12, suffix: '', label: 'OSS Libs' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs text-slate-500 mt-0.5 tracking-wider uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          variants={item}
          className="mt-14 flex flex-col items-center gap-3 text-slate-600"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll to explore</span>
          <motion.div
            className="w-5 h-8 rounded-full border border-slate-700 flex items-start justify-center p-1"
          >
            <motion.div
              className="w-1 h-2 bg-indigo-400 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
