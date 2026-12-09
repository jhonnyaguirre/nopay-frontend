"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import React from "react";
import { Loader2 } from "lucide-react";
import { Header } from "app/resources/Header";
import Footer from "app/resources/Footer";
import NoPayChatLauncher from "app/resources/NoPayChatLauncher";

import NoPayBackground from "components/NoPayBackground";
import { SessionPaymentManager } from "lib/seguridad/SessionPaymentManager";
import { SessionWizardData } from "lib/seguridad/SessionWizardData";
import { getWizardToken } from "lib/seguridad/sessionUtils";
import { API_BASE_URL, valorPermisoSalida } from "config/apiConfig";

import {
  ExclamationTriangleIcon,
  DocumentMagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleSlash,
  Clock,
  Filter,
  List,
  RefreshCw,
  Search,
  PlusCircle,
  CreditCard,
  Plane,
  Wallet,
  Calendar,
  MapPin,
  Users,
  Edit,
  FileText,
  Gauge,        // ← ícono correcto para "En ejecución"
} from "lucide-react";


// ---------- Tipos ----------
interface PermisoSalida {
  secuencial: number;
  codigo_tramite: string;
  destino: string;
  fecha_salida: string;
  estado_tramite: string;
  listo_para_documento: boolean;
  fechacrea: string;
  estado_pago: string;
  estadoAdminNombre: string; // Valores reales: "ACTIVO", "EN REVISIÓN POR IA", "EXPERTO REVISANDO", "EN EJECUCIÓN", "TERMINADO"
}

interface Interviniente {
  tipo_persona: string;
  rol_funcional?: string;
  parentesco?: string;
  cedula: string;
  nombres: string;
  apellidos: string;
  fecha_nacimiento?: string;
  lugar_nacimiento?: string;
  sexo?: string;
  nacionalidad?: string;
  telefono?: string;
  correo?: string;
  direccion?: string;
  es_otorgante: boolean;
  autoriza_salida?: boolean;
}

interface DetallePermiso {
  secuencial: number;
  codigo_tramite: string;
  pais_destino_nombre: string;
  ciudad_destino: string;
  destino: string;
  fecha_salida: string;
  fecha_retorno?: string;
  salida_indefinida: boolean;
  descripcion_salida_indefinida?: string;
  viaja_con?: string;
  tiene_acompanante: boolean;
  motivo_viaje?: string;
  medio_transporte?: string;
  aerolinea_transporte?: string;
  observacion?: string;
  observacion_validacion_legal?: string;
  listo_para_documento: boolean;
  estado_tramite: string;
  estado_pago: string;
  ciudad_suscripcion?: string;
  provincia_suscripcion?: string;
  pais_suscripcion?: string;
  tiempo_estadia_descripcion?: string;
  direccion_estadia_exterior?: string;
  telefono_estadia_exterior?: string;
  responsable_gastos?: string;
  acepta_terminos_condiciones: boolean;
  declara_informacion_veraz: boolean;
  intervinientes: Interviniente[];
  estadoAdminNombre: string;
}

interface MissingField {
  section: "cabecera" | "interviniente";
  intervinienteId?: string;
  field: string;
  label: string;
  type: "text" | "date" | "checkbox";
  currentValue: any;
}

const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const formatFecha = (value?: string | null) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("es-EC");
};

const isPagoCompleto = (estado?: string | null) => {
  const value = (estado || "").toLowerCase();
  return value.includes("pagado") || value.includes("succeeded");
};

const estadoDescripcion = (estado?: string | null) => {
  switch ((estado || "").trim()) {
    case "EN REVISIÓN POR IA":
      return "La información del trámite está siendo validada por NoPay.";
    case "EXPERTO REVISANDO":
      return "Un experto está revisando la información y documentación del caso.";
    case "EN EJECUCIÓN":
      return "El trámite se encuentra en gestión y ejecución.";
    case "TERMINADO":
      return "El trámite ha finalizado.";
    case "ACTIVO":
      return "Tu trámite está registrado y listo para continuar.";
    default:
      return "Consulta el avance y las acciones disponibles para este trámite.";
  }
};

const getProgressStep = (estadoPago?: string | null, estadoAdmin?: string | null) => {
  const estado = (estadoAdmin || "").trim();

  if (estado === "TERMINADO") return 5;
  if (estado === "EN EJECUCIÓN") return 4;
  if (estado === "EXPERTO REVISANDO") return 3;
  if (estado === "EN REVISIÓN POR IA") return 2;
  if (isPagoCompleto(estadoPago)) return 2;

  return 1;
};

