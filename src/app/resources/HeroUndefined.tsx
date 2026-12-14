'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion, AnimatePresence, useReducedMotion, useScroll, useTransform,
} from 'framer-motion';
import {
  ArrowRight, Building2, Car, FileText, Plane,
  Zap, Wallet, Compass, ShieldCheck, Sparkles, Layers,
} from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;
const GRAD = 'bg-gradient-to-r from-[#F46C1D] to-[#D82465]';

const CASES = [
  { icon: Building2, phrase: 'Constituye tu SAS', title: 'Constitución de SAS', where: 'Superintendencia de Compañías' },
  { icon: Car, phrase: 'Impugna tu multa', title: 'Impugnación de multa', where: 'Unidad judicial de tránsito' },
  { icon: FileText, phrase: 'Protege tu marca', title: 'Registro de marca', where: 'SENADI' },
  { icon: Plane, phrase: 'Autoriza el viaje', title: 'Permiso de salida del país', where: 'Notaría' },
];

/* ---------- Parallax ---------- */
const useParallax = (
  ref: React.RefObject<HTMLElement | null>,
  from: number | string,
  to: number | string,
) => {
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  return useTransform(scrollYProgress, [0, 1], [from, to]);
};

/* ---------- Borde ondulado (original) ---------- */
const CREST = 'M0,0 C300,120 400,-20 600,60 C800,140 900,20 1200,80';
const FILL = `${CREST} L1200,121 L0,121 Z`;

const Wave = ({ flip = false }: { flip?: boolean }) => (
  <div aria-hidden className={`pointer-events-none absolute left-0 w-full ${flip ? '-top-px rotate-180' : '-bottom-px'}`}>
    <svg viewBox="0 -30 1200 150" preserveAspectRatio="none" className="block h-20 w-full sm:h-32 md:h-[200px] lg:h-[250px]">
      <defs>
        <linearGradient id={`crest${flip}`}>
          <stop offset="0" stopColor="#F46C1D" />
          <stop offset=".5" stopColor="#D82465" />
          <stop offset="1" stopColor="#9333EA" />
        </linearGradient>
      </defs>
      <path d={FILL} fill="#D82465" opacity=".22" transform="translate(0 -24)" />
      <path d={FILL} fill="#F46C1D" opacity=".28" transform="translate(0 -12)" />
      <path d={FILL} fill="#fff" />
      <motion.path
        d={CREST} fill="none" stroke={`url(#crest${flip})`} strokeWidth="3" vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
        transition={{ duration: 2.2, ease: EASE, delay: 0.3 }}
      />
    </svg>
  </div>
);

const Button = ({ children, href = '/Servicios' }: { children: React.ReactNode; href?: string }) => (
  <Link href={href} className={`group inline-flex w-full items-center justify-center gap-3 rounded-full ${GRAD} px-8 py-4 font-semibold text-white shadow-[0_16px_40px_-10px_rgba(216,36,101,.55)] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F46C1D] sm:w-auto`}>
    {children}
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </Link>
);

/* ---------- Beneficios: tarjetas limpias ---------- */
const BENEFITS = [
  { icon: Zap, title: 'Más rápido', desc: 'Respuestas claras en minutos, no en días.' },
  { icon: Wallet, title: 'Más económico', desc: 'Menos vueltas, menos costos, más control.' },
  { icon: Layers, title: 'Más simple', desc: 'Un proceso guiado, limpio y sin complicaciones.' },
  { icon: ShieldCheck, title: 'Más seguro', desc: 'Tus datos protegidos y tu proceso ordenado.' },
  { icon: Sparkles, title: 'Más inteligente', desc: 'IA que analiza, ordena y acelera tu trámite.' },
  { icon: Compass, title: 'Más directo', desc: 'Sin filas, sin confusión y sin perder tiempo.' },
];

const BenefitCard = ({ b, index, reduce }: { b: (typeof BENEFITS)[number]; index: number; reduce: boolean | null }) => {
  const Icon = b.icon;
  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: EASE, delay: (index % 3) * 0.1 }}
      className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_1px_2px_rgba(15,23,42,.04)] transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_24px_50px_-24px_rgba(216,36,101,.35)] sm:p-9"
    >
      <span className={`grid h-12 w-12 place-items-center rounded-2xl ${GRAD} text-white shadow-[0_10px_24px_-10px_rgba(216,36,101,.6)]`}>
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      <h3 className="mt-8 text-2xl font-bold text-slate-950">{b.title}</h3>
      <p className="mt-2 leading-relaxed text-slate-500">{b.desc}</p>
      <span aria-hidden className={`absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 ${GRAD} transition-transform duration-500 group-hover:scale-x-100`} />
    </motion.li>
  );
};

