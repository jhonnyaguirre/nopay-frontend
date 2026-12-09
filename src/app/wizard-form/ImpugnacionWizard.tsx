"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback, memo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { marked } from "marked";
import { createWorker } from "tesseract.js";
import {
  AlertCircle,
  AlertTriangle,
  Building,
  Calendar,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  Globe,
  Hash,
  Loader2,
  MapPin,
  Paperclip,
  Radar,
  Shield,
  ShieldCheck,
  UploadCloud,
  User,
  X,
  Lock,
  Fingerprint,
  ShieldEllipsis,
  Network,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { Header } from "app/resources/Header";
import Footer from "app/resources/Footer";
import TermsModal from "app/resources/TermsModal";
import CargaDocumentosServicio from "app/documentos/page";
import NoPayBackground from "components/NoPayBackground";

import { API_BASE_URL, valorImpugnacionGl } from "config/apiConfig";
import { getWizardToken } from "lib/seguridad/sessionUtils";
import { SessionJWTManager } from "lib/seguridad/SessionJWTManager";
import { SessionPaymentManager } from "lib/seguridad/SessionPaymentManager";
import { SessionWizardData } from "lib/seguridad/SessionWizardData";
import { isJWTValid, useLogout } from "lib/seguridad/prevalidadorToken";

// ======================== TIPOS ========================
type OCRResult = {
  text: string;
  confidence: number;
  extractedData: {
    citationNumber?: string;
    licensePlate?: string;
    date?: string;
    agency?: string;
  };
};

type FileWithPreview = File & {
  preview?: string;
  ocrResult?: OCRResult;
};

type MultaDetectada = {
  secuencial: number;
  id_factura: string;
  ente: string;
  fecha_emision: string;
  total: number;
  rubro: string;
  secuencia_1: string;
  estado: string;
};

// ======================== FUNCIONES PURAS ========================
const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const normalizeFecha = (fecha: string | null | undefined): string | null => {
  if (!fecha) return null;
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/;
  const dmy = /^(\d{2})[\/\-](\d{2})[\/\-](\d{4})$/;
  if (iso.test(fecha)) return fecha;
  const m = fecha.match(dmy);
  if (m) {
    const [, dd, mm, yyyy] = m;
    return `${yyyy}-${mm}-${dd}`;
  }
  return null;
};

const preprocessImage = async (file: File): Promise<Blob> => {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const gray = data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11;
        data[i] = data[i + 1] = data[i + 2] = gray;
      }
      ctx.putImageData(imageData, 0, 0);
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
      }, file.type);
    };
  });
};

const compressImage = async (file: File, maxSizeBytes: number): Promise<File> => {
  if (!file.type.startsWith("image/")) throw new Error("No es un archivo de imagen");
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No se pudo obtener contexto de canvas");
  ctx.drawImage(bitmap, 0, 0);
  let quality = 0.9;
  let blob: Blob | null = null;
  while (quality > 0.1) {
    blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/jpeg", quality)
    );
    if (!blob) break;
    if (blob.size <= maxSizeBytes) break;
    quality -= 0.1;
  }
  if (!blob || blob.size > maxSizeBytes) {
    throw new Error(
      `No se pudo comprimir imagen por debajo de ${(maxSizeBytes / 1024 / 1024).toFixed(1)} MB`
    );
  }
  return new File([blob], file.name.replace(/\.[^/.]+$/, "") + ".jpg", {
    type: "image/jpeg",
  });
};

