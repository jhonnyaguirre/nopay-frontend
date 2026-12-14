'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Car,
  ClipboardList,
  Eye,
  Landmark,
  MousePointerClick,
  Plus,
  ShieldCheck,
  Sparkles,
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
/*  Tokens de diseño (marca NoPay en versión clara)                    */
/*  ink #16151D · muted #5E5A66 · subtle #8A8591 · line #ECEAEF         */
/*  surface #FAFAFB · rosa #E44B7D · rosa texto #C2366B · naranja #FF9D18 */
/* ------------------------------------------------------------------ */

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
    icon: <Car className="h-[18px] w-[18px]" aria-hidden="true" />,
  },
  {
    numeral: '02',
    title: 'Registro de marcas',
    label: 'Negocios',
    description: 'Protege y registra tu marca con una experiencia legal simple, segura y profesional.',
    href: '/Servicios/Marcas',
    price: valorRegistroMarcaPhase1,
    icon: <Landmark className="h-[18px] w-[18px]" aria-hidden="true" />,
  },
  {
    numeral: '03',
    title: 'Permisos de salida',
    label: 'Familia',
    description: 'Gestiona permisos de salida del país para menores con claridad, orden y respaldo.',
    href: '/Servicios/PermisoSalida',
    price: valorPermisoSalida,
    icon: <UserCheck className="h-[18px] w-[18px]" aria-hidden="true" />,
  },
  {
    numeral: '04',
    title: 'Constitución de SAS',
    label: 'Empresas',
    description: 'Constituye tu SAS con un diagnóstico guiado que identifica la ruta aplicable.',
    href: '/Servicios/ConstitucionSAS',
    icon: <Building2 className="h-[18px] w-[18px]" aria-hidden="true" />,
  },
];

