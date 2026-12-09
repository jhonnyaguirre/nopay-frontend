"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleDollarSign,
  Clock3,
  FileText,
  Loader2,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  WalletCards,
} from "lucide-react";

import { Header } from "app/resources/Header";
import Footer from "app/resources/Footer";
import { API_BASE_URL } from "config/apiConfig";
import { SessionPaymentManager } from "lib/seguridad/SessionPaymentManager";
import { SessionWizardData } from "lib/seguridad/SessionWizardData";
import { getWizardToken } from "lib/seguridad/sessionUtils";

type Tramite = {
  secuencial: number;
  codigo_tramite: string;
  secuencial_usuario: number;
  nombre_empresa: string;
  nombre_alternativo_1?: string | null;
  nombre_alternativo_2?: string | null;
  actividad_descripcion: string;
  propiedad?: string | null;
  tipo_accionistas?: string | null;
  extranjero?: string | null;
  tipo_aporte?: string | null;
  gobierno?: string | null;
  bic?: boolean;
  firma_estado?: string | null;
  estado_tramite: string;
  estado_pago: string;
  route_code: string;
  service_name: string;
  secuencial_servicio?: number | null;
  secuencial_precio?: number | null;
  readiness_percent: number;
  valor_tramite?: number | null;
  moneda: string;
  requiere_revision_manual: boolean;
  listo_para_pago: boolean;
  listo_para_gestion: boolean;
  checkout_id?: string | null;
  result_code?: string | null;
  result_description?: string | null;
  fechacrea: string;
  fechamodifica?: string | null;
};

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const routeLabels: Record<string, string> = {
  SAS_ELECTRONICA_ESTANDAR: "SAS electrónica estándar",
  SAS_PERSONA_NATURAL_EXTRANJERA: "Accionista persona natural extranjera",
  SAS_PERSONA_JURIDICA_NACIONAL: "Accionista persona jurídica nacional",
  SAS_PERSONA_JURIDICA_EXTRANJERA: "Accionista persona jurídica extranjera",
  SAS_APORTE_ESPECIE: "Aporte en especie",
  SAS_ESCRITURA_PUBLICA: "Constitución con escritura pública",
  SAS_ESTATUTO_PERSONALIZADO: "Estatuto personalizado",
  SAS_BIC: "Sociedad B.I.C.",
  SAS_ESPECIAL_COMPLEJA: "Constitución especial / compleja",
};

const processLabels: Record<string, string> = {
  DIAGNOSIS_REVIEW_REQUIRED: "Diagnóstico en revisión",
  AWAITING_PAYMENT: "Esperando pago",
  PAYMENT_CONFIRMED: "Pago confirmado · listo para gestión",
  COLLECTING_COMPANY_DATA: "Completa unos datos adicionales",
  AWAITING_PARTNER_DATA: "Esperando datos de accionistas",
  AWAITING_SIGNATURE_CERT: "Firma electrónica pendiente",
  NAME_RESERVATION_PENDING: "Reserva de denominación pendiente",
  DOCUMENT_COLLECTION: "Recolección de documentos",
  DOCUMENT_REVIEW: "Revisión documental",
  USER_ACTION_REQUIRED: "Necesitamos una acción tuya",
  LEGAL_REVIEW_REQUIRED: "Revisión profesional requerida",
  ROUTE_CHANGE_PENDING: "Cambio de ruta pendiente",
  READY_FOR_EXTERNAL_PROCESS: "Expediente listo para SCVS",
  WAITING_USER_SCVS: "Continúa en SCVS",
  SUBMITTED: "Trámite presentado",
  EXTERNAL_PROCESSING: "Trámite en curso",
  OBSERVED: "Necesitamos corregir algo",
  CORRECTION_REQUIRED: "Corrección requerida",
  REGISTRATION_VERIFICATION_PENDING: "Verificando inscripción",
  REGISTERED_VERIFIED: "Constitución verificada",
  RUC_PENDING: "RUC pendiente",
  RUC_ISSUED: "RUC obtenido",
  POST_CONSTITUTION: "Cierre post-constitución",
  COMPLETED: "Empresa lista",
  EN_REVISION_IA: "En revisión por IA",
  EXPERTO_REVISANDO: "Experto revisando",
  EN_EJECUCION: "En ejecución",
  TERMINADO: "Terminado",
};

