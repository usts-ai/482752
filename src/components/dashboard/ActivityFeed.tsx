import React from 'react';
import { motion } from 'framer-motion';
import { activityMock } from '../../data/mockDashboard';

type Props = { dark: boolean };

export function ActivityFeed({ dark }: Props) {
  return (
    <div
      className={`rounded-3xl border p-5 sm:p-7 ${
        dark ? 'border-white/10 bg-slate-900/60' : 'border-slate-200/80 bg-white/95'
      }`}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold sm:text-xl">Fil d&apos;activité</h3>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            dark ? 'bg-white/10 text-slate-200' : 'bg-slate-100 text-slate-600'
          }`}
        >
          Temps réel simulé
        </span>
      </div>
      <ul className="space-y-3">
        {activityMock.map((a, i) => (
          <motion.li
            key={a.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
            className={`flex gap-3 rounded-2xl border p-4 transition-colors ${
              dark
                ? 'border-white/10 bg-white/[0.03] hover:border-[#40E0D0]/30'
                : 'border-slate-100 bg-slate-50/80 hover:border-[#007BFF]/25'
            }`}
          >
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-[#007BFF] to-[#40E0D0] shadow-[0_0_12px_rgba(0,123,255,0.8)]" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium leading-snug">{a.text}</p>
              <p className={`mt-1 text-xs ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{a.time}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
