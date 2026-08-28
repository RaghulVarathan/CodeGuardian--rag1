'use client';
import { useRef, Suspense } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, AdaptiveDpr } from '@react-three/drei';
import { SkillsScene } from '@/components/3d/SkillsScene';
import { skills } from '@/lib/data';

const categories = [
  { key: 'frontend', label: 'Frontend', color: '#6366f1' },
  { key: 'backend', label: 'Backend', color: '#22d3ee' },
  { key: '3d', label: '3D / Graphics', color: '#f59e0b' },
  { key: 'devops', label: 'DevOps', color: '#10b981' },
] as const;

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

export function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      id="skills"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24"
    >
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[120px]" />
      </div>

      <motion.div
        className="text-center mb-10 z-10 relative"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <p className="text-indigo-400 text-xs tracking-[0.3em] uppercase mb-4 font-medium">
          Expertise
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
          Skills
        </h2>
        <p className="text-slate-400 max-w-md mx-auto text-sm">
          Hover over the orbiting nodes to explore my skill set.
        </p>
      </motion.div>

      <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-10 items-center z-10 relative">
        {/* 3D Orbit Canvas */}
        <motion.div
          className="w-full lg:w-1/2 h-[440px] rounded-2xl overflow-hidden border border-white/[0.08] relative"
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          style={{
            background: 'linear-gradient(135deg, rgba(15,15,26,0.9) 0%, rgba(3,7,18,0.95) 100%)',
            boxShadow: '0 0 60px rgba(99,102,241,0.06), inset 0 1px 0 rgba(255,255,255,0.04)',
          }}
        >
          <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-indigo-500/20 rounded-tl-2xl pointer-events-none z-10" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-indigo-500/20 rounded-br-2xl pointer-events-none z-10" />

          <Canvas
            camera={{ position: [0, 2, 7], fov: 55 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            dpr={[1, 2]}
          >
            <AdaptiveDpr pixelated />
            <Suspense fallback={null}>
              <SkillsScene />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate={false}
                enableDamping
                dampingFactor={0.05}
              />
            </Suspense>
          </Canvas>
        </motion.div>

        {/* Skill bars */}
        <motion.div
          className="w-full lg:w-1/2 space-y-7"
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
        >
          {categories.map((cat, ci) => (
            <div key={cat.key}>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: cat.color }}
                />
                <p
                  className="text-xs uppercase tracking-[0.2em] font-semibold"
                  style={{ color: cat.color }}
                >
                  {cat.label}
                </p>
              </div>
              <div className="space-y-2.5">
                {skills
                  .filter((s) => s.category === cat.key)
                  .map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + ci * 0.1 + i * 0.05 }}
                    >
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-slate-300 font-medium">{skill.name}</span>
                        <span className="text-slate-600 tabular-nums">{skill.level}%</span>
                      </div>
                      <div className="h-[3px] bg-white/[0.05] rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full relative"
                          style={{ background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})` }}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{
                            delay: 0.5 + ci * 0.1 + i * 0.05,
                            duration: 1.0,
                            ease: 'easeOut',
                          }}
                        >
                          {/* Shimmer */}
                          <span
                            className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
                            style={{ background: skill.color, boxShadow: `0 0 6px ${skill.color}` }}
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