// ---------- Funciones auxiliares ----------
function getMissingFields(detalle: DetallePermiso): MissingField[] {
  const missing: MissingField[] = [];

  // Cabecera
  if (!detalle.pais_destino_nombre) {
    missing.push({
      section: "cabecera",
      field: "pais_destino_nombre",
      label: "País de destino",
      type: "text",
      currentValue: "",
    });
  }
  if (!detalle.ciudad_destino) {
    missing.push({
      section: "cabecera",
      field: "ciudad_destino",
      label: "Ciudad de destino",
      type: "text",
      currentValue: "",
    });
  }
  if (!detalle.fecha_salida) {
    missing.push({
      section: "cabecera",
      field: "fecha_salida",
      label: "Fecha de salida",
      type: "date",
      currentValue: "",
    });
  }
  if (!detalle.salida_indefinida && !detalle.fecha_retorno) {
    missing.push({
      section: "cabecera",
      field: "fecha_retorno",
      label: "Fecha de retorno",
      type: "date",
      currentValue: "",
    });
  }
  if (!detalle.acepta_terminos_condiciones) {
    missing.push({
      section: "cabecera",
      field: "acepta_terminos_condiciones",
      label: "Acepta términos y condiciones",
      type: "checkbox",
      currentValue: false,
    });
  }
  if (!detalle.declara_informacion_veraz) {
    missing.push({
      section: "cabecera",
      field: "declara_informacion_veraz",
      label: "Declara información veraz",
      type: "checkbox",
      currentValue: false,
    });
  }

  // Menor
  const menor = detalle.intervinientes.find((i) => i.tipo_persona === "MENOR");
  if (menor) {
    if (!menor.fecha_nacimiento) {
      missing.push({
        section: "interviniente",
        intervinienteId: menor.cedula,
        field: "fecha_nacimiento",
        label: "Fecha de nacimiento del menor",
        type: "date",
        currentValue: "",
      });
    }
    if (!menor.lugar_nacimiento) {
      missing.push({
        section: "interviniente",
        intervinienteId: menor.cedula,
        field: "lugar_nacimiento",
        label: "Lugar de nacimiento del menor",
        type: "text",
        currentValue: "",
      });
    }
  }

  // Progenitor 1
  const progenitor1 = detalle.intervinientes.find(
    (i) => i.tipo_persona === "PROGENITOR_1"
  );
  if (progenitor1 && !progenitor1.es_otorgante) {
    missing.push({
      section: "interviniente",
      intervinienteId: progenitor1.cedula,
      field: "es_otorgante",
      label: "¿El progenitor 1 otorga autorización?",
      type: "checkbox",
      currentValue: false,
    });
  }

  // Progenitor 2
  const progenitor2 = detalle.intervinientes.find(
    (i) => i.tipo_persona === "PROGENITOR_2"
  );
  if (progenitor2 && !progenitor2.es_otorgante) {
    missing.push({
      section: "interviniente",
      intervinienteId: progenitor2.cedula,
      field: "es_otorgante",
      label: "¿El progenitor 2 otorga autorización?",
      type: "checkbox",
      currentValue: false,
    });
  }

  return missing;
}

// ---------- Componentes UI ----------
function SummaryMiniCard({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: React.ReactNode;
  tone?: "default" | "success" | "warning" | "info";
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-4",
        tone === "default" && "border-slate-200 bg-white",
        tone === "success" && "border-emerald-200 bg-emerald-50/70",
        tone === "warning" && "border-amber-200 bg-amber-50/70",
        tone === "info" && "border-cyan-200 bg-cyan-50/70"
      )}
    >
      <p
        className={cn(
          "text-xs font-semibold uppercase tracking-[0.18em]",
          tone === "default" && "text-slate-500",
          tone === "success" && "text-emerald-700",
          tone === "warning" && "text-amber-700",
          tone === "info" && "text-cyan-700"
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          "mt-2 text-2xl font-bold",
          tone === "default" && "text-slate-900",
          tone === "success" && "text-emerald-700",
          tone === "warning" && "text-amber-700",
          tone === "info" && "text-cyan-700"
        )}
      >
        {value}
      </p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-[26px] border border-slate-200 bg-white p-10 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50">
        <FileText className="h-8 w-8 text-slate-400" />
      </div>
      <h3 className="text-lg font-bold text-slate-900">
        No se encontraron permisos de salida
      </h3>
      <p className="mt-2 text-sm text-slate-600">
        Ajusta tus filtros de búsqueda o inicia un nuevo trámite.
      </p>
    </div>
  );
}

function EstadoBadge({
  estado,
  listoParaDocumento,
}: {
  estado: string;
  listoParaDocumento?: boolean;
}) {
  const estadoLower = (estado ?? "").toLowerCase();
  if (estadoLower.includes("pendiente")) {
    return (
      <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
        <Clock className="mr-1 h-3 w-3" />
        {estado}
      </span>
    );
  }
  if (
    estadoLower.includes("validado") ||
    estadoLower.includes("listo_notaria") ||
    estadoLower.includes("documento_generado")
  ) {
    return (
      <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
        <CheckCircle2 className="mr-1 h-3 w-3" />
        {estado}
      </span>
    );
  }
  if (estadoLower.includes("anulado")) {
    return (
      <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
        <CircleSlash className="mr-1 h-3 w-3" />
        {estado}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
      <CircleSlash className="mr-1 h-3 w-3" />
      {estado}
    </span>
  );
}

// ✅ Badge corregido usando los strings exactos del backend
function EstadoAdminBadge({ estado }: { estado: string }) {
  const e = (estado || "").trim();

  const styles: Record<string, string> = {
    ACTIVO: "border-blue-200 bg-blue-50 text-blue-700",
    "EN REVISIÓN POR IA": "border-amber-200 bg-amber-50 text-amber-700",
    "EXPERTO REVISANDO": "border-violet-200 bg-violet-50 text-violet-700",
    "EN EJECUCIÓN": "border-sky-200 bg-sky-50 text-sky-700",
    TERMINADO: "border-emerald-200 bg-emerald-50 text-emerald-700",
  };

  const labels: Record<string, string> = {
    ACTIVO: "REGISTRADO",
    "EN REVISIÓN POR IA": "EN REVISIÓN IA",
    "EXPERTO REVISANDO": "EXPERTO REVISANDO",
    "EN EJECUCIÓN": "EN EJECUCIÓN",
    TERMINADO: "TERMINADO",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.08em]",
        styles[e] || "border-slate-200 bg-slate-100 text-slate-600"
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {labels[e] || e || "SIN ESTADO"}
    </span>
  );
}

