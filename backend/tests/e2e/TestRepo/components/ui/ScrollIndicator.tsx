'use client';
import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';

const SECTIONS = [
  { label: 'Hero', color: '#6366f1' },
  { label: 'About', color: '#22d3ee' },
  { label: 'Projects', color: '#f59e0b' },
  { label: 'Skills', color: '#10b981' },
  { label: 'Contact', color: '#ec4899' },
];

export function ScrollIndicator() {
  const activeSection = useStore((s) => s.activeSection);

  return (
    <div
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-4"
      role="navigation"
      aria-label="Section navigation"
    >
      {SECTIONS.map((section, i) => {
        const isActive = activeSection === i;
        return (
          <button
            key={section.label}
            onClick={() => {
              const docHeight =
                document.documentElement.scrollHeight - window.innerHeight;
              window.scrollTo({
                top: (i / (SECTIONS.length - 1)) * docHeight,
                behavior: 'smooth',
              });
            }}
            className="group relative flex items-center gap-3"
            aria-label={`Go to ${section.label} section`}
            aria-current={isActive ? 'true' : undefined}
          >
            {/* Label tooltip */}
            <motion.span
              className="absolute right-full mr-3 text-[10px] font-medium text-slate-400 whitespace-nowrap pointer-events-none"
              initial={{ opacity: 0, x: 4 }}
              whileHover={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.15 }}
            >
              {section.label}
            </motion.span>

            {/* Dot */}
            <div className="relative w-2 h-2 flex items-center justify-center">
              {isActive ? (
                <>
                  <motion.div
                    className="w-2 h-2 rounded-full"
                    style={{ background: section.color }}
                    layoutId="active-dot"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                  {/* Pulse ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `1px solid ${section.color}` }}
                    animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  />
                </>
              ) : (
                <div className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-slate-500 transition-colors" />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
