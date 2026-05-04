import React from 'react';
import { motion } from 'framer-motion';

type Props = { dark: boolean };

const social = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com' },
  { name: 'X', href: 'https://twitter.com' },
  { name: 'GitHub', href: 'https://github.com' },
];

export function DashboardFooter({ dark }: Props) {
  const base = dark
    ? 'border-white/10 bg-gradient-to-b from-slate-950 to-black text-slate-300'
    : 'border-slate-200 bg-gradient-to-b from-white to-slate-50 text-slate-600';

  return (
    <footer className={`relative mt-16 overflow-hidden border-t ${base}`}>
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#007BFF]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#7B1FA2]/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#007BFF] to-[#40E0D0] text-sm font-extrabold text-white">
              RD
            </span>
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]">
              Recherche Développeur
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed">
            Une suite SaaS unifiée pour piloter projets, CRM et reporting avec une expérience fluide et
            moderne.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#40E0D0]">Navigation</h3>
          <ul className="space-y-2 text-sm">
            {[
              { href: '#overview', label: "Vue d'ensemble" },
              { href: '#modules', label: 'Modules' },
              { href: '#analytics', label: 'Analytique' },
              { href: '#activite', label: 'Activité' },
            ].map((link) => (
              <li key={link.href}>
                <motion.a
                  href={link.href}
                  whileHover={{ x: 4 }}
                  className={`inline-block rounded-lg py-1 transition-colors ${
                    dark ? 'hover:text-white' : 'hover:text-[#007BFF]'
                  }`}
                >
                  {link.label}
                </motion.a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#40E0D0]">Légal</h3>
          <ul className="space-y-2 text-sm">
            {['Mentions légales', 'Politique de confidentialité', 'Conditions générales'].map((t) => (
              <li key={t}>
                <motion.a
                  href="#footer"
                  whileHover={{ x: 4 }}
                  className={`inline-block rounded-lg py-1 transition-colors ${
                    dark ? 'hover:text-white' : 'hover:text-[#007BFF]'
                  }`}
                >
                  {t}
                </motion.a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-[#40E0D0]">Réseaux</h3>
          <div className="flex flex-wrap gap-3">
            {social.map((s) => (
              <motion.a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`rounded-2xl border px-4 py-3 text-sm font-extrabold tracking-wide transition-shadow ${
                  dark
                    ? 'border-white/15 bg-white/5 text-white hover:border-[#40E0D0]/50 hover:shadow-[0_0_24px_rgba(64,224,208,0.35)]'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-[#007BFF]/40 hover:shadow-[0_0_24px_rgba(0,123,255,0.25)]'
                }`}
              >
                {s.name}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div
        id="footer"
        className={`relative border-t px-4 py-6 text-center text-xs sm:px-6 ${
          dark ? 'border-white/10 text-slate-500' : 'border-slate-200 text-slate-500'
        }`}
      >
        © {new Date().getFullYear()} Recherche Développeur — Démo visuelle sans données réelles.
      </div>
    </footer>
  );
}