function paymentInfo(stateRaw?: string | null) {
  const state = (stateRaw || "PENDIENTE").toUpperCase();

  if (state === "PAGADO" || state.includes("SUCCEEDED")) {
    return {
      label: "Pagado",
      tone: "success" as const,
      icon: CheckCircle2,
    };
  }

  if (state === "RECHAZADO") {
    return {
      label: "Pago rechazado",
      tone: "danger" as const,
      icon: AlertCircle,
    };
  }

  if (state === "CHECKOUT_GENERADO") {
    return {
      label: "Pago iniciado",
      tone: "warning" as const,
      icon: Clock3,
    };
  }

  return {
    label: "Pago pendiente",
    tone: "warning" as const,
    icon: Clock3,
  };
}

function PaymentBadge({ state }: { state?: string | null }) {
  const info = paymentInfo(state);
  const Icon = info.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em]",
        info.tone === "success" &&
          "border-emerald-200 bg-emerald-50 text-emerald-700",
        info.tone === "warning" &&
          "border-amber-200 bg-amber-50 text-amber-700",
        info.tone === "danger" &&
          "border-rose-200 bg-rose-50 text-rose-700"
      )}
    >
      <Icon size={13} />
      {info.label}
    </span>
  );
}

function ProcessBadge({ state }: { state?: string | null }) {
  const code = (state || "").toUpperCase();
  const success =
    code === "PAYMENT_CONFIRMED" ||
    code === "EN_REVISION_IA" ||
    code === "EXPERTO_REVISANDO" ||
    code === "EN_EJECUCION" ||
    code === "TERMINADO";

  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em]",
        success
          ? "border-cyan-200 bg-cyan-50 text-cyan-700"
          : "border-slate-200 bg-slate-50 text-slate-600"
      )}
    >
      {processLabels[code] || state || "En preparación"}
    </span>
  );
}

function SummaryCard({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: number;
  tone?: "default" | "success" | "warning" | "info";
}) {
  return (
    <div
      className={cn(
        "rounded-[24px] border p-5",
        tone === "default" && "border-slate-200 bg-white",
        tone === "success" && "border-emerald-200 bg-emerald-50/70",
        tone === "warning" && "border-amber-200 bg-amber-50/70",
        tone === "info" && "border-cyan-200 bg-cyan-50/70"
      )}
    >
      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-3xl font-black tracking-tight text-slate-950">
        {value}
      </p>
    </div>
  );
}

