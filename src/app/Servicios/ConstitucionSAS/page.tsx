"use client";

import { useEffect, useMemo, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  CircleDollarSign,
  FileCheck2,
  FileSignature,
  Landmark,
  Loader2,
  Scale,
  ShieldCheck,
  Sparkles,
  UsersRound,
  WalletCards,
} from "lucide-react";

import { Header } from "app/resources/Header";
import Footer from "app/resources/Footer";
import NoPayChatLauncher from "app/resources/NoPayChatLauncher";
import { API_BASE_URL } from "config/apiConfig";
import { SessionWizardData } from "lib/seguridad/SessionWizardData";
import { SessionPaymentManager } from "lib/seguridad/SessionPaymentManager";
import { getWizardToken } from "lib/seguridad/sessionUtils";

type DiagnosisResult = {
  secuencial: number;
  codigo_tramite: string;
  estado: string;
  readiness_percent: number;
  route_code?: string | null;
  route_reason: string;
  requires_legal_review: boolean;
  checkout_enabled: boolean;
  service_id?: number | null;
  service_name?: string | null;
  price_id?: number | null;
  price?: number | null;
  currency?: string | null;
};

type MinimumPriceResponse = {
  valor?: number | string | null;
  moneda?: string | null;
};

const join = (...v: Array<string | false | null | undefined>) =>
  v.filter(Boolean).join(" ");

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
};

const processSteps = [
  {
    number: "01",
    title: "Cuéntanos tu empresa",
    text: "Describe la actividad, propietarios, aportes y cómo quieres organizarla.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "NoPay identifica la ruta",
    text: "La información se estructura y el motor de reglas determina el procedimiento operativo aplicable.",
    icon: Scale,
  },
  {
    number: "03",
    title: "Ves servicio y precio",
    text: "Cuando la ruta está suficientemente clara, NoPay consulta el servicio y el precio vigente en el catálogo.",
    icon: CircleDollarSign,
  },
  {
    number: "04",
    title: "Continúas tu expediente",
    text: "Después del pago completas la información y documentación requerida para continuar el proceso.",
    icon: FileCheck2,
  },
];

const includedItems = [
  "Diagnóstico inicial de la estructura de tu empresa",
  "Identificación de la ruta operativa aplicable",
  "Clasificación preliminar de actividad y participantes",
  "Preparación y organización del expediente NoPay",
  "Validaciones y revisión profesional cuando corresponda",
  "Seguimiento del trámite según la ruta diagnosticada",
];

const faqItems = [
  {
    q: "¿Todas las SAS cuestan lo mismo?",
    a: "No. El valor depende de la ruta que corresponda a las características de la empresa. NoPay identifica primero el escenario y luego consulta el precio vigente en su catálogo.",
  },
  {
    q: "¿Necesito saber qué tipo de procedimiento debo escoger?",
    a: "No. La experiencia está diseñada para que describas tu empresa en lenguaje sencillo. NoPay estructura la información y determina la ruta operativa que corresponde analizar.",
  },
  {
    q: "¿El diagnóstico significa que mi empresa ya está constituida?",
    a: "No. El diagnóstico permite definir cómo encaminar el proceso. La constitución requiere completar las etapas y verificaciones que correspondan al procedimiento aplicable.",
  },
  {
    q: "¿Puede existir una revisión adicional?",
    a: "Sí. Si el caso presenta condiciones que requieren análisis adicional, NoPay registra el expediente y evita habilitar un checkout hasta que la ruta esté suficientemente clara.",
  },
];

