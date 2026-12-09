'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Car,
  Landmark,
  Building2,
  UserCheck,
  Sparkles,
  ChevronRight,
  Clock3,
  ShieldCheck,
  Scale,
  ArrowRight,
  Bot,
  CheckCircle2,
  UsersRound,
  LockKeyhole,
  WandSparkles,
  FileCheck2,
} from 'lucide-react';

import { Header } from 'app/resources/Header';
import Footer from 'app/resources/Footer';
import NoPayChatLauncher from 'app/resources/NoPayChatLauncher';

import {
  valorImpugnacionGl,
  valorRegistroMarcaPhase1,
  valorPermisoSalida,
  API_BASE_URL,
} from 'config/apiConfig';

interface Service {
  title: string;
  description: string;
  href: string;
  accent: string;
  iconBg: string;
  cardBg: string;
  price?: string | number;
  priceLabel?: string;
  priceCaption?: string;
  icon: React.ReactElement;
  label: string;
}

const services: Service[] = [
  {
    title: 'Impugnación de multas',
    label: 'Tránsito',
    description:
      'Impugna tu multa de tránsito con un proceso claro, rápido y guiado por NoPay.',
    href: '/Servicios/Impugnacion',
    accent: 'text-rose-600',
    iconBg: 'bg-rose-100 text-rose-600',
    cardBg: 'from-rose-50/90 via-white to-white',
    price: valorImpugnacionGl,
    icon: <Car className="h-7 w-7" />,
  },
  {
    title: 'Registro de marcas',
    label: 'Negocios',
    description:
      'Protege y registra tu marca con una experiencia legal simple, segura y profesional.',
    href: '/Servicios/Marcas',
    accent: 'text-violet-600',
    iconBg: 'bg-violet-100 text-violet-600',
    cardBg: 'from-violet-50/90 via-white to-white',
    price: valorRegistroMarcaPhase1,
    icon: <Landmark className="h-7 w-7" />,
  },
  {
    title: 'Permisos de salida',
    label: 'Familia',
    description:
      'Gestiona permisos de salida del país para menores con claridad, orden y respaldo.',
    href: '/Servicios/PermisoSalida',
    accent: 'text-sky-600',
    iconBg: 'bg-sky-100 text-sky-600',
    cardBg: 'from-sky-50/90 via-white to-white',
    price: valorPermisoSalida,
    icon: <UserCheck className="h-7 w-7" />,
  },
  {
    title: 'Constitución de SAS',
    label: 'Empresas',
    description:
      'Constituye tu SAS con un diagnóstico guiado que identifica la ruta aplicable.',
    href: '/Servicios/ConstitucionSAS',
    accent: 'text-amber-600',
    iconBg: 'bg-amber-100 text-amber-600',
    cardBg: 'from-amber-50/90 via-white to-white',
    priceLabel: 'Consultando precio',
    priceCaption: 'El valor final depende del diagnóstico',
    icon: <Building2 className="h-7 w-7" />,
  },
];

const differenceItems = [
  {
    icon: <Bot className="h-5 w-5" />,
    title: 'Claridad en cada paso',
    text: 'La IA organiza la información y simplifica el proceso para que entiendas qué sigue.',
  },
  {
    icon: <Clock3 className="h-5 w-5" />,
    title: 'Mayor rapidez',
    text: 'Automatizamos tareas repetitivas y reducimos fricción en cada etapa del trámite.',
  },
  {
    icon: <UsersRound className="h-5 w-5" />,
    title: 'Respaldo experto',
    text: 'Profesionales legales acompañan los puntos importantes cuando el caso lo requiere.',
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: 'Seguimiento del proceso',
    text: 'Consulta el estado de tu trámite y continúa desde una experiencia digital ordenada.',
  },
];

