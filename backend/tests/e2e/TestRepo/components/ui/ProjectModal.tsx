'use client';
import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';

export function ProjectModal() {
  const selectedProject = useStore((s) => s.selectedProject);
  const setSelectedProject = useStore((s) => s.setSelectedProject);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setSelectedProject]);

  return (
    <AnimatePresence>
      {selectedProject && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-lg"
              initial={{ scale: 0.88, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.88, y: 30, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
            >
              {/* Glow */}
              <div
                className="absolute -inset-px rounded-2xl opacity-30 blur-xl"
                style={{ background: selectedProject.color }}
              />

              <div className="relative bg-[#0c0c1a] border border-white/[0.08] rounded-2xl overflow-hidden">
                {/* Color accent bar */}
                <div
                  className="h-1 w-full"
                  style={{
                    background: `linear-gradient(90deg, ${selectedProject.color}, ${selectedProject.color}80)`,
                  }}
                />

                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ background: selectedProject.color }}
                        />
                        <h2 className="text-xl font-bold text-white">
                          {selectedProject.title}
                        </h2>
                      </div>
                      <p className="text-slate-400 text-sm">
                        {selectedProject.description}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-slate-500 hover:text-white transition-all ml-4 flex-shrink-0"
                      aria-label="Close"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Long description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {selectedProject.longDescription}
                  </p>

                  {/* Tech stack */}
                  <div className="mb-6">
                    <p className="text-[10px] text-slate-600 uppercase tracking-[0.2em] mb-3 font-medium">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-xs rounded-full border font-medium"
                          style={{
                            borderColor: selectedProject.color + '35',
                            color: selectedProject.color,
                            background: selectedProject.color + '0d',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 text-center text-sm font-semibold bg-white/[0.06] hover:bg-white/[0.1] text-white rounded-xl transition-colors"
                      >
                        GitHub →
                      </a>
                    )}
                    {selectedProject.live && (
                      <a
                        href={selectedProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 text-center text-sm font-semibold text-white rounded-xl transition-all hover:opacity-90"
                        style={{ background: selectedProject.color }}
                      >
                        Live Demo →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