const steps = [
  {
    n: '01',
    icon: <MousePointerClick className="h-5 w-5" aria-hidden="true" />,
    title: 'Elige tu servicio',
    text: 'Selecciona el trámite que necesitas y revisa su valor vigente antes de empezar.',
  },
  {
    n: '02',
    icon: <ClipboardList className="h-5 w-5" aria-hidden="true" />,
    title: 'Responde paso a paso',
    text: 'Un proceso guiado te pide la información necesaria y te explica lo que viene después.',
  },
  {
    n: '03',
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


const signatureStyles = `
.nps{--ink:#16151D;--muted:#5E5A66;--rose:#C2366B;--pink:#E44B7D;--orange:#FF9D18;--line:#ECEAEF;--surface:#FAFAFB;color:var(--ink);font-family:Inter,system-ui,sans-serif;line-height:1.5;background:white;overflow-x:clip;-webkit-font-smoothing:antialiased}
.nps *{box-sizing:border-box}.nps h1,.nps h2,.nps h3,.nps p,.nps ul,.nps ol{margin:0}.nps ul,.nps ol{padding:0;list-style:none}.nps a{text-decoration:none;color:inherit}.nps a:focus-visible,.nps summary:focus-visible{outline:2px solid var(--rose);outline-offset:5px}.nps svg{width:20px;height:20px;flex-shrink:0}.nps-wrap{width:min(1240px,calc(100% - 96px));margin-inline:auto}.nps section{scroll-margin-top:95px}.nps-kicker{display:inline-flex;align-items:center;gap:10px;font-size:11px;letter-spacing:.17em;font-weight:750;text-transform:uppercase;color:var(--rose)}.nps-kicker:before{content:'';width:24px;height:2px;background:linear-gradient(90deg,var(--pink),var(--orange))}.nps-gradient{color:var(--rose);background:linear-gradient(100deg,#c2366b 5%,#e44b7d 50%,#d9750a 100%);background-clip:text;-webkit-background-clip:text;-webkit-text-fill-color:transparent}.nps-h2{font-size:clamp(34px,4vw,55px);line-height:1.06;font-weight:680;letter-spacing:-.055em;text-wrap:balance}.nps-copy{font-size:16px;color:var(--muted);line-height:1.7}.nps-btn{display:inline-flex;align-items:center;justify-content:center;gap:16px;min-height:52px;padding:0 24px;border-radius:11px;font-size:14px;font-weight:700;transition:transform .3s,box-shadow .3s,background .3s}.nps-btn:hover{transform:translateY(-3px)}.nps .nps-btn-main{color:white;background:linear-gradient(110deg,#bd2864,#e43c6d 64%,#c85e0a);box-shadow:0 9px 25px -12px #c2366b99}.nps .nps-btn-secondary{color:var(--ink);background:#fff;border:1px solid #e2dfe5}.nps-hero{position:relative;isolation:isolate;text-align:center;overflow:hidden;padding:76px 0 0;background:linear-gradient(180deg,#fffbfc 0%,#fff 80%)}.nps-ambient{position:absolute;inset:-40% -12% -10%;z-index:-1;pointer-events:none;transform:translate3d(0,var(--nps-shift,0px),0);background:radial-gradient(ellipse at 10% 30%,#f9d9e680,transparent 42%),radial-gradient(ellipse at 90% 10%,#ffe5c266,transparent 40%);will-change:transform}.nps-hero .nps-kicker{color:#68636e}.nps-hero h1{font-size:clamp(49px,7.6vw,108px);line-height:1.01;letter-spacing:-.075em;font-weight:720;margin:23px auto 0;max-width:1100px;text-wrap:balance}.nps-hero h1 span{display:block;padding-bottom:.07em}.nps-hero .nps-copy{max-width:630px;margin:18px auto 0;font-size:clamp(16px,1.6vw,19px)}.nps-actions{display:flex;justify-content:center;align-items:center;gap:12px;margin-top:28px}.nps-hero-meta{margin:45px auto 0;padding:20px 0;display:flex;justify-content:center;gap:36px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}.nps-hero-meta span{display:flex;align-items:center;gap:9px}.nps-hero-meta svg{width:16px;height:16px;color:var(--rose)}.nps-catalog{background:#fafafb;border-block:1px solid var(--line);padding:54px 0 60px;position:relative;isolation:isolate;overflow:hidden}.nps-catalog .nps-ambient{opacity:.36}.nps-heading{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:28px}.nps-heading .nps-h2{margin-top:12px}.nps-heading .nps-copy{max-width:350px}.nps-service-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.nps-service-grid li{min-width:0}.nps-service{height:100%;min-height:300px;display:flex;flex-direction:column;padding:23px;background:#fff;border:1px solid #e7e3ea;border-radius:18px;position:relative;overflow:hidden;transition:transform .35s,border-color .35s,box-shadow .35s}.nps-service:before{content:'';height:3px;position:absolute;top:0;left:0;right:0;background:linear-gradient(90deg,var(--pink),var(--orange));transform:scaleX(0);transform-origin:left;transition:transform .4s}.nps-service:hover{transform:translateY(-5px);border-color:#e4afc4;box-shadow:0 16px 40px -25px #32152c66}.nps-service:hover:before,.nps-service:focus-visible:before{transform:scaleX(1)}.nps-service-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:22px}.nps-service-icon{display:grid;place-items:center;width:46px;height:46px;background:#fdf0f5;border:1px solid #f8e3ec;border-radius:12px;color:var(--rose)}.nps-service-icon svg{width:22px;height:22px}.nps-service-number{font-size:12px;font-variant-numeric:tabular-nums;color:#797480;font-weight:600}.nps-service-label{font-size:11px;text-transform:uppercase;letter-spacing:.1em;color:var(--rose);font-weight:700}.nps-service h3{font-size:23px;line-height:1.13;letter-spacing:-.045em;margin-top:7px;font-weight:680}.nps-service .nps-copy{font-size:14px;line-height:1.6;margin:12px 0 21px}.nps-price{margin-top:auto;padding-top:17px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:8px;align-items:center}.nps-price small{font-size:11px;color:var(--muted);display:block}.nps-price strong{display:block;font-size:20px;font-weight:700;line-height:1.3;letter-spacing:-.035em}.nps-price strong i{font-style:normal;font-size:11px;color:var(--muted);letter-spacing:0;margin-right:4px}.nps-price-caption{font-size:11px;color:var(--muted);margin-top:5px!important;line-height:1.35}.nps-arrow{width:38px;height:38px;display:grid;place-items:center;border-radius:50%;border:1px solid var(--line);transition:background .3s,color .3s,transform .3s;flex-shrink:0}.nps-arrow svg{width:17px;height:17px}.nps-service:hover .nps-arrow,.nps-service:focus-visible .nps-arrow{background:var(--ink);color:white;transform:rotate(-8deg)}.nps-disclaimer{font-size:12px;color:var(--muted);margin-top:17px!important;max-width:780px}.nps-process{padding:72px 0;position:relative}.nps-process-inner{padding:44px 48px;background:#fff;border:1px solid var(--line);border-radius:24px;display:grid;grid-template-columns:.85fr 1.15fr;gap:50px;position:relative;isolation:isolate;overflow:hidden}.nps-process-inner .nps-ambient{opacity:.48}.nps-process .nps-h2{margin:13px 0 16px}.nps-steps{display:grid;gap:0;position:relative}.nps-steps:before{content:'';position:absolute;top:25px;bottom:35px;left:22px;width:1px;background:#e8d6df}.nps-step{display:grid;grid-template-columns:46px 1fr;gap:18px;align-items:start;position:relative;padding:15px 0}.nps-step+.nps-step{border-top:1px solid var(--line)}.nps-step-num{height:46px;width:46px;border:1px solid #eed7e2;border-radius:50%;display:grid;place-items:center;background:#fff8fb;color:var(--rose);font-size:14px;font-weight:700}.nps-step h3,.nps-benefit h3{font-size:18px;font-weight:680;letter-spacing:-.025em}.nps-step .nps-copy,.nps-benefit .nps-copy{font-size:14px;margin-top:4px}.nps-benefits{background:var(--surface);padding:68px 0;border-block:1px solid var(--line);position:relative;isolation:isolate;overflow:hidden}.nps-benefits .nps-ambient{opacity:.3}.nps-benefit-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;margin-top:34px}.nps-benefit{padding:0 24px;border-left:1px solid #e3dfe6}.nps-benefit:first-child{padding-left:0;border-left:0}.nps-benefit:last-child{padding-right:0}.nps-benefit svg{color:var(--rose);width:25px;height:25px;margin-bottom:16px}.nps-faq{padding:76px 0}.nps-faq-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:70px}.nps-faq .nps-h2{margin:13px 0 14px}.nps-faq-list{border-top:1px solid var(--line)}.nps-faq-list details{border-bottom:1px solid var(--line)}.nps-faq-list summary{display:flex;justify-content:space-between;align-items:center;gap:18px;min-height:65px;cursor:pointer;list-style:none;font-weight:650;font-size:16px}.nps-faq-list summary::-webkit-details-marker{display:none}.nps-faq-list summary svg{color:var(--rose);transition:transform .3s}.nps-faq-list details[open] summary svg{transform:rotate(45deg)}.nps-faq-list details p{padding:0 30px 20px 0;font-size:14px;color:var(--muted);line-height:1.7}.nps-close{padding:0 0 70px}.nps-close-inner{position:relative;isolation:isolate;overflow:hidden;border-radius:25px;background:#16151d;color:#fff;padding:44px 48px;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}.nps-close-inner .nps-ambient{background:radial-gradient(ellipse at 80% 0%,#a9295966,transparent 55%),radial-gradient(ellipse at 100% 110%,#ff9d1833,transparent 48%)}.nps-close .nps-kicker{color:#f5a7c6}.nps-close .nps-h2{margin:12px 0}.nps-close .nps-copy{color:#ded9e1}.nps-next{display:inline-block;margin-top:20px!important;font-size:12px;color:#eee0e7}.nps-close-links{display:grid;grid-template-columns:1fr 1fr;gap:10px}.nps-close-links a{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:64px;padding:13px 16px;border:1px solid #ffffff30;border-radius:10px;background:#ffffff0a;font-size:14px;font-weight:600;transition:background .3s}.nps-close-links a:hover{background:#ffffff1c}.nps-close-links svg{width:16px;height:16px;color:#f5b3cd}.nps-motion [data-nps-reveal]{opacity:0;transform:translateY(21px);transition:opacity .65s cubic-bezier(.22,1,.36,1),transform .65s cubic-bezier(.22,1,.36,1);transition-delay:var(--nps-delay,0ms)}.nps-motion [data-nps-reveal].nps-visible,.nps-motion [data-nps-reveal]:focus-within{opacity:1;transform:none}.nps-progress{position:fixed;top:0;left:0;height:3px;width:100%;transform:scaleX(var(--nps-progress,0));transform-origin:left;background:linear-gradient(90deg,var(--orange),var(--pink));z-index:60;pointer-events:none}
@media(max-width:1050px){.nps-wrap{width:calc(100% - 64px)}.nps-service-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.nps-service{min-height:265px}.nps-benefit-grid{grid-template-columns:1fr 1fr;gap:28px 0}.nps-benefit:nth-child(3){border-left:0;padding-left:0}.nps-process-inner{gap:30px;padding:35px}.nps-faq-grid{gap:35px}.nps-close-inner{padding:35px;gap:25px}}
@media(max-width:650px){.nps-wrap{width:calc(100% - 36px)}.nps-hero{padding-top:54px}.nps-hero h1{font-size:clamp(42px,10.5vw,65px);letter-spacing:-.065em}.nps-hero-meta{flex-wrap:wrap;gap:10px 19px;margin-top:30px;padding:17px 0;font-size:11px}.nps-actions{flex-direction:column;align-items:stretch;max-width:330px;margin-inline:auto}.nps-heading{display:block}.nps-heading .nps-copy{margin-top:12px}.nps-service-grid{grid-template-columns:1fr;gap:12px}.nps-service{min-height:0;padding:20px}.nps-service-top{margin-bottom:14px}.nps-service h3{font-size:24px}.nps-catalog,.nps-benefits{padding:42px 0}.nps-process,.nps-faq{padding:48px 0}.nps-process-inner,.nps-faq-grid,.nps-close-inner{grid-template-columns:1fr;gap:25px}.nps-process-inner,.nps-close-inner{padding:26px 22px}.nps-benefit-grid{grid-template-columns:1fr;gap:22px}.nps-benefit{padding:0 0 20px!important;border-left:0;border-bottom:1px solid var(--line)}.nps-benefit:last-child{border-bottom:0;padding-bottom:0!important}.nps-close-links{grid-template-columns:1fr}.nps-close{padding-bottom:45px}.nps-ambient{will-change:auto}.nps-service:hover{transform:none}}
@media(prefers-reduced-motion:reduce){.nps *, .nps *:before,.nps *:after{animation:none!important;transition:none!important}.nps-motion [data-nps-reveal]{opacity:1!important;transform:none!important}.nps-ambient{transform:none!important}.nps-progress{display:none}}
`;

/* Animaciones: no cambian el diseño, solo le dan movimiento */

const motionStyles = `
/* 1. Entrada del hero: una sola secuencia orquestada */
@media (prefers-reduced-motion:no-preference){
  .nps .nps-hero .nps-kicker{animation:npm-up .8s .05s cubic-bezier(.22,1,.36,1) both}
  .nps .nps-hero h1 span{animation:npm-line 1.1s .15s cubic-bezier(.16,1,.3,1) both}
  .nps .nps-hero h1 span+span{animation:npm-line 1.1s .3s cubic-bezier(.16,1,.3,1) both,npm-sheen 2.2s .9s cubic-bezier(.4,0,.2,1) both}
  .nps .nps-hero .nps-copy{animation:npm-up .9s .5s cubic-bezier(.22,1,.36,1) both}
  .nps .nps-hero .nps-actions{animation:npm-up .9s .62s cubic-bezier(.22,1,.36,1) both}
  .nps .nps-hero-meta{animation:npm-fade 1s .8s ease both}
  .nps .nps-hero-meta span{animation:npm-up .7s cubic-bezier(.22,1,.36,1) both;animation-delay:.9s}
  .nps .nps-hero-meta span:nth-child(2){animation-delay:1s}
  .nps .nps-hero-meta span:nth-child(3){animation-delay:1.1s}

  /* Fondo que respira muy lentamente (no interfiere con el parallax) */
  .nps .nps-ambient{animation:npm-drift 18s ease-in-out infinite alternate}
}

/* 2. Aparición al hacer scroll, escalonada */
.nps.nps-motion [data-nps-reveal].nps-visible{transition:none;animation:npm-up .85s cubic-bezier(.22,1,.36,1) var(--nps-delay,0ms) backwards}

/* 3. Cómo funciona: la línea se dibuja y los números se activan en orden */
.nps-motion .nps-steps:before{transform:scaleY(0);transform-origin:top;transition:transform 1.6s cubic-bezier(.65,0,.35,1)}
.nps-motion .nps-steps.npm-drawn:before{transform:none}
.nps-motion .nps-step.nps-visible .nps-step-num{animation:npm-ring 1.1s ease-out calc(var(--nps-delay,0ms) + 350ms)}

/* 4. Iconos de beneficios que se trazan */
.nps-motion .nps-benefit.nps-visible svg *{stroke-dasharray:80;animation:npm-draw 1.5s cubic-bezier(.65,0,.35,1) calc(var(--nps-delay,0ms) + 200ms) both}

/* 5. Microinteracciones */
.nps .nps-btn svg,.nps .nps-close-links svg,.nps .nps-service-icon,.nps .nps-arrow svg{transition:transform .35s cubic-bezier(.22,1,.36,1)}
.nps .nps-btn-main{position:relative;overflow:hidden}
.nps .nps-btn-main:after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,#ffffff40 50%,transparent 65%);transform:translateX(-120%);pointer-events:none}
.nps .nps-service:after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(260px circle at var(--mx,50%) var(--my,0%),#e44b7d14,transparent 70%);opacity:0;transition:opacity .4s;pointer-events:none}

@media (hover:hover){
  .nps .nps-btn-main:hover:after{transform:translateX(120%);transition:transform .8s ease}
  .nps .nps-btn:hover svg{transform:translateX(4px)}
  .nps .nps-service:hover:after{opacity:1}
  .nps .nps-service:hover .nps-service-icon{transform:translateY(-3px) scale(1.05)}
  .nps .nps-service:hover .nps-arrow svg{transform:rotate(8deg) scale(1.12)}
  .nps .nps-close-links a:hover svg{transform:translate(3px,-3px)}
}

/* 6. Preguntas frecuentes: apertura suave (navegadores compatibles) */
.nps{interpolate-size:allow-keywords}
.nps-faq-list details::details-content{block-size:0;overflow:clip;transition:block-size .45s cubic-bezier(.22,1,.36,1),content-visibility .45s allow-discrete}
.nps-faq-list details[open]::details-content{block-size:auto}
.nps-faq-list summary{transition:color .25s}
.nps-faq-list summary:hover{color:var(--rose)}

@keyframes npm-up{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes npm-fade{from{opacity:0}to{opacity:1}}
@keyframes npm-line{from{opacity:0;transform:translateY(45%);clip-path:inset(0 -10% 100% -10%)}to{opacity:1;transform:none;clip-path:inset(-20% -10% -20% -10%)}}
@keyframes npm-sheen{from{background-size:260% 100%}to{background-size:100% 100%}}
@keyframes npm-drift{from{translate:-1.5% -1%;scale:1}to{translate:1.5% 1%;scale:1.07}}
@keyframes npm-ring{from{box-shadow:0 0 0 0 #e44b7d55}to{box-shadow:0 0 0 12px #e44b7d00}}
@keyframes npm-draw{from{stroke-dashoffset:80}to{stroke-dashoffset:0}}

/* Accesibilidad: sin movimiento si el usuario lo pide */
@media (prefers-reduced-motion:reduce){
  .nps-faq-list details::details-content{transition:none}
}
`;

function setupServiciosMotion(root: HTMLElement) {
  // Escalonado: cada elemento del grupo entra un poco después del anterior
  const stagger = (selector: string, step: number) =>
    root.querySelectorAll<HTMLElement>(selector).forEach((el, i) => {
      el.style.setProperty('--nps-delay', `${i * step}ms`);
    });

  stagger('.nps-service-grid > li', 110);
  stagger('.nps-step', 280);
  stagger('.nps-benefit', 130);
  stagger('.nps-close [data-nps-reveal]', 150);
  stagger('.nps-faq [data-nps-reveal]', 150);

  // Línea de los pasos
  const steps = root.querySelector('.nps-steps');
  let observer: IntersectionObserver | null = null;
  if (steps && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('npm-drawn');
        observer?.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(steps);
  } else {
    steps?.classList.add('npm-drawn');
  }

  // Luz que sigue al cursor en las tarjetas
  const move = (event: PointerEvent) => {
    const card = (event.target as Element).closest<HTMLElement>('.nps-service');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };
  root.addEventListener('pointermove', move, { passive: true });

  return () => {
    observer?.disconnect();
    root.removeEventListener('pointermove', move);
  };
}

function setupSignatureMotion(root: HTMLElement) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let observer: IntersectionObserver | null = null;
  const layers = Array.from(root.querySelectorAll<HTMLElement>('[data-nps-depth]'));
  const reveals = Array.from(root.querySelectorAll<HTMLElement>('[data-nps-reveal]'));
  const draw = () => {
    frame = 0;
    if (preference.matches) return;
    const vh = window.innerHeight;
    const bounds = root.getBoundingClientRect();
    const distance = Math.max(1, bounds.height - vh);
    root.style.setProperty('--nps-progress', String(Math.max(0, Math.min(1, -bounds.top / distance))));
    layers.forEach(layer => {
      const rect = layer.parentElement?.getBoundingClientRect();
      if (!rect || rect.bottom < 0 || rect.top > vh) return;
      const depth = Number(layer.dataset.npsDepth || 0.12);
      const shift = Math.max(-65, Math.min(65, (vh / 2 - rect.top - rect.height / 2) * depth));
      layer.style.setProperty('--nps-shift', `${shift}px`);
    });
  };
  const schedule = () => { if (!frame && !preference.matches) frame = window.requestAnimationFrame(draw); };
  const configure = () => {
    observer?.disconnect();
    root.classList.remove('nps-motion');
    if (preference.matches) { layers.forEach(layer => layer.style.removeProperty('--nps-shift')); return; }
    if ('IntersectionObserver' in window) {
      root.classList.add('nps-motion');
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('nps-visible'); observer?.unobserve(entry.target); }
      }), { threshold: 0.08 });
      reveals.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('nps-visible');
        else observer?.observe(el);
      });
    }
    schedule();
  };
  configure();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  preference.addEventListener('change', configure);
  return () => { observer?.disconnect(); window.cancelAnimationFrame(frame); window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule); preference.removeEventListener('change', configure); root.classList.remove('nps-motion'); };
}


