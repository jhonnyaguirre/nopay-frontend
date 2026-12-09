'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Car,
  Check,
  ClipboardList,
  Eye,
  Landmark,
  MousePointerClick,
  Plus,
  ShieldCheck,
  UserCheck,
  UsersRound,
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

/* ------------------------------------------------------------------ */
/*  Ajustes finos del hero                                             */
/* ------------------------------------------------------------------ */
const HERO_IMAGE_POSITION = 'object-[60%_center]';

type Service = {
  numeral: string;
  title: string;
  label: string;
  description: string;
  href: string;
  price?: string | number;
  priceCaption?: string;
  icon: React.ReactNode;
};

const services: Service[] = [
  {
    numeral: '01',
    title: 'Impugnación de multas',
    label: 'Tránsito',
    description: 'Impugna tu multa de tránsito con un proceso claro, rápido y guiado por NoPay.',
    href: '/Servicios/Impugnacion',
    price: valorImpugnacionGl,
    icon: <Car className="h-4 w-4" aria-hidden="true" />,
  },
  {
    numeral: '02',
    title: 'Registro de marcas',
    label: 'Negocios',
    description: 'Protege y registra tu marca con una experiencia legal simple, segura y profesional.',
    href: '/Servicios/Marcas',
    price: valorRegistroMarcaPhase1,
    icon: <Landmark className="h-4 w-4" aria-hidden="true" />,
  },
  {
    numeral: '03',
    title: 'Permisos de salida',
    label: 'Familia',
    description: 'Gestiona permisos de salida del país para menores con claridad, orden y respaldo.',
    href: '/Servicios/PermisoSalida',
    price: valorPermisoSalida,
    icon: <UserCheck className="h-4 w-4" aria-hidden="true" />,
  },
  {
    numeral: '04',
    title: 'Constitución de SAS',
    label: 'Empresas',
    description: 'Constituye tu SAS con un diagnóstico guiado que identifica la ruta aplicable.',
    href: '/Servicios/ConstitucionSAS',
    icon: <Building2 className="h-4 w-4" aria-hidden="true" />,
  },
];

const steps = [
  {
    n: '1',
    icon: <MousePointerClick className="h-5 w-5" aria-hidden="true" />,
    title: 'Elige tu servicio',
    text: 'Selecciona el trámite que necesitas y revisa su valor vigente antes de empezar.',
  },
  {
    n: '2',
    icon: <ClipboardList className="h-5 w-5" aria-hidden="true" />,
    title: 'Responde paso a paso',
    text: 'Un proceso guiado te pide la información necesaria y te explica lo que viene después.',
  },
  {
    n: '3',
    icon: <BadgeCheck className="h-5 w-5" aria-hidden="true" />,
    title: 'Avanza con respaldo',
    text: 'Cuando el servicio lo requiere, el proceso te indica dónde interviene un profesional.',
  },
];

const principles = [
  {
    icon: <Eye className="h-5 w-5" aria-hidden="true" />,
    title: 'Precio a la vista',
    text: 'Ves el valor de cada servicio antes de iniciar. Si depende de un diagnóstico, te lo decimos.',
  },
  {
    icon: <ClipboardList className="h-5 w-5" aria-hidden="true" />,
    title: 'Proceso ordenado',
    text: 'Requisitos, información y pasos organizados en un solo entorno, sin papeleo disperso.',
  },
  {
    icon: <UsersRound className="h-5 w-5" aria-hidden="true" />,
    title: 'Profesionales cuando corresponde',
    text: 'Cada servicio define los puntos donde puede requerirse intervención profesional.',
  },
  {
    icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
    title: 'Tecnología con propósito',
    text: 'Automatización e IA para organizar información y reducir tareas repetitivas.',
  },
];