function formatDate(value?: string | null) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;

  return new Intl.DateTimeFormat("es-EC", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export default function SasDashboardPage() {
  const router = useRouter();

  const [items, setItems] = useState<Tramite[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);

  const load = async (silent = false) => {
    try {
      if (silent) setRefreshing(true);
      else setLoading(true);

      setError("");

      const user = SessionWizardData.obtener();
      const token = getWizardToken();

      if (!user?.secuencial || !token) {
        router.replace("/login");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/sas-dashboard/usuario/${user.secuencial}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: "no-store",
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.error || "No se pudieron cargar tus procesos SAS."
        );
      }

      setItems(Array.isArray(data?.tramites) ? data.tramites : []);
    } catch (e: any) {
      setError(e?.message || "No se pudieron cargar tus procesos SAS.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const stats = useMemo(() => {
    const paid = items.filter(
      (x) => (x.estado_pago || "").toUpperCase() === "PAGADO"
    ).length;

    const rejected = items.filter(
      (x) => (x.estado_pago || "").toUpperCase() === "RECHAZADO"
    ).length;

    const review = items.filter((x) => x.requiere_revision_manual).length;

    return {
      total: items.length,
      paid,
      pending: Math.max(items.length - paid, 0),
      review,
      rejected,
    };
  }, [items]);

  const pay = (item: Tramite) => {
    const user = SessionWizardData.obtener();

    if (
      !user?.secuencial ||
      !item.secuencial_servicio ||
      !item.secuencial ||
      item.valor_tramite == null
    ) {
      setError(
        "Este expediente todavía no tiene servicio y precio habilitados para pago."
      );
      return;
    }

    SessionPaymentManager.guardar({
      citacion: item.codigo_tramite,
      item: `CONSTITUCIÓN SAS - ${(
        item.nombre_empresa || "EMPRESA"
      ).toUpperCase()}`,
      servicio: String(item.secuencial),
      valor: Number(item.valor_tramite).toFixed(2),

      secuencialServicio: Number(item.secuencial_servicio),
      secuencialProceso: Number(item.secuencial),

      cedula: user?.cedula || "",
      apellido: user?.apellidos || "",
      nombres: user?.nombres || "",
      email: user?.email || "",
      celular: user?.celular || "",

      displayName: item.service_name || "CONSTITUCIÓN SAS",
      estado: item.estado_tramite,
      routeCode: item.route_code || "",
      priceId: item.secuencial_precio || null,

      paymentContext: "SAS",
      returnUrl: "/Usuario/SasDashboard",
    });

    router.push("/resumenPago");
  };

  return (
    <main className="min-h-screen bg-[#FBFBFE] text-slate-950">
      <Header />

      <div className="mx-auto max-w-7xl px-5 pb-24 pt-32">
        <section className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-4xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-slate-500 shadow-sm">
              <ShieldCheck size={14} />
              NoPay Empresas · seguimiento
            </div>

            <h1 className="text-[2.35rem] font-black leading-[1.02] tracking-[-0.055em] text-slate-950 sm:text-[3rem] lg:text-[3.5rem]">
              Mis constituciones SAS
            </h1>

            <p className="mt-4 max-w-3xl text-sm font-medium leading-relaxed text-slate-500 sm:text-base">
              Consulta cada expediente, revisa la ruta asignada, controla el
              estado del pago y continúa el mismo proceso sin crear trámites
              duplicados.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => void load(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                size={17}
                className={refreshing ? "animate-spin" : ""}
              />
              Actualizar
            </button>

            <button
              onClick={() => router.push("/Servicios/ConstitucionSAS")}
              className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white shadow-lg shadow-slate-300/50"
            >
              <Plus size={18} />
              Nueva constitución
            </button>
          </div>
        </section>

        {!loading && !error && items.length > 0 && (
          <section className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SummaryCard label="Expedientes" value={stats.total} />
            <SummaryCard
              label="Pendientes de pago"
              value={stats.pending}
              tone="warning"
            />
            <SummaryCard label="Pagados" value={stats.paid} tone="success" />
            <SummaryCard
              label="Revisión profesional"
              value={stats.review}
              tone="info"
            />
          </section>
        )}

        {loading && (
          <div className="flex items-center gap-3 rounded-[28px] border border-slate-200 bg-white p-7 font-bold text-slate-500 shadow-sm">
            <Loader2 className="animate-spin" size={21} />
            Cargando tus expedientes SAS...
          </div>
        )}

        {error && (
          <div className="mb-6 flex gap-3 rounded-[28px] border border-rose-200 bg-rose-50 p-6 font-bold text-rose-700">
            <AlertCircle size={20} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div className="rounded-[32px] border border-dashed border-slate-300 bg-white p-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-100 text-slate-400">
              <Building2 size={32} />
            </div>

            <h2 className="mt-5 text-2xl font-black tracking-tight">
              Todavía no tienes procesos SAS
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-sm font-medium leading-relaxed text-slate-500">
              Crea tu primer expediente. El diagnóstico definirá la ruta
              operativa y consultará el precio vigente automáticamente.
            </p>

            <button
              onClick={() => router.push("/Servicios/ConstitucionSAS")}
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-black text-white"
            >
              <Sparkles size={17} />
              Crear mi primera SAS
            </button>
          </div>
        )}

        <section className="grid gap-5">
          {items.map((item) => {
            const isExpanded = expanded === item.secuencial;
            const payment = (item.estado_pago || "PENDIENTE").toUpperCase();
            const paid = payment === "PAGADO";
            const canPay =
              !paid &&
              item.listo_para_pago &&
              !!item.secuencial_servicio &&
              item.valor_tramite != null;

            const paymentAction =
              payment === "RECHAZADO"
                ? "Reintentar pago"
                : payment === "CHECKOUT_GENERADO"
                ? "Retomar pago"
                : "Pagar ahora";

            return (
              <article
                key={item.secuencial}
                className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm"
              >
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-start">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400">
                          {item.codigo_tramite}
                        </p>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-500">
                          #{item.secuencial}
                        </span>
                      </div>

                      <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950">
                        {item.nombre_empresa || "SAS en preparación"}
                      </h2>

                      <p className="mt-2 max-w-3xl text-sm font-medium leading-relaxed text-slate-500">
                        {routeLabels[item.route_code] ||
                          item.service_name ||
                          "Ruta en revisión"}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <PaymentBadge state={item.estado_pago} />
                        <ProcessBadge state={item.estado_tramite} />

                        {item.requiere_revision_manual && (
                          <span className="inline-flex rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-violet-700">
                            Revisión profesional
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      {canPay && (

                        <button

                          onClick={() => pay(item)}

                          className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-emerald-200/60 transition hover:bg-emerald-700"

                        >

                          <WalletCards size={17} />

                          {paymentAction}

                        </button>

                      )}

                      {/* NOPAY_SAS_POSTPAY_CONTINUE_V1 */}
                      {paid && (
                        <button
                          onClick={() =>
                            router.push(`/Usuario/SasProceso/${item.secuencial}`)
                          }
                          className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white shadow-lg shadow-slate-300/50 transition hover:bg-slate-800"
                        >
                          <Sparkles size={17} />
                          Continuar constitución
                        </button>
                      )}

                      <button
                        onClick={() =>
                          setExpanded(isExpanded ? null : item.secuencial)
                        }
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-50"
                      >
                        <FileText size={17} />
                        {isExpanded ? "Ocultar detalle" : "Ver detalle"}
                        {isExpanded ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="mt-7 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-4">
                    <Info
                      label="Valor del expediente"
                      value={
                        item.valor_tramite != null
                          ? `${item.moneda || "USD"} ${Number(
                              item.valor_tramite
                            ).toFixed(2)}`
                          : "Por definir"
                      }
                    />

                    <Info
                      label="Preparación"
                      value={`${item.readiness_percent}%`}
                    />

                    <Info
                      label="Servicio"
                      value={item.service_name || "En revisión"}
                    />

                    <Info
                      label="Creado"
                      value={formatDate(item.fechacrea)}
                    />
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/70 p-6 sm:p-8">
                    <div className="grid gap-6 lg:grid-cols-2">
                      <DetailBox title="Información declarada">
                        <Detail
                          label="Actividad"
                          value={item.actividad_descripcion || "—"}
                        />
                        <Detail
                          label="Propiedad"
                          value={item.propiedad || "—"}
                        />
                        <Detail
                          label="Tipo de accionistas"
                          value={item.tipo_accionistas || "—"}
                        />
                        <Detail
                          label="Participación extranjera"
                          value={item.extranjero || "—"}
                        />
                        <Detail
                          label="Tipo de aporte"
                          value={item.tipo_aporte || "—"}
                        />
                        <Detail
                          label="Gobierno"
                          value={item.gobierno || "—"}
                        />
                        <Detail
                          label="B.I.C."
                          value={item.bic ? "Sí" : "No"}
                        />
                        <Detail
                          label="Firma electrónica"
                          value={item.firma_estado || "—"}
                        />
                      </DetailBox>

                      <DetailBox title="Ruta y pago">
                        <Detail
                          label="Ruta"
                          value={
                            routeLabels[item.route_code] ||
                            item.route_code ||
                            "En revisión"
                          }
                        />
                        <Detail
                          label="Estado del trámite"
                          value={
                            processLabels[
                              (item.estado_tramite || "").toUpperCase()
                            ] ||
                            item.estado_tramite ||
                            "—"
                          }
                        />
                        <Detail
                          label="Estado del pago"
                          value={paymentInfo(item.estado_pago).label}
                        />
                        <Detail
                          label="Resultado de pasarela"
                          value={item.result_description || "Sin resultado final"}
                        />
                        <Detail
                          label="Checkout"
                          value={item.checkout_id || "No generado"}
                        />
                        <Detail
                          label="Servicio interno"
                          value={
                            item.secuencial_servicio
                              ? `#${item.secuencial_servicio}`
                              : "—"
                          }
                        />

                        {item.nombre_alternativo_1 && (
                          <Detail
                            label="Nombre alternativo 1"
                            value={item.nombre_alternativo_1}
                          />
                        )}

                        {item.nombre_alternativo_2 && (
                          <Detail
                            label="Nombre alternativo 2"
                            value={item.nombre_alternativo_2}
                          />
                        )}
                      </DetailBox>
                    </div>

                    {!paid && item.result_description && (
                      <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold leading-relaxed text-amber-800">
                        El expediente permanece activo. Puedes volver a intentar
                        el pago sin crear una nueva constitución.
                      </div>
                    )}

                    {paid && (
                      <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold leading-relaxed text-emerald-800">
                        Pago confirmado. El expediente está listo para entrar a
                        la etapa de gestión de NoPay.
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      </div>

      <Footer />
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
        {label}
      </p>
      <p className="mt-1.5 text-sm font-black leading-snug text-slate-800">
        {value}
      </p>
    </div>
  );
}

function DetailBox({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[24px] border border-slate-200 bg-white p-5">
      <h3 className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-slate-500">
        <CircleDollarSign size={15} />
        {title}
      </h3>
      <div className="divide-y divide-slate-100">{children}</div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-5 py-3 first:pt-0 last:pb-0">
      <span className="text-xs font-bold text-slate-400">{label}</span>
      <span className="max-w-[65%] text-right text-sm font-black text-slate-800">
        {value}
      </span>
    </div>
  );
}