const extractStructuredData = (text: string) => {
  const cleanedText = text.replace(/\s+/g, " ").replace(/[|\\]/g, "").trim();
  const citationMatch = cleanedText.match(
    /(?:CITACI[ÓO]N|N[ÚU]MERO|CODIGO|No?\.?)[\s:]*([A-Z0-9-]{6,12})/i
  );
  const plateMatch = cleanedText.match(
    /(?:PLACA|MATR[ÍI]CULA|PATENTE)[\s:]*([A-Z]{2,3}-?\d{3,4})/i
  );
  const dateMatch = cleanedText.match(
    /(?:FECHA|F\.?H\.?)[\s:]*(\d{2}[\/\-]\d{2}[\/\-]\d{2,4})/i
  );
  return {
    citationNumber: citationMatch?.[1]?.trim(),
    licensePlate: plateMatch?.[1]?.replace(/-/g, "")?.toUpperCase(),
    date: dateMatch?.[1]?.replace(/\//g, "-")?.trim(),
  };
};

const processImageWithOCR = async (file: File, onProgress?: (progress: number) => void): Promise<OCRResult> => {
  try {
    const blob = await preprocessImage(file);
    const worker = await createWorker({
      logger: (m) => {
        if (m.status === "recognizing text" && m.progress !== undefined && onProgress) {
          onProgress(Math.round(m.progress * 100));
        }
      },
    });
    await worker.loadLanguage("spa");
    await worker.initialize("spa");
    const { data } = await worker.recognize(blob);
    await worker.terminate();
    return {
      text: data.text,
      confidence: data.confidence,
      extractedData: extractStructuredData(data.text),
    };
  } catch {
    return { text: "", confidence: 0, extractedData: {} };
  }
};

export const generarPromptIAOptimista = (input: {
  nombre: string;
  cedula: string;
  direccion: string;
  provincia: string;
  ciudad: string;
  tipoMulta: string;
  agencia: string;
  fechaCitacion: string;
  numeroCitacion: string;
  vehiculoDescripcion: string;
  archivos: FileWithPreview[];
  ocrResults: OCRResult[];
}): string => {
  const hoy = new Date().toISOString().split("T")[0];
  let prompt = `Fecha de análisis: ${hoy}\n\n`;
  prompt += `Eres una abogada ecuatoriana experta en tránsito, con orientación positiva y claridad didáctica. Analiza la impugnación de la multa de tránsito presentada a continuación, usando únicamente la legislación ecuatoriana vigente (COIP, Ley Orgánica de Transporte Terrestre, Tránsito y Seguridad Vial - LOTTTSV, Código Orgánico Administrativo - COA) y menciona siempre el artículo exacto.\n\n`;
  prompt += `Datos del ciudadano:\n`;
  prompt += `- Nombre: ${input.nombre}\n`;
  prompt += `- Cédula: ${input.cedula}\n`;
  prompt += `- Ubicación: ${input.direccion}, ${input.ciudad}, ${input.provincia}\n\n`;
  prompt += `Detalles de la citación:\n`;
  prompt += `- Tipo de sanción: ${input.tipoMulta}\n`;
  prompt += `- Agencia emisora: ${input.agencia}\n`;
  prompt += `- Fecha citación: ${input.fechaCitacion} (Días transcurridos: ${Math.floor(
    (new Date().getTime() - new Date(input.fechaCitacion).getTime()) / (1000 * 60 * 60 * 24)
  )})\n`;
  prompt += `- N° citación: ${input.numeroCitacion}\n`;
  prompt += `- Vehículo implicado: ${input.vehiculoDescripcion}\n\n`;
  prompt += `Documentación adjunta:\n`;
  input.archivos.forEach((file: FileWithPreview, idx: number) => {
    prompt += `▶ Documento ${idx + 1}: ${file.name}\n`;
    if (input.ocrResults[idx]) {
      const confidence = input.ocrResults[idx].confidence ?? 0;
      prompt += `   ▸ Reconocimiento OCR (${confidence}% confianza):\n`;
      prompt += `   "${input.ocrResults[idx].text.trim().replace(/\n+/g, " ")}"\n`;
      if (confidence < 70) prompt += `   ▸ Observación: La calidad de imagen sugiere revisión manual - oportunidad de complementar con mejor evidencia.\n`;
      if (input.ocrResults[idx].extractedData) {
        prompt += `   ▸ Datos estructurados: ${JSON.stringify(input.ocrResults[idx].extractedData)}\n`;
      }
    }
  });
  prompt += `\nLineamientos para tu análisis jurídico:\n`;
  prompt += `1. Calcula con precisión si el plazo para impugnación (Art. 644 COIP - 3 días hábiles desde la notificación) está vigente o vencido. Si está vencido, busca alternativas jurídicas válidas (acción de nulidad por vicios de forma, prescripción Art. 27 LOTTTSV, recursos administrativos según COA) y especifica cuándo y cómo procede cada una.\n\n`;
  prompt += `2. Evalúa la validez formal de la boleta: identifica posibles vicios sustanciales (datos erróneos, falta de firma, placa incorrecta, errores en nombres, documentos ilegibles), y sustenta toda recomendación con el artículo exacto, especialmente Art. 139 COIP para nulidad de actuaciones defectuosas.\n\n`;
  prompt += `3. Solo menciona recursos administrativos (reposición, revisión) si la sanción aún no está firme y según lo permite el COA. No cites el Art. 149 LOTTTSV para recursos, pues corresponde solo a descuentos por pronto pago.\n\n`;
  prompt += `4. En caso de haber vencido todos los plazos ordinarios, analiza la posibilidad de interponer acciones extraordinarias (acción de nulidad, revisión administrativa, prescripción), detallando bajo qué condiciones pueden prosperar, con base legal clara.\n\n`;
  prompt += `5. No generes falsas expectativas: aclara con honestidad los riesgos, probabilidades y posibles desenlaces. Explica al usuario los pasos concretos a seguir según el caso.\n\n`;
  prompt += `6. Usa un lenguaje humano, cálido y empático, pero siempre legalmente riguroso, directo y orientado a soluciones reales. Puedes extenderte más de 300 palabras si es necesario.\n\n`;
  prompt += `7. No incluyas artículos que no sean relevantes o que se presten a confusión con delitos de otra materia.\n\n`;
  prompt += `8. Antes de finalizar, resume tus conclusiones y sugiere al usuario el siguiente paso más adecuado.\n\n`;
  prompt += `Importante: No inventes plazos ni atribuyas plazos legales que no existen.\n\n`;
  prompt += `Redacta como una abogada ecuatoriana experta, orientando siempre a la mejor decisión legal posible para el usuario.`;
  return prompt;
};

// ======================== COMPONENTES AUXILIARES MEMOIZADOS ========================
const Notification = memo(({ message, onClose }: { message: string; onClose: () => void }) => {
  const warning = /faltan datos|expirado|inválida|inicia sesión|solo imágenes|supera 5 MB/i.test(message);
  return (
  <motion.div
    initial={{ opacity: 0, y: 18, scale: 0.98 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 18, scale: 0.98 }}
    className="fixed right-4 top-20 z-[80] w-[calc(100%-2rem)] max-w-md sm:bottom-4 sm:top-auto" role="status" aria-live="polite"
  >
    <div className={cn("rounded-2xl border bg-white/95 p-4 shadow-2xl backdrop-blur-xl", warning ? "border-amber-200" : "border-red-200")}>
      <div className="flex items-start gap-3">
        <div className={cn("mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", warning ? "bg-amber-50 text-amber-700" : "bg-red-50 text-red-600")}>
          {warning ? <AlertTriangle className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-slate-900">{warning ? "Revisa esta información" : "No se pudo completar la operación"}</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{message}</p>
        </div>
        <button onClick={onClose} type="button" aria-label="Cerrar notificación" className="min-h-[44px] min-w-[44px] rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  </motion.div>
  );
});
Notification.displayName = "Notification";

const SectionCard = memo(({ title, description, icon, children }: any) => (
  <div className="rounded-[24px] border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-xl sm:p-6">
    <div className="mb-5 flex items-start gap-3 sm:mb-6">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1d4ed8] to-[#06b6d4] text-white sm:h-12 sm:w-12">
        {icon}
      </div>
      <div>
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{title}</h2>
        {description && <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>}
      </div>
    </div>
    {children}
  </div>
));
SectionCard.displayName = "SectionCard";

const Field = memo(({ label, error, icon, children, htmlFor }: any) => (
  <div>
    <label htmlFor={htmlFor} className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
      {icon && <span className="text-slate-400">{icon}</span>}
      {label}
    </label>
    {children}
    {error && <p id={htmlFor ? `${htmlFor}-error` : undefined} role="alert" className="mt-2 flex items-center gap-2 text-sm text-red-600"><AlertCircle className="h-4 w-4" />{error}</p>}
  </div>
));
Field.displayName = "Field";

const TextInput = memo(({ id, value, onChange, placeholder, error, type = "text", disabled = false }: any) => (
  <input
    id={id}
    aria-invalid={Boolean(error)}
    aria-describedby={error && id ? `${id}-error` : undefined}
    type={type}
    disabled={disabled}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className={cn(
      "w-full rounded-2xl border bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition sm:text-[15px]",
      "placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100",
      disabled && "cursor-not-allowed bg-slate-50 text-slate-400",
      error ? "border-red-300" : "border-slate-200"
    )}
  />
));
TextInput.displayName = "TextInput";

const SelectInput = memo(({ id, value, onChange, error, children, disabled = false }: any) => (
  <select
    id={id}
    aria-invalid={Boolean(error)}
    aria-describedby={error && id ? `${id}-error` : undefined}
    disabled={disabled}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className={cn(
      "w-full rounded-2xl border bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition sm:text-[15px]",
      "focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100",
      disabled && "cursor-not-allowed bg-slate-50 text-slate-400",
      error ? "border-red-300" : "border-slate-200"
    )}
  >
    {children}
  </select>
));
SelectInput.displayName = "SelectInput";

const SummaryItem = memo(({ label, value, icon }: any) => (
  <div className="min-w-0 border-b border-slate-200 py-3">
    <div className="mb-1 flex items-center gap-2">
      {icon && <div className="text-slate-400">{icon}</div>}
      <span className="text-xs font-medium text-slate-500">{label}</span>
    </div>
    <div className="break-words text-sm font-semibold text-slate-800 sm:text-[15px]">
      {value || <span className="italic text-slate-400">No especificado</span>}
    </div>
  </div>
));
SummaryItem.displayName = "SummaryItem";

const VISIBLE_PHASES = [
  { label: "Tu multa", short: "Tu multa", first: 1, last: 2, icon: Radar },
  { label: "Documentación y vehículo", short: "Documentación", first: 3, last: 4, icon: FileText },
  { label: "Revisión y pago", short: "Finalización", first: 5, last: 7, icon: ShieldCheck },
];

const Stepper = memo(({ step, completedSteps }: { step: number; completedSteps: number[] }) => {
  const phase = VISIBLE_PHASES.findIndex((item) => step >= item.first && step <= item.last);
  return (
    <section className="rounded-[24px] border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-xl sm:p-5" aria-label="Etapas de la solicitud">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-cyan-700">Impugnación de multas</p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">Revisemos tu multa</h1>
          <p className="mt-1 text-sm text-slate-600">Te guiamos durante todo el proceso.</p>
        </div>
        <span className="rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-semibold text-cyan-700">Etapa {phase + 1} de {VISIBLE_PHASES.length}</span>
      </div>
      <ol className="grid grid-cols-3 gap-2 sm:gap-3">
        {VISIBLE_PHASES.map((item, index) => {
          const Icon = item.icon;
          const active = index === phase;
          const complete = step > item.last && Array.from({ length: item.last - item.first + 1 }, (_, i) => item.first + i).every((id) => completedSteps.includes(id));
          return (
            <li key={item.first} aria-current={active ? "step" : undefined} className="min-w-0">
              <div className={cn("flex min-h-[66px] flex-col items-center justify-center gap-1 rounded-2xl border p-2 text-center sm:min-h-[52px] sm:flex-row sm:justify-start sm:gap-2 sm:p-3 sm:text-left", active ? "border-cyan-200 bg-cyan-50" : "border-slate-200 bg-white")}>
                <div className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-xl sm:h-9 sm:w-9", active ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white" : complete ? "bg-emerald-50 text-emerald-600" : "bg-slate-50 text-slate-500")}>
                  {complete ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </div>
                <div className="min-w-0">
                  <span className={cn("block break-words text-xs font-semibold sm:text-sm", active ? "text-cyan-700" : complete ? "text-emerald-700" : "text-slate-600")}><span className="sm:hidden">{item.short}</span><span className="hidden sm:inline">{item.label}</span></span>
                  <span className="hidden text-xs text-slate-500 sm:block">{complete ? "Completada" : active ? "En curso" : "Pendiente"}</span>
                </div>
              </div>
              <div className={cn("mt-2 h-1 rounded-full", complete ? "bg-emerald-500" : active ? "bg-gradient-to-r from-cyan-500 to-blue-600" : "bg-slate-200")} />
            </li>
          );
        })}
      </ol>
    </section>
  );
});
Stepper.displayName = "Stepper";

// Resumen de presentación: no monta de nuevo ningún paso ni ejecuta validaciones.
const CompletedSection = ({ title, detail }: { title: string; detail: string }) => (
  <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 shadow-sm">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><Check className="h-5 w-5" /></div>
    <div className="min-w-0 flex-1">
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <p className="break-words text-xs leading-5 text-slate-600">{detail}</p>
    </div>
    <span className="hidden shrink-0 text-xs font-semibold text-emerald-700 sm:block">Completado</span>
  </div>
);

const SummaryLine = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex min-w-0 flex-col gap-1 border-b border-slate-100 py-2.5 last:border-0">
    <dt className="text-xs font-medium text-slate-500">{label}</dt>
    <dd className="break-words text-sm font-semibold leading-5 text-slate-800">{value}</dd>
  </div>
);

