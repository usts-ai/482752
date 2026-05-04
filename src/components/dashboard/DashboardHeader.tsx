import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Props = {
  dark: boolean;
  onToggleDark: () => void;
  activeSection: string;
  onNavigate: (id: string) => void;
};

const navItems = [
  { id: 'overview', label: "Vue d'ensemble" },
  { id: 'modules', label: 'Modules' },
  { id: 'analytics', label: 'Analytique' },
  { id: 'activite', label: 'Activité' },
];

const moduleSubmenu = [
  { label: 'Projets et jalons', href: '#modules' },
  { label: 'Pipeline CRM', href: '#modules' },
  { label: 'Rapports et exports', href: '#modules' },
];

export function DashboardHeader({ dark, onToggleDark, activeSection, onNavigate }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const shell = dark
    ? 'border-white/10 bg-slate-950/80 text-white shadow-[0_8px_40px_rgba(0,123,255,0.12)]'
    : 'border-slate-200/80 bg-white/85 text-slate-900 shadow-[0_8px_40px_rgba(0,0,0,0.06)]';

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${shell}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="group flex shrink-0 items-center gap-2 text-left"
        >
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] shadow-lg ring-2 ring-white/30 transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
            <span className="text-sm font-extrabold tracking-tight text-white">RD</span>
            <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.45),transparent_55%)] opacity-70" />
          </span>
          <span className="hidden min-[380px]:block">
            <span className="block text-xs font-medium uppercase tracking-[0.2em] text-[#40E0D0]">
              Plateforme
            </span>
            <span className="block text-sm font-bold sm:text-base">Recherche Développeur</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) =>
            item.id === 'modules' ? (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => onNavigate('modules')}
                  className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                    activeSection === 'modules'
                      ? 'text-[#007BFF]'
                      : dark
                        ? 'text-slate-300 hover:text-white'
                        : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {activeSection === 'modules' && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0]" />
                  )}
                </button>
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute left-0 top-full mt-2 min-w-[220px] overflow-hidden rounded-2xl border shadow-2xl ${
                        dark
                          ? 'border-white/10 bg-slate-900/95 text-slate-100'
                          : 'border-slate-200 bg-white/95 text-slate-800'
                      }`}
                    >
                      <div className="p-2">
                        {moduleSubmenu.map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => {
                              onNavigate('modules');
                              setDropdownOpen(false);
                            }}
                            className={`flex w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                              dark
                                ? 'hover:bg-white/10 hover:text-[#40E0D0]'
                                : 'hover:bg-slate-50 hover:text-[#007BFF]'
                            }`}
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  activeSection === item.id
                    ? 'text-[#007BFF]'
                    : dark
                      ? 'text-slate-300 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0]" />
                )}
              </button>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <motion.button
            type="button"
            onClick={onToggleDark}
            whileTap={{ scale: 0.94 }}
            className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border text-xs font-bold transition-colors sm:h-11 sm:w-11 ${
              dark
                ? 'border-white/15 bg-slate-900 text-amber-300 hover:border-[#40E0D0]/50'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#007BFF]/40'
            }`}
            aria-label={dark ? 'Passer en mode clair' : 'Passer en mode sombre'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? 'd' : 'l'}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-base"
              >
                {dark ? 'Clair' : 'Sombre'}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            className="hidden rounded-xl border border-transparent bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] px-3 py-2 text-xs font-bold text-white shadow-lg shadow-[#007BFF]/25 transition hover:brightness-110 sm:inline-flex sm:px-4 sm:text-sm"
          >
            Espace démo
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            className={`inline-flex h-10 w-10 flex-col items-center justify-center gap-1 rounded-xl border lg:hidden ${
              dark ? 'border-white/15 bg-slate-900' : 'border-slate-200 bg-white'
            }`}
          >
            <span
              className={`h-0.5 w-5 rounded-full transition ${
                dark ? 'bg-white' : 'bg-slate-800'
              } ${mobileOpen ? 'translate-y-1.5 rotate-45' : ''}`}
            />
            <span
              className={`h-0.5 w-5 rounded-full transition ${
                dark ? 'bg-white' : 'bg-slate-800'
              } ${mobileOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`h-0.5 w-5 rounded-full transition ${
                dark ? 'bg-white' : 'bg-slate-800'
              } ${mobileOpen ? '-translate-y-1.5 -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`border-t lg:hidden ${dark ? 'border-white/10' : 'border-slate-200'}`}
          >
            <div className={`space-y-1 px-4 py-3 ${dark ? 'bg-slate-950' : 'bg-slate-50'}`}>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex w-full rounded-xl px-3 py-3 text-left text-sm font-semibold ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-[#007BFF]/20 to-[#40E0D0]/15 text-[#007BFF]'
                      : dark
                        ? 'text-slate-200 hover:bg-white/5'
                        : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