export default function ConstitucionSASPage() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [showWizard, setShowWizard] = useState(false);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [priceLoading, setPriceLoading] = useState(true);

  const [actividad, setActividad] = useState("");
  const [nombreEmpresa, setNombreEmpresa] = useState("");
  const [alternativo1, setAlternativo1] = useState("");
  const [alternativo2, setAlternativo2] = useState("");

  const [propiedad, setPropiedad] = useState("SOLO");
  const [tipoAccionistas, setTipoAccionistas] = useState("PERSONAS");
  const [extranjero, setExtranjero] = useState("NO");
  const [tipoAporte, setTipoAporte] = useState("DINERO");
  const [gobierno, setGobierno] = useState("SENCILLO");
  const [bic, setBic] = useState(false);
  const [firma, setFirma] = useState("TODOS");

  const [acepta, setAcepta] = useState(false);
  const [declara, setDeclara] = useState(false);

  const steps = useMemo(() => [1, 2, 3, 4, 5], []);

  useEffect(() => {
    const data = SessionWizardData.obtener();
    const token = getWizardToken();

    if (data?.secuencial && token) {
      setUser(data);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const cargarPrecioMinimo = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/servicios/sas/precio-minimo`, {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
        });

        if (!response.ok) return;

        const data: MinimumPriceResponse = await response.json();
        const value = Number(data?.valor);

        if (active && Number.isFinite(value) && value > 0) {
          setMinPrice(value);
        }
      } catch {
        // La landing no debe fallar si temporalmente no se puede consultar el precio.
      } finally {
        if (active) setPriceLoading(false);
      }
    };

    cargarPrecioMinimo();
    return () => {
      active = false;
    };
  }, []);

  const iniciarDiagnostico = () => {
    const data = SessionWizardData.obtener();
    const token = getWizardToken();

    if (!data?.secuencial || !token) {
      router.push("/login");
      return;
    }

    setUser(data);
    setError("");
    setResult(null);
    setStep(1);
    setShowWizard(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const volverLanding = () => {
    setShowWizard(false);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const next = () => {
    setError("");

    if (step === 1 && actividad.trim().length < 8) {
      setError("Cuéntanos brevemente qué hará tu empresa.");
      return;
    }

    if (step === 2 && nombreEmpresa.trim().length < 2) {
      setError("Ingresa el nombre que quieres utilizar.");
      return;
    }

    setStep((current) => Math.min(5, current + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => {
    setError("");
    setStep((current) => Math.max(1, current - 1));
  };

  const diagnosticar = async () => {
    if (!acepta || !declara) {
      setError(
        "Debes aceptar las condiciones y confirmar que la información es veraz."
      );
      return;
    }

    setLoading(true);
    setError("");

    try {
      const token = getWizardToken();

      if (!token || !user?.secuencial) {
        throw new Error("La sesión no está disponible.");
      }

      const response = await fetch((process.env.NODE_ENV === "production" ? "https://api.nopaylegal.com/sas/diagnostico" : `${API_BASE_URL}/sas/diagnostico`), {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          secuencial_usuario: Number(user.secuencial),
          actividad_descripcion: actividad.trim(),
          nombre_empresa: nombreEmpresa.trim(),
          nombre_alternativo_1: alternativo1.trim(),
          nombre_alternativo_2: alternativo2.trim(),
          propiedad,
          tipo_accionistas: tipoAccionistas,
          extranjero,
          tipo_aporte: tipoAporte,
          gobierno,
          bic,
          firma_estado: firma,
          acepta_terminos_condiciones: acepta,
          declara_informacion_veraz: declara,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.error || "No se pudo procesar el diagnóstico.");
      }

      setResult(data);
    } catch (e: any) {
      setError(e?.message || "No se pudo procesar el diagnóstico.");
    } finally {
      setLoading(false);
    }
  };

  const pagar = () => {
    if (
      !result?.checkout_enabled ||
      !result?.secuencial ||
      !result?.service_id ||
      !result?.price
    ) {
      return;
    }

    SessionPaymentManager.guardar({
      citacion: result.codigo_tramite,
      item: `CONSTITUCIÓN SAS - ${nombreEmpresa.trim().toUpperCase()}`,
      servicio: String(result.secuencial),
      valor: Number(result.price).toFixed(2),
      secuencialServicio: Number(result.service_id),
      secuencialProceso: Number(result.secuencial),
      cedula: user?.cedula || "",
      apellido: user?.apellidos || "",
      nombres: user?.nombres || "",
      email: user?.email || "",
      celular: user?.celular || "",
      displayName: result.service_name || "CONSTITUCIÓN SAS",
      estado: result.estado,
      routeCode: result.route_code || "",
      priceId: result.price_id || null,
      paymentContext: "SAS",
      returnUrl: "/Usuario/SasDashboard",
    });

    router.push("/resumenPago");
  };

  const priceLabel = minPrice
    ? `USD ${minPrice.toFixed(2)}`
    : priceLoading
      ? "Consultando"
      : "Según diagnóstico";

  const legalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: "Constitución de SAS en Ecuador",
    provider: {
      "@type": "Organization",
      name: "NoPay",
      url: "https://nopaylegal.com",
      logo: "https://nopaylegal.com/images/logo.png",
    },
    areaServed: { "@type": "Country", name: "Ecuador" },
    serviceType: [
      "Constitución de SAS",
      "Diagnóstico societario",
      "Preparación de expediente societario",
    ],
    description:
      "Servicio digital de NoPay para diagnosticar, estructurar y encaminar la constitución de una Sociedad por Acciones Simplificada (SAS) en Ecuador según las características del caso.",
    url: "https://nopaylegal.com/Servicios/ConstitucionSAS",
    ...(minPrice
      ? {
          offers: {
            "@type": "AggregateOffer",
            lowPrice: minPrice.toFixed(2),
            priceCurrency: "USD",
          },
        }
      : {}),
  };

  return (
    <>
      <Head>
        <title>Constituir una SAS en Ecuador | NoPay LegalTech</title>
        <meta
          name="description"
          content="Crea tu SAS en Ecuador con NoPay. Diagnóstico guiado, ruta según las características de tu empresa, precio vigente desde base de datos y acompañamiento del proceso."
        />
        <meta
          name="keywords"
          content="constituir SAS Ecuador, crear SAS Ecuador, constitución SAS, Sociedad por Acciones Simplificada Ecuador, crear empresa Ecuador, NoPay SAS"
        />
        <link rel="canonical" href="https://nopaylegal.com/Servicios/ConstitucionSAS" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Constituir una SAS en Ecuador | NoPay" />
        <meta
          property="og:description"
          content="Cuéntanos cómo será tu empresa. NoPay identifica la ruta, consulta el precio vigente y te guía durante el proceso."
        />
        <meta property="og:url" content="https://nopaylegal.com/Servicios/ConstitucionSAS" />
        <meta property="og:image" content="https://nopaylegal.com/images/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Constituir una SAS en Ecuador | NoPay" />
        <meta
          name="twitter:description"
          content="Diagnóstico inteligente para identificar cómo encaminar la constitución de tu SAS en Ecuador."
        />
        <meta name="twitter:image" content="https://nopaylegal.com/images/logo.png" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: "https://nopaylegal.com" },
                { "@type": "ListItem", position: 2, name: "Servicios", item: "https://nopaylegal.com/Servicios" },
                { "@type": "ListItem", position: 3, name: "Constitución de SAS", item: "https://nopaylegal.com/Servicios/ConstitucionSAS" },
              ],
            }),
          }}
        />
      </Head>

      <main className="min-h-screen overflow-x-hidden bg-white text-slate-950">
        <Header />

        {!showWizard ? (
          <>
            <section className="relative overflow-hidden bg-[#FBFBFE] pt-24 lg:pt-28">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -right-20 top-16 h-[560px] w-[560px] rounded-full bg-rose-200/35 blur-[100px]" />
                <div className="absolute right-[18%] top-[26%] h-[420px] w-[420px] rounded-full bg-amber-200/30 blur-[110px]" />
                <div className="absolute left-[42%] top-[8%] h-[360px] w-[360px] rounded-full bg-violet-200/20 blur-[100px]" />
              </div>

              <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 pb-20 pt-12 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:pb-24">
                <motion.div initial="hidden" animate="visible" variants={fadeUp} className="relative z-20 max-w-[650px]">
                  <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-xl">
                    <Sparkles className="h-4 w-4 text-rose-500" />
                    <span className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-500 sm:text-xs">
                      Constitución de empresas · Ecuador
                    </span>
                  </div>

                  <h1 className="text-[3.1rem] font-black leading-[0.92] tracking-[-0.065em] text-slate-950 sm:text-[4rem] lg:text-[5.15rem]">
                    Crea tu SAS.
                    <span className="mt-2 block bg-gradient-to-r from-[#7F1D1D] via-[#EC4899] to-[#F59E0B] bg-clip-text text-transparent">
                      No necesitas saber el procedimiento.
                    </span>
                  </h1>

                  <p className="mt-7 max-w-xl text-base font-medium leading-relaxed text-slate-500 sm:text-lg">
                    Cuéntanos cómo será tu empresa. NoPay organiza la información, identifica la ruta que debemos analizar y consulta el precio vigente según tu caso.
                  </p>

                  <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                    <button
                      onClick={iniciarDiagnostico}
                      className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-7 py-4 text-sm font-black text-white shadow-[0_20px_55px_rgba(15,23,42,0.20)] transition hover:-translate-y-0.5 hover:bg-rose-600"
                    >
                      Crear mi SAS
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <a
                      href="#como-funciona"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white/80 px-7 py-4 text-sm font-black text-slate-700 shadow-sm backdrop-blur-xl transition hover:border-slate-300 hover:bg-white"
                    >
                      Cómo funciona
                      <ChevronRight className="h-4 w-4" />
                    </a>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {["Diagnóstico guiado", "Precio según tu caso", "Proceso digital"].map((item) => (
                      <span key={item} className="rounded-full border border-slate-200 bg-white/75 px-4 py-2 text-[11px] font-black uppercase tracking-[0.12em] text-slate-500 backdrop-blur-xl">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 min-h-[530px]"
                >
                  <div className="absolute inset-0 rounded-[50%] bg-gradient-to-br from-rose-200/25 via-white/10 to-amber-200/35 blur-2xl" />
                  <div className="absolute left-[4%] top-[5%] h-[90%] w-[90%] rounded-[42%_58%_46%_54%/55%_42%_58%_45%] border border-white/70 bg-white/45 shadow-[0_40px_100px_rgba(15,23,42,0.10)] backdrop-blur-2xl" />

                  <div className="absolute left-[10%] top-[12%] w-[76%] rounded-[2.4rem] border border-white/80 bg-[#020617] p-6 shadow-[0_35px_90px_rgba(15,23,42,0.24)] sm:p-8">
                    <div className="absolute inset-0 rounded-[2.4rem] bg-[radial-gradient(circle_at_top_right,rgba(236,72,153,0.34),transparent_36%),radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.22),transparent_36%)]" />
                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/45">Diagnóstico NoPay</p>
                          <p className="mt-2 text-xl font-black text-white sm:text-2xl">Tu empresa, entendida primero.</p>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white ring-1 ring-white/10">
                          <Building2 className="h-6 w-6" />
                        </div>
                      </div>

                      <div className="mt-7 space-y-3">
                        {[
                          ["Actividad", "Analizamos qué hará tu empresa"],
                          ["Propietarios", "Personas, empresas y nacionalidad"],
                          ["Aportes", "Dinero, bienes u otras condiciones"],
                          ["Estructura", "Sencilla o con reglas especiales"],
                        ].map(([label, text]) => (
                          <div key={label} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-emerald-300">
                              <Check className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-xs font-black text-white">{label}</p>
                              <p className="mt-0.5 text-xs font-medium text-white/50">{text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-[6%] left-[2%] rounded-2xl border border-white bg-white/95 px-5 py-4 shadow-[0_22px_60px_rgba(15,23,42,0.16)] backdrop-blur-xl">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Precio inicial</p>
                    <p className="mt-1 text-2xl font-black tracking-[-0.04em] text-slate-950">
                      {minPrice ? "Desde " : ""}{priceLabel}
                    </p>
                    <p className="mt-1 max-w-[180px] text-[10px] font-semibold leading-relaxed text-slate-400">El valor final depende del diagnóstico.</p>
                  </div>

                  <div className="absolute right-[1%] top-[21%] rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-[0_20px_55px_rgba(15,23,42,0.14)] backdrop-blur-xl">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-rose-500" />
                      <div>
                        <p className="text-[10px] font-black text-slate-900">Ruta según tu caso</p>
                        <p className="text-[9px] font-bold text-slate-400">Sin escoger a ciegas</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            <section className="relative z-10 border-y border-slate-100 bg-white py-7">
              <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-5 sm:grid-cols-3 sm:px-6">
                {[
                  [ShieldCheck, "Diagnóstico primero", "No compras una ruta sin saber si corresponde."],
                  [CircleDollarSign, "Precio desde BD", "El valor se consulta en el catálogo vigente."],
                  [UsersRound, "Revisión cuando aplica", "Los casos que lo requieren pasan por revisión profesional."],
                ].map(([Icon, title, text]: any) => (
                  <div key={title} className="flex items-start gap-3 rounded-2xl px-3 py-2">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900">{title}</p>
                      <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="como-funciona" className="bg-white py-20 md:py-28">
              <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                  <p className="mb-3 text-[11px] font-black uppercase tracking-[0.28em] text-rose-600">Cómo funciona</p>
                  <h2 className="text-4xl font-black leading-[0.96] tracking-[-0.055em] text-slate-950 sm:text-5xl">
                    Primero entendemos tu empresa.
                    <span className="block bg-gradient-to-r from-rose-600 via-fuchsia-600 to-amber-500 bg-clip-text text-transparent">Después definimos cómo avanzar.</span>
                  </h2>
                  <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-slate-500">
                    La experiencia evita obligarte a escoger entre nombres técnicos o procedimientos antes de conocer las características reales del caso.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {processSteps.map((item, index) => (
                    <motion.div
                      key={item.number}
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-70px" }}
                      transition={{ delay: index * 0.07, duration: 0.5 }}
                      className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.055)]"
                    >
                      <div className="mb-6 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                          <item.icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-black text-slate-300">{item.number}</span>
                      </div>
                      <h3 className="text-lg font-black tracking-[-0.03em] text-slate-950">{item.title}</h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500">{item.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            <section className="bg-[#FBFBFE] py-20 md:py-28">
              <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
                <div>
                  <p className="mb-3 text-[11px] font-black uppercase tracking-[0.28em] text-rose-600">Precio transparente</p>
                  <h2 className="text-4xl font-black leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-5xl">
                    Tu SAS no tiene que encajar en un precio inventado.
                  </h2>
                  <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-slate-500">
                    El precio se obtiene después de identificar la ruta. La landing únicamente muestra el menor valor vigente como referencia comercial.
                  </p>

                  <div className="mt-8 inline-flex items-end gap-3 rounded-[1.8rem] border border-slate-200 bg-white px-6 py-5 shadow-sm">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">Servicios SAS desde</p>
                      <p className="mt-1 text-4xl font-black tracking-[-0.05em] text-slate-950">{priceLabel}</p>
                    </div>
                    {minPrice && <span className="pb-1 text-xs font-black text-slate-400">según ruta</span>}
                  </div>
                </div>

                <div className="rounded-[2.4rem] bg-[#020617] p-7 shadow-[0_30px_90px_rgba(15,23,42,0.18)] sm:p-9">
                  <p className="text-[10px] font-black uppercase tracking-[0.24em] text-white/45">La oferta se construye después del diagnóstico</p>
                  <div className="mt-6 space-y-3">
                    {[
                      "Ruta operativa identificada",
                      "Servicio comercial correspondiente",
                      "Precio vigente consultado en base de datos",
                      "Costos externos identificados por separado cuando correspondan",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-bold text-white/75">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white py-20 md:py-28">
              <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                  <div>
                    <p className="mb-3 text-[11px] font-black uppercase tracking-[0.28em] text-rose-600">Qué incluye NoPay</p>
                    <h2 className="text-4xl font-black leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-5xl">Un proceso organizado alrededor de tu empresa.</h2>
                    <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-slate-500">
                      NoPay separa el diagnóstico, la definición de ruta, el precio y el expediente para que cada etapa sea entendible.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {includedItems.map((item) => (
                      <div key={item} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                          <Check className="h-4 w-4" />
                        </div>
                        <p className="text-sm font-bold leading-relaxed text-slate-600">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 px-6 py-5">
                  <p className="text-sm font-black text-amber-900">Importante sobre gastos externos</p>
                  <p className="mt-2 text-sm font-semibold leading-relaxed text-amber-800">
                    Certificados de firma electrónica, notaría, apostillas, traducciones, registros u otros gastos externos que pudieran corresponder no se presumen incluidos. Cuando sean identificables, deben mostrarse separadamente antes de continuar.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-[#020617] py-20 text-white md:py-28">
              <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:px-8">
                <div>
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2">
                    <Sparkles className="h-4 w-4 text-amber-300" />
                    <span className="text-[10px] font-black uppercase tracking-[0.22em] text-white/60">IA + reglas + revisión</span>
                  </div>
                  <h2 className="max-w-3xl text-4xl font-black leading-[0.98] tracking-[-0.055em] sm:text-5xl">La IA interpreta. El motor decide la ruta.</h2>
                  <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-white/55">
                    NoPay utiliza la IA para comprender información en lenguaje natural. La clasificación operativa y comercial se resuelve mediante reglas y datos estructurados; los casos que lo requieren pueden incorporar revisión profesional.
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    [Sparkles, "IA de comprensión", "Convierte tus respuestas en información estructurada."],
                    [Scale, "Motor de reglas", "Evalúa las condiciones necesarias para definir la ruta."],
                    [UsersRound, "Intervención humana", "Se incorpora cuando el workflow del caso lo requiere."],
                  ].map(([Icon, title, text]: any) => (
                    <div key={title} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white"><Icon className="h-5 w-5" /></div>
                      <div><p className="font-black text-white">{title}</p><p className="mt-1 text-sm font-medium leading-relaxed text-white/45">{text}</p></div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="bg-white py-20 md:py-28">
              <div className="mx-auto max-w-4xl px-5 sm:px-6">
                <div className="mb-10 text-center">
                  <p className="mb-3 text-[11px] font-black uppercase tracking-[0.28em] text-rose-600">Preguntas frecuentes</p>
                  <h2 className="text-4xl font-black tracking-[-0.055em] text-slate-950 sm:text-5xl">Antes de crear tu SAS.</h2>
                </div>
                <div className="space-y-3">
                  {faqItems.map((item) => (
                    <div key={item.q} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                      <h3 className="text-base font-black text-slate-950">{item.q}</h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="bg-[#FBFBFE] pb-24 pt-6">
              <div className="mx-auto max-w-5xl px-5 sm:px-6">
                <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#7F1D1D] via-[#D82465] to-[#F59E0B] px-7 py-12 text-center text-white shadow-[0_35px_90px_rgba(216,36,101,0.25)] sm:px-12">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.24),transparent_34%)]" />
                  <div className="relative z-10">
                    <BadgeCheck className="mx-auto mb-5 h-9 w-9" />
                    <h2 className="text-3xl font-black leading-[0.98] tracking-[-0.055em] sm:text-5xl">Empieza por entender cómo debe constituirse tu empresa.</h2>
                    <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-white/75">Responde unas preguntas iniciales y deja que NoPay determine la ruta que debemos analizar antes de mostrarte una oferta.</p>
                    <button onClick={iniciarDiagnostico} className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-black text-[#7F1D1D] shadow-xl transition hover:-translate-y-0.5">
                      Crear mi SAS
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="sr-only" aria-label="Información sobre constitución de SAS en Ecuador con NoPay">
              <h2>Constitución de SAS en Ecuador mediante diagnóstico guiado</h2>
              <p>NoPay permite iniciar un diagnóstico para organizar la información de una futura Sociedad por Acciones Simplificada y determinar la ruta operativa que corresponde analizar.</p>
              <h3>¿Cómo define NoPay el precio de una constitución SAS?</h3>
              <p>El precio no se encuentra fijado en esta página. NoPay identifica primero la ruta y después consulta el servicio comercial y el precio vigente almacenado en su catálogo.</p>
              <h3>¿Qué información se analiza inicialmente?</h3>
              <p>La actividad de la empresa, el nombre propuesto, la estructura de propiedad, la presencia de participantes extranjeros, los aportes, las reglas de organización y la preparación de firma electrónica forman parte del diagnóstico inicial.</p>
            </section>
          </>
        ) : (
          <section className="relative min-h-screen bg-[#FBFBFE] pb-24 pt-28">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(circle_at_80%_20%,rgba(236,72,153,0.12),transparent_32%),radial-gradient(circle_at_20%_10%,rgba(245,158,11,0.10),transparent_30%)]" />
            <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
              <button onClick={volverLanding} className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black text-slate-600 shadow-sm transition hover:border-slate-300">
                <ArrowLeft className="h-4 w-4" />
                Volver a información del servicio
              </button>

              <div className="mb-10">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-slate-500 shadow-sm">
                  <ShieldCheck size={15} />
                  Diagnóstico SAS · NoPay Empresas
                </div>
                <h1 className="max-w-5xl text-[2.5rem] font-black leading-[1.02] tracking-[-0.055em] text-slate-950 sm:text-[3.4rem] lg:text-[4rem]">Crea tu SAS sin tener que escoger el procedimiento.</h1>
                <p className="mt-5 max-w-3xl text-base font-medium leading-relaxed text-slate-500 md:text-lg">Cuéntanos cómo será tu empresa. NoPay organiza la información, identifica una ruta operativa y obtiene el precio vigente desde el catálogo central.</p>
              </div>

              <div className="mb-8 flex gap-2">
                {steps.map((n) => (
                  <div key={n} className={join("h-2 flex-1 rounded-full transition", n <= step ? "bg-slate-950" : "bg-slate-200")} />
                ))}
              </div>

              <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-10">
                {!result ? (
                  <>
                    {step === 1 && (
                      <Panel icon={<Sparkles />} title="¿Qué hará tu empresa?" subtitle="Descríbelo con tus propias palabras.">
                        <textarea value={actividad} onChange={(e) => setActividad(e.target.value)} rows={6} placeholder="Ej: desarrollar software, automatización e inteligencia artificial para otras empresas..." className="w-full rounded-3xl border-2 border-slate-200 px-5 py-4 text-base font-semibold outline-none focus:border-slate-950" />
                      </Panel>
                    )}

                    {step === 2 && (
                      <Panel icon={<Building2 />} title="¿Cómo quieres llamar a tu empresa?" subtitle="La disponibilidad se confirmará oficialmente en el momento correspondiente.">
                        <div className="grid gap-4">
                          <Input value={nombreEmpresa} onChange={setNombreEmpresa} placeholder="Nombre principal" />
                          <Input value={alternativo1} onChange={setAlternativo1} placeholder="Nombre alternativo 1 (opcional)" />
                          <Input value={alternativo2} onChange={setAlternativo2} placeholder="Nombre alternativo 2 (opcional)" />
                        </div>
                      </Panel>
                    )}

                    {step === 3 && (
                      <Panel icon={<UsersRound />} title="¿Quiénes serán los propietarios?" subtitle="En esta etapa solo necesitamos definir la estructura.">
                        <Question label="¿La empresa será solamente tuya?"><Choice value={propiedad} setValue={setPropiedad} options={[["SOLO", "Sí, solo mía"], ["SOCIOS", "Tendré socios"]]} /></Question>
                        <Question label="¿Quiénes serán propietarios?"><Choice value={tipoAccionistas} setValue={setTipoAccionistas} options={[["PERSONAS", "Personas"], ["EMPRESAS", "Empresas"], ["MIXTO", "Personas y empresas"]]} /></Question>
                        <Question label="¿Alguno es extranjero?"><Choice value={extranjero} setValue={setExtranjero} options={[["NO", "No"], ["PERSONA", "Persona extranjera"], ["EMPRESA", "Empresa extranjera"], ["AMBOS", "Ambos"], ["NO_SE", "No estoy seguro"]]} /></Question>
                      </Panel>
                    )}

                    {step === 4 && (
                      <Panel icon={<WalletCards />} title="Aportes y organización" subtitle="Estas respuestas determinan la ruta operativa que debemos analizar.">
                        <Question label="¿Qué aportarán inicialmente?"><Choice value={tipoAporte} setValue={setTipoAporte} options={[["DINERO", "Solo dinero"], ["BIENES", "Vehículo u otros bienes"], ["INMUEBLE", "Inmueble"], ["DERECHOS", "Derechos / propiedad intelectual"], ["COMBINACION", "Una combinación"], ["NO_SE", "No estoy seguro"]]} /></Question>
                        <Question label="¿Quieren una estructura sencilla o reglas especiales?"><Choice value={gobierno} setValue={setGobierno} options={[["SENCILLO", "Estructura sencilla"], ["ESPECIAL", "Reglas especiales"], ["NO_SE", "No estamos seguros"]]} /></Question>
                        <SasBicHelp checked={bic} onChange={setBic} />
                      </Panel>
                    )}

                    {step === 5 && (
                      <Panel icon={<FileSignature />} title="Preparación para continuar" subtitle="La firma electrónica determina preparación operativa.">
                        <Question label="¿Los futuros accionistas y representantes tienen firma electrónica?"><Choice value={firma} setValue={setFirma} options={[["TODOS", "Sí, todos"], ["ALGUNOS", "Solo algunos"], ["NINGUNO", "No"], ["NO_SE", "No sé"]]} /></Question>
                        <div className="mt-8 space-y-3">
                          <SasDiagnosisConditionsHelp checked={acepta} onChange={setAcepta} />
                          <label className="flex gap-3 rounded-2xl bg-slate-50 p-4 text-sm font-semibold text-slate-600"><input type="checkbox" checked={declara} onChange={(e) => setDeclara(e.target.checked)} />Declaro que la información proporcionada es veraz.</label>
                        </div>
                      </Panel>
                    )}

                    {error && <div className="mt-6 flex gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-bold text-rose-700"><CircleAlert size={19} />{error}</div>}

                    <div className="mt-8 flex items-center justify-between">
                      <button onClick={back} disabled={step === 1 || loading} className="flex items-center gap-2 rounded-2xl px-5 py-3 font-black text-slate-500 disabled:opacity-30"><ArrowLeft size={18} />Atrás</button>
                      {step < 5 ? (
                        <button onClick={next} className="flex items-center gap-2 rounded-2xl bg-slate-950 px-7 py-4 font-black text-white">Continuar<ArrowRight size={18} /></button>
                      ) : (
                        <button onClick={diagnosticar} disabled={loading} className="flex items-center gap-2 rounded-2xl bg-slate-950 px-7 py-4 font-black text-white disabled:opacity-50">{loading ? <Loader2 className="animate-spin" size={18} /> : <Landmark size={18} />}Analizar mi SAS</button>
                      )}
                    </div>
                  </>
                ) : (
                  <ResultCard result={result} nombreEmpresa={nombreEmpresa} pagar={pagar} dashboard={() => router.push("/Usuario/SasDashboard")} />
                )}
              </section>
            </div>
          </section>
        )}

        <NoPayChatLauncher />
        <Footer />
      </main>
    </>
  );
}

function ResultCard({ result, nombreEmpresa, pagar, dashboard }: { result: DiagnosisResult; nombreEmpresa: string; pagar: () => void; dashboard: () => void }) {
  return (
    <div>
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-600"><CheckCircle2 size={32} /></div>
      <p className="text-xs font-black uppercase tracking-[0.28em] text-slate-400">Diagnóstico NoPay</p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">Ya entendimos cómo debemos encaminar tu empresa</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Info label="Empresa" value={nombreEmpresa.trim().toUpperCase()} />
        <Info label="Ruta" value={result.route_code || "REVISIÓN BREVE"} />
        <Info label="Servicio" value={result.service_name || "Pendiente de revisión"} />
        <Info label="Preparación" value={`${result.readiness_percent}%`} />
      </div>
      <div className="mt-6 rounded-3xl bg-slate-50 p-6"><p className="text-sm font-black text-slate-900">¿Por qué?</p><p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">{result.route_reason}</p></div>
      {result.requires_legal_review && result.route_code && <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800">Esta ruta contempla revisión profesional dentro del workflow del expediente.</div>}
      {result.checkout_enabled && result.price ? (
        <div className="mt-8 rounded-[28px] border border-slate-200 p-6">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Precio vigente</p>
          <div className="mt-2 text-4xl font-black text-slate-950">USD {Number(result.price).toFixed(2)}</div>
          <p className="mt-2 text-sm font-medium text-slate-500">El checkout volverá a validar este valor en el backend antes de enviarlo a Datafast.</p>
          <button onClick={pagar} className="mt-6 w-full rounded-2xl bg-slate-950 px-6 py-4 font-black text-white">Pagar y continuar</button>
        </div>
      ) : (
        <div className="mt-8 rounded-[28px] border border-amber-200 bg-amber-50 p-6"><p className="font-black text-amber-900">Necesitamos completar una revisión breve.</p><p className="mt-2 text-sm font-semibold leading-relaxed text-amber-800">El expediente quedó registrado y no se habilitará un checkout hasta que la ruta quede suficientemente clara.</p></div>
      )}
      <button onClick={dashboard} className="mt-6 text-sm font-black text-slate-600 underline underline-offset-4">Ver mis procesos SAS</button>
    </div>
  );
}

function Panel({ icon, title, subtitle, children }: { icon: React.ReactNode; title: string; subtitle: string; children: React.ReactNode }) {
  return <div><div className="mb-8 flex items-start gap-4"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">{icon}</div><div><h2 className="text-2xl font-black tracking-tight">{title}</h2><p className="mt-1 text-sm font-medium text-slate-500">{subtitle}</p></div></div><div className="space-y-7">{children}</div></div>;
}

function Input({ value, onChange, placeholder }: { value: string; onChange: (value: string) => void; placeholder: string }) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="w-full rounded-2xl border-2 border-slate-200 px-5 py-4 font-bold outline-none focus:border-slate-950" />;
}

function Question({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><p className="mb-3 text-sm font-black text-slate-800">{label}</p>{children}</div>;
}

function Choice({ value, setValue, options }: { value: string; setValue: (value: string) => void; options: Array<[string, string]> }) {
  return <div className="grid gap-3 sm:grid-cols-2">{options.map(([v, label]) => <button type="button" key={v} onClick={() => setValue(v)} className={join("rounded-2xl border-2 p-4 text-left text-sm font-black transition", value === v ? "border-slate-950 bg-slate-950 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-slate-400")}>{label}</button>)}</div>;
}

function Info({ label, value }: { label: string; value: string }) {
  return <div className="rounded-2xl border border-slate-200 p-4"><p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{label}</p><p className="mt-1 font-black text-slate-900">{value}</p></div>;
}


// Ayuda contextual del diagnostico SAS. No cambia el valor de bic ni el contrato API.
function SasBicHelp({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = !dismissed && (hover || focused || pinned);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4" onMouseLeave={() => setHover(false)}>
      <div className="flex items-center gap-3">
        <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3">
          <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-slate-950" />
          <span className="min-w-0">
            <span className="block font-bold text-slate-700">Quiero evaluar que la empresa adopte objetivos B.I.C.</span>
            <span className="mt-1 block text-xs leading-relaxed text-slate-600">Opcional · Compromisos sociales y ambientales.</span>
          </span>
        </label>
        <button
          type="button"
          aria-label="Ayuda: qué significa B.I.C."
          aria-expanded={open}
          aria-controls="sas-bic-contextual-help"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 text-lg font-black text-slate-700 transition hover:border-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
          onMouseEnter={() => { setHover(true); setDismissed(false); }}
          onFocus={() => { setFocused(true); setDismissed(false); }}
          onBlur={() => setFocused(false)}
          onClick={() => { setPinned(!pinned); setDismissed(pinned); }}
          onKeyDown={(e) => { if (e.key === "Escape") { setPinned(false); setDismissed(true); e.stopPropagation(); } }}
        >
          <span aria-hidden="true">?</span>
        </button>
      </div>
      <div id="sas-bic-contextual-help" hidden={!open} className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
        <p className="font-black text-slate-950">¿Qué significa B.I.C.?</p>
        <p className="mt-2"><strong>Beneficio e Interés Colectivo.</strong> Es una calidad voluntaria que permite a una empresa asumir formalmente compromisos de impacto social y ambiental, con requisitos adicionales.</p>
        <div className="mt-3 space-y-2 border-t border-slate-200 pt-3">
          <p><strong>Si marcas la casilla:</strong> NoPay evaluará esta opción en tu diagnóstico. La ruta, los requisitos y el precio podrían cambiar. Marcarla no convierte automáticamente a tu empresa en una sociedad B.I.C.</p>
          <p><strong>Si no la marcas:</strong> continuarás según tus demás respuestas, sin evaluar esta calidad formal. Tu empresa podrá realizar acciones sociales y ambientales igualmente.</p>
        </div>
        <p className="mt-3 text-xs text-slate-600">Si todavía no lo tienes decidido, puedes dejarla sin marcar.</p>
      </div>
      {checked && <p className="mt-3 text-xs font-semibold text-slate-600">Incluiremos la evaluación B.I.C. en tu diagnóstico.</p>}
    </div>
  );
}


// Ayuda contextual: no modifica el consentimiento ni el contrato del diagnostico.
function SasDiagnosisConditionsHelp({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = !dismissed && (hover || focused || pinned);

  return (
    <div className="rounded-2xl bg-slate-50 p-4" onMouseLeave={() => setHover(false)}>
      <div className="flex items-center gap-3">
        <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3 text-sm font-semibold text-slate-600">
          <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-slate-950" />
          <span>Acepto las condiciones del diagnóstico.</span>
        </label>
        <button
          type="button"
          aria-label="Ayuda sobre las condiciones del diagnóstico"
          aria-expanded={open}
          aria-controls="sas-diagnosis-conditions-help"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-lg font-black text-slate-700 transition hover:border-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
          onMouseEnter={() => { setHover(true); setDismissed(false); }}
          onFocus={() => { setFocused(true); setDismissed(false); }}
          onBlur={() => setFocused(false)}
          onClick={() => { setPinned(!pinned); setDismissed(pinned); }}
          onKeyDown={(e) => { if (e.key === "Escape") { setPinned(false); setDismissed(true); e.stopPropagation(); } }}
        >
          <span aria-hidden="true">?</span>
        </button>
      </div>
      <div id="sas-diagnosis-conditions-help" hidden={!open} className="mt-3 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700">
        <p className="font-black text-slate-950">¿Qué implica aceptar el diagnóstico?</p>
        <p className="mt-2">NoPay utiliza tus respuestas para realizar una evaluación preliminar, identificar la ruta de constitución de tu SAS y consultar el precio vigente del servicio que corresponda.</p>
        <div className="mt-3 space-y-2 border-t border-slate-200 pt-3">
          <p><strong>Si aceptas:</strong> podrás enviar el diagnóstico y registrar tu expediente. Si corresponde, verás el servicio y el precio antes de decidir si deseas pagar.</p>
          <p><strong>Si no aceptas:</strong> no podrás enviar el diagnóstico. Puedes revisar tus respuestas antes de continuar.</p>
          <p><strong>Importante:</strong> el diagnóstico no constituye legalmente tu empresa ni realiza un cobro automático. Algunos casos requieren revisión profesional adicional.</p>
        </div>
        <p className="mt-3 text-xs text-slate-600">Esta ayuda explica el funcionamiento del diagnóstico y no sustituye los términos y condiciones aplicables.</p>
      </div>
    </div>
  );
}