// ======================== SUBCOMPONENTES DE PASOS ========================
const Step1 = memo(({ formData, errors, setFormData }: any) => (
  <SectionCard title="¿Dónde ocurrió la infracción?" description="Selecciona la provincia y el cantón de tu multa." icon={<MapPin className="h-7 w-7" />}>
    <div className="space-y-6">
      <div className="hidden">
        <Field htmlFor="nopay-direccion" label="Dirección" error={errors.direccion} icon={<MapPin className="h-4 w-4" />}>
          <TextInput id="nopay-direccion" value={formData.direccion} onChange={(value: string) => setFormData((prev: any) => ({ ...prev, direccion: value }))} placeholder="Ejemplo: Av. Solano y Av. 12 de Abril" error={errors.direccion} />
        </Field>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Field htmlFor="nopay-provincia" label="Provincia" error={errors.provincia} icon={<Globe className="h-4 w-4" />}>
          <SelectInput id="nopay-provincia" value={formData.provincia} onChange={(value: string) => setFormData((prev: any) => ({ ...prev, provincia: value }))} error={errors.provincia}>
            <option value="">Seleccione una opción</option>
            <option value="Azuay">Azuay</option>
          </SelectInput>
        </Field>
        <Field htmlFor="nopay-ciudad" label="Ciudad" error={errors.ciudad} icon={<Building className="h-4 w-4" />}>
          <SelectInput id="nopay-ciudad" value={formData.ciudad} onChange={(value: string) => setFormData((prev: any) => ({ ...prev, ciudad: value }))} error={errors.ciudad}>
            <option value="">Seleccione un cantón</option>
            {["Cuenca", "Camilo Ponce Enríquez", "Chordeleg", "El Pan", "Girón", "Guachapala", "Gualaceo", "Nabón", "Oña", "Paute", "Pucará", "San Fernando", "Santa Isabel", "Sevilla de Oro", "Sigsig"].map((canton) => (
              <option key={canton} value={canton}>{canton}</option>
            ))}
          </SelectInput>
        </Field>
      </div>
    </div>
  </SectionCard>
));
Step1.displayName = "Step1";

const Step2 = memo(({ formData, errors, setFormData }: any) => (
  <SectionCard title="Cuéntanos cómo recibiste la multa" description="Selecciona el tipo de infracción y la institución que la emitió." icon={<Radar className="h-7 w-7" />}>
    <div className="space-y-8">
      <Field label="Tipo de citación" error={errors.tipoMulta} icon={<AlertTriangle className="h-4 w-4" />}>
        <div className="grid grid-cols-2 gap-3">
          {["Radar Móvil", "Radar Fijo", "Agente Tránsito", "Otro"].map((tipo) => (
            <button key={tipo} type="button" aria-pressed={formData.tipoMulta === tipo} onClick={() => setFormData((prev: any) => ({ ...prev, tipoMulta: tipo }))} className={cn(
              "min-w-0 rounded-2xl border p-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-600 sm:p-4",
              formData.tipoMulta === tipo ? "border-cyan-300 bg-cyan-50 ring-2 ring-cyan-100" : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
            )}>
              <div className="flex items-center justify-between gap-2">
                <div className="text-cyan-700">
                  {tipo === "Radar Móvil" ? <Radar className="h-6 w-6" /> : tipo === "Radar Fijo" ? <Radar className="h-6 w-6" /> : tipo === "Agente Tránsito" ? <User className="h-6 w-6" /> : <FileText className="h-6 w-6" />}
                </div>
                <div className={cn("flex h-5 w-5 items-center justify-center rounded-full border", formData.tipoMulta === tipo ? "border-cyan-600 bg-cyan-600 text-white" : "border-slate-300")}>
                  {formData.tipoMulta === tipo && <Check className="h-3 w-3" />}
                </div>
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-800">{tipo === "Agente Tránsito" ? "Agente de tránsito" : tipo}</p>
              <p className="mt-1 text-xs leading-5 text-slate-600">{tipo === "Radar Móvil" ? "Control móvil" : tipo === "Radar Fijo" ? "Dispositivo fijo" : tipo === "Agente Tránsito" ? "Citación de un agente" : "Otra modalidad"}</p>
            </button>
          ))}
        </div>
      </Field>
      <Field htmlFor="nopay-agencia" label="Agencia emisora" error={errors.agencia} icon={<Shield className="h-4 w-4" />}>
        <SelectInput id="nopay-agencia" value={formData.agencia} onChange={(value: string) => setFormData((prev: any) => ({ ...prev, agencia: value }))} error={errors.agencia}>
          <option value="">Seleccione la agencia</option>
          <option value="ANT">ANT (Agencia Nacional de Tránsito)</option>
          <option value="Agencia Municipal">Municipal (EMOV, AMT, ATM, etc)</option>
        </SelectInput>
      </Field>
    </div>
  </SectionCard>
));
Step2.displayName = "Step2";

const Step3 = memo(({ errors }: any) => (
  <SectionCard title="Preparemos tus documentos" description="Completa la documentación requerida para tu solicitud antes de continuar." icon={<FileText className="h-7 w-7" />}>
    <div className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
      <CargaDocumentosServicio />
    </div>
    {errors.archivos && <p className="mt-4 flex items-center gap-2 text-sm text-red-600"><AlertCircle className="h-4 w-4" />{errors.archivos}</p>}
  </SectionCard>
));
Step3.displayName = "Step3";