/* ---------- Tachado animado (línea que cruza todo el texto) ---------- */
const Strike = ({ children, reduce }: { children: React.ReactNode; reduce: boolean | null }) => (
  <span className="relative inline-block whitespace-nowrap">
    <motion.span
      className="inline-block"
      initial={reduce ? false : { color: '#475569' }}
      whileInView={{ color: '#cbd5e1' }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      {children}
    </motion.span>
    <motion.span
      aria-hidden
      className={`absolute -left-1.5 -right-1.5 top-1/2 h-[4px] rounded-full ${GRAD}`}
      style={{ originX: 0, rotate: -1 }}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
    />
  </span>
);

export default function EliteLegalHeroFusion() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  const heroRef = useRef<HTMLElement>(null);
  const benRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLElement>(null);

  /* Parallax solo sobre contenido: los fondos quedan intactos */
  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroContentY = useTransform(heroP, [0, 1], ['0%', '12%']);
  const heroContentOpacity = useTransform(heroP, [0, 0.85], [1, 0.2]);
  const titleY = useParallax(benRef, 40, -40);
  const closeContent = useParallax(closeRef, 40, -20);

  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setActive((active + 1) % CASES.length), 3000);
    return () => clearTimeout(id);
  }, [active, reduce]);

  return (
    <main className="np w-full overflow-x-hidden bg-white text-slate-950">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300..700&family=Inter+Tight:wght@500..700&family=Instrument+Serif:ital@1&display=swap');
        .np { font-family: 'Inter', system-ui, sans-serif; }
        .np h1, .np h2, .np h3 { font-family: 'Inter Tight', 'Inter', sans-serif; letter-spacing: -.04em; }
        .np .serif { font-family: 'Instrument Serif', Georgia, serif; font-style: italic; font-weight: 400; letter-spacing: -.01em; }
      `}</style>

      {/* HERO */}
      <section ref={heroRef} className="relative isolate overflow-hidden bg-[#020617] text-white">
        <motion.div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-75"
          animate={reduce ? undefined : { background: [
            'radial-gradient(circle at 20% 30%, #D82465 0%, #F46C1D 40%, #020617 85%)',
            'radial-gradient(circle at 80% 70%, #D82465 0%, #F46C1D 35%, #020617 85%)',
            'radial-gradient(circle at 40% 50%, #D82465 0%, #F46C1D 40%, #020617 85%)',
          ] }}
          transition={{ duration: 16, repeat: Infinity, repeatType: 'mirror', ease: 'linear' }}
          style={{ background: 'radial-gradient(circle at 20% 30%, #D82465 0%, #F46C1D 40%, #020617 85%)' }}
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#020617]/50 to-[#020617]" />

        <motion.div style={reduce ? undefined : { y: heroContentY, opacity: heroContentOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}
            className="mx-auto max-w-6xl px-5 pb-40 pt-24 text-center sm:px-8 md:pb-64 md:pt-36"
          >
            <p className="inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-white/80 backdrop-blur-2xl sm:text-xs">Sin trámites. Sin vueltas. Sin estrés.</p>
            <h1 className="mt-8 text-[clamp(2rem,9vw,6.75rem)] font-bold leading-[.95]">
              Resuelve lo legal.
              <span className="serif mt-2 block h-[1.2em] overflow-hidden text-[1.08em]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={active}
                    initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="block whitespace-nowrap bg-gradient-to-r from-[#FFD7B5] via-[#F8A07A] to-[#F06B9B] bg-clip-text px-2 text-transparent"
                  >
                    {CASES[active].phrase}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Cuéntanos tu caso. Nuestra IA lo ordena y abogados expertos te acompañan.
            </p>

            <div className="mt-10 flex justify-center"></div>
 
            <ul className="mt-6 flex flex-wrap justify-center gap-2">
              {CASES.map((c) => (
                <li key={c.title}>
                  <Link
                    href={`/Servicios?q=${encodeURIComponent(c.title)}`}
                    className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur-md transition hover:bg-white/20"
                  >
                    <c.icon className="h-4 w-4 text-amber-400" />
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-white/60">Más de 1.000 personas ya resolvieron sus trámites con NoPay.</p>
          </motion.div>
        </motion.div>
        <Wave />
      </section>

      {/* BENEFICIOS */}
      <section ref={benRef} className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-32">
        <motion.div style={reduce ? undefined : { y: titleY }} className="mx-auto max-w-4xl text-center">
          <h2 className="text-5xl font-bold leading-[.98] sm:text-7xl">
            NoPay transforma lo legal en{' '}
            <motion.span
              className={`serif inline-block ${GRAD} bg-clip-text pr-2 text-transparent`}
              initial={reduce ? false : { y: -110, opacity: 0, rotate: -8 }}
              whileInView={{ y: 0, opacity: 1, rotate: 0 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ type: 'spring', stiffness: 240, damping: 10, mass: 0.9, delay: 0.3 }}
            >
              simple.
            </motion.span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg text-slate-500">IA y abogados expertos. Más claro y sin papeleo eterno.</p>
        </motion.div>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {BENEFITS.map((b, i) => (
            <BenefitCard key={b.title} b={b} index={i} reduce={reduce} />
          ))}
        </ul>

        <div className="mt-28 text-center md:mt-40">
          <p className="text-lg sm:text-3xl">
            <Strike reduce={reduce}>Filas, papeleo e incertidumbre</Strike>
          </p>
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.3 }}
            className="mx-auto mt-6 max-w-5xl text-5xl font-bold leading-[.98] sm:text-7xl md:text-8xl"
          >
            Claridad, velocidad y <span className={`serif ${GRAD} bg-clip-text pr-3 text-transparent`}>control.</span>
          </motion.h2>
        </div>
      </section>

      {/* CIERRE */}
      <section ref={closeRef} className="relative isolate overflow-hidden bg-[#020617] px-5 pb-28 pt-44 text-center text-white md:pt-80">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,#D82465,rgba(244,108,29,.35)_35%,transparent_70%)]" />
        <Wave flip />
        <motion.div style={reduce ? undefined : { y: closeContent }}>
          <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-[1.05] sm:text-6xl">
            Tu trámite empieza <span className="serif">hoy.</span>
          </h2>
          <p className="mb-9 mt-5 text-white/70">Sin filas, sin abogados costosos y 100% digital.</p>
          <Button>Empezar mi trámite</Button>
        </motion.div>
      </section>
    </main>
  );
}