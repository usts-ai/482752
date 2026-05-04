import React from 'react';
import { motion } from 'framer-motion';
import { modulesMock } from '../../data/mockDashboard';

type Props = { dark: boolean };

export function ModuleShowcase({ dark }: Props) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {modulesMock.map((m, i) => (
        <motion.div
          key={m.id}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -8 }}
          className={`relative overflow-hidden rounded-3xl border p-6 sm:p-7 ${
            dark ? 'border-white/10 bg-slate-900/70' : 'border-slate-200/80 bg-white'
          }`}
        >
          <div
            className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${m.accent} opacity-90`}
          />
          <div
            className={`mb-4 inline-flex rounded-2xl bg-gradient-to-br ${m.accent} p-[1px] shadow-lg`}
          >
            <span
              className={`rounded-2xl px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${
                dark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
              }`}
            >
              Module
            </span>
          </div>
          <h3 className="text-xl font-bold">{m.title}</h3>
          <p className={`mt-3 text-sm leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
            {m.desc}
          </p>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#007BFF]"
          >
            Ouvrir l&apos;aperçu
            <span aria-hidden>→</span>
          </motion.button>
        </motion.div>
      ))}
    </div>
  );
}
