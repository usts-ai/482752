import React from 'react';
import { motion } from 'framer-motion';
import { kpiMock } from '../../data/mockDashboard';

type Props = { dark: boolean };

export function KpiGrid({ dark }: Props) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpiMock.map((k, i) => (
        <motion.article
          key={k.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: i * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6, scale: 1.01 }}
          className={`group relative overflow-hidden rounded-3xl border p-5 sm:p-6 ${
            dark
              ? 'border-white/10 bg-slate-900/70 shadow-[0_0_0_1px_rgba(255,255,255,0.04)]'
              : 'border-slate-200/80 bg-white/90 shadow-sm'
          }`}
        >
          <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-[#007BFF]/30 to-[#40E0D0]/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
          <p className={`text-sm font-medium ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{k.label}</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{k.value}</p>
          <p
            className={`mt-3 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${
              k.positive
                ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30'
                : 'bg-rose-500/15 text-rose-400 ring-1 ring-rose-500/30'
            }`}
          >
            {k.delta} sur 30 jours
          </p>
        </motion.article>
      ))}
    </div>
  );
}