const faqs = [
  {
    q: '¿Cuánto cuesta cada servicio?',
    a: 'Cada servicio muestra su valor vigente de referencia. En la constitución de SAS se muestra el precio base cuando está disponible y el valor final depende del diagnóstico. Los costos adicionales, cuando apliquen, se detallan dentro de cada proceso.',
  },
  {
    q: '¿Necesito un abogado para usar NoPay?',
    a: 'Depende del servicio. Cada proceso indica en qué momentos puede requerirse intervención profesional.',
  },
  {
    q: '¿Y si no sé cuál servicio elegir?',
    a: 'Empieza por el que más se parezca a tu caso: cada servicio explica su alcance antes de continuar. También puedes escribirle al asistente de NoPay.',
  },
  {
    q: '¿El proceso es digital?',
    a: 'Los servicios se gestionan desde un entorno digital. Si algún paso requiere algo adicional, el proceso lo indica de forma clara.',
  },
];

const heroStats = [
  { k: '4', v: 'Servicios activos' },
  { k: '100%', v: 'Proceso guiado y digital' },
  { k: 'IA + Expertos', v: 'Respaldo profesional cuando corresponde' },
];

const heroPanelItems = [
  {
    icon: <ClipboardList className="h-[18px] w-[18px]" aria-hidden="true" />,
    title: 'IA aplicada al caso',
    text: 'Organiza tu información y define el siguiente paso.',
  },
  {
    icon: <UsersRound className="h-[18px] w-[18px]" aria-hidden="true" />,
    title: 'Revisión por expertos',
    text: 'Nuestro equipo legal interviene en los puntos clave.',
  },
  {
    icon: <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />,
    title: 'Proceso seguro',
    text: 'Tus datos y documentos, en un entorno digital ordenado.',
  },
];

const easing: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* Eyebrow reutilizable para encabezados de sección */
function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  const color = light ? 'text-[#F6B6CD]' : 'text-[#8D2F55]';
  const line = light ? 'bg-[#F6B6CD]' : 'bg-[#8D2F55]';
  return (
    <p className={`flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] ${color}`}>
      <span className={`h-px w-8 ${line}`} aria-hidden="true" />
      {children}
    </p>
  );
}

function ServiceRow({ service, index }: { service: Service; index: number }) {
  const reduceMotion = useReducedMotion();
  const hasPrice = service.price != null && service.price !== '';

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: easing }}
    >
      <Link
        href={service.href}
        aria-label={`Conocer el servicio de ${service.title}`}
        className="group relative grid items-center gap-x-8 gap-y-5 px-5 py-8 transition-colors duration-500 hover:bg-[#171522] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#E44B7D] sm:px-8 sm:py-9 lg:grid-cols-[56px_minmax(0,1.05fr)_minmax(0,1fr)_190px_56px]"
      >
        <span className="text-sm font-semibold tabular-nums text-[#C53A71] transition-colors duration-500 group-hover:text-[#F6B6CD]">
          {service.numeral}
        </span>

        <div>
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E3DCE0] px-3 py-1.5 text-xs font-semibold text-[#5B5360] transition-colors duration-500 group-hover:border-white/20 group-hover:text-white/80">
            {service.icon}
            {service.label}
          </span>
          <h3 className="text-[1.65rem] font-semibold leading-[1.1] tracking-[-0.035em] text-[#191824] transition-colors duration-500 group-hover:text-white sm:text-[1.9rem]">
            {service.title}
          </h3>
        </div>

        <p className="max-w-[440px] text-[15px] leading-[1.75] text-[#5B5360] transition-colors duration-500 group-hover:text-white/75">
          {service.description}
        </p>

        <div className="flex items-end justify-between gap-6 lg:block">
          <div>
            <p className="text-xs font-medium text-[#7A7180] transition-colors duration-500 group-hover:text-white/60">
              {hasPrice ? 'Desde' : 'Precio'}
            </p>
            {hasPrice ? (
              <p className="mt-1 text-[1.6rem] font-semibold tabular-nums tracking-[-0.03em] text-[#191824] transition-colors duration-500 group-hover:text-white">
                <span className="mr-1.5 text-sm font-semibold tracking-normal text-[#7A7180] transition-colors duration-500 group-hover:text-white/60">
                  USD
                </span>
                {service.price}
              </p>
            ) : (
              <p className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[#191824] transition-colors duration-500 group-hover:text-white">
                Según diagnóstico
              </p>
            )}
            {service.priceCaption && (
              <p className="mt-1 text-xs leading-snug text-[#7A7180] transition-colors duration-500 group-hover:text-white/60">
                {service.priceCaption}
              </p>
            )}
          </div>

          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D9D2D7] text-[#191824] transition-all duration-500 group-hover:border-transparent group-hover:bg-[#F6B6CD] group-hover:text-[#1B1726] lg:hidden">
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        <span className="hidden h-14 w-14 items-center justify-center rounded-full border border-[#D9D2D7] text-[#191824] transition-all duration-500 group-hover:border-transparent group-hover:bg-[#F6B6CD] group-hover:text-[#1B1726] motion-safe:group-hover:rotate-[8deg] lg:flex">
          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
        </span>
      </Link>
    </motion.li>
  );
}

