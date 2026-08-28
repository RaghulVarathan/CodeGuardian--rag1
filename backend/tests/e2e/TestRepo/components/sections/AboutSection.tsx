'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '7+', label: 'Years Experience', icon: '◈' },
  { value: '50+', label: 'Projects Shipped', icon: '◉' },
  { value: '12', label: 'Open Source Libs', icon: '◇' },
  { value: '99%', label: 'Client Satisfaction', icon: '◆' },
];

const techStack = [
  { name: 'React', color: '#61dafb' },
  { name: 'Three.js', color: '#049ef4' },
  { name: 'WebGL', color: '#990000' },
  { name: 'TypeScript', color: '#3178c6' },
  { name: 'Go', color: '#00add8' },
  { name: 'Rust', color: '#dea584' },
  { name: 'GLSL', color: '#5586a4' },
  { name: 'Kubernetes', color: '#326ce5' },
];

const EASE = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      id="about"
      className="relative min-h-screen flex items-center justify-center px-6 py-24"
    >
      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <motion.p
              className="text-indigo-400 text-xs tracking-[0.3em] uppercase mb-4 font-medium"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.1 }}
            >
              About Me
            </motion.p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight tracking-tight">
              I craft digital
              <br />
              <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                experiences
              </span>
            </h2>
            <p className="text-slate-400 leading-relaxed mb-4 text-base">
              I&apos;m a senior frontend engineer specializing in 3D web graphics,
              high-performance applications, and immersive user experiences. I
              bridge the gap between design and engineering — turning complex
              ideas into products that feel effortless.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8 text-base">
              With deep expertise in React, Three.js, WebGL, and systems
              programming, I build products that push the boundaries of what&apos;s
              possible in the browser — from custom GLSL shaders to distributed
              backend systems.
            </p>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech, i) => (
                <motion.span
                  key={tech.name}
                  className="px-3 py-1.5 text-xs border rounded-full font-medium transition-all duration-300 cursor-default"
                  style={{
                    borderColor: tech.color + '30',
                    color: tech.color,
                    background: tech.color + '10',
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.06, duration: 0.4 }}
                  whileHover={{
                    scale: 1.08,
                    borderColor: tech.color + '80',
                    background: tech.color + '20',
                  }}
                >
                  {tech.name}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Right: Stats grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="group relative p-6 bg-white/[0.03] border border-white/[0.08] rounded-2xl backdrop-blur-sm overflow-hidden cursor-default"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                whileHover={{
                  scale: 1.03,
                  borderColor: 'rgba(99,102,241,0.35)',
                  background: 'rgba(99,102,241,0.06)',
                }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-indigo-500/0 group-hover:from-indigo-500/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />

                <div className="relative z-10">
                  <span className="text-2xl text-indigo-400/60 mb-3 block">
                    {stat.icon}
                  </span>
                  <div className="text-3xl font-black text-white mb-1 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-500 tracking-wide">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