const upcoming = [
  { title: 'Laborales', text: 'Soluciones para procesos del mundo del trabajo.', icon: <FileCheck2 className="h-5 w-5" /> },
  { title: 'Migratorios', text: 'Nuevos flujos para trámites y movilidad.', icon: <Landmark className="h-5 w-5" /> },
  { title: 'Familia', text: 'Más soluciones para necesidades familiares.', icon: <UsersRound className="h-5 w-5" /> },
  { title: 'Tránsito', text: 'Nuevos servicios vinculados a movilidad.', icon: <Car className="h-5 w-5" /> },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay: index * 0.06, duration: 0.48 }}
      className="h-full"
    >
      <Link href={service.href} className="group block h-full">
        <article
          className={`relative flex h-full min-h-[390px] flex-col overflow-hidden rounded-[1.8rem] border border-slate-200/80 bg-gradient-to-br ${service.cardBg} p-6 shadow-[0_16px_50px_rgba(15,23,42,0.055)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_26px_80px_rgba(15,23,42,0.11)]`}
        >
          <div className="mb-8 flex items-start justify-between gap-4">
            <span className={`rounded-full border border-current/10 bg-white/80 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] ${service.accent}`}>
              {service.label}
            </span>
            <div className={`flex h-16 w-16 items-center justify-center rounded-[1.35rem] ${service.iconBg} shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-2`}>
              {service.icon}
            </div>
          </div>

          <h3 className="max-w-[230px] text-[1.7rem] font-black leading-[0.98] tracking-[-0.05em] text-slate-950">
            {service.title}
          </h3>
          <p className="mt-4 text-sm font-medium leading-relaxed text-slate-500">
            {service.description}
          </p>

          <div className="mt-auto flex items-end justify-between gap-4 border-t border-slate-200/70 pt-6">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                {service.price != null ? 'Desde' : 'Precio'}
              </p>
              {service.price != null ? (
                <>
                  <p className="mt-1 text-[1.7rem] font-black tracking-[-0.045em] text-slate-950">
                    USD {service.price}
                  </p>
                  {service.priceCaption && (
                    <p className="mt-1 max-w-[180px] text-[10px] font-semibold leading-snug text-slate-400">
                      {service.priceCaption}
                    </p>
                  )}
                </>
              ) : (
                <>
                  <p className="mt-1 text-xl font-black leading-tight tracking-[-0.035em] text-slate-950">
                    {service.priceLabel}
                  </p>
                  {service.priceCaption && (
                    <p className="mt-1 max-w-[180px] text-[10px] font-semibold leading-snug text-slate-400">
                      {service.priceCaption}
                    </p>
                  )}
                </>
              )}
            </div>

            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200 transition-all duration-300 group-hover:translate-x-1 ${service.accent}`}>
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </article>
      </Link>
    </motion.div>
  );
}

export default function ServiciosPage() {
  const [mounted, setMounted] = useState(false);
  const [sasMinPrice, setSasMinPrice] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let active = true;

    const cargarPrecioMinimoSas = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/servicios/sas/precio-minimo`, {
          headers: { Accept: 'application/json' },
          cache: 'no-store',
        });

        if (!response.ok) return;

        const data = await response.json();
        const valor = Number(data?.valor);

        if (active && Number.isFinite(valor) && valor > 0) {
          setSasMinPrice(valor.toFixed(2));
        }
      } catch (error) {
        console.error('No se pudo cargar el precio mínimo de SAS:', error);
      }
    };

    void cargarPrecioMinimoSas();

    return () => {
      active = false;
    };
  }, []);

  const displayServices = services.map((service) =>
    service.href === '/Servicios/ConstitucionSAS'
      ? {
          ...service,
          price: sasMinPrice ?? undefined,
          priceLabel: sasMinPrice ? undefined : 'Consultando precio',
          priceCaption: sasMinPrice
            ? 'Precio base. El valor final depende del diagnóstico.'
            : 'El valor final depende del diagnóstico',
        }
      : service
  );

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&display=swap');
        * { text-rendering: optimizeLegibility; -webkit-font-smoothing: antialiased; }
      `}</style>

      <main className="min-h-screen overflow-hidden bg-[#FBFBFE] font-['Inter',system-ui,sans-serif] text-slate-950 selection:bg-rose-500 selection:text-white">
        <Header />

        <section className="relative overflow-hidden border-b border-slate-100 bg-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_83%_28%,rgba(236,72,153,0.12),transparent_24%),radial-gradient(circle_at_72%_72%,rgba(245,158,11,0.10),transparent_26%),linear-gradient(180deg,#ffffff_0%,#fffafd_100%)]" />

          <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-6 lg:grid-cols-[0.93fr_1.07fr] lg:px-8 lg:pb-20 lg:pt-28">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-100 bg-rose-50/80 px-4 py-2">
                <Sparkles className="h-3.5 w-3.5 text-rose-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.22em] text-rose-600">
                  LegalTech impulsada por IA
                </span>
              </div>

              <h1 className="max-w-[700px] text-[3rem] font-black leading-[0.92] tracking-[-0.065em] text-slate-950 sm:text-[4rem] lg:text-[4.9rem]">
                Tus trámites legales,
                <span className="mt-2 block bg-gradient-to-r from-[#EC4899] via-[#F43F5E] to-[#F59E0B] bg-clip-text text-transparent">
                  en manos de NoPay.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base font-medium leading-relaxed text-slate-500 sm:text-lg">
                Combinamos tecnología, inteligencia artificial y respaldo profesional para que resuelvas procesos legales con más claridad, orden y tranquilidad.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#servicios"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EC4899] via-[#F43F5E] to-[#F59E0B] px-7 py-4 text-sm font-black text-white shadow-[0_18px_45px_rgba(236,72,153,0.24)] transition-all hover:-translate-y-0.5 hover:shadow-[0_24px_60px_rgba(236,72,153,0.32)]"
                >
                  Elegir mi trámite
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#diferencia"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-4 text-sm font-black text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300"
                >
                  Ver cómo funciona
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  ['Procesos claros', <CheckCircle2 key="a" className="h-4 w-4" />],
                  ['Respaldo profesional', <UsersRound key="b" className="h-4 w-4" />],
                  ['Experiencia segura', <ShieldCheck key="c" className="h-4 w-4" />],
                ].map(([text, icon]) => (
                  <div key={String(text)} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-xl">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-50 text-violet-600">{icon}</span>
                    <span className="text-xs font-bold leading-tight text-slate-600">{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 20 }}
              animate={mounted ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ delay: 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[480px] lg:min-h-[560px]"
            >
              <div className="absolute inset-4 rounded-[3rem] bg-gradient-to-br from-orange-100 via-fuchsia-100 to-violet-100 blur-2xl" />
              <div className="absolute inset-0 overflow-hidden rounded-[2.8rem] border border-white/80 bg-white/60 shadow-[0_30px_100px_rgba(51,65,85,0.14)] backdrop-blur-xl">
                <Image
                  src="/images/servicios.png"
                  alt="Servicios legales NoPay con tecnología y respaldo profesional"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-white/10" />
              </div>

              <div className="absolute left-0 top-14 max-w-[210px] rounded-[1.5rem] border border-white bg-white/90 p-4 shadow-[0_18px_55px_rgba(15,23,42,0.14)] backdrop-blur-xl">
                <div className="mb-3 flex items-center gap-2 text-xs font-black text-slate-800">
                  <Bot className="h-4 w-4 text-violet-600" /> IA aplicada al caso
                </div>
                <div className="space-y-2 text-[11px] font-semibold text-slate-500">
                  <p>✓ Información organizada</p>
                  <p>✓ Flujo guiado</p>
                  <p>✓ Siguiente paso claro</p>
                </div>
              </div>

              <div className="absolute right-0 top-8 max-w-[205px] rounded-[1.5rem] border border-white bg-white/90 p-4 shadow-[0_18px_55px_rgba(15,23,42,0.14)] backdrop-blur-xl">
                <div className="mb-3 flex items-center gap-2 text-xs font-black text-slate-800">
                  <UsersRound className="h-4 w-4 text-rose-600" /> Respaldo experto
                </div>
                <p className="text-[11px] font-semibold leading-relaxed text-slate-500">
                  Revisión profesional en los puntos importantes del proceso.
                </p>
              </div>

              <div className="absolute bottom-8 right-4 max-w-[205px] rounded-[1.5rem] border border-white bg-white/90 p-4 shadow-[0_18px_55px_rgba(15,23,42,0.14)] backdrop-blur-xl">
                <div className="mb-2 flex items-center gap-2 text-xs font-black text-slate-800">
                  <LockKeyhole className="h-4 w-4 text-sky-600" /> Proceso seguro
                </div>
                <p className="text-[11px] font-semibold leading-relaxed text-slate-500">
                  Tus datos y documentos se gestionan dentro de una experiencia digital ordenada.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="servicios" className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp}>
            <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="mb-4 inline-flex rounded-full bg-rose-50 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-rose-600">
                  Servicios disponibles
                </div>
                <h2 className="text-[2.5rem] font-black leading-[0.96] tracking-[-0.06em] text-slate-950 sm:text-5xl">
                  Elige el trámite que
                  <span className="ml-2 bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 bg-clip-text text-transparent">
                    necesitas resolver.
                  </span>
                </h2>
              </div>
              <p className="max-w-xl text-sm font-medium leading-relaxed text-slate-500 sm:text-base">
                Empieza con el servicio adecuado. En procesos con rutas variables, como Constitución de SAS, el valor final se determina a partir del diagnóstico.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {displayServices.map((service, index) => (
                <ServiceCard key={service.title} service={service} index={index} />
              ))}
            </div>
          </motion.div>
        </section>

        <section id="diferencia" className="relative overflow-hidden bg-[#070B1B] py-20 lg:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_35%,rgba(236,72,153,0.25),transparent_32%),radial-gradient(circle_at_85%_75%,rgba(245,158,11,0.18),transparent_28%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                <WandSparkles className="h-4 w-4 text-amber-300" />
                <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/70">Nuestra diferencia</span>
              </div>
              <h2 className="text-4xl font-black leading-[0.96] tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl">
                Inteligencia artificial y expertos legales,
                <span className="block bg-gradient-to-r from-fuchsia-400 via-rose-400 to-amber-300 bg-clip-text text-transparent">
                  trabajando para ti.
                </span>
              </h2>
              <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-slate-300">
                NoPay combina automatización, análisis y acompañamiento profesional para ofrecer una experiencia legal más clara y eficiente.
              </p>
              <Link href="#servicios" className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-slate-950 transition-transform hover:-translate-y-0.5">
                Conoce los servicios <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2">
              {differenceItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-5 backdrop-blur-xl"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-500/30 to-violet-500/20 text-fuchsia-200 ring-1 ring-white/10">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-black tracking-[-0.025em] text-white">{item.title}</h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-400">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp} className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-amber-600">
                <Sparkles className="h-4 w-4" /> Próximamente
              </div>
              <h2 className="text-4xl font-black leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-5xl">
                Nuevas soluciones legales en camino.
              </h2>
              <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-slate-500">
                NoPay crecerá por etapas, priorizando servicios donde podamos combinar tecnología, eficiencia y respaldo profesional.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {upcoming.map((item) => (
                <div key={item.title} className="flex gap-4 rounded-[1.4rem] border border-slate-200/80 bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.04)]">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">{item.icon}</div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-6 lg:px-8 lg:pb-24">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative overflow-hidden rounded-[2rem] border border-rose-100 bg-gradient-to-r from-rose-50 via-white to-orange-50 px-6 py-8 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-gradient-to-br from-fuchsia-300/30 to-orange-300/30 blur-3xl" />
            <div className="relative">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-500">Da el siguiente paso</p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.05em] text-slate-950 sm:text-4xl">
                Deja que NoPay te ayude a resolver el proceso.
              </h2>
              <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-slate-500 sm:text-base">
                Elige tu servicio y avanza desde una experiencia digital guiada, con tecnología y acompañamiento profesional.
              </p>
            </div>
            <Link href="#servicios" className="relative mt-6 inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EC4899] via-[#F43F5E] to-[#F59E0B] px-7 py-4 text-sm font-black text-white shadow-[0_18px_45px_rgba(236,72,153,0.22)] transition-transform hover:-translate-y-0.5 lg:mt-0">
              Elegir un servicio <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </section>

        <NoPayChatLauncher />
      </main>

      <Footer />
    </>
  );
}
