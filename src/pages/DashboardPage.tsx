import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { DashboardFooter } from '../components/dashboard/DashboardFooter';
import { KpiGrid } from '../components/dashboard/KpiGrid';
import { AnimatedBarChart } from '../components/dashboard/AnimatedBarChart';
import { ModuleShowcase } from '../components/dashboard/ModuleShowcase';
import { ActivityFeed } from '../components/dashboard/ActivityFeed';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80';
const SIDE_IMAGE =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80';

const sectionIds = ['overview', 'modules', 'analytics', 'activite'] as const;

export default function DashboardPage() {
  const [dark, setDark] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollProgress(Math.min(1, y / max));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroY = scrollProgress * 120;
  const heroScale = 1 + scrollProgress * 0.06;
  const glowOpacity = 0.55 - scrollProgress * 1.0 * 0.4;

  const navigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            setActiveSection(en.target.id);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    sectionIds.forEach((id) => {
      const n = document.getElementById(id);
      if (n) obs.observe(n);
    });
    return () => obs.disconnect();
  }, []);

  const pageBg = dark
    ? 'bg-slate-950 text-slate-100 selection:bg-[#7B1FA2]/40'
    : 'bg-slate-50 text-slate-900 selection:bg-[#007BFF]/25';

  return (
    <div ref={containerRef} className={`min-h-screen ${pageBg}`}>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          style={{ opacity: Math.max(0.12, glowOpacity) }}
          className="absolute -left-1/3 top-0 h-[420px] w-[420px] rounded-full bg-[#007BFF]/35 blur-[120px] transition-opacity duration-300"
        />
        <div
          style={{ opacity: Math.max(0.12, glowOpacity) }}
          className="absolute -right-1/4 top-32 h-[380px] w-[380px] rounded-full bg-[#7B1FA2]/30 blur-[110px] transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(64,224,208,0.12),transparent_45%)]" />
      </div>

      <DashboardHeader
        dark={dark}
        onToggleDark={() => setDark((v) => !v)}
        activeSection={activeSection}
        onNavigate={navigate}
      />

      <main className="mx-auto max-w-7xl px-4 pb-8 pt-6 sm:px-6 lg:px-8 lg:pt-10">
        <section id="overview" className="scroll-mt-28">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em]"
                style={{
                  borderColor: dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,123,255,0.25)',
                  background: dark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0]" />
                SaaS unifié
              </motion.p>

              <motion.h1
                className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                Pilotez projets, CRM et reporting avec fluidité
              </motion.h1>

              <p className={`max-w-xl text-base leading-relaxed sm:text-lg ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                Une interface unique et intuitive pour accélérer la collaboration, suivre les indicateurs clés et
                garder le contrôle sur vos modules interconnectés — le tout avec une expérience résolument moderne.
              </p>

              <div className="flex flex-wrap gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('analytics')}
                  className="rounded-2xl bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] px-6 py-3 text-sm font-extrabold text-white shadow-xl shadow-[#007BFF]/30"
                >
                  Explorer les métriques
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('modules')}
                  className={`rounded-2xl border px-6 py-3 text-sm font-extrabold ${
                    dark
                      ? 'border-white/15 bg-white/5 text-white hover:border-[#40E0D0]/40'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-[#007BFF]/35'
                  }`}
                >
                  Parcourir les modules
                </motion.button>
              </div>
            </motion.div>

            <div
              style={{
                transform: `translate3d(0, ${heroY}px, 0) scale(${heroScale})`,
              }}
              className="relative mx-auto w-full max-w-lg will-change-transform lg:max-w-none"
            >
              <div
                className={`relative overflow-hidden rounded-[2rem] border shadow-2xl ${
                  dark ? 'border-white/10 shadow-black/50' : 'border-slate-200/80 shadow-slate-900/10'
                }`}
              >
                <img
                  src={HERO_IMAGE}
                  alt="Tableau de bord analytique sur écran"
                  className="aspect-[4/3] w-full object-cover sm:aspect-[16/11]"
                  loading="eager"
                  decoding="async"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#007BFF]/25 via-transparent to-[#7B1FA2]/25" />
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6"
                >
                  <div
                    className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                      dark ? 'border-white/10 bg-slate-950/70' : 'border-white/40 bg-white/80'
                    }`}
                    style={{ backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)' }}
                  >
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#40E0D0]">Synthèse</p>
                      <p className="text-sm font-semibold">Performance globale stable</p>
                    </div>
                    <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#40E0D0]">
                      94 / 100
                    </div>
                  </div>
                </motion.div>
              </div>
              <motion.div
                aria-hidden
                animate={{ rotate: [0, 1.5, -1.2, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-6 -top-6 hidden h-28 w-28 rounded-3xl bg-gradient-to-br from-[#40E0D0]/40 to-[#007BFF]/10 blur-2xl sm:block"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-12"
          >
            <KpiGrid dark={dark} />
          </motion.div>
        </section>

        <motion.section
          id="modules"
          className="scroll-mt-28 pt-16 sm:pt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Modules interconnectés</h2>
              <p className={`mt-2 max-w-2xl text-sm sm:text-base ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                Une navigation fluide entre la gestion de projet, le CRM et le reporting — pensée pour des équipes qui
                veulent aller vite, sans sacrifier la clarté.
              </p>
            </div>
            <div className="overflow-hidden rounded-3xl border sm:max-w-xs lg:max-w-sm">
              <img
                src={SIDE_IMAGE}
                alt={"Équipe en collaboration autour d'un écran"}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <ModuleShowcase dark={dark} />
        </motion.section>

        <motion.section
          id="analytics"
          className="scroll-mt-28 pt-16 sm:pt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Analytique immersive</h2>
            <p className={`mt-2 max-w-2xl text-sm sm:text-base ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
              Visualisez vos tendances, comparez vos périodes et mettez en avant les signaux forts — interface purement
              décorative pour cette démo.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <AnimatedBarChart dark={dark} />
            </div>
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className={`flex h-full flex-col justify-between rounded-3xl border p-6 sm:p-7 ${
                  dark ? 'border-white/10 bg-gradient-to-br from-slate-900 to-slate-950' : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#7B1FA2]">Indicateurs</p>
                  <p className="mt-2 text-2xl font-extrabold">Qualité perçue</p>
                  <p className={`mt-2 text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                    Score composite basé sur la latence simulée, la disponibilité mock et l&apos;engagement utilisateur.
                  </p>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {[
                    { k: 'Disponibilité', v: '99,95 %' },
                    { k: 'Latence médiane', v: '128 ms' },
                    { k: 'Tâches / jour', v: '3,4k' },
                    { k: 'Satisfaction', v: '4,8 / 5' },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className={`rounded-2xl border p-4 ${
                        dark ? 'border-white/10 bg-white/[0.03]' : 'border-slate-100 bg-slate-50'
                      }`}
                    >
                      <p className={`text-xs font-semibold ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{row.k}</p>
                      <p className="mt-1 text-lg font-black">{row.v}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="activite"
          className="scroll-mt-28 pt-16 sm:pt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Activité récente</h2>
            <p className={`mt-2 max-w-2xl text-sm sm:text-base ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
              Un flux condensé des événements marquants — animations et transitions pour une lecture agréable sur
              mobile comme sur grand écran.
            </p>
          </div>
          <ActivityFeed dark={dark} />
        </motion.section>
      </main>

      <DashboardFooter dark={dark} />
    </div>
  );
}