// ======================== COMPONENTE PRINCIPAL ========================
const ImpugnacionWizard = () => {
  const router = useRouter();
  const logout = useLogout();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const notificationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const multasPanelRef = useRef<HTMLDivElement>(null);
  const securityTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [showTermsModal, setShowTermsModal] = useState(false);
  const [pendingStep, setPendingStep] = useState<number | null>(null);
  const [step, setStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [ocrProgress, setOcrProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [htmlIA, setHtmlIA] = useState("");
  const [respuestaIA, setRespuestaIA] = useState("");
  const [cargandoIA, setCargandoIA] = useState(false);
  const [errorIA, setErrorIA] = useState("");
  const [loading, setLoading] = useState(true);
  const [nombreParam, setNombreParam] = useState("");
  const [cedula, setCedula] = useState("");
  const [secuencialUser, setSecuencialUser] = useState("");
  const [vehiculosUsuario, setVehiculosUsuario] = useState<{ secuencial: number; descripcion: string }[]>([]);
  const [multasVehiculo, setMultasVehiculo] = useState<MultaDetectada[]>([]);
  const [multaSeleccionada, setMultaSeleccionada] = useState<MultaDetectada | null>(null);
  const [cargandoMultas, setCargandoMultas] = useState(false);
  const [showDocsModal, setShowDocsModal] = useState(false);
  const [securityStage, setSecurityStage] = useState(-1);
  const [formData, setFormData] = useState({
    direccion: "",
    provincia: "",
    ciudad: "",
    tipoMulta: "",
    agencia: "",
    fechaCitacion: "",
    numeroCitacion: "",
    vehiculo: "",
    archivos: [] as FileWithPreview[],
    comprobantePago: null as File | null,
    aceptaTerminos: false,
    aceptaTerminosUso: false,
    ocrResults: [] as OCRResult[],
  });

  const securityMessages = [
    { icon: Lock, text: "Preparando modo seguro", color: "cyan" },
    { icon: Fingerprint, text: "Cifrando datos personales", color: "indigo" },
    { icon: ShieldCheck, text: "Verificando integridad", color: "emerald" },
    { icon: Network, text: "Estableciendo canal seguro", color: "blue" },
    { icon: Check, text: "Redirigiendo a pago seguro", color: "green" },
  ];

  const progressPercent = useMemo(() => Math.round((step / 7) * 100), [step]);
  const hayMultas = useMemo(() => multasVehiculo.length > 0, [multasVehiculo]);
  const vehiculoDescripcion = useMemo(() => {
    const vehiculoObj = vehiculosUsuario.find((v) => v.secuencial.toString() === formData.vehiculo);
    return vehiculoObj ? vehiculoObj.descripcion : "No seleccionado";
  }, [vehiculosUsuario, formData.vehiculo]);

  const showTemporaryNotification = useCallback((message: string, duration = 5000) => {
    if (notificationTimeoutRef.current) clearTimeout(notificationTimeoutRef.current);
    setNotificationMessage(message);
    setShowNotification(true);
    notificationTimeoutRef.current = setTimeout(() => setShowNotification(false), duration);
  }, []);

  const validateTokenAndAuth = useCallback(async () => {
    const token = getWizardToken();
    if (!token) {
      setLoading(false);
      router.replace("/login");
      return;
    }
    try {
      const isValid = await isJWTValid(token);
      if (!isValid) {
        showTemporaryNotification("Tu sesión ha expirado. Serás redirigido al inicio de sesión.");
        setTimeout(() => { logout(); router.replace("/login"); }, 1800);
      }
      setLoading(false);
    } catch {
      logout();
      router.replace("/login");
    }
  }, [router, logout, showTemporaryNotification]);

  useEffect(() => {
    validateTokenAndAuth();
    intervalRef.current = setInterval(validateTokenAndAuth, 2 * 60 * 1000);
    const onVisibility = () => { if (document.visibilityState === "visible") validateTokenAndAuth(); };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [validateTokenAndAuth]);

  useEffect(() => {
    const validarJWT = async () => {
      const esValido = await SessionJWTManager.isValid();
      if (!esValido) {
        showTemporaryNotification("Tu sesión ha expirado o es inválida. Serás redirigido.");
        setTimeout(() => { window.location.href = "/"; }, 1800);
        return;
      }
      setLoading(false);
    };
    validarJWT();
  }, [showTemporaryNotification]);

  useEffect(() => {
    const wizardData = SessionWizardData.obtener();
    if (wizardData) {
      setCedula(wizardData.cedula || "");
      setSecuencialUser(wizardData.secuencial?.toString() || "");
      setNombreParam(`${wizardData.nombres || ""} ${wizardData.apellidos || ""}`.trim());
    }
  }, []);

  useEffect(() => {
    return () => {
      formData.archivos.forEach((file) => { if (file.preview) URL.revokeObjectURL(file.preview); });
    };
  }, [formData.archivos]);

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [step]);

  const fetchVehiculos = useCallback(async () => {
    if (!secuencialUser) return;
    try {
      const token = getWizardToken();
      if (!token) return;
      const res = await fetch(`${API_BASE_URL}/vehiculos/${secuencialUser}`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      setVehiculosUsuario(data || []);
    } catch { setVehiculosUsuario([]); }
  }, [secuencialUser]);

  useEffect(() => { fetchVehiculos(); }, [fetchVehiculos]);

  const fetchMultasVehiculo = useCallback(async () => {
    if (!formData.vehiculo) { setMultasVehiculo([]); setMultaSeleccionada(null); return; }
    setCargandoMultas(true);
    try {
      const token = getWizardToken();
      const res = await fetch(`${API_BASE_URL}/vehiculos/${formData.vehiculo}/multas`, { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error("Error al obtener multas");
      const data = await res.json();
      setMultasVehiculo(data || []);
    } catch { setMultasVehiculo([]); } finally { setCargandoMultas(false); }
  }, [formData.vehiculo]);

  useEffect(() => { fetchMultasVehiculo(); }, [fetchMultasVehiculo]);

  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const MAX_SIZE = 5 * 1024 * 1024;
    const rawFiles = Array.from(e.target.files);
    const validFiles: File[] = [];
    const localErrors: string[] = [];
    for (let file of rawFiles) {
      const isImage = file.type.startsWith("image/");
      const isPdf = file.type === "application/pdf";
      if (!isImage && !isPdf) { localErrors.push(`${file.name}: solo imágenes o PDF.`); continue; }
      if (file.size > MAX_SIZE) {
        if (isImage) {
          try { file = await compressImage(file, MAX_SIZE); } catch (err: any) { localErrors.push(`${file.name}: ${err.message}`); continue; }
        } else { localErrors.push(`${file.name}: supera 5 MB y no es imagen.`); continue; }
      }
      validFiles.push(file);
    }
    if (localErrors.length > 0) showTemporaryNotification(localErrors.join(" "));
    if (validFiles.length === 0) return;
    setIsProcessing(true);
    try {
      const processedFiles: FileWithPreview[] = [];
      const ocrResults: OCRResult[] = [];
      for (const file of validFiles) {
        const fileWithPreview = file as FileWithPreview;
        fileWithPreview.preview = URL.createObjectURL(file);
        processedFiles.push(fileWithPreview);
        if (file.type.startsWith("image/")) {
          const result = await processImageWithOCR(file, (p) => setOcrProgress(p));
          ocrResults.push(result);
        } else { ocrResults.push({ text: "", confidence: 0, extractedData: {} }); }
      }
      setFormData((prev) => {
        const newFiles = [...prev.archivos, ...processedFiles];
        const newOcrs = [...prev.ocrResults, ...ocrResults];
        const last = newOcrs[newOcrs.length - 1]?.extractedData || {};
        return { ...prev, archivos: newFiles, ocrResults: newOcrs, numeroCitacion: last.citationNumber || prev.numeroCitacion, fechaCitacion: last.date || prev.fechaCitacion, agencia: last.agency || prev.agencia };
      });
    } catch (error) { console.error(error); showTemporaryNotification("Error procesando archivos."); } finally { setIsProcessing(false); if (e.target) e.target.value = ""; }
  }, [showTemporaryNotification]);

  const removeFile = useCallback((index: number) => {
    setFormData((prev) => {
      const newFiles = [...prev.archivos];
      const newOcrResults = [...prev.ocrResults];
      if (newFiles[index]?.preview) URL.revokeObjectURL(newFiles[index].preview!);
      newFiles.splice(index, 1);
      newOcrResults.splice(index, 1);
      return { ...prev, archivos: newFiles, ocrResults: newOcrResults };
    });
  }, []);

  const scrollToMultas = useCallback(() => {
    if (multasPanelRef.current) multasPanelRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const validateStep = useCallback((stepNumber: number): boolean => {
    const newErrors: Record<string, string> = {};
    switch (stepNumber) {
      case 1:
        if (!formData.provincia) newErrors.provincia = "La provincia es requerida.";
        if (!formData.ciudad) newErrors.ciudad = "La ciudad es requerida.";
        break;
      case 2:
        if (!formData.tipoMulta) newErrors.tipoMulta = "Seleccione el tipo de multa.";
        if (!formData.agencia) newErrors.agencia = "Seleccione la agencia.";
        break;
      case 3:
        if (!(window as any).todosDocumentosCompletos) newErrors.archivos = "Debes subir todos los documentos requeridos.";
        break;
      case 4:
        if (!formData.vehiculo) newErrors.vehiculo = "Seleccione un vehículo.";
        if (!formData.numeroCitacion?.trim()) newErrors.numeroCitacion = "Ingrese o seleccione el número de citación.";
        if (!formData.fechaCitacion?.trim()) {
          newErrors.fechaCitacion = "Ingrese o seleccione la fecha de citación.";
        } else {
          const fechaRegex = /^\d{4}-\d{2}-\d{2}$/;
          if (!fechaRegex.test(formData.fechaCitacion)) newErrors.fechaCitacion = "Formato de fecha inválido. Use AAAA-MM-DD.";
          else if (isNaN(new Date(formData.fechaCitacion).getTime())) newErrors.fechaCitacion = "Fecha no válida.";
        }
        if (multasVehiculo.length === 0 && formData.archivos.length === 0) newErrors.archivos = "Debes cargar al menos una imagen de la citación porque no hay multas registradas para este vehículo.";
        break;
      case 5:
        if (!formData.aceptaTerminos) newErrors.aceptaTerminos = "Debes confirmar la veracidad de la información.";
        if (!formData.aceptaTerminosUso) newErrors.aceptaTerminosUso = "Debes aceptar los términos y condiciones de uso.";
        break;
      default: break;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, multasVehiculo]);

  const validateAllData = useCallback((): { isValid: boolean; errors: Record<string, string>; firstErrorStep: number | null } => {
    const allErrors: Record<string, string> = {};
    let firstErrorStep: number | null = null;
    if (!formData.provincia) allErrors.provincia = "La provincia es requerida.";
    if (!formData.ciudad) allErrors.ciudad = "La ciudad es requerida.";
    if (Object.keys(allErrors).some(k => ["provincia", "ciudad"].includes(k)) && firstErrorStep === null) firstErrorStep = 1;
    if (!formData.tipoMulta) allErrors.tipoMulta = "Seleccione el tipo de multa.";
    if (!formData.agencia) allErrors.agencia = "Seleccione la agencia.";
    if (Object.keys(allErrors).some(k => ["tipoMulta", "agencia"].includes(k)) && firstErrorStep === null) firstErrorStep = 2;
    if (!(window as any).todosDocumentosCompletos) { allErrors.archivos = "Debes subir todos los documentos requeridos."; if (firstErrorStep === null) firstErrorStep = 3; }
    if (!formData.vehiculo) allErrors.vehiculo = "Seleccione un vehículo.";
    if (!formData.numeroCitacion?.trim()) allErrors.numeroCitacion = "Ingrese o seleccione el número de citación.";
    if (!formData.fechaCitacion?.trim()) allErrors.fechaCitacion = "Ingrese o seleccione la fecha de citación.";
    else {
      const fechaRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!fechaRegex.test(formData.fechaCitacion)) allErrors.fechaCitacion = "Formato de fecha inválido. Use AAAA-MM-DD.";
      else if (isNaN(new Date(formData.fechaCitacion).getTime())) allErrors.fechaCitacion = "Fecha no válida.";
    }
    if (multasVehiculo.length === 0 && formData.archivos.length === 0) { allErrors.archivos = "Debes cargar al menos una imagen de la citación porque no hay multas registradas para este vehículo."; if (firstErrorStep === null) firstErrorStep = 4; }
    if (Object.keys(allErrors).some(k => ["vehiculo", "numeroCitacion", "fechaCitacion", "archivos"].includes(k)) && firstErrorStep === null) firstErrorStep = 4;
    if (!formData.aceptaTerminos) allErrors.aceptaTerminos = "Debes confirmar la veracidad de la información.";
    if (!formData.aceptaTerminosUso) allErrors.aceptaTerminosUso = "Debes aceptar los términos y condiciones de uso.";
    if (Object.keys(allErrors).some(k => ["aceptaTerminos", "aceptaTerminosUso"].includes(k)) && firstErrorStep === null) firstErrorStep = 5;
    const enteValue = multaSeleccionada?.ente || formData.agencia;
    if (!enteValue) { allErrors.agencia = "No se pudo determinar la entidad emisora. Seleccione una agencia o una multa existente."; if (firstErrorStep === null) firstErrorStep = 2; }
    return { isValid: Object.keys(allErrors).length === 0, errors: allErrors, firstErrorStep };
  }, [formData, multasVehiculo, multaSeleccionada]);

  const markStepAsCompleted = useCallback((stepNumber: number) => {
    setCompletedSteps((prev) => prev.includes(stepNumber) ? prev : [...prev, stepNumber]);
  }, []);

  const nextStep = useCallback(() => {
    if (!validateStep(step)) return;
    markStepAsCompleted(step);
    if (step === 5) { setStep(6); return; }
    if (step === 6) { setShowTermsModal(true); setPendingStep(7); return; }
    if (step < 7) setStep(step + 1);
  }, [step, validateStep, markStepAsCompleted]);

  const prevStep = useCallback(() => { if (step > 1) setStep(step - 1); }, [step]);

  const handleFinalSubmit = useCallback(async () => {
    const { isValid, errors: globalErrors, firstErrorStep } = validateAllData();
    if (!isValid) {
      showTemporaryNotification("Faltan datos requeridos. Por favor completa los campos marcados en rojo.");
      setErrors(globalErrors);
      if (firstErrorStep !== null) { setStep(firstErrorStep); setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100); }
      return;
    }
    try {
      const token = getWizardToken();
      if (!token) { showTemporaryNotification("No se encontró el token de sesión. Por favor inicia sesión nuevamente."); setTimeout(() => { window.location.href = "/"; }, 2500); return; }
      generarPromptIAOptimista({
        nombre: nombreParam || "", cedula: cedula || "", direccion: "", provincia: formData.provincia, ciudad: formData.ciudad, tipoMulta: formData.tipoMulta, agencia: formData.agencia, fechaCitacion: formData.fechaCitacion, numeroCitacion: formData.numeroCitacion, vehiculoDescripcion, archivos: formData.archivos, ocrResults: formData.ocrResults,
      });
      const formDataToSend = new FormData();
      formDataToSend.append("secuencial_usuario", secuencialUser);
      formDataToSend.append("secuencial_vehiculo", formData.vehiculo);
      const fechaNorm = normalizeFecha(formData.fechaCitacion);
      if (!fechaNorm) { setErrors((prev) => ({ ...prev, fechaCitacion: "Formato inválido. Use AAAA-MM-DD o DD/MM/AAAA." })); setStep(4); return; }
      formDataToSend.append("fecha_citacion", fechaNorm);
      formDataToSend.append("numero_citacion", formData.numeroCitacion);
      formDataToSend.append("observacion", "Impugnación tránsito");
      formDataToSend.append("secuencia_estado", "1");
      const detalleJson = [{ secuencia_origen: 1, secuencia_agencia: formData.agencia === "ANT" ? 2 : 1, tipo_documento: "foto_citacion", ente: multaSeleccionada?.ente || formData.agencia || "", secuencia_estado: 1 }];
      formDataToSend.append("detalleJson", JSON.stringify(detalleJson));
      formData.archivos.forEach((file) => { const blob = new Blob([file], { type: file.type }); formDataToSend.append("file", new File([blob], file.name, { type: file.type })); });
      const res = await fetch(`${API_BASE_URL}/regmultas`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: formDataToSend });
      let responseData = null;
      try { responseData = await res.json(); } catch { responseData = null; }
      if (res.status === 401 || res.status === 403) { showTemporaryNotification("El tiempo de espera seguro ha expirado. Te redirigiremos a la pantalla de inicio."); setTimeout(() => { window.location.href = "/"; }, 2500); return; }
      if (!res.ok) { const customError = (responseData && (responseData.error || responseData.mensaje)) || "No se pudo enviar la impugnación."; showTemporaryNotification(customError); return; }
      const descripcionVehiculo = vehiculosUsuario.find((v) => v.secuencial.toString() === formData.vehiculo)?.descripcion || "";
      SessionPaymentManager.guardar({ citacion: formData.numeroCitacion, item: descripcionVehiculo, cedula: cedula, servicio: responseData.cabeceraId?.toString() || "", valor: responseData.costo?.toString() || valorImpugnacionGl });
      router.push("/resumenPago");
    } catch (error: any) { showTemporaryNotification(error?.message || "No se pudo conectar al servidor."); }
  }, [validateAllData, showTemporaryNotification, nombreParam, cedula, formData, vehiculoDescripcion, secuencialUser, vehiculosUsuario, multaSeleccionada, router]);

  useEffect(() => {
    if (step === 5) {
      const prompt = generarPromptIAOptimista({
        nombre: nombreParam || "", cedula: cedula || "", direccion: formData.direccion, provincia: formData.provincia, ciudad: formData.ciudad, tipoMulta: formData.tipoMulta, agencia: formData.agencia, fechaCitacion: formData.fechaCitacion, numeroCitacion: formData.numeroCitacion, vehiculoDescripcion, archivos: formData.archivos, ocrResults: formData.ocrResults,
      });
      setCargandoIA(true); setRespuestaIA(""); setErrorIA("");
      const fetchIA = async () => {
        try {
          const token = getWizardToken();
          const res = await fetch(`${API_BASE_URL}/nopaychatServices`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ pregunta: prompt }) });
          if (!res.ok) { setErrorIA("No se pudo obtener la respuesta de la IA. Intenta más tarde."); setCargandoIA(false); return; }
          const data = await res.json();
          setRespuestaIA(data.respuesta || "No se recibió respuesta de la IA.");
        } catch { setErrorIA("Error al conectar con la IA. Intenta nuevamente."); } finally { setCargandoIA(false); }
      };
      fetchIA();
    }
  }, [step, nombreParam, cedula, formData, vehiculoDescripcion]);

   const limpiarRespuestaIA = (texto: string): string => {
  if (!texto) return "";

  let limpio = texto.trim();

  // Quita bloques tipo ```html ... ```
  limpio = limpio
    .replace(/^```html\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  // Decodifica HTML escapado: &lt;p&gt; → <p>
  const textarea = document.createElement("textarea");
  textarea.innerHTML = limpio;
  limpio = textarea.value;

  return limpio;
};

		useEffect(() => {
		  if (!respuestaIA) {
			setHtmlIA("");
			return;
		  }

		  const parseRespuestaIA = async () => {
			try {
			  const limpio = limpiarRespuestaIA(respuestaIA);

			  const pareceHTML = /<\/?[a-z][\s\S]*>/i.test(limpio);

			  if (pareceHTML) {
				setHtmlIA(limpio);
			  } else {
				const result = await marked.parse(limpio);
				setHtmlIA(result as string);
			  }
			} catch (err) {
			  console.error("Error formateando respuesta IA:", err);
			  setHtmlIA("<p>Error al formatear la respuesta de la IA.</p>");
			}
		  };

		  parseRespuestaIA();
		}, [respuestaIA]);

  useEffect(() => {
    if (step === 7 && securityStage === -1) setSecurityStage(0);
  }, [step, securityStage]);

  useEffect(() => {
    if (securityStage >= 0 && securityStage < securityMessages.length) {
      if (securityTimeoutRef.current) clearTimeout(securityTimeoutRef.current);
      if (securityStage === securityMessages.length - 1) { securityTimeoutRef.current = setTimeout(() => handleFinalSubmit(), 1200); }
      else { securityTimeoutRef.current = setTimeout(() => setSecurityStage((prev) => prev + 1), 1200); }
    }
    return () => { if (securityTimeoutRef.current) clearTimeout(securityTimeoutRef.current); };
  }, [securityStage, securityMessages.length, handleFinalSubmit]);

  if (loading) {
    return (
      <>
        <Header />
        <main className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-4 py-10">
          <div className="rounded-[28px] border border-slate-200/80 bg-white/90 px-8 py-10 text-center shadow-[0_20px_80px_-30px_rgba(15,23,42,0.35)] backdrop-blur-xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-50"><Loader2 className="h-8 w-8 animate-spin text-cyan-600" /></div>
            <h2 className="text-xl font-bold text-slate-900">Preparando tu solicitud</h2>
            <p className="mt-2 text-sm text-slate-600">Estamos cargando la información necesaria para comenzar.</p>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (step === 7) {
    const currentSecurityMessage =
      securityMessages[Math.max(0, Math.min(securityStage, securityMessages.length - 1))] || securityMessages[0];
    const CurrentSecurityIcon = currentSecurityMessage.icon;
    const currentProgress = Math.min(100, Math.max(20, ((Math.max(securityStage, 0) + 1) / securityMessages.length) * 100));

    return (
      <div className="fixed inset-0 z-[9999] overflow-y-auto bg-slate-950 text-white">
        <NoPayBackground />

        <div className="absolute inset-0 bg-slate-950/35 backdrop-blur-[2px]" />

        <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="w-full max-w-lg overflow-hidden rounded-[34px] border border-white/15 bg-white/[0.08] p-6 text-center shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-8"
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[28px] border border-white/15 bg-white/10 shadow-2xl">
              <CurrentSecurityIcon className="h-10 w-10 text-cyan-200" />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-200">Pago seguro NoPay</p>
            <h1 className="mt-3 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
              Preparando tu redirección
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-200 sm:text-base">
              Estamos preparando tu solicitud para continuar a la pantalla de pago.
            </p>

            <div className="mt-8 rounded-3xl border border-white/10 bg-black/20 p-4 text-left">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-100">
                  <Loader2 className="h-5 w-5 animate-spin" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-white">{securityStage === securityMessages.length - 1 ? "Preparando el envío de tu solicitud" : "Preparando la transición al pago"}</p>
                  <p className="mt-1 text-xs text-slate-300">No cierres esta ventana durante el proceso.</p>
                </div>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-emerald-300"
                  initial={{ width: 0 }}
                  animate={{ width: `${currentProgress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {showNotification && (
            <Notification message={notificationMessage} onClose={() => setShowNotification(false)} />
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main className="relative z-10 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-4 sm:space-y-5">
          <Stepper step={step} completedSteps={completedSteps} />
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-5">
            <div className="min-w-0 space-y-3">
              {step > 1 && (
                <div aria-label="Secciones anteriores" className="space-y-2">
                  {step > 2 && completedSteps.includes(1) && completedSteps.includes(2) ? (
                    <CompletedSection title="Información de tu multa" detail={`${formData.provincia} · ${formData.ciudad} · ${formData.tipoMulta} · ${formData.agencia}`} />
                  ) : step === 2 && completedSteps.includes(1) ? (
                    <CompletedSection title="Ubicación de la infracción" detail={`${formData.provincia} · ${formData.ciudad}`} />
                  ) : null}
                  {step > 3 && completedSteps.includes(3) && (
                    <CompletedSection title={step > 4 && completedSteps.includes(4) ? "Documentación y citación" : "Documentos requeridos"} detail={step > 4 && completedSteps.includes(4) ? `${vehiculoDescripcion} · ${formData.numeroCitacion} · ${formData.archivos.length} archivo(s) adicional(es)` : "Etapa anterior completada. Puedes volver con Anterior."} />
                  )}
                  {step > 5 && completedSteps.includes(5) && <CompletedSection title="Revisión de información" detail="Datos y aceptaciones de la solicitud revisados." />}
                </div>
              )}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div key="step-1" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.28 }}>
                    <Step1 formData={formData} errors={errors} setFormData={setFormData} />
                  </motion.div>
                )}
                {step === 2 && (
                  <motion.div key="step-2" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.28 }}>
                    <Step2 formData={formData} errors={errors} setFormData={setFormData} />
                  </motion.div>
                )}
                {step === 3 && (
                  <motion.div key="step-3" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.28 }}>
                    <Step3 errors={errors} />
                  </motion.div>
                )}
                {step === 4 && (
                  <motion.div key="step-4" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.28 }}>
                    <SectionCard title="Selecciona tu vehículo y citación" description="Elige la multa que deseas impugnar o adjunta su citación." icon={<Car className="h-7 w-7" />}>
                      <div className="space-y-6">
                        <Field htmlFor="nopay-vehiculo" label="Vehículo (obligatorio)" error={errors.vehiculo} icon={<Car className="h-4 w-4" />}>
                          <SelectInput id="nopay-vehiculo" value={formData.vehiculo} onChange={(value: string) => setFormData((prev: any) => ({ ...prev, vehiculo: value }))} error={errors.vehiculo}>
                            <option value="">Seleccione su vehículo</option>
                            {vehiculosUsuario.map((v) => (<option key={v.secuencial} value={v.secuencial}>{v.descripcion}</option>))}
                          </SelectInput>
                        </Field>
                        {cargandoMultas && (
                          <div role="status" className="rounded-2xl border border-slate-200 bg-white p-4">
                            <div className="flex items-center gap-2 text-sm font-medium text-cyan-700"><Loader2 className="h-5 w-5 animate-spin" /> Consultando multas del vehículo...</div>
                            <div aria-hidden="true" className="mt-4 grid gap-2 motion-safe:animate-pulse"><div className="h-12 rounded-xl bg-slate-100" /><div className="h-12 rounded-xl bg-slate-100" /></div>
                          </div>
                        )}
                        {multasVehiculo.length > 0 && !cargandoMultas && (
                          <div ref={multasPanelRef} className="scroll-mt-24 rounded-[24px] border border-slate-200 bg-white p-3 sm:p-4">
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                              <h3 className="text-base font-bold text-slate-900">Multas disponibles</h3>
                              <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">{multasVehiculo.length} {multasVehiculo.length === 1 ? "citación" : "citaciones"}</span>
                            </div>
                            <p className="mb-3 text-sm text-slate-600">Selecciona una para precargar su número y fecha.</p>
                            <div className="grid gap-2">
                              {multasVehiculo.map((multa) => (
                                <button key={multa.secuencial} type="button" aria-pressed={multaSeleccionada?.secuencial === multa.secuencial} onClick={() => { setMultaSeleccionada(multa); setFormData((prev: any) => ({ ...prev, numeroCitacion: multa.secuencia_1 || multa.id_factura, fechaCitacion: multa.fecha_emision.split(" ")[0] })); }}
                                  className={cn("min-w-0 rounded-2xl border p-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-600 sm:p-4", multaSeleccionada?.secuencial === multa.secuencial ? "border-cyan-300 bg-cyan-50 ring-1 ring-cyan-200" : "border-slate-200 bg-white hover:bg-slate-50")}>
                                  <div className="flex items-start gap-3">
                                    <span aria-hidden="true" className={cn("mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border", multaSeleccionada?.secuencial === multa.secuencial ? "border-cyan-600 bg-cyan-600 text-white" : "border-slate-300 bg-white")}>
                                      {multaSeleccionada?.secuencial === multa.secuencial && <Check className="h-3 w-3" />}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <p className="break-words text-sm font-bold text-slate-900">Citación {multa.secuencia_1 || multa.id_factura}</p>
                                      <p className="mt-1 break-words text-xs leading-5 text-slate-600">{multa.ente} · {multa.fecha_emision}</p>
                                    </div>
                                    <span className="shrink-0 text-base font-bold tabular-nums text-slate-900 sm:text-lg">${multa.total.toFixed(2)}</span>
                                  </div>
                                  <p className="mt-2 break-words pl-8 text-sm leading-5 text-slate-600">{multa.rubro}</p>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        {formData.vehiculo && !cargandoMultas && !hayMultas && (
                          <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600"><AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700" /><div><p className="font-semibold text-slate-900">No hay citaciones disponibles para seleccionar</p><p className="mt-1">Puedes continuar adjuntando la citación que deseas impugnar.</p></div></div>
                        )}
                        <div className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
                          <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1"><h3 className="text-base font-bold text-slate-900">Adjunta tu citación</h3><p className="mt-1 text-sm text-slate-600">{hayMultas ? "Opcional si existen multas registradas." : "Requerido cuando no hay multas registradas."}</p></div>
                            {hayMultas && (<button type="button" onClick={scrollToMultas} className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-amber-200 bg-white px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-50"><ChevronLeft className="h-4 w-4" />Omitir y seleccionar la detectada</button>)}
                          </div>
                          {isProcessing && (<div role="status" className="mb-4 rounded-2xl border border-cyan-200 bg-cyan-50 p-3"><div className="flex items-center gap-3"><Loader2 className="h-5 w-5 shrink-0 animate-spin text-cyan-600" /><div role="progressbar" aria-label="Lectura OCR" aria-valuenow={ocrProgress} aria-valuemin={0} aria-valuemax={100} className="h-2 flex-1 overflow-hidden rounded-full bg-cyan-100"><div className="h-full rounded-full bg-cyan-600 transition-all" style={{ width: `${ocrProgress}%` }} /></div><span className="text-sm font-semibold text-cyan-700">{ocrProgress}%</span></div><p className="mt-2 text-sm text-cyan-700">Estamos leyendo los datos de tu imagen...</p></div>)}
                          <label className="group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-white px-4 py-6 text-center transition hover:border-cyan-300 hover:bg-cyan-50/40 focus-within:ring-4 focus-within:ring-cyan-100">
                            <UploadCloud className="h-8 w-8 text-cyan-600" />
                            <span className="text-sm font-bold text-cyan-700">Seleccionar archivos</span>
                            <span className="text-xs leading-5 text-slate-600">Imágenes o PDF · Hasta 5 MB por archivo (las imágenes grandes pueden comprimirse).</span>
                            <input ref={fileInputRef} type="file" className="sr-only" multiple accept="image/*,application/pdf" onChange={handleFileChange} />
                          </label>
                          {errors.archivos && <p role="alert" className="mt-3 flex items-start gap-2 text-sm text-red-600"><AlertCircle className="h-4 w-4 shrink-0" />{errors.archivos}</p>}
                        </div>
                        {formData.archivos.length > 0 ? (
                          <div className="space-y-3">
                            {formData.archivos.map((file, index) => (
                              <div key={index} className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
                                <div className="flex items-center gap-3">
                                  {file.type.startsWith("image/") && file.preview ? (<img src={file.preview} alt="Previsualización" className="h-14 w-14 shrink-0 rounded-xl border border-slate-200 object-cover" />) : (<div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50"><FileText className="h-6 w-6 text-slate-400" /></div>)}
                                  <div className="min-w-0 flex-1"><p className="break-all text-sm font-semibold text-slate-900">{file.name}</p><p className="mt-1 text-xs text-slate-500">{file.type === "application/pdf" ? "Documento PDF" : "Archivo de imagen"}</p></div>
                                  <button type="button" aria-label={`Eliminar ${file.name}`} onClick={() => removeFile(index)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:bg-red-50 hover:text-red-600"><X className="h-4 w-4" /></button>
                                </div>
                                {formData.ocrResults[index] && (
                                  <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
                                    <div className={formData.ocrResults[index].confidence >= 70 ? "flex items-center gap-2 text-sm font-medium text-emerald-700" : "flex items-start gap-2 text-sm text-amber-700"}>
                                      {formData.ocrResults[index].confidence >= 70 ? <><Check className="h-4 w-4 shrink-0" /> Lectura automática completada. Verifica los datos.</> : <><AlertCircle className="h-4 w-4 shrink-0" /> Algunos datos pueden requerir revisión manual.</>}
                                    </div>
                                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                                      <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3">
                                        <p className="text-xs text-slate-500">Número detectado</p>
                                        <p className="mt-1 break-all text-sm font-semibold text-slate-900">{formData.ocrResults[index].extractedData.citationNumber || "No detectado"}</p>
                                        <button type="button" onClick={() => { const detected = formData.ocrResults[index].extractedData.citationNumber; if (detected) setFormData((prev: any) => ({ ...prev, numeroCitacion: detected })); }} className="mt-2 min-h-[44px] rounded-xl bg-cyan-600 px-3 py-2 text-sm font-semibold text-white hover:bg-cyan-700">Usar número</button>
                                      </div>
                                      <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3">
                                        <p className="text-xs text-slate-500">Fecha detectada</p>
                                        <p className="mt-1 break-all text-sm font-semibold text-slate-900">{formData.ocrResults[index].extractedData.date || "No detectada"}</p>
                                        <button type="button" onClick={() => { const detected = formData.ocrResults[index].extractedData.date; if (detected) setFormData((prev: any) => ({ ...prev, fechaCitacion: detected })); }} className="mt-2 min-h-[44px] rounded-xl bg-cyan-600 px-3 py-2 text-sm font-semibold text-white hover:bg-cyan-700">Usar fecha</button>
                                      </div>
                                    </div>
                                    <p className="mt-3 text-xs text-slate-600">Confianza del reconocimiento: {formData.ocrResults[index].confidence}%</p>
                                    <details className="mt-3 rounded-xl border border-slate-200 bg-white p-3"><summary className="cursor-pointer text-sm font-semibold text-cyan-700">Ver texto reconocido completo</summary><div className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-3 font-mono text-xs text-slate-700">{formData.ocrResults[index].text}</div></details>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : multaSeleccionada && (
                          <div className="rounded-2xl border border-slate-200 bg-white p-4">
                            <h4 className="text-base font-bold text-slate-900">Detalles de la multa seleccionada</h4>
                            <div className="grid gap-x-4 sm:grid-cols-2"><SummaryItem label="N° Infracción" value={multaSeleccionada.secuencia_1 || multaSeleccionada.id_factura} icon={<Hash className="h-4 w-4" />} /><SummaryItem label="Ente" value={multaSeleccionada.ente} icon={<Shield className="h-4 w-4" />} /><SummaryItem label="Fecha emisión" value={multaSeleccionada.fecha_emision} icon={<Calendar className="h-4 w-4" />} /><SummaryItem label="Total" value={`$${multaSeleccionada.total.toFixed(2)}`} icon={<FileText className="h-4 w-4" />} /></div>
                            <SummaryItem label="Rubro" value={multaSeleccionada.rubro} icon={<ClipboardList className="h-4 w-4" />} />
                          </div>
                        )}
                        <div className="rounded-[24px] border border-cyan-200 bg-white p-4 sm:p-5">
                          <h3 className="text-base font-bold text-slate-900">Confirma los datos de tu citación</h3>
                          <p className="mt-1 text-sm text-slate-600">Revisa o escribe manualmente el número y la fecha. Ambos son obligatorios.</p>
                          <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            <div className="min-w-0">
                              <label htmlFor="nopay-numero-citacion" className="mb-2 block text-sm font-semibold text-slate-700">Número de citación</label>
                              <input id="nopay-numero-citacion" value={formData.numeroCitacion} onChange={(e) => setFormData((prev: any) => ({ ...prev, numeroCitacion: e.target.value }))} aria-invalid={Boolean(errors.numeroCitacion)} placeholder="Número de la citación" className={cn("w-full rounded-2xl border bg-white px-4 py-3.5 text-sm text-slate-900 outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100", errors.numeroCitacion ? "border-red-300" : "border-slate-200")} />
                              {errors.numeroCitacion && <p role="alert" className="mt-2 text-sm text-red-600">{errors.numeroCitacion}</p>}
                            </div>
                            <div className="min-w-0">
                              <label htmlFor="nopay-fecha-citacion" className="mb-2 block text-sm font-semibold text-slate-700">Fecha de citación</label>
                              <input id="nopay-fecha-citacion" type="date" value={formData.fechaCitacion} onChange={(e) => setFormData((prev: any) => ({ ...prev, fechaCitacion: e.target.value }))} aria-invalid={Boolean(errors.fechaCitacion)} className={cn("block w-full min-w-0 rounded-2xl border bg-white px-3 py-3.5 text-sm text-slate-900 outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100", errors.fechaCitacion ? "border-red-300" : "border-slate-200")} />
                              {formData.fechaCitacion && !/^\d{4}-\d{2}-\d{2}$/.test(formData.fechaCitacion) && <p className="mt-2 text-xs text-amber-700">Fecha leída: {formData.fechaCitacion}. Selecciona la fecha correspondiente en el calendario.</p>}
                              {errors.fechaCitacion && <p role="alert" className="mt-2 text-sm text-red-600">{errors.fechaCitacion}</p>}
                            </div>
                          </div>
                        </div>
                      </div>
                    </SectionCard>
                  </motion.div>
                )}
                {step === 5 && (
                  <motion.div key="step-5" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.28 }}>
                    <SectionCard title="Revisa tu solicitud" description="Confirma que los datos y documentos corresponden a tu caso." icon={<ClipboardList className="h-7 w-7" />}>
                      <div className="space-y-6"><div className="grid grid-cols-1 gap-4"><div className="min-w-0"><div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"><h3 className="text-lg font-bold text-slate-900">Datos del usuario</h3><div className="mt-3 grid gap-x-4 sm:grid-cols-2"><SummaryItem label="Nombre" value={nombreParam} icon={<User className="h-4 w-4" />} /><SummaryItem label="Cédula" value={cedula} icon={<Hash className="h-4 w-4" />} /><SummaryItem label="Dirección" value={formData.direccion} icon={<MapPin className="h-4 w-4" />} /><SummaryItem label="Ciudad" value={formData.ciudad} icon={<Building className="h-4 w-4" />} /><SummaryItem label="Provincia" value={formData.provincia} icon={<Globe className="h-4 w-4" />} /></div></div></div><div className="min-w-0"><div className="rounded-2xl border border-slate-200 bg-white p-4"><h3 className="text-lg font-bold text-slate-900">Resumen del caso</h3><div className="mt-3 grid grid-cols-1 gap-x-4 sm:grid-cols-2"><SummaryItem label="Tipo de multa" value={formData.tipoMulta} icon={<AlertTriangle className="h-4 w-4" />} /><SummaryItem label="Agencia" value={formData.agencia} icon={<Shield className="h-4 w-4" />} /><SummaryItem label="Fecha de citación" value={formData.fechaCitacion} icon={<Calendar className="h-4 w-4" />} /><SummaryItem label="Número de citación" value={formData.numeroCitacion} icon={<Hash className="h-4 w-4" />} /><SummaryItem label="Vehículo" value={vehiculoDescripcion} icon={<Car className="h-4 w-4" />} /><SummaryItem label="Archivos adjuntos" value={`${formData.archivos.length} archivo(s)`} icon={<Paperclip className="h-4 w-4" />} /></div><div className="mt-6 rounded-[20px] border border-slate-200 bg-slate-50/70 p-4"><p className="text-sm font-semibold text-slate-800">Archivos cargados</p>{formData.archivos.length > 0 ? (<div className="mt-3 grid gap-3 sm:grid-cols-2">{formData.archivos.map((file, index) => (<div key={index} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3"><FileText className="h-4 w-4 text-cyan-600" /><span className="min-w-0 break-all text-sm font-medium text-slate-700">{file.name}</span></div>))}</div>) : (<p className="mt-2 text-sm text-slate-500">No se adjuntaron archivos adicionales.</p>)}</div></div></div></div><div className="rounded-2xl border border-slate-200 bg-white p-4"><div className="space-y-5"><label className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50"><input type="checkbox" checked={formData.aceptaTerminos} onChange={(e) => setFormData((prev: any) => ({ ...prev, aceptaTerminos: e.target.checked }))} className="mt-1 h-5 w-5 shrink-0 rounded accent-cyan-600" /><div><p className="text-sm font-semibold text-slate-900">Confirmo que la información proporcionada es verídica</p><p className="mt-1 text-sm text-slate-600">Declaro que los datos y documentos cargados corresponden al caso real.</p>{errors.aceptaTerminos && <p className="mt-2 flex items-center gap-2 text-sm text-red-600"><AlertCircle className="h-4 w-4" />{errors.aceptaTerminos}</p>}</div></label><label className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50"><input type="checkbox" checked={formData.aceptaTerminosUso} onChange={(e) => setFormData((prev: any) => ({ ...prev, aceptaTerminosUso: e.target.checked }))} className="mt-1 h-5 w-5 shrink-0 rounded accent-cyan-600" /><div><p className="text-sm font-semibold text-slate-900">He leído y acepto los términos y condiciones de NoPay Legal</p><p className="mt-1 text-sm text-slate-600">Autorizo el tratamiento de datos y comprendo el alcance del servicio.</p>{errors.aceptaTerminosUso && <p className="mt-2 flex items-center gap-2 text-sm text-red-600"><AlertCircle className="h-4 w-4" />{errors.aceptaTerminosUso}</p>}</div></label></div></div></div>
                    </SectionCard>
                  </motion.div>
                )}
                {step === 6 && (
                  <motion.div key="step-6" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.28 }}>
                    {(cargandoIA || !respuestaIA) && !errorIA ? (
                      <SectionCard title="Estamos analizando tu caso" description="La inteligencia jurídica de NoPay está procesando la información de tu solicitud." icon={<ShieldCheck className="h-7 w-7" />}>
                        <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[24px] border border-cyan-100 bg-gradient-to-br from-cyan-50 via-white to-blue-50 p-5 text-center sm:p-8">
                          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-[28px] bg-white shadow-lg"><Loader2 className="h-10 w-10 animate-spin text-cyan-600" /></div>
                          <h3 className="text-2xl font-bold text-slate-900">Preparando tu diagnóstico</h3>
                          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">El resultado aparecerá aquí cuando esté disponible. El tiempo de procesamiento puede variar.</p>
                          <div className="mt-6 w-full max-w-md overflow-hidden rounded-full bg-slate-200"><motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }} className="h-2 rounded-full bg-cyan-600" /></div>
                        </div>
                      </SectionCard>
                    ) : (
                      <SectionCard title="Tu diagnóstico jurídico" description="Consulta el análisis generado a partir de los datos de tu solicitud." icon={<ShieldCheck className="h-7 w-7" />}>
                        {errorIA && <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{errorIA}</div>}
                        {htmlIA && !cargandoIA && (
                          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                            <div className="mb-6 border-b border-slate-200 pb-5 text-center"><h3 className="text-2xl font-bold text-slate-900">Diagnóstico Jurídico de tu Multa de Tránsito</h3><p className="mt-2 text-sm font-medium text-cyan-700">IA Legal · NoPay</p><p className="mt-1 text-xs text-slate-500">{new Date().toLocaleDateString()}</p></div>
                            <div id="documento-ia-juridica" className="min-w-0 max-w-none overflow-x-auto break-words text-[15px] leading-7 text-slate-700 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_h1]:my-5 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-slate-900 [&_h2]:mb-3 [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:font-semibold [&_h3]:text-slate-900 [&_p]:mb-4 [&_strong]:font-bold [&_strong]:text-slate-900 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_a]:font-semibold [&_a]:text-cyan-700 [&_a]:underline [&_table]:my-4 [&_table]:w-full [&_td]:border [&_td]:border-slate-200 [&_td]:p-2 [&_th]:border [&_th]:border-slate-200 [&_th]:bg-slate-50 [&_th]:p-2 [&_pre]:overflow-x-auto [&_img]:max-w-full" dangerouslySetInnerHTML={{ __html: htmlIA }} />
                            <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-5 text-slate-600">Este análisis es orientativo y no garantiza el resultado de una impugnación.</p>
                          </div>
                        )}
                      </SectionCard>
                    )}
                  </motion.div>
                )}
                {step === 7 && (
                  <motion.div key="step-7" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.28 }}>
                    <SectionCard title="Protegiendo tu información" description="Estamos preparando un entorno seguro para finalizar el proceso. No cierres esta ventana." icon={<ShieldCheck className="h-7 w-7" />}>
                      <div className="flex min-h-[460px] flex-col items-center justify-center rounded-[24px] bg-gradient-to-br from-slate-50 via-white to-cyan-50 p-8 text-center">
                        {securityStage >= 0 && securityStage < securityMessages.length ? (
                          <>
                            <div className="relative mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-xl ring-4 ring-cyan-100">
                              {React.createElement(securityMessages[securityStage].icon, { className: cn("h-12 w-12", `text-${securityMessages[securityStage].color}-600`) })}
                              <motion.div className="absolute inset-0 rounded-full border-2 border-cyan-200" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
                            </div>
                            <motion.div key={securityStage} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="max-w-md">
                              <p className="text-2xl font-bold text-slate-900">{securityMessages[securityStage].text}</p>
                              <p className="mt-2 text-sm text-slate-600">{securityStage === securityMessages.length - 1 ? "Serás redirigido en un momento..." : "Procesando en entorno seguro"}</p>
                            </motion.div>
                            <div className="mt-10 w-full max-w-md"><div className="flex justify-between text-xs text-slate-500">{securityMessages.map((_, idx) => (<div key={idx} className={cn("h-2 w-2 rounded-full transition-all", idx <= securityStage ? "bg-cyan-600" : "bg-slate-300")} />))}</div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200"><motion.div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600" initial={{ width: 0 }} animate={{ width: `${((securityStage + 1) / securityMessages.length) * 100}%` }} transition={{ duration: 0.3 }} /></div></div>
                          </>
                        ) : (<div className="flex flex-col items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-cyan-600" /><p className="mt-4 text-lg font-semibold text-slate-900">Finalizando...</p></div>)}
                      </div>
                    </SectionCard>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <aside className="min-w-0 self-start space-y-3 lg:sticky lg:top-24">
              <section className="rounded-[24px] border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-xl sm:p-5" aria-label="Resumen de la solicitud">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700"><User className="h-5 w-5" /></div>
                  <div className="min-w-0"><p className="text-xs font-semibold text-cyan-700">Tu solicitud</p><h3 className="mt-1 break-words text-sm font-bold text-slate-900">{nombreParam || "Sin nombre"}</h3><p className="mt-1 break-words text-xs text-slate-600">Cédula: {cedula || "No disponible"}</p></div>
                </div>
                <div className="mt-4 rounded-2xl bg-slate-50 p-3">
                  <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-cyan-700" /><p className="text-xs font-semibold text-slate-600">Valor referencial del servicio</p></div>
                  <p className="mt-1 break-words text-2xl font-bold text-slate-900">{String(valorImpugnacionGl ?? "").trim() ? (String(valorImpugnacionGl).trim().startsWith("$") ? String(valorImpugnacionGl) : `$${valorImpugnacionGl}`) : "Por confirmar"}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">El valor final se confirma antes del pago.</p>
                </div>
                <dl className="mt-2 grid gap-x-4 sm:grid-cols-2 lg:grid-cols-1">
                  <SummaryLine label="Vehículo" value={vehiculoDescripcion} />
                  <SummaryLine label="Agencia" value={formData.agencia || "Pendiente"} />
                  <SummaryLine label="Citación" value={formData.numeroCitacion || "Pendiente"} />
                  <SummaryLine label="Archivos adicionales" value={`${formData.archivos.length} adjunto(s)`} />
                </dl>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Posición en el recorrido" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all" style={{ width: `${progressPercent}%` }} /></div>
              </section>
            </aside>
          </div>
          {step < 7 && (
            <div className="sticky bottom-2 z-20 sm:bottom-4">
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-[24px] border border-slate-200/80 bg-white/95 p-2 shadow-lg backdrop-blur-xl sm:p-3">
                <div>{step > 1 ? (<button onClick={prevStep} type="button" className="inline-flex min-h-[44px] items-center gap-1 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:px-5"><ChevronLeft className="h-4 w-4" />Anterior</button>) : (<div />)}</div>
                <div className="min-w-0 flex-1 sm:flex-none"><button onClick={nextStep} type="button" className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-700 px-3 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:shadow-xl sm:px-6">{step < 5 && "Continuar"}{step === 5 && "Ver análisis de mi caso"}{step === 6 && "Continuar al pago"}<ChevronRight className="h-4 w-4 shrink-0" /></button></div>
              </div>
            </div>
          )}
        </div>
      </main>
      <AnimatePresence>{showTermsModal && <TermsModal onAccept={() => { setShowTermsModal(false); if (pendingStep) { markStepAsCompleted(step); setStep(pendingStep); setPendingStep(null); } }} onCancel={() => { setShowTermsModal(false); setPendingStep(null); }} />}</AnimatePresence>
      <AnimatePresence>{showNotification && <Notification message={notificationMessage} onClose={() => setShowNotification(false)} />}</AnimatePresence>
      <AnimatePresence>{showDocsModal && (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"><motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }} transition={{ duration: 0.22 }} className="relative h-[80vh] w-full max-w-4xl overflow-hidden rounded-[28px] bg-white shadow-2xl"><button onClick={() => setShowDocsModal(false)} className="absolute right-4 top-4 z-10 rounded-xl bg-white/90 p-2 text-slate-500 shadow transition hover:text-slate-800"><X className="h-5 w-5" /></button><iframe src="/documentos" className="h-full w-full border-none" title="Documentos" /></motion.div></motion.div>)}</AnimatePresence>
      <Footer />
    </>
  );
};

export default ImpugnacionWizard;
