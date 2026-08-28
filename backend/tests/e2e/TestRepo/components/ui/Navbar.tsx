'use client';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useStore } from '@/store/useStore';

const navItems = [
  { label: 'Home', section: 0 },
  { label: 'About', section: 1 },
  { label: 'Projects', section: 2 },
  { label: 'Skills', section: 3 },
  { label: 'Contact', section: 4 },
];

function scrollToSection(section: number) {
  const totalSections = 5;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const target = (section / (totalSections - 1)) * docHeight;
  window.scrollTo({ top: target, behavior: 'smooth' });
}

export function Navbar() {
  const activeSection = useStore((s) => s.activeSection);
  const menuOpen = useStore((s) => s.menuOpen);
  const setMenuOpen = useStore((s) => s.setMenuOpen);
  const setContactOpen = useStore((s) => s.setContactOpen);

  const { scrollY } = useScroll();
  const navBg = useTransform(
    scrollY,
    [0, 80],
    ['rgba(3,7,18,0)', 'rgba(3,7,18,0.85)']
  );
  const navBorder = useTransform(
    scrollY,
    [0, 80],
    ['rgba(255,255,255,0)', 'rgba(255,255,255,0.06)']
  );

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-5 py-3"
      style={{ backgroundColor: navBg }}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.8, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        className="absolute inset-0 backdrop-blur-md border-b"
        style={{ borderColor: navBorder }}
      />

      <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10">
        {/* Logo */}
        <motion.button
          className="flex items-center gap-2.5 group"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => scrollToSection(0)}
          aria-label="Go to top"
        >
          <div className="w-8 h-8 rounded-lg border border-indigo-500/50 flex items-center justify-center bg-indigo-500/8 group-hover:bg-indigo-500/15 transition-colors">
            <span className="text-[11px] font-black text-indigo-400">{'</>'}</span>
          </div>
          <span className="text-white font-bold tracking-tight text-sm">devfolio</span>
        </motion.button>

        {/* Desktop nav pill */}
        <div className="hidden md:flex items-center gap-0.5 bg-white/[0.04] backdrop-blur-sm border border-white/[0.08] rounded-full px-1.5 py-1.5">
          {navItems.map((navItem) => (
            <button
              key={navItem.label}
              onClick={() => {
                if (navItem.section === 4) {
                  setContactOpen(true);
                } else {
                  scrollToSection(navItem.section);
                }
              }}
              className="relative px-4 py-1.5 text-sm rounded-full transition-colors focus:outline-none"
              aria-current={activeSection === navItem.section ? 'page' : undefined}
            >
              {activeSection === navItem.section && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-indigo-500/20 border border-indigo-500/35 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span
                className={`relative z-10 font-medium transition-colors ${
                  activeSection === navItem.section
                    ? 'text-indigo-300'
                    : 'text-slate-500 hover:text-slate-200'
                }`}
              >
                {navItem.label}
              </span>
            </button>
          ))}
        </div>

        {/* CTA */}
        <motion.button
          className="hidden md:flex items-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-full transition-colors"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setContactOpen(true)}
        >
          Hire Me
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-white/5 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <motion.span
            className="w-5 h-0.5 bg-slate-300 rounded-full"
            animate={menuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="w-5 h-0.5 bg-slate-300 rounded-full"
            animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="w-5 h-0.5 bg-slate-300 rounded-full"
            animate={menuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.2 }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="md:hidden absolute top-full left-4 right-4 mt-2 bg-[#0a0a18]/95 backdrop-blur-2xl border border-white/[0.08] rounded-2xl p-2 shadow-2xl"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {navItems.map((navItem, i) => (
              <motion.button
                key={navItem.label}
                onClick={() => {
                  setMenuOpen(false);
                  if (navItem.section === 4) {
                    setContactOpen(true);
                  } else {
                    scrollToSection(navItem.section);
                  }
                }}
                className={`w-full text-left px-4 py-3 rounded-xl transition-colors text-sm font-medium ${
                  activeSection === navItem.section
                    ? 'text-indigo-300 bg-indigo-500/10'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                }`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                {navItem.label}
              </motion.button>
            ))}
            <div className="mt-2 pt-2 border-t border-white/[0.06]">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setContactOpen(true);
                }}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl transition-colors"
              >
                Hire Me →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