function ServiceCard({ service }: { service: Service }) {
  const hasPrice = service.price != null && service.price !== '';
  return <li data-nps-reveal><Link href={service.href} className="nps-service" aria-label={`Conocer el servicio de ${service.title}`}>
    <div className="nps-service-top"><span className="nps-service-icon">{service.icon}</span><span className="nps-service-number">{service.numeral} / 04</span></div>
    <span className="nps-service-label">{service.label}</span><h3>{service.title}</h3><p className="nps-copy">{service.description}</p>
    <div className="nps-price"><div><small>{hasPrice ? 'Desde' : 'Precio'}</small><strong>{hasPrice ? <><i>USD</i>{service.price}</> : 'Según diagnóstico'}</strong>{service.priceCaption && <p className="nps-price-caption">{service.priceCaption}</p>}</div><span className="nps-arrow"><ArrowUpRight aria-hidden="true" /></span></div>
  </Link></li>;
}
export default function ServiciosPage() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [sasMinPrice, setSasMinPrice] = useState<string | null>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const stopBase = setupSignatureMotion(root);
    const stopExtra = setupServiciosMotion(root);
    return () => { stopExtra(); stopBase(); };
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


  return <>
    <main className="min-h-screen bg-white"><Header />
      <div className="nps" ref={rootRef}>
        <style>{signatureStyles}</style><style dangerouslySetInnerHTML={{ __html: motionStyles }} /><div className="nps-progress" aria-hidden="true" />
        <section className="nps-hero" aria-labelledby="servicios-hero-title">
          <div className="nps-ambient" data-nps-depth="0.18" aria-hidden="true" />
          <div className="nps-wrap">
            <p className="nps-kicker">NoPay / Servicios legales digitales</p>
            <h1 id="servicios-hero-title"><span>Lo legal, sin</span><span className="nps-gradient">complicaciones.</span></h1>
            <p className="nps-copy">Resuelve tus trámites personales y empresariales con tecnología, información clara y orientación profesional cuando el proceso lo requiere.</p>
            <div className="nps-actions"><Link href="#servicios" className="nps-btn nps-btn-main">Explorar servicios <ArrowRight aria-hidden="true" /></Link><Link href="#como-funciona" className="nps-btn nps-btn-secondary">Cómo funciona <ArrowUpRight aria-hidden="true" /></Link></div>
            <div className="nps-hero-meta"><span><Eye aria-hidden="true" /> Precios a la vista</span><span><ClipboardList aria-hidden="true" /> Procesos guiados</span><span><Sparkles aria-hidden="true" /> Tecnología e IA</span></div>
          </div>
        </section>
        <section id="servicios" className="nps-catalog" aria-labelledby="servicios-title">
          <div className="nps-ambient" data-nps-depth="0.1" aria-hidden="true" />
          <div className="nps-wrap"><div className="nps-heading" data-nps-reveal><div><p className="nps-kicker">01 / Nuestros servicios</p><h2 id="servicios-title" className="nps-h2">¿Qué necesitas resolver?</h2></div><p className="nps-copy">Soluciones para cada etapa de tu vida y de tu negocio.</p></div>
          <ul className="nps-service-grid">{displayServices.map(service => <ServiceCard key={service.href} service={service} />)}</ul>
          <p className="nps-disclaimer">Los valores corresponden a la información vigente de cada servicio; los costos adicionales, cuando apliquen, se detallan dentro de su proceso.</p></div>
        </section>
        <section id="como-funciona" className="nps-process" aria-labelledby="como-title"><div className="nps-wrap nps-process-inner"><div className="nps-ambient" data-nps-depth="0.12" aria-hidden="true" /><div data-nps-reveal><p className="nps-kicker">02 / Cómo funciona</p><h2 id="como-title" className="nps-h2">Menos vueltas.<br/>Más <span className="nps-gradient">claridad.</span></h2><p className="nps-copy">Pensamos cada servicio para que siempre sepas dónde estás, qué información necesitas y qué sigue.</p></div><ol className="nps-steps">{steps.map(step => <li className="nps-step" key={step.n} data-nps-reveal><span className="nps-step-num">{step.n}</span><div><h3>{step.title}</h3><p className="nps-copy">{step.text}</p></div></li>)}</ol></div></section>
        <section id="diferencia" className="nps-benefits" aria-labelledby="diferencia-title"><div className="nps-ambient" data-nps-depth="0.15" aria-hidden="true" /><div className="nps-wrap"><div className="nps-heading" data-nps-reveal><div><p className="nps-kicker">03 / Por qué NoPay</p><h2 id="diferencia-title" className="nps-h2">Tecnología con propósito.</h2></div><p className="nps-copy">Automatización e inteligencia artificial para una experiencia legal más comprensible.</p></div><div className="nps-benefit-grid">{principles.map(item => <div className="nps-benefit" key={item.title} data-nps-reveal>{item.icon}<h3>{item.title}</h3><p className="nps-copy">{item.text}</p></div>)}</div></div></section>
        <section className="nps-faq" aria-labelledby="faq-title"><div className="nps-wrap nps-faq-grid"><div data-nps-reveal><p className="nps-kicker">04 / Preguntas frecuentes</p><h2 id="faq-title" className="nps-h2">Todo claro.<br/><span className="nps-gradient">Antes de empezar.</span></h2><p className="nps-copy">Encuentra respuestas a las dudas más habituales.</p></div><div className="nps-faq-list" data-nps-reveal>{faqs.map(item => <details key={item.q}><summary>{item.q}<Plus aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div></div></section>
        <section className="nps-close" aria-labelledby="nps-close-title"><div className="nps-wrap nps-close-inner"><div className="nps-ambient" data-nps-depth="0.16" aria-hidden="true" /><div data-nps-reveal><p className="nps-kicker">05 / Tu siguiente paso</p><h2 id="nps-close-title" className="nps-h2">Empieza hoy,<br/>con claridad.</h2><p className="nps-copy">Entra directo al proceso que necesitas.</p><p className="nps-next">Próximamente: servicios laborales y migratorios</p></div><ul className="nps-close-links" data-nps-reveal>{services.map(service => <li key={service.href}><Link href={service.href}>{service.title}<ArrowUpRight aria-hidden="true" /></Link></li>)}</ul></div></section>
      </div><NoPayChatLauncher />
    </main><Footer />
  </>;
}