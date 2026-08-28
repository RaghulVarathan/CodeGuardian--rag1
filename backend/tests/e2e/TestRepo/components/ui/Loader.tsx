'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';

export function Loader() {
  const isLoading = useStore((s) => s.isLoading);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030712] select-none"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Background grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)',
              backgroundSize: '60px 60px',
            }}
          />

          {/* Logo */}
          <motion.div
            className="relative mb-10"
            initial={{ scale: 0.6, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {/* Outer ring */}
            <motion.div
              className="absolute -inset-4 rounded-2xl border border-indigo-500/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            {/* Inner ring */}
            <motion.div
              className="absolute -inset-2 rounded-xl border border-indigo-500/10"
              animate={{ rotate: -360 }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            />

            <div className="relative w-16 h-16 rounded-xl border border-indigo-500/40 bg-indigo-500/5 flex items-center justify-center backdrop-blur-sm">
              <span className="text-xl font-black text-indigo-400 tracking-tighter">
                {'</>'}
              </span>
            </div>

            {/* Glow */}
            <div className="absolute inset-0 rounded-xl bg-indigo-500/15 blur-2xl" />
          </motion.div>

          {/* Name */}
          <motion.p
            className="text-white font-bold text-lg tracking-tight mb-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            DevFolio
          </motion.p>

          {/* Tagline */}
          <motion.p
            className="text-slate-600 text-xs tracking-[0.25em] uppercase mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            3D Web Experience
          </motion.p>

          {/* Progress bar */}
          <div className="relative w-52">
            <div className="h-px bg-white/[0.06] rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, #6366f1, #22d3ee, #6366f1)',
                  backgroundSize: '200% 100%',
                }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </div>
            {/* Glow dot */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-indigo-400"
              style={{ boxShadow: '0 0 8px #6366f1' }}
              initial={{ left: '0%' }}
              animate={{ left: '100%' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </div>

          <motion.p
            className="mt-4 text-[10px] text-slate-700 tracking-[0.3em] uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Initializing 3D Environment
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
