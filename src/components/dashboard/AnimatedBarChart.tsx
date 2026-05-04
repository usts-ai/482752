import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { chartSeriesMock } from '../../data/mockDashboard';

type Props = { dark: boolean };

export function AnimatedBarChart({ dark }: Props) {
  const max = useMemo(() => Math.max(...chartSeriesMock.map((d) => d.value), 1), []);

  return (
    <div
      className={`rounded-3xl border p-5 sm:p-7 ${
        dark ? 'border-white/10 bg-slate-900/60' : 'border-slate-200/80 bg-white/95'
      }`}
    >
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-lg font-bold sm:text-xl">Volume d&apos;activité</h3>
          <p className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            Agrégation fictive des interactions modules (mock)
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full bg-gradient-to-r from-[#007BFF]/20 to-[#40E0D0]/20 px-3 py-1 text-xs font-bold text-[#007BFF] ring-1 ring-[#007BFF]/25">
          +18 % vs trimestre précédent
        </span>
      </div>

      <div className="flex h-52 items-end justify-between gap-2 sm:h-60 sm:gap-3">
        {chartSeriesMock.map((row, i) => {
          const h = Math.round((row.value / max) * 100);
          return (
            <div key={row.label} className="flex flex-1 flex-col items-center gap-2">
              <div
                className={`relative flex w-full flex-1 items-end overflow-hidden rounded-2xl ${
                  dark ? 'bg-white/5' : 'bg-slate-100'
                }`}
              >
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-t from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] shadow-[0_0_30px_rgba(0,123,255,0.35)]"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-30 mix-blend-screen motion-safe:animate-pulse"
                    style={{
                      backgroundImage:
                        'linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.55) 45%, transparent 90%)',
                    }}
                  />
                </motion.div>
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wide sm:text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                {row.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