function PagoBadge({ estado }: { estado: string }) {
  const estadoLower = (estado ?? "").toLowerCase();
  if (estadoLower === "pendiente") {
    return (
      <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
        <Wallet className="mr-1 h-3 w-3" />
        Pendiente
      </span>
    );
  }
  if (estadoLower.includes("pagado") || estadoLower.includes("succeeded")) {
    return (
      <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
        <CheckCircle2 className="mr-1 h-3 w-3" />
        Pagado
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
      <CreditCard className="mr-1 h-3 w-3" />
      {estado}
    </span>
  );
}

// ---------- Componente DetalleExpandido ----------
function DetalleExpandido({
  detalle,
  detalleLoading,
  detalleError,
  permiso,
  onCompleteInfo,
  onEditClick,
  onGenerarMinuta,
  generatingSecuencial,
}: {
  detalle: DetallePermiso | null;
  detalleLoading: boolean;
  detalleError: string | null;
  permiso: PermisoSalida;
  onCompleteInfo: () => void;
  onEditClick: (codigo: string) => void;
  onGenerarMinuta: (secuencial: number) => void;
  generatingSecuencial: number | null;
}) {
  const router = useRouter();

  if (detalleLoading) {
    return (
      <div className="flex min-h-[260px] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-sm font-semibold text-slate-500">
          <Loader2 className="h-7 w-7 animate-spin text-pink-500" />
          Cargando expediente...
        </div>
      </div>
    );
  }

  if (detalleError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50/70 p-5 text-center text-sm font-semibold text-red-700">
        <ExclamationTriangleIcon className="mx-auto mb-2 h-6 w-6" />
        {detalleError}
      </div>
    );
  }

  if (!detalle) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
        <DocumentMagnifyingGlassIcon className="mx-auto mb-3 h-8 w-8 text-slate-400" />
        <p className="text-sm font-semibold text-slate-600">
          No hay información de detalle disponible.
        </p>
      </div>
    );
  }

  const isSucceeded = isPagoCompleto(detalle.estado_pago);
  const progressStep = getProgressStep(
    detalle.estado_pago,
    detalle.estadoAdminNombre
  );

  const progressItems = [
    { step: 1, label: "Realizar pago", detail: "Completa el pago del servicio" },
    { step: 2, label: "Revisión IA", detail: "Validación inicial del trámite" },
    { step: 3, label: "Revisión experta", detail: "Un experto revisa tu caso" },
    { step: 4, label: "Ejecución", detail: "Gestión del trámite" },
    { step: 5, label: "Finalizado", detail: "Confirmación del proceso" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Calendar className="h-4 w-4" />
            </div>
            <h4 className="text-sm font-black text-slate-900">Fechas</h4>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-slate-500">Fecha de salida</span>
              <span className="text-sm font-black text-slate-900">{formatFecha(detalle.fecha_salida)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-slate-500">Fecha de retorno</span>
              <span className="text-sm font-black text-slate-900">
                {detalle.salida_indefinida ? "Indefinida" : formatFecha(detalle.fecha_retorno)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-3">
              <span className="text-sm font-medium text-slate-500">Tiempo de estadía</span>
              <span className="text-sm font-black text-slate-900">{detalle.tiempo_estadia_descripcion || "—"}</span>
            </div>
            {detalle.descripcion_salida_indefinida && (
              <p className="rounded-xl bg-slate-50 p-3 text-xs font-medium leading-relaxed text-slate-600">
                {detalle.descripcion_salida_indefinida}
              </p>
            )}
          </div>
        </section>

        <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-50 text-pink-600">
              <Plane className="h-4 w-4" />
            </div>
            <h4 className="text-sm font-black text-slate-900">Viaje</h4>
          </div>
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <span className="text-sm font-medium text-slate-500">Destino</span>
              <span className="max-w-[60%] text-right text-sm font-black text-slate-900">{detalle.destino || "—"}</span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <span className="text-sm font-medium text-slate-500">Motivo</span>
              <span className="max-w-[60%] text-right text-sm font-black text-slate-900">{detalle.motivo_viaje || "No especificado"}</span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <span className="text-sm font-medium text-slate-500">Transporte</span>
              <span className="max-w-[60%] text-right text-sm font-black text-slate-900">
                {detalle.medio_transporte || "—"}
                {detalle.aerolinea_transporte ? ` · ${detalle.aerolinea_transporte}` : ""}
              </span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <span className="text-sm font-medium text-slate-500">Viaja con</span>
              <span className="max-w-[60%] text-right text-sm font-black text-slate-900">{detalle.viaja_con || "No especificado"}</span>
            </div>
          </div>
        </section>

        <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Gauge className="h-4 w-4" />
            </div>
            <h4 className="text-sm font-black text-slate-900">Estado del trámite</h4>
          </div>
          <EstadoAdminBadge estado={detalle.estadoAdminNombre} />
          <p className="mt-4 text-sm font-medium leading-relaxed text-slate-500">
            {estadoDescripcion(detalle.estadoAdminNombre)}
          </p>
          {detalle.observacion_validacion_legal && (
            <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50 p-3">
              <p className="text-[10px] font-black uppercase tracking-[0.14em] text-amber-700">Observación</p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-amber-800">{detalle.observacion_validacion_legal}</p>
            </div>
          )}
        </section>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Users className="h-4 w-4" />
            </div>
            <div>
              <h4 className="text-sm font-black text-slate-900">Personas involucradas</h4>
              <p className="text-xs font-medium text-slate-400">Participantes registrados en este trámite</p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {detalle.intervinientes.map((persona, idx) => (
              <div key={`${persona.cedula}-${idx}`} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-black text-slate-900">{persona.nombres} {persona.apellidos}</p>
                    <p className="mt-1 text-[10px] font-black uppercase tracking-[0.1em] text-slate-400">
                      {persona.rol_funcional || persona.tipo_persona.replace(/_/g, " ")}
                      {persona.parentesco ? ` · ${persona.parentesco}` : ""}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-slate-500">Cédula: {persona.cedula || "—"}</p>
                  </div>
                  {persona.es_otorgante && (
                    <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase text-emerald-700">Autoriza</span>
                  )}
                </div>
                {persona.autoriza_salida === false && (
                  <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">No autoriza la salida</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <MapPin className="h-4 w-4" />
            </div>
            <h4 className="text-sm font-black text-slate-900">Suscripción y estadía</h4>
          </div>
          <div className="space-y-3">
            {[
              ["Ciudad de suscripción", detalle.ciudad_suscripcion || "—"],
              ["Provincia", detalle.provincia_suscripcion || "—"],
              ["País", detalle.pais_suscripcion || "ECUADOR"],
              ["Dirección en el exterior", detalle.direccion_estadia_exterior || "—"],
              ["Teléfono en el exterior", detalle.telefono_estadia_exterior || "—"],
            ].map(([label, value]) => (
              <div key={String(label)} className="flex items-start justify-between gap-4">
                <span className="text-sm font-medium text-slate-500">{label}</span>
                <span className="max-w-[58%] text-right text-sm font-black text-slate-900">{value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CreditCard className="h-4 w-4" />
              </div>
              <h4 className="text-sm font-black text-slate-900">Pago y estado legal</h4>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-bold text-slate-400">Estado del pago</p>
                <div className="mt-2"><PagoBadge estado={detalle.estado_pago} /></div>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-bold text-slate-400">Monto del servicio</p>
                <p className="mt-2 text-xl font-black tracking-tight text-slate-900">USD {Number(valorPermisoSalida).toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {!isSucceeded && (
              <button
                onClick={() => {
                  SessionPaymentManager.guardar({
                    citacion: String(permiso.secuencial),
                    servicio: String(detalle.secuencial),
                    item: `Autorización - ${detalle.destino} - PERMISO DE SALIDA`,
                    valor: String(valorPermisoSalida),
                    cedula: detalle.intervinientes.find((i) => i.tipo_persona === "MENOR")?.cedula || "",
                  });
                  router.push("/resumenPago");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-black text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Wallet className="h-4 w-4" />
                Procesar pago
              </button>
            )}

            {!isSucceeded && (
              <button
                onClick={() => onEditClick(permiso.codigo_tramite)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-50"
              >
                <Edit className="h-4 w-4" />
                Revisar y confirmar información
              </button>
            )}

            {!isSucceeded && !detalle.listo_para_documento && (
              <button
                onClick={onCompleteInfo}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-black text-amber-700 transition hover:bg-amber-100"
              >
                <Edit className="h-4 w-4" />
                Completar información
              </button>
            )}

            {detalle.listo_para_documento && (
              <button
                onClick={() => onGenerarMinuta(permiso.secuencial)}
                disabled={generatingSecuencial === permiso.secuencial}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-black text-blue-700 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {generatingSecuencial === permiso.secuencial ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generando minuta...
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4" />
                    Minuta legal
                  </>
                )}
              </button>
            )}

            {isSucceeded && detalle.listo_para_documento && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-center text-xs font-bold text-emerald-700">
                Información validada y completada
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-[22px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <List className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-900">Próximos pasos</h4>
            <p className="text-xs font-medium text-slate-400">Sigue el avance de este trámite</p>
          </div>
        </div>

        <div className="overflow-x-auto pb-1">
          <div className="min-w-[720px]">
            <div className="relative grid grid-cols-5 gap-2">
              <div className="absolute left-[10%] right-[10%] top-4 h-px bg-slate-200" />
              <div
                className="absolute left-[10%] top-4 h-px bg-gradient-to-r from-blue-500 to-pink-500 transition-all"
                style={{ width: `${Math.max(0, ((progressStep - 1) / 4) * 80)}%` }}
              />
              {progressItems.map((item) => {
                const completed = item.step < progressStep;
                const current = item.step === progressStep;
                return (
                  <div key={item.step} className="relative z-10 flex flex-col items-center text-center">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-black",
                        completed && "border-emerald-500 bg-emerald-500 text-white",
                        current && "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-200",
                        !completed && !current && "border-slate-200 bg-white text-slate-400"
                      )}
                    >
                      {completed ? <CheckCircle2 className="h-4 w-4" /> : item.step}
                    </div>
                    <p className="mt-3 text-xs font-black text-slate-800">{item.label}</p>
                    <p className="mt-1 max-w-[130px] text-[10px] font-medium leading-relaxed text-slate-400">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ---------- Mobile Service Card ----------
interface MobileServiceCardProps {
  permiso: PermisoSalida;
  expandedRow: number | null;
  setExpandedRow: React.Dispatch<React.SetStateAction<number | null>>;
  detalle: DetallePermiso | null;
  detalleLoading: boolean;
  detalleError: string | null;
  onCompleteInfo: () => void;
  onEditClick: (codigo: string) => void;
  onGenerarMinuta: (secuencial: number) => void;
  generatingSecuencial: number | null;
}

const MobileServiceCard = ({
  permiso,
  expandedRow,
  setExpandedRow,
  detalle,
  detalleLoading,
  detalleError,
  onCompleteInfo,
  onEditClick,
  onGenerarMinuta,
  generatingSecuencial,
}: MobileServiceCardProps) => {
  const isExpanded = expandedRow === permiso.secuencial;

  return (
    <motion.div
      layout
      className={cn(
        "mb-4 overflow-hidden rounded-[24px] border bg-white shadow-sm transition",
        isExpanded
          ? "border-blue-200 shadow-[0_18px_50px_-28px_rgba(59,130,246,0.55)]"
          : "border-slate-200"
      )}
    >
      <button
        type="button"
        className="w-full p-4 text-left"
        onClick={() => setExpandedRow(isExpanded ? null : permiso.secuencial)}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">#{permiso.secuencial}</span>
              <span className="h-1 w-1 rounded-full bg-slate-300" />
              <span className="truncate text-xs font-black text-slate-700">{permiso.codigo_tramite}</span>
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm font-black text-slate-950">
              <Plane className="h-4 w-4 shrink-0 text-pink-500" />
              <span className="truncate">{permiso.destino}</span>
            </p>
            <p className="mt-2 text-xs font-semibold text-slate-500">Salida: {formatFecha(permiso.fecha_salida)}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <EstadoAdminBadge estado={permiso.estadoAdminNombre} />
              <PagoBadge estado={permiso.estado_pago} />
            </div>
          </div>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
            {isExpanded ? <ChevronUp className="h-4 w-4 text-slate-600" /> : <ChevronDown className="h-4 w-4 text-slate-600" />}
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-100 bg-slate-50/60 p-3"
          >
            <DetalleExpandido
              detalle={detalle}
              detalleLoading={detalleLoading}
              detalleError={detalleError}
              permiso={permiso}
              onCompleteInfo={onCompleteInfo}
              onEditClick={onEditClick}
              onGenerarMinuta={onGenerarMinuta}
              generatingSecuencial={generatingSecuencial}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ---------- KPI Card ----------
const KpiCard = ({
  title,
  value,
  percentage,
  icon: Icon,
  tone = "default",
}: {
  title: string;
  value: number;
  percentage: string;
  icon: React.ComponentType<{ className?: string }>;
  tone?: "default" | "warning" | "success" | "neutral" | "info";
}) => {
  const toneClasses = {
    default: {
      card: "border-blue-100 bg-gradient-to-br from-white to-blue-50/70",
      icon: "bg-blue-50 text-blue-600",
      bar: "from-blue-500 to-blue-300",
    },
    warning: {
      card: "border-amber-100 bg-gradient-to-br from-white to-amber-50/70",
      icon: "bg-amber-50 text-amber-600",
      bar: "from-amber-500 to-amber-300",
    },
    info: {
      card: "border-violet-100 bg-gradient-to-br from-white to-violet-50/70",
      icon: "bg-violet-50 text-violet-600",
      bar: "from-violet-500 to-violet-300",
    },
    neutral: {
      card: "border-sky-100 bg-gradient-to-br from-white to-sky-50/70",
      icon: "bg-sky-50 text-sky-600",
      bar: "from-sky-500 to-sky-300",
    },
    success: {
      card: "border-emerald-100 bg-gradient-to-br from-white to-emerald-50/70",
      icon: "bg-emerald-50 text-emerald-600",
      bar: "from-emerald-500 to-emerald-300",
    },
  } as const;

  const classes = toneClasses[tone];

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className={cn(
        "min-w-[190px] rounded-[22px] border p-5 shadow-sm transition lg:min-w-0",
        classes.card
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black text-slate-600">{title}</p>
          <p className="mt-3 text-3xl font-black tracking-[-0.05em] text-slate-950">{value}</p>
          <p className="mt-1 text-xs font-semibold text-slate-400">{percentage}</p>
        </div>
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", classes.icon)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/80">
        <div
          className={cn("h-full rounded-full bg-gradient-to-r", classes.bar)}
          style={{
            width:
              percentage === "Histórico"
                ? "100%"
                : `${Math.min(100, Math.max(6, Number.parseInt(percentage) || 0))}%`,
          }}
        />
      </div>
    </motion.div>
  );
};

// ---------- Componente principal ----------
export default function PermisosSalidaDashboard() {
  const [secuencialUser, setSecuencialUser] = useState<string>("");
  const [permisos, setPermisos] = useState<PermisoSalida[]>([]);
  const [filteredPermisos, setFilteredPermisos] = useState<PermisoSalida[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [sortConfig, setSortConfig] = useState<{
    key: keyof PermisoSalida;
    direction: "ascending" | "descending";
  } | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [isMobile, setIsMobile] = useState(false);
  const [detalle, setDetalle] = useState<DetallePermiso | null>(null);
  const [detalleLoading, setDetalleLoading] = useState<boolean>(false);
  const [detalleError, setDetalleError] = useState<string | null>(null);
  const [generatingMinuta, setGeneratingMinuta] = useState<number | null>(null);
  const [showMinutaDialog, setShowMinutaDialog] = useState<boolean>(false);

  // Diálogo de completar información
  const [showCompleteDialog, setShowCompleteDialog] = useState(false);
  const [currentPermiso, setCurrentPermiso] = useState<PermisoSalida | null>(
    null
  );
  const [currentDetalle, setCurrentDetalle] = useState<DetallePermiso | null>(
    null
  );
  const [formValues, setFormValues] = useState<Record<string, any>>({});
  const [submitting, setSubmitting] = useState(false);

  const router = useRouter();

  const handleGenerarMinuta = async (secuencial: number) => {
    setGeneratingMinuta(secuencial);
    setShowMinutaDialog(true);
    try {
      const token = getWizardToken();
      const url = `${API_BASE_URL}/minuta/generar-minuta/${secuencial}`;
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Error al generar la minuta legal");
      }

      const blob = await response.blob();
      const urlBlob = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = urlBlob;
      a.download = `minuta_permiso_salida_${secuencial}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(urlBlob);
    } catch (err: any) {
      alert(err.message || "Error al generar la minuta");
    } finally {
      setGeneratingMinuta(null);
      setShowMinutaDialog(false);
    }
  };

  const handleClick = () => router.push("/Servicios/PermisoSalida/PermisoSalidaProceso");

  const handleOpenEdit = (codigo: string) => {
    router.push(`/Servicios/PermisoSalida/EditarPermisoDialog?codigo=${codigo}`);
  };

  const openCompleteDialog = (permiso: PermisoSalida, detalle: DetallePermiso) => {
    setCurrentPermiso(permiso);
    setCurrentDetalle(detalle);
    setShowCompleteDialog(true);
  };

  useEffect(() => {
    if (currentDetalle) {
      const missing = getMissingFields(currentDetalle);
      const initial: Record<string, any> = {};
      missing.forEach((m) => {
        const key = `${m.section}_${
          m.intervinienteId ? m.intervinienteId + "_" : ""
        }${m.field}`;
        initial[key] = m.currentValue;
      });
      setFormValues(initial);
    }
  }, [currentDetalle]);

  const handleFormChange = (key: string, value: any) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmitComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPermiso || !currentDetalle) return;
    setSubmitting(true);

    const missing = getMissingFields(currentDetalle);
    const payload: any = { cabecera: {}, intervinientes: [] };

    for (const m of missing) {
      const key = `${m.section}_${
        m.intervinienteId ? m.intervinienteId + "_" : ""
      }${m.field}`;
      const value = formValues[key];
      if (m.section === "cabecera") {
        payload.cabecera[m.field] = value;
      } else if (m.section === "interviniente") {
        let inter = payload.intervinientes.find(
          (i: any) => i.cedula === m.intervinienteId
        );
        if (!inter) {
          inter = { cedula: m.intervinienteId };
          payload.intervinientes.push(inter);
        }
        inter[m.field] = value;
      }
    }

    const token = getWizardToken();
    try {
      const res = await fetch(
        `${API_BASE_URL}/permisos-salida-dashboard/${currentPermiso.secuencial}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );
      if (res.ok) {
        setShowCompleteDialog(false);
        if (expandedRow === currentPermiso.secuencial) {
          await fetchDetalle(currentPermiso.secuencial);
        } else {
          await fetchPermisos();
        }
      } else {
        const errorData = await res.json();
        alert(`Error: ${errorData.error || "No se pudo actualizar"}`);
      }
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const fetchPermisos = async () => {
    try {
      setLoading(true);
      const token = getWizardToken();
      const wizardData = SessionWizardData.obtener();
      if (!token) {
        setTimeout(() => router.replace("/login"), 1000);
        setLoading(false);
        return;
      }

      const url = `${API_BASE_URL}/permisos-salida-dashboard/usuario/${
        secuencialUser || wizardData?.secuencial?.toString()
      }`;

      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401 || res.status === 403) {
        setError(
          "El tiempo de sesión ha expirado. Serás redirigido al inicio."
        );
        setLoading(false);
        setTimeout(() => router.replace("/login"), 3000);
        return;
      }

      if (res.status === 404) {
        setPermisos([]);
        setFilteredPermisos([]);
        setLoading(false);
        return;
      }

      if (!res.ok) throw new Error("Error al obtener permisos.");

      const data: PermisoSalida[] = await res.json();
      setPermisos(data);
      setFilteredPermisos(data);
      setLoading(false);
    } catch (err: any) {
      setError(err.message || "Error desconocido.");
      setLoading(false);
    }
  };

  const fetchDetalle = async (secuencial: number) => {
    setDetalleLoading(true);
    setDetalleError(null);
    try {
      const token = getWizardToken();
      const url = `${API_BASE_URL}/permisos-salida-dashboard/${secuencial}/detalle`;
      const res = await fetch(url, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401 || res.status === 403) {
        setDetalleError("El tiempo de sesión ha expirado.");
        setDetalleLoading(false);
        setTimeout(() => router.replace("/"), 3000);
        return;
      }

      if (res.status === 404) {
        setDetalleError("No existe detalle para este permiso.");
        setDetalle(null);
        setDetalleLoading(false);
        return;
      }

      if (!res.ok) throw new Error("Error al obtener detalle.");

      const data: DetallePermiso = await res.json();
      setDetalle(data);
      setDetalleLoading(false);
    } catch (err: any) {
      setDetalleError(err.message || "Error desconocido.");
      setDetalleLoading(false);
    }
  };

  useEffect(() => {
    const checkIfMobile = () => setIsMobile(window.innerWidth < 768);
    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  useEffect(() => {
    const wizardData = SessionWizardData.obtener();
    setSecuencialUser(wizardData?.secuencial?.toString() ?? "");
    if (!wizardData) router.replace("/login");
  }, [router]);

  useEffect(() => {
    if (secuencialUser) fetchPermisos();
  }, [secuencialUser]);

  useEffect(() => {
    if (expandedRow === null) {
      setDetalle(null);
      setDetalleError(null);
      setDetalleLoading(false);
      return;
    }
    fetchDetalle(expandedRow);
  }, [expandedRow]);

  // Obtener valores únicos de estadoAdminNombre para el filtro
  const adminStateOptions = useMemo(() => {
    const states = new Set<string>();
    permisos.forEach(p => {
      if (p.estadoAdminNombre) states.add(p.estadoAdminNombre);
    });
    return Array.from(states).sort();
  }, [permisos]);

  // Filtrar por estadoAdminNombre y búsqueda
  useEffect(() => {
    let result = permisos;
    if (activeFilter !== "all") {
      result = result.filter((p) => p.estadoAdminNombre === activeFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.codigo_tramite.toLowerCase().includes(q) ||
          p.destino.toLowerCase().includes(q) ||
          (p.estadoAdminNombre && p.estadoAdminNombre.toLowerCase().includes(q)) ||
          p.estado_pago.toLowerCase().includes(q)
      );
    }
    setFilteredPermisos(result);
  }, [searchQuery, permisos, activeFilter]);

  const requestSort = (key: keyof PermisoSalida) => {
    let direction: "ascending" | "descending" = "ascending";
    if (sortConfig && sortConfig.key === key && sortConfig.direction === "ascending")
      direction = "descending";
    setSortConfig({ key, direction });
  };

  const sortedPermisos = useMemo(() => {
    if (!sortConfig) return filteredPermisos;
    return [...filteredPermisos].sort((a, b) => {
      const aVal = a[sortConfig.key] ?? "";
      const bVal = b[sortConfig.key] ?? "";
      if (aVal < bVal) return sortConfig.direction === "ascending" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "ascending" ? 1 : -1;
      return 0;
    });
  }, [filteredPermisos, sortConfig]);

  const total = permisos.length;
  const enRevisionIA = permisos.filter(p => p.estadoAdminNombre === "EN REVISIÓN POR IA").length;
  const expertoRevisando = permisos.filter(p => p.estadoAdminNombre === "EXPERTO REVISANDO").length;
  const enEjecucion = permisos.filter(p => p.estadoAdminNombre === "EN EJECUCIÓN").length;
  const terminados = permisos.filter(p => p.estadoAdminNombre === "TERMINADO").length;

  const handleRefresh = async () => {
    setLoading(true);
    await fetchPermisos();
    setLoading(false);
  };

  const [initialRedirectDone, setInitialRedirectDone] = useState<boolean>(false);

  useEffect(() => {
    if (!loading && !error && permisos.length === 0 && !initialRedirectDone) {
      setInitialRedirectDone(true);
      router.push("/Servicios/PermisoSalida/PermisoSalidaProceso");
    }
  }, [loading, error, permisos, router, initialRedirectDone]);

  return (
    <>
      <NoPayBackground />
      <div className="relative z-10 min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl space-y-6">
            {/* Header principal */}
            <section className="relative overflow-hidden rounded-[30px] border border-slate-200/80 bg-white/95 shadow-[0_30px_90px_-35px_rgba(15,23,42,0.28)] backdrop-blur-xl">
              <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-pink-200/50 via-orange-100/40 to-transparent blur-2xl" />
              <div className="pointer-events-none absolute right-8 top-6 hidden h-28 w-28 rotate-6 items-center justify-center rounded-[28px] border border-white/80 bg-gradient-to-br from-pink-100 to-orange-50 text-pink-500 shadow-lg lg:flex">
                <Plane className="h-12 w-12 -rotate-12" />
              </div>

              <div className="relative px-5 py-7 sm:px-8 sm:py-9 lg:pr-48">
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-sky-600">
                  Trámites legales
                </p>
                <h1 className="mt-3 text-[2rem] font-black leading-[1.02] tracking-[-0.045em] text-slate-950 sm:text-[2.6rem]">
                  Permisos de salida del país
                </h1>
                <p className="mt-3 max-w-3xl text-sm font-medium leading-relaxed text-slate-500 sm:text-base">
                  Revisa, gestiona y continúa tus permisos de salida. Consulta
                  el estado de cada trámite y accede a sus acciones disponibles.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={handleRefresh}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-700 shadow-sm transition hover:bg-slate-50"
                  >
                    <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
                    Actualizar
                  </button>

                  <button
                    onClick={handleClick}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 via-rose-500 to-orange-400 px-5 py-3 text-sm font-black text-white shadow-lg shadow-pink-200/50 transition hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    <PlusCircle className="h-4 w-4" />
                    Nuevo permiso
                  </button>
                </div>
              </div>
            </section>

            {/* KPIs */}
            <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
              <div className="flex gap-4 lg:grid lg:grid-cols-5">
                <KpiCard title="Total de trámites" value={total} percentage="Histórico" icon={FileText} tone="default" />
                <KpiCard title="En revisión IA" value={enRevisionIA} percentage={total > 0 ? `${Math.round((enRevisionIA / total) * 100)}%` : "0%"} icon={Clock} tone="warning" />
                <KpiCard title="Experto revisando" value={expertoRevisando} percentage={total > 0 ? `${Math.round((expertoRevisando / total) * 100)}%` : "0%"} icon={Users} tone="info" />
                <KpiCard title="En ejecución" value={enEjecucion} percentage={total > 0 ? `${Math.round((enEjecucion / total) * 100)}%` : "0%"} icon={Gauge} tone="neutral" />
                <KpiCard title="Terminados" value={terminados} percentage={total > 0 ? `${Math.round((terminados / total) * 100)}%` : "0%"} icon={CheckCircle2} tone="success" />
              </div>
            </div>

            {/* Listado */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white/95 shadow-[0_24px_70px_-34px_rgba(15,23,42,0.32)] backdrop-blur-xl"
            >
              <div className="border-b border-slate-200 px-4 py-4 sm:px-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h2 className="text-xl font-black tracking-[-0.02em] text-slate-950">
                      Servicios contratados
                    </h2>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      Consulta tus permisos de salida y continúa cada trámite
                      desde un solo lugar.
                    </p>
                  </div>
                  <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                    <div className="relative w-full sm:w-[200px]">
                      <Filter className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <select
                        value={activeFilter}
                        onChange={(e) => setActiveFilter(e.target.value)}
                        className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-9 text-sm text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                      >
                        <option value="all">Todos los estados</option>
                        {adminStateOptions.map(state => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    </div>
                    <div className="relative w-full sm:w-[240px]">
                      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Buscar por código, destino..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="flex justify-center p-12">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="h-10 w-10 rounded-full border-4 border-slate-200 border-t-cyan-600"
                  />
                </div>
              ) : error ? (
                <div className="p-6 text-center">
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                    <AlertCircle size={16} />
                    <span>{error}</span>
                  </div>
                </div>
              ) : sortedPermisos.length === 0 ? (
                <div className="p-6">
                  <EmptyState />
                </div>
              ) : isMobile ? (
                <div className="p-4">
                  {sortedPermisos.map((permiso) => (
                    <MobileServiceCard
                      key={permiso.secuencial}
                      permiso={permiso}
                      expandedRow={expandedRow}
                      setExpandedRow={setExpandedRow}
                      detalle={detalle}
                      detalleLoading={detalleLoading}
                      detalleError={detalleError}
                      onCompleteInfo={() => {
                        if (detalle) openCompleteDialog(permiso, detalle);
                      }}
                      onEditClick={handleOpenEdit}
					onGenerarMinuta={handleGenerarMinuta}
					generatingSecuencial={generatingMinuta}
                    />
                  ))}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="bg-slate-50">
                      <tr className="border-b border-slate-200">
                        <th
                          className="w-20 cursor-pointer px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                          onClick={() => requestSort("secuencial")}
                        >
                          <div className="flex items-center gap-1">
                            ID
                            {sortConfig?.key === "secuencial" &&
                              (sortConfig.direction === "ascending" ? (
                                <ChevronUp className="h-4 w-4 text-slate-400" />
                              ) : (
                                <ChevronDown className="h-4 w-4 text-slate-400" />
                              ))}
                          </div>
                        </th>
                        <th
                          className="w-32 cursor-pointer px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                          onClick={() => requestSort("codigo_tramite")}
                        >
                          <div className="flex items-center gap-1">
                            Código trámite
                            {sortConfig?.key === "codigo_tramite" &&
                              (sortConfig.direction === "ascending" ? (
                                <ChevronUp className="h-4 w-4 text-slate-400" />
                              ) : (
                                <ChevronDown className="h-4 w-4 text-slate-400" />
                              ))}
                          </div>
                        </th>
                        <th
                          className="w-40 cursor-pointer px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                          onClick={() => requestSort("destino")}
                        >
                          <div className="flex items-center gap-1">
                            Destino
                            {sortConfig?.key === "destino" &&
                              (sortConfig.direction === "ascending" ? (
                                <ChevronUp className="h-4 w-4 text-slate-400" />
                              ) : (
                                <ChevronDown className="h-4 w-4 text-slate-400" />
                              ))}
                          </div>
                        </th>
                        <th
                          className="w-32 cursor-pointer px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                          onClick={() => requestSort("fecha_salida")}
                        >
                          <div className="flex items-center gap-1">
                            Salida
                            {sortConfig?.key === "fecha_salida" &&
                              (sortConfig.direction === "ascending" ? (
                                <ChevronUp className="h-4 w-4 text-slate-400" />
                              ) : (
                                <ChevronDown className="h-4 w-4 text-slate-400" />
                              ))}
                          </div>
                        </th>
                        <th
                          className="w-40 cursor-pointer px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                          onClick={() => requestSort("estadoAdminNombre")}
                        >
                          <div className="flex items-center gap-1">
                            Estado trámite
                            {sortConfig?.key === "estadoAdminNombre" &&
                              (sortConfig.direction === "ascending" ? (
                                <ChevronUp className="h-4 w-4 text-slate-400" />
                              ) : (
                                <ChevronDown className="h-4 w-4 text-slate-400" />
                              ))}
                          </div>
                        </th>
                        <th
                          className="w-32 cursor-pointer px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                          onClick={() => requestSort("estado_pago")}
                        >
                          <div className="flex items-center gap-1">
                            Estado pago
                            {sortConfig?.key === "estado_pago" &&
                              (sortConfig.direction === "ascending" ? (
                                <ChevronUp className="h-4 w-4 text-slate-400" />
                              ) : (
                                <ChevronDown className="h-4 w-4 text-slate-400" />
                              ))}
                          </div>
                        </th>
                        <th className="w-24 px-6 py-4 text-right text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {sortedPermisos.map((permiso) => {
                        const isExpanded = expandedRow === permiso.secuencial;
                        return (
                          <React.Fragment key={permiso.secuencial}>
                            <motion.tr
                              whileHover={{ backgroundColor: "rgba(248,250,252,1)" }}
                              className={cn(
                                "cursor-pointer transition",
                                isExpanded && "bg-blue-50/40"
                              )}
                              onClick={() =>
                                setExpandedRow(isExpanded ? null : permiso.secuencial)
                              }
                            >
                              <td className="px-6 py-4 text-sm font-semibold text-slate-900">
                                #{permiso.secuencial}
                              </td>
                              <td className="px-6 py-4 text-sm">
                                <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
                                  {permiso.codigo_tramite}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-700">
                                <div className="flex items-center gap-2">
                                  <Plane className="h-4 w-4 text-slate-400" />
                                  {permiso.destino}
                                </div>
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-700">
                                {new Date(permiso.fecha_salida).toLocaleDateString(
                                  "es-ES"
                                )}
                              </td>
                              <td className="px-6 py-4 text-sm">
                                <EstadoAdminBadge estado={permiso.estadoAdminNombre} />
                              </td>
                              <td className="px-6 py-4 text-sm">
                                <PagoBadge estado={permiso.estado_pago} />
                              </td>
                              <td
                                className="px-6 py-4 text-right"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedRow(
                                      isExpanded ? null : permiso.secuencial
                                    )
                                  }
                                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-black text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                                >
                                  Ver detalle
                                  {isExpanded ? (
                                    <ChevronUp className="h-4 w-4" />
                                  ) : (
                                    <ChevronDown className="h-4 w-4" />
                                  )}
                                </button>
                              </td>
                            </motion.tr>
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.tr
                                  key={`expanded-${permiso.secuencial}`}
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <td colSpan={7} className="border-y border-blue-100 bg-gradient-to-b from-blue-50/40 to-slate-50/70 px-4 py-4 lg:px-6 lg:py-5">
                                    <DetalleExpandido
                                      detalle={detalle}
                                      detalleLoading={detalleLoading}
                                      detalleError={detalleError}
                                      permiso={permiso}
                                      onCompleteInfo={() => {
                                        if (detalle) openCompleteDialog(permiso, detalle);
                                      }}
                                      onEditClick={handleOpenEdit}
                                      onGenerarMinuta={handleGenerarMinuta}
                                      generatingSecuencial={generatingMinuta}
                                    />
                                  </td>
                                </motion.tr>
                              )}
                            </AnimatePresence>
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          </div>
        </main>
        <Footer />
        <NoPayChatLauncher />
      </div>

      {/* Diálogo para completar información */}
      {showCompleteDialog && currentDetalle && currentPermiso && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="p-6">
              <h2 className="mb-2 text-xl font-bold">Completar información</h2>
              <p className="mb-4 text-sm text-slate-600">
                Por favor completa los siguientes datos para que el trámite pueda
                ser validado.
              </p>
              <form onSubmit={handleSubmitComplete} className="space-y-4">
                {getMissingFields(currentDetalle).map((m, idx) => {
                  const key = `${m.section}_${
                    m.intervinienteId ? m.intervinienteId + "_" : ""
                  }${m.field}`;
                  const value = formValues[key] ?? "";
                  return (
                    <div key={idx}>
                      <label className="mb-1 block text-sm font-medium text-slate-700">
                        {m.label}
                      </label>
                      {m.type === "text" && (
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => handleFormChange(key, e.target.value)}
                          className="w-full rounded-xl border border-slate-200 p-2 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                        />
                      )}
                      {m.type === "date" && (
                        <input
                          type="date"
                          value={value}
                          onChange={(e) => handleFormChange(key, e.target.value)}
                          className="w-full rounded-xl border border-slate-200 p-2 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                        />
                      )}
                      {m.type === "checkbox" && (
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={!!value}
                            onChange={(e) => handleFormChange(key, e.target.checked)}
                            className="h-4 w-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500"
                          />
                          <span className="text-sm text-slate-700">Sí</span>
                        </div>
                      )}
                    </div>
                  );
                })}
                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCompleteDialog(false)}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-slate-700 hover:bg-slate-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-xl bg-cyan-600 px-4 py-2 text-white hover:bg-cyan-700 disabled:opacity-50"
                  >
                    {submitting ? "Guardando..." : "Guardar cambios"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Diálogo de carga para la generación de la minuta legal */}
      {showMinutaDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-w-md w-full rounded-2xl bg-white p-6 text-center shadow-xl">
            <div className="flex justify-center mb-4">
              <Loader2 className="h-12 w-12 animate-spin text-cyan-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Procesando tu minuta legal
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Nuestra IA está generando el documento y nuestro experto legal en línea lo está firmando electrónicamente...
            </p>
          </div>
        </div>
      )}
    </>
  );
}