'use client';
import { useRef, Suspense } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, AdaptiveDpr } from '@react-three/drei';
import { ProjectsScene } from '@/components/3d/ProjectsScene';
import { useStore } from '@/store/useStore';
import { projects } from '@/lib/data';

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

export function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const setContactOpen = useStore((s) => s.setContactOpen);
  const setSelectedProject = useStore((s) => s.setSelectedProject);

  return (
    <section
      ref={ref}
      id="projects"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24"
    >
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-cyan-600/5 rounded-full blur-[120px]" />
      </div>

      {/* Section header */}
      <motion.div
        className="text-center mb-10 z-10 relative"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <p className="text-indigo-400 text-xs tracking-[0.3em] uppercase mb-4 font-medium">
          Featured Work
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
          Projects
        </h2>
        <p className="text-slate-400 max-w-md mx-auto text-sm">
          Hover over the cards to explore. Click to see full details.
        </p>
      </motion.div>

      {/* 3D Canvas */}
      <motion.div
        className="w-full max-w-5xl h-[520px] rounded-2xl overflow-hidden border border-white/[0.08] relative"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        style={{
          background: 'linear-gradient(135deg, rgba(15,15,26,0.9) 0%, rgba(3,7,18,0.95) 100%)',
          boxShadow: '0 0 80px rgba(99,102,241,0.08), inset 0 1px 0 rgba(255,255,255,0.05)',
        }}
      >
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-indigo-500/20 rounded-tl-2xl pointer-events-none z-10" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-indigo-500/20 rounded-br-2xl pointer-events-none z-10" />

        <Canvas
          camera={{ position: [0, 0, 7], fov: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          dpr={[1, 2]}
        >
          <AdaptiveDpr pixelated />
          <Suspense fallback={null}>
            <ProjectsScene />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={0.4}
              maxPolarAngle={Math.PI / 1.8}
              minPolarAngle={Math.PI / 3}
              enableDamping
              dampingFactor={0.05}
            />
          </Suspense>
        </Canvas>
      </motion.div>

      {/* Project list (accessible fallback + quick nav) */}
      <motion.div
        className="w-full max-w-5xl mt-8 grid grid-cols-2 md:grid-cols-5 gap-3 z-10 relative"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.5 }}
      >
        {projects.map((project, i) => (
          <motion.button
            key={project.id}
            className="group text-left p-3 rounded-xl border border-white/[0.06] hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300"
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 + i * 0.07 }}
            onClick={() => setSelectedProject(project)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <div
              className="w-2 h-2 rounded-full mb-2"
              style={{ background: project.color }}
            />
            <p className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors leading-tight">
              {project.title}
            </p>
            <p className="text-[10px] text-slate-600 mt-0.5 leading-tight">
              {project.description}
            </p>
          </motion.button>
        ))}
      </motion.div>

      {/* Bottom CTA */}
      <motion.div
        className="mt-10 text-center z-10 relative"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
      >
        <motion.button
          className="px-6 py-2.5 border border-indigo-500/30 text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/60 rounded-full text-sm font-medium transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setContactOpen(true)}
        >
          Want to see more? Let&apos;s talk →
        </motion.button>
      </motion.div>
    </section>
  );
}