export default function ServiciosPage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [sasMinPrice, setSasMinPrice] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.08]);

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

  const displayServices: Service[] = services.map((service) =>
    service.href === '/Servicios/ConstitucionSAS'
      ? {
          ...service,
          price: sasMinPrice ?? undefined,
          priceCaption: sasMinPrice
            ? 'Precio base. El valor final depende del diagnóstico.'
            : 'El valor final depende del diagnóstico.',
        }
      : service
  );

  return (
    <>
      <main className="min-h-screen overflow-x-clip bg-[#FAF7F5] font-['Inter',system-ui,sans-serif] text-[#191824] antialiased selection:bg-[#F6B6CD] selection:text-[#191824]">
        <Header />

        {/* ============================ HERO ============================ */}
        <section
          ref={heroRef}
          aria-labelledby="servicios-hero-title"
          className="relative isolate overflow-hidden bg-[#120e19]"
        >
          <motion.div
            aria-hidden="true"
            style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
            className="absolute inset-0 -z-30"
          >
            <Image
              src="/images/servicios.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className={`object-cover ${HERO_IMAGE_POSITION}`}
            />
          </motion.div>

          {/* Overlay limpio: oscuro a la izquierda para legibilidad, imagen visible a la derecha */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(90deg,rgba(14,10,20,0.95)_0%,rgba(16,12,24,0.86)_30%,rgba(17,13,25,0.58)_58%,rgba(17,13,25,0.4)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_6%_20%,rgba(228,75,125,0.24),transparent_30%),linear-gradient(to_top,rgba(15,11,22,0.9)_0%,transparent_36%)]"
          />

          <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10 xl:px-14">
            <div className="grid min-h-[min(860px,calc(100vh-86px))] items-center gap-14 py-20 sm:py-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 lg:py-24">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: easing }}
                className="max-w-[700px]"
              >
                <span className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85 backdrop-blur-md sm:text-xs">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FFB01E]" aria-hidden="true" />
                  LegalTech impulsada por IA
                </span>

                <h1
                  id="servicios-hero-title"
                  className="mt-7 text-[clamp(2.6rem,5.2vw,5rem)] font-semibold leading-[1] tracking-[-0.05em] text-white"
                >
                  Tus trámites legales,
                  <span className="mt-1 block bg-gradient-to-r from-[#FFD74B] via-[#FFBE1F] to-[#FF9B18] bg-clip-text text-transparent">
                    en manos de NoPay.
                  </span>
                </h1>

                <p className="mt-6 max-w-[560px] text-base leading-[1.75] text-white/75 sm:text-lg">
                  Delegas el proceso. Nuestra inteligencia artificial organiza el caso y expertos legales humanos
                  acompañan la revisión para que avances con más claridad, seguridad y tranquilidad.
                </p>

                <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                  <Link
                    href="#servicios"
                    className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFB315] via-[#FF9D18] to-[#FF4E7B] px-8 text-[15px] font-semibold text-white shadow-[0_16px_40px_rgba(255,84,124,0.24)] transition-[transform,box-shadow,filter] duration-300 hover:brightness-105 hover:shadow-[0_20px_50px_rgba(255,84,124,0.32)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD37F] motion-safe:hover:-translate-y-0.5"
                  >
                    Iniciar trámite
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>

                  <Link
                    href="#como-funciona"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/20 px-7 text-[15px] font-semibold text-white/95 transition-all duration-300 hover:border-white/35 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD37F]"
                  >
                    Ver cómo funciona
                  </Link>
                </div>

                {/* Métricas: fila minimalista con divisores, sin cajas */}
                <dl className="mt-14 grid max-w-[680px] grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/10">
                  {heroStats.map((item, i) => (
                    <div key={item.v} className={i === 0 ? 'sm:pr-6' : 'sm:px-6'}>
                      <dt className="text-xl font-semibold tracking-[-0.03em] text-white sm:text-[1.4rem]">{item.k}</dt>
                      <dd className="mt-1 text-[13px] leading-snug text-white/55">{item.v}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>

              {/* Panel único, en lugar de tres tarjetas flotantes */}
              <motion.aside
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: easing }}
                aria-label="Cómo trabaja NoPay"
                className="hidden lg:block"
              >
                <div className="rounded-[28px] border border-white/12 bg-[#171522]/55 p-7 shadow-[0_30px_80px_rgba(8,6,20,0.35)] backdrop-blur-xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F6B6CD]">
                    Así trabajamos tu caso
                  </p>

                  <ul className="mt-6 divide-y divide-white/10">
                    {heroPanelItems.map((item) => (
                      <li key={item.title} className="flex items-start gap-4 py-5 first:pt-0 last:pb-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-[#FFD465]">
                          {item.icon}
                        </span>
                        <div>
                          <p className="text-[15px] font-semibold text-white">{item.title}</p>
                          <p className="mt-1 text-[13px] leading-relaxed text-white/60">{item.text}</p>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-[13px] text-white/75">
                    <Check className="h-4 w-4 shrink-0 text-[#FFB01E]" aria-hidden="true" />
                    Información organizada y seguimiento del proceso
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </section>

        {/* ========================== SERVICIOS ========================== */}
        <section
          id="servicios"
          aria-labelledby="servicios-title"
          className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-10 xl:px-14"
        >
          <div className="mx-auto max-w-[1360px]">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, ease: easing }}
              className="mb-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"
            >
              <div>
                <Eyebrow>Servicios disponibles</Eyebrow>
                <h2
                  id="servicios-title"
                  className="mt-5 max-w-[760px] text-[clamp(2.1rem,3.8vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
                >
                  Elige el trámite que necesitas resolver.
                </h2>
              </div>

              <p className="max-w-[460px] text-base leading-[1.75] text-[#4F4755] lg:justify-self-end">
                Cada servicio tiene su propio proceso. Cuando existen rutas variables, como en una SAS, el diagnóstico
                determina el alcance y el valor final.
              </p>
            </motion.div>

            <ul className="divide-y divide-[#E8E2E6] border-y border-[#E8E2E6]">
              {displayServices.map((service, index) => (
                <ServiceRow key={service.href} service={service} index={index} />
              ))}
            </ul>

            <p className="mt-6 max-w-[760px] text-[13px] leading-relaxed text-[#6B6270]">
              Los valores corresponden a la información vigente de cada servicio; los costos adicionales, cuando
              apliquen, se detallan dentro de su proceso.
            </p>
          </div>
        </section>

        {/* ========================= COMO FUNCIONA ========================= */}
        <section
          id="como-funciona"
          aria-labelledby="como-title"
          className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28 lg:px-10 xl:px-14"
        >
          <div className="mx-auto max-w-[1360px]">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <Eyebrow>Cómo funciona</Eyebrow>
                <h2
                  id="como-title"
                  className="mt-6 max-w-[480px] text-[clamp(2.1rem,3.5vw,3.3rem)] font-semibold leading-[1.06] tracking-[-0.04em]"
                >
                  Tres pasos, sin dar vueltas.
                </h2>
                <p className="mt-6 max-w-[420px] text-base leading-[1.75] text-[#4F4755]">
                  Pensamos cada servicio para que siempre sepas dónde estás, qué información necesitas y qué sigue.
                </p>
              </div>

              <ol className="relative">
                <div
                  aria-hidden="true"
                  className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-[#E44B7D]/60 via-[#E44B7D]/25 to-transparent"
                />
                {steps.map((step, index) => (
                  <motion.li
                    key={step.n}
                    initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, delay: index * 0.06, ease: easing }}
                    className="relative grid grid-cols-[56px_minmax(0,1fr)] gap-6 pb-12 last:pb-0 sm:gap-8"
                  >
                    <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-[#E44B7D]/30 bg-[#FAF7F5] text-[#A6275B]">
                      {step.icon}
                    </span>
                    <div className="pt-1">
                      <p className="text-sm font-semibold text-[#B93B6E]">Paso {step.n}</p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] sm:text-[1.7rem]">{step.title}</h3>
                      <p className="mt-3 max-w-[520px] text-base leading-[1.75] text-[#4F4755]">{step.text}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* =========================== PRINCIPIOS =========================== */}
        <section
          id="diferencia"
          aria-labelledby="diferencia-title"
          className="relative isolate scroll-mt-20 overflow-hidden bg-[#171522] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-10 xl:px-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_0%,rgba(226,76,130,0.18),transparent_45%),radial-gradient(ellipse_at_100%_100%,rgba(244,172,72,0.1),transparent_42%)]"
          />
          <div className="mx-auto max-w-[1360px]">
            <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <div>
                <Eyebrow light>Por qué NoPay</Eyebrow>
                <h2
                  id="diferencia-title"
                  className="mt-6 max-w-[560px] text-[clamp(2.1rem,3.6vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.04em]"
                >
                  Tecnología que simplifica. <span className="text-[#F6B6CD]">Procesos que se entienden.</span>
                </h2>
                <p className="mt-7 max-w-[460px] text-base leading-[1.75] text-white/70">
                  NoPay utiliza automatización y herramientas de inteligencia artificial para organizar trámites y
                  ofrecer una experiencia digital más comprensible.
                </p>
              </div>

              <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/10 sm:grid-cols-2">
                {principles.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: index * 0.06, ease: easing }}
                    className="bg-[#1D1A2A] p-7 transition-colors duration-500 hover:bg-[#232034] sm:p-9"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.07] text-[#F6B6CD]">
                      {item.icon}
                    </span>
                    <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em]">{item.title}</h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-white/65">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ============================== FAQ ============================== */}
        <section
          aria-labelledby="faq-title"
          className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-10 xl:px-14"
        >
          <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <Eyebrow>Preguntas frecuentes</Eyebrow>
              <h2
                id="faq-title"
                className="mt-6 max-w-[440px] text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.04em]"
              >
                Antes de empezar, lo básico.
              </h2>
            </div>

            <div className="divide-y divide-[#E8E2E6] border-y border-[#E8E2E6]">
              {faqs.map((item) => (
                <details key={item.q} className="group py-1 [&[open]_.faq-plus]:rotate-45">
                  <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-semibold tracking-[-0.02em] transition-colors hover:text-[#A6275B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E44B7D] [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D9D2D7]">
                      <Plus className="faq-plus h-4 w-4 transition-transform duration-300" aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="max-w-[640px] pb-6 text-base leading-[1.75] text-[#4F4755]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== CTA ============================== */}
        <section className="px-5 py-16 sm:px-8 sm:py-24 lg:px-10 xl:px-14">
          <div className="relative mx-auto max-w-[1360px] overflow-hidden rounded-[2rem] bg-[linear-gradient(125deg,#171522_0%,#302039_60%,#7E3453_100%)] px-7 py-14 text-white sm:px-14 sm:py-20 lg:rounded-[2.5rem]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#E44B7D]/25 blur-[90px]"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <h2 className="max-w-[640px] text-[clamp(2rem,3.6vw,3.4rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
                  Empieza hoy con claridad.
                </h2>
                <p className="mt-5 max-w-[480px] text-base leading-[1.75] text-white/70">
                  Entra directo al proceso que necesitas.
                </p>
                <p className="mt-8 text-sm text-white/55">Próximamente: servicios laborales y migratorios.</p>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {services.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="group flex min-h-14 items-center justify-between gap-3 rounded-full border border-white/20 px-6 text-[15px] font-semibold transition-colors duration-300 hover:border-transparent hover:bg-white hover:text-[#1B1726] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6B6CD]"
                    >
                      {service.title}
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <NoPayChatLauncher />
      </main>
      <Footer />
    </>
  );
}