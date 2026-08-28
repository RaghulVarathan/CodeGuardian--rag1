'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';

export function ContactModal() {
  const contactOpen = useStore((s) => s.contactOpen);
  const setContactOpen = useStore((s) => s.setContactOpen);

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setContactOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setContactOpen]);

  const validate = () => {
    const errs: Partial<typeof form> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'Invalid email address';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => {
        setStatus('idle');
        setContactOpen(false);
      }, 2500);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3500);
    }
  };

  const inputClass = (field: keyof typeof form) =>
    `w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white text-sm placeholder-slate-700 focus:outline-none transition-all duration-200 ${
      errors[field]
        ? 'border-red-500/50 focus:border-red-500/80'
        : 'border-white/[0.08] focus:border-indigo-500/60 focus:bg-white/[0.06]'
    }`;

  return (
    <AnimatePresence>
      {contactOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setContactOpen(false)}
          />

          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-md"
              initial={{ scale: 0.88, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.88, y: 30, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              role="dialog"
              aria-modal="true"
              aria-label="Contact form"
            >
              {/* Glow */}
              <div className="absolute -inset-px rounded-2xl opacity-20 blur-xl bg-indigo-500" />

              <div className="relative bg-[#0c0c1a] border border-white/[0.08] rounded-2xl overflow-hidden">
                <div className="h-px w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500" />

                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-lg font-bold text-white">Get in Touch</h2>
                      <p className="text-slate-500 text-xs mt-0.5">
                        Let&apos;s build something great together
                      </p>
                    </div>
                    <button
                      onClick={() => setContactOpen(false)}
                      className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-slate-500 hover:text-white transition-all"
                      aria-label="Close"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    {status === 'sent' ? (
                      <motion.div
                        key="success"
                        className="py-10 text-center"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      >
                        <motion.div
                          className="w-14 h-14 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto mb-4"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.1, type: 'spring', stiffness: 400 }}
                        >
                          <svg className="w-7 h-7 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                        </motion.div>
                        <p className="text-green-400 font-semibold text-lg">Message sent!</p>
                        <p className="text-slate-500 text-sm mt-1">
                          I&apos;ll get back to you soon.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        onSubmit={handleSubmit}
                        className="space-y-4"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        noValidate
                      >
                        <div>
                          <label className="block text-[10px] text-slate-500 mb-1.5 uppercase tracking-[0.15em] font-medium">
                            Name
                          </label>
                          <input
                            type="text"
                            value={form.name}
                            onChange={(e) => {
                              setForm({ ...form, name: e.target.value });
                              if (errors.name) setErrors({ ...errors, name: undefined });
                            }}
                            className={inputClass('name')}
                            placeholder="Your name"
                            autoComplete="name"
                          />
                          {errors.name && (
                            <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-500 mb-1.5 uppercase tracking-[0.15em] font-medium">
                            Email
                          </label>
                          <input
                            type="email"
                            value={form.email}
                            onChange={(e) => {
                              setForm({ ...form, email: e.target.value });
                              if (errors.email) setErrors({ ...errors, email: undefined });
                            }}
                            className={inputClass('email')}
                            placeholder="you@example.com"
                            autoComplete="email"
                          />
                          {errors.email && (
                            <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-500 mb-1.5 uppercase tracking-[0.15em] font-medium">
                            Message
                          </label>
                          <textarea
                            rows={4}
                            value={form.message}
                            onChange={(e) => {
                              setForm({ ...form, message: e.target.value });
                              if (errors.message) setErrors({ ...errors, message: undefined });
                            }}
                            className={`${inputClass('message')} resize-none`}
                            placeholder="Tell me about your project..."
                          />
                          {errors.message && (
                            <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                          )}
                        </div>

                        {status === 'error' && (
                          <motion.p
                            className="text-red-400 text-sm text-center py-2 bg-red-500/10 rounded-lg border border-red-500/20"
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            Something went wrong. Please try again.
                          </motion.p>
                        )}

                        <motion.button
                          type="submit"
                          disabled={status === 'sending'}
                          className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-colors relative overflow-hidden group"
                          whileHover={{ scale: status === 'sending' ? 1 : 1.02 }}
                          whileTap={{ scale: status === 'sending' ? 1 : 0.98 }}
                        >
                          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                          <span className="relative flex items-center justify-center gap-2">
                            {status === 'sending' ? (
                              <>
                                <motion.span
                                  className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                                />
                                Sending...
                              </>
                            ) : (
                              'Send Message →'
                            )}
                          </span>
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
