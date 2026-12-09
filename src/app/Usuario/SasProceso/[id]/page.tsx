"use client";

import {
  useEffect,
  useMemo,
  useState,
  type ElementType,
  type ReactNode,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { useParams, useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  Copy,
  ExternalLink,
  FileCheck2,
  FileText,
  Info,
  Loader2,
  LockKeyhole,
  Mail,
  Plus,
  RefreshCw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  UploadCloud,
  UserRound,
  UsersRound,
  WalletCards,
} from "lucide-react";

import { Header } from "app/resources/Header";
import Footer from "app/resources/Footer";
import { API_BASE_URL } from "config/apiConfig";
import { getWizardToken } from "lib/seguridad/sessionUtils";
import { SessionWizardData } from "lib/seguridad/SessionWizardData";

const SCVS_URL =
  process.env.NEXT_PUBLIC_SCVS_CONSTITUCION_URL ||
  "https://appscvs.supercias.gob.ec/constitucionElectronicaApp/login.zul";

type CompanyForm = {
  denominacion: string;
  nombre_alternativo_1: string;
  nombre_alternativo_2: string;
  nombre_comercial: string;
  provincia: string;
  canton: string;
  direccion: string;
  referencia: string;
  correo_corporativo: string;
  telefono: string;
  duracion_indefinida: boolean;
  duracion_anios: string;
  actividades_text: string;
  name_reservation_status: string;
  reserva_numero: string;
  reserva_fecha: string;
  reserva_vigencia_hasta: string;
};

type Shareholder = {
  secuencial?: number;
  tipo_persona: "NATURAL" | "JURIDICA";
  modo_carga: "DIRECTO" | "INVITAR";
  identificacion: string;
  tipo_identificacion: string;
  nombres: string;
  apellidos: string;
  razon_social: string;
  nacionalidad: string;
  pais: string;
  correo: string;
  telefono: string;
  domicilio: string;
  firma_estado: string;
  consentimiento_privacidad: boolean;
  acepta_participacion: boolean;
  estado_invitacion?: string;
  invite_url?: string | null;
  datos_adicionales: {
    representante_legal?: string;
    representante_identificacion?: string;
    control_scvs?: string;
    existencia_legal?: string;
    poder?: string;
    ownership_chain?: string;
    beneficiarios_finales?: string;
    apostilla_legalizacion?: string;
    traduccion?: string;
  };
  porcentaje?: number | null;
  valor_participacion?: number | null;
};

type Contribution = {
  secuencial?: number;
  secuencial_accionista: number;
  tipo: "DINERO" | "VEHICULO" | "INMUEBLE" | "DERECHOS" | "OTRO";
  descripcion: string;
  valor: number;
};

type Representative = {
  secuencial?: number;
  secuencial_accionista?: number | null;
  identificacion: string;
  tipo_identificacion: string;
  nombres: string;
  apellidos: string;
  nacionalidad: string;
  domicilio: string;
  correo: string;
  telefono: string;
  cargo: string;
  periodo: string;
  facultades: string;
  aceptacion_expresa: boolean;
  firma_estado: string;
  datos_adicionales?: Record<string, unknown>;
};

type DocumentRequirement = {
  code: string;
  title: string;
  shareholder_id?: number | null;
  required: boolean;
  uploaded: boolean;
  help: string;
};

type SasDocument = {
  secuencial: number;
  secuencial_accionista?: number | null;
  tipo_documento: string;
  nombre_archivo: string;
  estado_revision?: string | null;
  validado: boolean;
  tamano_bytes?: number;
  fechacrea?: string | null;
};

type Task = {
  secuencial: number;
  task_type: string;
  titulo: string;
  descripcion: string;
  responsible_type: string;
  estado: string;
  bloqueo: boolean;
};

type ProcessData = {
  ok: boolean;
  secuencial: number;
  codigo_tramite: string;
  nombre_empresa: string;
  nombre_alternativo_1?: string | null;
  nombre_alternativo_2?: string | null;
  actividad_descripcion: string;
  estado_tramite: string;
  estado_pago: string;
  estado_validacion?: string | null;
  route_code: string;
  route_code_propuesto?: string | null;
  route_change_reason?: string | null;
  service_name: string;
  requiere_revision_manual: boolean;
  listo_para_gestion: boolean;
  postpago_paso: number;
  postpago_completitud: number;
  valor_tramite: number | null;
  moneda: string;
  empresa?: {
    denominacion?: string | null;
    nombre_comercial?: string | null;
    provincia?: string | null;
    canton?: string | null;
    direccion?: string | null;
    referencia?: string | null;
    correo_corporativo?: string | null;
    telefono?: string | null;
    duracion_indefinida?: boolean;
    duracion_anios?: number | null;
    actividades?: string[];
    capital?: number | null;
    name_reservation_status?: string | null;
    reserva_numero?: string | null;
    reserva_fecha?: string | null;
    reserva_vigencia_hasta?: string | null;
    scvs_process_number?: string | null;
    submitted_at?: string | null;
  };
  accionistas: Shareholder[];
  aportes: Contribution[];
  representantes: Representative[];
  documentos: SasDocument[];
  document_checklist: DocumentRequirement[];
  tareas: Task[];
  progress: number;
  validation_ready?: boolean;
  blockers?: Array<{
    code: string;
    title: string;
    message: string;
    responsible?: string;
  }>;
};

type StepDef = {
  id: number;
  title: string;
  short: string;
  description: string;
  icon: ElementType;
};

const STEPS: StepDef[] = [
  {
    id: 1,
    title: "Datos de la compañía",
    short: "Empresa",
    description:
      "Denominación, domicilio, contacto, duración, actividades y reserva.",
    icon: Building2,
  },
  {
    id: 2,
    title: "Accionistas",
    short: "Accionistas",
    description:
      "Personas o empresas propietarias, datos, invitaciones y firma electrónica.",
    icon: UsersRound,
  },
  {
    id: 3,
    title: "Participaciones y aportes",
    short: "Capital",
    description:
      "Capital, reparto porcentual y naturaleza real de cada aporte.",
    icon: CircleDollarSign,
  },
  {
    id: 4,
    title: "Administración",
    short: "Administración",
    description:
      "Representación legal, cargo, período, facultades y aceptación.",
    icon: UserRound,
  },
  {
    id: 5,
    title: "Documentos",
    short: "Documentos",
    description:
      "Checklist dinámico según la estructura real del expediente.",
    icon: FileCheck2,
  },
  {
    id: 6,
    title: "Revisión y SCVS",
    short: "Revisión",
    description:
      "Validación integral, handoff oficial y seguimiento del trámite.",
    icon: ClipboardCheck,
  },
];

const routeNames: Record<string, string> = {
  SAS_ELECTRONICA_ESTANDAR: "SAS electrónica estándar",
  SAS_PERSONA_NATURAL_EXTRANJERA: "Persona natural extranjera",
  SAS_PERSONA_JURIDICA_NACIONAL: "Persona jurídica nacional",
  SAS_PERSONA_JURIDICA_EXTRANJERA: "Persona jurídica extranjera",
  SAS_APORTE_ESPECIE: "Aporte en especie",
  SAS_ESCRITURA_PUBLICA: "Escritura pública",
  SAS_ESTATUTO_PERSONALIZADO: "Estatuto personalizado",
  SAS_BIC: "Sociedad B.I.C.",
  SAS_ESPECIAL_COMPLEJA: "Constitución especial / compleja",
};

const stateLabels: Record<string, string> = {
  PAYMENT_CONFIRMED: "Pago confirmado",
  PAID: "Pago confirmado",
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
  EXTERNAL_PROCESSING: "Trámite externo en curso",
  OBSERVED: "Trámite observado",
  CORRECTION_REQUIRED: "Corrección requerida",
  REGISTRATION_VERIFICATION_PENDING: "Verificación de inscripción pendiente",
  REGISTERED_VERIFIED: "Constitución verificada",
  RUC_PENDING: "RUC pendiente",
  RUC_ISSUED: "RUC obtenido",
  COMPLETED: "Empresa lista",
};

const emptyShareholder = (): Shareholder => ({
  tipo_persona: "NATURAL",
  modo_carga: "DIRECTO",
  identificacion: "",
  tipo_identificacion: "CEDULA",
  nombres: "",
  apellidos: "",
  razon_social: "",
  nacionalidad: "ECUATORIANA",
  pais: "ECUADOR",
  correo: "",
  telefono: "",
  domicilio: "",
  firma_estado: "SIGNATURE_UNKNOWN",
  consentimiento_privacidad: false,
  acepta_participacion: false,
  datos_adicionales: {},
});

const emptyRepresentative = (): Representative => ({
  identificacion: "",
  tipo_identificacion: "CEDULA",
  nombres: "",
  apellidos: "",
  nacionalidad: "ECUATORIANA",
  domicilio: "",
  correo: "",
  telefono: "",
  cargo: "REPRESENTANTE LEGAL",
  periodo: "",
  facultades: "",
  aceptacion_expresa: false,
  firma_estado: "SIGNATURE_UNKNOWN",
  datos_adicionales: {},
});

const emptyCompany = (): CompanyForm => ({
  denominacion: "",
  nombre_alternativo_1: "",
  nombre_alternativo_2: "",
  nombre_comercial: "",
  provincia: "",
  canton: "",
  direccion: "",
  referencia: "",
  correo_corporativo: "",
  telefono: "",
  duracion_indefinida: true,
  duracion_anios: "",
  actividades_text: "",
  name_reservation_status: "NAME_NOT_STARTED",
  reserva_numero: "",
  reserva_fecha: "",
  reserva_vigencia_hasta: "",
});

function money(value: number | string | null | undefined) {
  const n = Number(value || 0);
  return new Intl.NumberFormat("es-EC", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(n) ? n : 0);
}

function upper(value?: string | null) {
  return (value || "").toUpperCase();
}

// SAS_CEDULA_LOOKUP_V1
// Reutiliza el servicio YA EXISTENTE de Permiso de Salida.
// No crea otro endpoint ni otra fuente de identidad.
type CedulaLookupResult = {
  found: boolean;
  message: string;
  data?: {
    nombres: string;
    apellidos: string;
    nacionalidad: string;
    direccion: string;
  };
};

const splitNombre = (nombreCompleto?: string) => {
  const limpio = (nombreCompleto || "").trim().replace(/\s+/g, " ");
  if (!limpio) return { nombres: "", apellidos: "" };

  const partes = limpio.split(" ");
  if (partes.length === 1) {
    return { nombres: partes[0], apellidos: "" };
  }
  if (partes.length === 2) {
    return { nombres: partes[0], apellidos: partes[1] };
  }

  return {
    nombres: partes.slice(0, 2).join(" "),
    apellidos: partes.slice(2).join(" "),
  };
};

async function consultarCedulaExistente(
  cedula: string
): Promise<CedulaLookupResult> {
  const limpia = cedula.replace(/\D/g, "").slice(0, 10);

  if (limpia.length !== 10) {
    return {
      found: false,
      message: "Ingresa una cédula ecuatoriana de 10 dígitos.",
    };
  }

  const token = getWizardToken();
  if (!token) {
    throw new Error("Sesión no disponible.");
  }

  const response = await fetch(
    `${API_BASE_URL}/permisos-salida/persona/${limpia}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 404) {
      return {
        found: false,
        message:
          "No encontramos datos para esta cédula. Puedes completar la información manualmente.",
      };
    }

    throw new Error(
      payload?.error ||
        "No se pudo consultar la cédula. Puedes intentar nuevamente."
    );
  }

  const nombre = splitNombre(payload?.nombres_completos);

  return {
    found: true,
    message: "Datos encontrados y autocompletados. Puedes revisarlos antes de guardar.",
    data: {
      nombres: upper(nombre.nombres),
      apellidos: upper(nombre.apellidos),
      nacionalidad: upper(payload?.nacionalidad || "ECUATORIANA"),
      direccion: payload?.direccion || "",
    },
  };
}

export default function SasProcesoPage() {
  const params = useParams();
  const router = useRouter();
  const sasId = Number(Array.isArray(params?.id) ? params.id[0] : params?.id);

  const [data, setData] = useState<ProcessData | null>(null);
  const [step, setStep] = useState(1);
  const [company, setCompany] = useState<CompanyForm>(emptyCompany());
  const [shareholders, setShareholders] = useState<Shareholder[]>([
    emptyShareholder(),
  ]);
  const [capital, setCapital] = useState("");
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [representatives, setRepresentatives] = useState<Representative[]>([
    emptyRepresentative(),
  ]);
  const [selectedFiles, setSelectedFiles] = useState<
    Record<string, File | null>
  >({});
  const [reviewConfirmed, setReviewConfirmed] = useState(false);
  const [privacyConfirmed, setPrivacyConfirmed] = useState(false);
  const [scvsNumber, setScvsNumber] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const token = () => getWizardToken();
  // Reutiliza exactamente la sesión ya existente de NoPay.
  const sessionUserId = () => {
    const session = SessionWizardData.obtener();
    const userId = Number(session?.secuencial || 0);

    if (!userId || Number.isNaN(userId)) {
      router.replace("/login");
      throw new Error("Sesión de usuario no disponible.");
    }

    return userId;
  };

  const processBaseUrl = () =>
    `${API_BASE_URL}/sas-proceso/usuario/${sessionUserId()}/${sasId}`;

  const authFetch = async (
    url: string,
    options: RequestInit = {}
  ): Promise<Response> => {
    const currentToken = token();
    if (!currentToken) {
      router.replace("/login");
      throw new Error("Sesión no disponible.");
    }

    const headers = new Headers(options.headers || {});
    headers.set("Authorization", `Bearer ${currentToken}`);

    return fetch(url, {
      ...options,
      headers,
      cache: "no-store",
    });
  };

  const syncForms = (payload: ProcessData) => {
    const e = payload.empresa;

    setCompany({
      denominacion: e?.denominacion || payload.nombre_empresa || "",
      nombre_alternativo_1: payload.nombre_alternativo_1 || "",
      nombre_alternativo_2: payload.nombre_alternativo_2 || "",
      nombre_comercial: e?.nombre_comercial || "",
      provincia: e?.provincia || "",
      canton: e?.canton || "",
      direccion: e?.direccion || "",
      referencia: e?.referencia || "",
      correo_corporativo: e?.correo_corporativo || "",
      telefono: e?.telefono || "",
      duracion_indefinida: e?.duracion_indefinida ?? true,
      duracion_anios:
        e?.duracion_anios != null ? String(e.duracion_anios) : "",
      actividades_text:
        Array.isArray(e?.actividades) && e!.actividades!.length > 0
          ? e!.actividades!.join("\n")
          : payload.actividad_descripcion || "",
      name_reservation_status:
        e?.name_reservation_status || "NAME_NOT_STARTED",
      reserva_numero: e?.reserva_numero || "",
      reserva_fecha: e?.reserva_fecha || "",
      reserva_vigencia_hasta: e?.reserva_vigencia_hasta || "",
    });

    setShareholders(
      Array.isArray(payload.accionistas) && payload.accionistas.length > 0
        ? payload.accionistas.map((s) => ({
            ...emptyShareholder(),
            ...s,
            modo_carga:
              s.estado_invitacion === "PARTNER_INVITED"
                ? "INVITAR"
                : "DIRECTO",
            datos_adicionales: s.datos_adicionales || {},
          }))
        : [emptyShareholder()]
    );

    setCapital(
      e?.capital != null && Number(e.capital) > 0 ? String(e.capital) : ""
    );

    setContributions(
      Array.isArray(payload.aportes) ? payload.aportes : []
    );

    setRepresentatives(
      Array.isArray(payload.representantes) &&
        payload.representantes.length > 0
        ? payload.representantes
        : [emptyRepresentative()]
    );

    setScvsNumber(e?.scvs_process_number || "");
  };

  const load = async (keepStep = true) => {
    if (!sasId || Number.isNaN(sasId)) {
      setError("Expediente SAS inválido.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await authFetch(
        processBaseUrl()
      );
      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          payload?.error || "No se pudo cargar el expediente SAS."
        );
      }

      setData(payload);
      syncForms(payload);

      if (!keepStep) {
        setStep(Math.min(Math.max(Number(payload?.postpago_paso || 1), 1), 6));
      }
    } catch (e: any) {
      setError(e?.message || "No se pudo cargar el expediente SAS.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sasId]);

  const sendJson = async (
    suffix: string,
    method: "PUT" | "POST",
    body: unknown,
    success: string
  ) => {
    try {
      setSaving(true);
      setError("");
      setNotice("");

      const response = await authFetch(
        `${processBaseUrl()}/${suffix}`,
        {
          method,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      );

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(payload?.error || "No se pudo guardar la información.");
      }

      setData(payload);
      syncForms(payload);
      setNotice(success);
      return payload as ProcessData;
    } catch (e: any) {
      setError(e?.message || "No se pudo guardar la información.");
      return null;
    } finally {
      setSaving(false);
    }
  };

  const saveCompany = async () => {
    const payload = await sendJson(
      "empresa",
      "PUT",
      {
        ...company,
        duracion_anios: company.duracion_indefinida
          ? null
          : Number(company.duracion_anios || 0),
        actividades: company.actividades_text
          .split("\n")
          .map((x) => x.trim())
          .filter(Boolean),
      },
      "Datos de la compañía guardados."
    );

    if (payload) setStep(2);
  };

  const saveShareholders = async () => {
    const payload = await sendJson(
      "accionistas",
      "PUT",
      { accionistas: shareholders },
      "Accionistas guardados. Las invitaciones se enviaron cuando correspondía."
    );

    if (payload) setStep(3);
  };

  const distributeCapital = () => {
    const capitalValue = Number(capital || 0);
    if (!capitalValue || capitalValue <= 0 || shareholders.length === 0) return;

    const currentPct = shareholders.reduce(
      (sum, s) => sum + Number(s.porcentaje || 0),
      0
    );

    if (currentPct === 0) {
      const equal = 100 / shareholders.length;
      setShareholders((rows) =>
        rows.map((s, index) => {
          const pct =
            index === rows.length - 1
              ? 100 - equal * (rows.length - 1)
              : equal;
          return {
            ...s,
            porcentaje: Number(pct.toFixed(4)),
            valor_participacion: Number(
              ((capitalValue * pct) / 100).toFixed(2)
            ),
          };
        })
      );
      return;
    }

    setShareholders((rows) =>
      rows.map((s) => ({
        ...s,
        valor_participacion: Number(
          ((capitalValue * Number(s.porcentaje || 0)) / 100).toFixed(2)
        ),
      }))
    );
  };

  const saveCapital = async () => {
    setError("");
    setNotice("");

    const capitalValue = Number(capital || 0);
    if (!Number.isFinite(capitalValue) || capitalValue <= 0) {
      setError("Ingresa un capital inicial mayor que cero.");
      return;
    }

    if (shareholders.length === 0 || shareholders.some((s) => !s.secuencial)) {
      setError(
        "Primero guarda correctamente todos los accionistas antes de distribuir el capital."
      );
      return;
    }

    const pctTotal = shareholders.reduce(
      (sum, s) => sum + Number(s.porcentaje || 0),
      0
    );
    if (Math.abs(pctTotal - 100) >= 0.0001) {
      setError(
        `Las participaciones deben sumar exactamente 100 %. Actualmente suman ${pctTotal.toFixed(
          4
        )} %.`
      );
      return;
    }

    const valueTotal = shareholders.reduce(
      (sum, s) => sum + Number(s.valor_participacion || 0),
      0
    );
    if (Math.abs(valueTotal - capitalValue) >= 0.01) {
      setError(
        `El valor distribuido entre accionistas debe coincidir con el capital. Distribuido: USD ${money(
          valueTotal
        )}; capital: USD ${money(capitalValue)}.`
      );
      return;
    }

    if (contributions.length === 0) {
      setError(
        "Registra al menos un aporte. Los aportes deben explicar el 100 % del capital."
      );
      return;
    }

    const validShareholderIds = new Set(
      shareholders
        .map((s) => Number(s.secuencial || 0))
        .filter((id) => id > 0)
    );

    const invalidContribution = contributions.find(
      (a) =>
        !validShareholderIds.has(Number(a.secuencial_accionista || 0)) ||
        !Number.isFinite(Number(a.valor || 0)) ||
        Number(a.valor || 0) <= 0
    );

    if (invalidContribution) {
      setError(
        "Cada aporte debe estar vinculado a un accionista guardado y tener un valor mayor que cero."
      );
      return;
    }

    const contributionTotal = contributions.reduce(
      (sum, a) => sum + Number(a.valor || 0),
      0
    );

    if (Math.abs(contributionTotal - capitalValue) >= 0.01) {
      setError(
        `La suma de aportes debe coincidir con el capital. Aportes: USD ${money(
          contributionTotal
        )}; capital: USD ${money(capitalValue)}.`
      );
      return;
    }

    const payload = await sendJson(
      "capital",
      "PUT",
      {
        capital: capitalValue,
        participaciones: shareholders.map((s) => ({
          secuencial_accionista: s.secuencial,
          porcentaje: Number(s.porcentaje || 0),
          valor: Number(s.valor_participacion || 0),
        })),
        aportes: contributions,
      },
      "Capital, participaciones y aportes guardados."
    );

    if (payload) {
      if (upper(payload.estado_tramite) === "ROUTE_CHANGE_PENDING") {
        setNotice(
          "Detectamos un cambio que puede modificar la ruta. El expediente quedó bloqueado para revisión profesional; no se cambió precio ni servicio automáticamente."
        );
      } else {
        setStep(4);
      }
    }
  };

  const saveRepresentatives = async () => {
    setError("");
    setNotice("");

    if (representatives.length === 0) {
      setError("Debes registrar al menos un representante.");
      return;
    }

    const requiredFields: Array<{
      key: keyof Representative;
      label: string;
    }> = [
      { key: "identificacion", label: "identificación" },
      { key: "nombres", label: "nombres" },
      { key: "apellidos", label: "apellidos" },
      { key: "nacionalidad", label: "nacionalidad" },
      { key: "domicilio", label: "domicilio" },
      { key: "correo", label: "correo" },
      { key: "cargo", label: "cargo" },
      { key: "periodo", label: "período" },
      { key: "facultades", label: "facultades" },
    ];

    for (let i = 0; i < representatives.length; i++) {
      const representative = representatives[i];

      for (const field of requiredFields) {
        const value = representative[field.key];
        if (value == null || String(value).trim() === "") {
          setError(
            `Representante ${i + 1}: completa ${field.label} antes de continuar.`
          );
          return;
        }
      }

      if (
        upper(representative.tipo_identificacion) === "CEDULA" &&
        !/^\d{10}$/.test(representative.identificacion.trim())
      ) {
        setError(
          `Representante ${i + 1}: la cédula debe contener exactamente 10 dígitos.`
        );
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(representative.correo.trim())) {
        setError(`Representante ${i + 1}: ingresa un correo válido.`);
        return;
      }

      if (!representative.aceptacion_expresa) {
        setError(
          `Representante ${i + 1}: debes confirmar la aceptación expresa del nombramiento.`
        );
        return;
      }
    }

    const payload = await sendJson(
      "representantes",
      "PUT",
      { representantes: representatives },
      "Administración y representación legal guardadas."
    );

    if (payload) setStep(5);
  };

  const uploadDocument = async (requirement: DocumentRequirement) => {
    const key = requirementKey(requirement);
    const file = selectedFiles[key];
    if (!file) {
      setError("Selecciona un archivo antes de cargarlo.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setNotice("");

      const form = new FormData();
      form.append("tipoDocumento", requirement.code);
      if (requirement.shareholder_id) {
        form.append("accionistaId", String(requirement.shareholder_id));
      }
      form.append("file", file);

      const response = await authFetch(
        `${processBaseUrl()}/documentos`,
        {
          method: "POST",
          body: form,
        }
      );

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(payload?.error || "No se pudo cargar el documento.");
      }

      setData(payload);
      syncForms(payload);
      setSelectedFiles((current) => ({ ...current, [key]: null }));
      setNotice("Documento cargado correctamente.");
    } catch (e: any) {
      setError(e?.message || "No se pudo cargar el documento.");
    } finally {
      setSaving(false);
    }
  };

  const deleteDocument = async (docId: number) => {
    if (!window.confirm("¿Retirar este documento del expediente?")) return;

    try {
      setSaving(true);
      setError("");

      const response = await authFetch(
        `${processBaseUrl()}/documentos/${docId}`,
        { method: "DELETE" }
      );
      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(payload?.error || "No se pudo retirar el documento.");
      }

      setData(payload);
      syncForms(payload);
      setNotice("Documento retirado.");
    } catch (e: any) {
      setError(e?.message || "No se pudo retirar el documento.");
    } finally {
      setSaving(false);
    }
  };

  const validateProcess = async () => {
    const payload = await sendJson(
      "validar",
      "POST",
      {
        confirma_revision: reviewConfirmed,
        acepta_privacidad_postpago: privacyConfirmed,
      },
      "Validación ejecutada."
    );

    if (payload) setStep(6);
  };

  const registerScvs = async () => {
    await sendJson(
      "scvs",
      "POST",
      { scvs_process_number: scvsNumber },
      "Número de trámite SCVS registrado para seguimiento."
    );
  };

  const completion = data?.progress ?? data?.postpago_completitud ?? 0;

  const stepDone = (id: number) => {
    if (!data) return false;

    if (id === 1) {
      return !!(
        data.empresa?.denominacion &&
        data.empresa?.provincia &&
        data.empresa?.canton &&
        data.empresa?.direccion
      );
    }

    if (id === 2) {
      return (
        data.accionistas.length > 0 &&
        data.accionistas.every((s) =>
          ["PARTNER_DATA_COMPLETE", "PARTNER_COMPLETE"].includes(
            upper(s.estado_invitacion)
          )
        )
      );
    }

    if (id === 3) {
      const pct = data.accionistas.reduce(
        (sum, s) => sum + Number(s.porcentaje || 0),
        0
      );
      return Number(data.empresa?.capital || 0) > 0 && Math.abs(pct - 100) < 0.0001;
    }

    if (id === 4) {
      return (
        data.representantes.length > 0 &&
        data.representantes.every((r) => r.aceptacion_expresa)
      );
    }

    if (id === 5) {
      return (
        data.document_checklist.length > 0 &&
        data.document_checklist
          .filter((r) => r.required)
          .every((r) => r.uploaded)
      );
    }

    return [
      "READY_FOR_EXTERNAL_PROCESS",
      "WAITING_USER_SCVS",
      "SUBMITTED",
      "EXTERNAL_PROCESSING",
      "REGISTERED_VERIFIED",
      "RUC_PENDING",
      "RUC_ISSUED",
      "COMPLETED",
    ].includes(upper(data.estado_tramite));
  };

  const currentState = upper(data?.estado_tramite);
  const routeBlocked = currentState === "ROUTE_CHANGE_PENDING";
  const readyForScvs = [
    "READY_FOR_EXTERNAL_PROCESS",
    "WAITING_USER_SCVS",
    "SUBMITTED",
    "EXTERNAL_PROCESSING",
    "OBSERVED",
    "CORRECTION_REQUIRED",
    "REGISTERED_VERIFIED",
    "RUC_PENDING",
    "RUC_ISSUED",
    "COMPLETED",
  ].includes(currentState);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#FBFBFE]">
        <Header />
        <div className="mx-auto max-w-7xl px-5 pt-36">
          <div className="flex items-center gap-3 rounded-[28px] border border-slate-200 bg-white p-7 font-bold text-slate-500 shadow-sm">
            <Loader2 className="animate-spin" size={21} />
            Cargando expediente societario...
          </div>
        </div>
      </main>
    );
  }

  if (error && !data) {
    return (
      <main className="min-h-screen bg-[#FBFBFE]">
        <Header />
        <div className="mx-auto max-w-5xl px-5 pt-36">
          <Message tone="danger">{error}</Message>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FBFBFE] text-slate-950">
      <Header />

      <div className="mx-auto max-w-7xl px-5 pb-24 pt-32">
        <button
          onClick={() => router.push("/Usuario/SasDashboard")}
          className="mb-6 inline-flex items-center gap-2 text-sm font-black text-slate-500 transition hover:text-slate-950"
        >
          <ArrowLeft size={17} />
          Mis constituciones SAS
        </button>

        <section className="relative overflow-hidden rounded-[34px] border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7F1D1D] via-[#EC4899] to-[#F59E0B]" />

          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-start">
            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-emerald-700">
                  <CheckCircle2 size={14} />
                  Pago confirmado
                </span>

                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">
                  {data?.codigo_tramite}
                </span>
              </div>

              <p className="mt-6 text-xs font-black uppercase tracking-[0.28em] text-slate-400">
                Expediente societario
              </p>

              <h1 className="mt-2 text-[2.35rem] font-black leading-[1.02] tracking-[-0.055em] sm:text-[3.2rem]">
                {data?.nombre_empresa}
              </h1>

              <p className="mt-4 max-w-3xl text-sm font-medium leading-relaxed text-slate-500 sm:text-base">
                NoPay ya definió la ruta y confirmó el pago. Completa la
                información societaria restante para preparar y validar el
                expediente antes del procedimiento oficial.
              </p>
            </div>

            <div className="min-w-[250px] rounded-[24px] border border-slate-200 bg-slate-50 p-5">
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                Preparación NoPay
              </p>
              <div className="mt-3 flex items-end justify-between gap-4">
                <p className="text-4xl font-black tracking-tight">{completion}%</p>
                <RefreshCw
                  size={20}
                  className="cursor-pointer text-slate-400"
                  onClick={() => void load()}
                />
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-slate-950 transition-all"
                  style={{ width: `${Math.max(0, Math.min(completion, 100))}%` }}
                />
              </div>
              <p className="mt-3 text-xs font-semibold leading-relaxed text-slate-500">
                {stateLabels[currentState] ||
                  data?.estado_tramite ||
                  "Expediente en preparación"}
              </p>
            </div>
          </div>
        </section>

        {routeBlocked && (
          <div className="mt-6">
            <Message tone="warning">
              <strong>Detectamos un cambio importante en el expediente.</strong>{" "}
              {data?.route_change_reason ||
                "La información posterior al pago puede requerir una ruta distinta."}{" "}
              NoPay no ha cambiado servicio ni precio automáticamente. El
              expediente quedó bloqueado para revisión profesional.
            </Message>
          </div>
        )}

        {error && (
          <div className="mt-6">
            <Message tone="danger">{error}</Message>
          </div>
        )}

        {notice && (
          <div className="mt-6">
            <Message tone="success">{notice}</Message>
          </div>
        )}

        <section className="mt-7 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="h-fit rounded-[30px] border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-28">
            <p className="px-3 pb-3 pt-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
              Completa tu expediente
            </p>

            <div className="space-y-1.5">
              {STEPS.map((item) => {
                const Icon = item.icon;
                const active = step === item.id;
                const done = stepDone(item.id);

                return (
                  <button
                    key={item.id}
                    onClick={() => setStep(item.id)}
                    className={[
                      "flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition",
                      active
                        ? "bg-slate-950 text-white"
                        : "text-slate-600 hover:bg-slate-50",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                        active
                          ? "bg-white/10"
                          : done
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-slate-100 text-slate-400",
                      ].join(" ")}
                    >
                      {done && !active ? <Check size={17} /> : <Icon size={17} />}
                    </span>

                    <span className="min-w-0">
                      <span
                        className={[
                          "block text-[9px] font-black uppercase tracking-[0.14em]",
                          active ? "text-white/55" : "text-slate-400",
                        ].join(" ")}
                      >
                        Paso {item.id}
                      </span>
                      <span className="block truncate text-sm font-black">
                        {item.short}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-4">
              <p className="text-[9px] font-black uppercase tracking-[0.16em] text-cyan-700">
                Ruta asignada
              </p>
              <p className="mt-2 text-sm font-black">
                {routeNames[data?.route_code || ""] ||
                  data?.route_code ||
                  "En revisión"}
              </p>
            </div>
          </aside>

          <div className="min-w-0 rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <StepHeader item={STEPS[step - 1]} />

            {step === 1 && (
              <CompanyStep
                form={company}
                setForm={setCompany}
                saving={saving}
                onSave={saveCompany}
              />
            )}

            {step === 2 && (
              <ShareholdersStep
                rows={shareholders}
                setRows={setShareholders}
                saving={saving}
                onSave={saveShareholders}
              />
            )}

            {step === 3 && (
              <CapitalStep
                shareholders={shareholders}
                setShareholders={setShareholders}
                capital={capital}
                setCapital={setCapital}
                contributions={contributions}
                setContributions={setContributions}
                saving={saving}
                onDistribute={distributeCapital}
                onSave={saveCapital}
                blocked={routeBlocked}
              />
            )}

            {step === 4 && (
              <RepresentativesStep
                rows={representatives}
                setRows={setRepresentatives}
                shareholders={shareholders}
                saving={saving}
                onSave={saveRepresentatives}
                blocked={routeBlocked}
              />
            )}

            {step === 5 && (
              <DocumentsStep
                requirements={data?.document_checklist || []}
                documents={data?.documentos || []}
                selectedFiles={selectedFiles}
                setSelectedFiles={setSelectedFiles}
                saving={saving}
                onUpload={uploadDocument}
                onDelete={deleteDocument}
                blocked={routeBlocked}
              />
            )}

            {step === 6 && (
              <ReviewStep
                data={data}
                reviewConfirmed={reviewConfirmed}
                setReviewConfirmed={setReviewConfirmed}
                privacyConfirmed={privacyConfirmed}
                setPrivacyConfirmed={setPrivacyConfirmed}
                saving={saving}
                onValidate={validateProcess}
                readyForScvs={readyForScvs}
                scvsNumber={scvsNumber}
                setScvsNumber={setScvsNumber}
                onRegisterScvs={registerScvs}
                routeBlocked={routeBlocked}
              />
            )}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}

function StepHeader({ item }: { item: StepDef }) {
  const Icon = item.icon;
  return (
    <div className="mb-7 border-b border-slate-100 pb-6">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
          <Icon size={21} />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
            Paso {item.id} de 6
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tight">
            {item.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm font-medium leading-relaxed text-slate-500">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function CompanyStep({
  form,
  setForm,
  saving,
  onSave,
}: {
  form: CompanyForm;
  setForm: (value: CompanyForm) => void;
  saving: boolean;
  onSave: () => void;
}) {
  const update = <K extends keyof CompanyForm>(
    key: K,
    value: CompanyForm[K]
  ) => setForm({ ...form, [key]: value });

  return (
    <div className="space-y-7">
      <SectionTitle
        title="Identidad y ubicación"
        text="Confirma la información que se utilizará para estructurar el expediente."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Denominación propuesta">
          <Input
            value={form.denominacion}
            onChange={(e) => update("denominacion", e.target.value)}
          />
        </Field>
        <Field label="Nombre comercial">
          <Input
            value={form.nombre_comercial}
            onChange={(e) => update("nombre_comercial", e.target.value)}
            placeholder="Opcional"
          />
        </Field>
        <Field label="Alternativa 1">
          <Input
            value={form.nombre_alternativo_1}
            onChange={(e) => update("nombre_alternativo_1", e.target.value)}
          />
        </Field>
        <Field label="Alternativa 2">
          <Input
            value={form.nombre_alternativo_2}
            onChange={(e) => update("nombre_alternativo_2", e.target.value)}
          />
        </Field>
        <Field label="Provincia">
          <Input
            value={form.provincia}
            onChange={(e) => update("provincia", e.target.value)}
          />
        </Field>
        <Field label="Cantón">
          <Input
            value={form.canton}
            onChange={(e) => update("canton", e.target.value)}
          />
        </Field>
        <Field label="Dirección" className="sm:col-span-2">
          <Input
            value={form.direccion}
            onChange={(e) => update("direccion", e.target.value)}
          />
        </Field>
        <Field label="Referencia" className="sm:col-span-2">
          <Input
            value={form.referencia}
            onChange={(e) => update("referencia", e.target.value)}
            placeholder="Referencia para ubicar el domicilio"
          />
        </Field>
        <Field label="Correo corporativo">
          <Input
            type="email"
            value={form.correo_corporativo}
            onChange={(e) => update("correo_corporativo", e.target.value)}
          />
        </Field>
        <Field label="Teléfono">
          <Input
            value={form.telefono}
            onChange={(e) => update("telefono", e.target.value)}
          />
        </Field>
      </div>

      <SectionTitle
        title="Duración y actividades"
        text="Describe las actividades reales. NoPay las utilizará para preparar el expediente; permisos operativos externos se gestionan por separado."
      />

      <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={form.duracion_indefinida}
            onChange={(e) => update("duracion_indefinida", e.target.checked)}
            className="mt-1 h-4 w-4"
          />
          <span>
            <span className="block text-sm font-black">Duración indefinida</span>
            <span className="mt-1 block text-xs font-medium text-slate-500">
              Desactiva esta opción únicamente si la compañía tendrá una
              duración limitada.
            </span>
          </span>
        </label>

        {!form.duracion_indefinida && (
          <div className="mt-4 max-w-xs">
            <Field label="Duración en años">
              <Input
                type="number"
                min="1"
                value={form.duracion_anios}
                onChange={(e) => update("duracion_anios", e.target.value)}
              />
            </Field>
          </div>
        )}
      </div>

      <Field label="Actividades de la compañía">
        <Textarea
          rows={6}
          value={form.actividades_text}
          onChange={(e) => update("actividades_text", e.target.value)}
          placeholder={"Una actividad por línea\nEj.: Desarrollo de software\nConsultoría tecnológica"}
        />
      </Field>

      <SectionTitle
        title="Reserva de denominación"
        text="La reserva oficial debe encontrarse aprobada y vigente antes del handoff a SCVS."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Estado de reserva">
          <Select
            value={form.name_reservation_status}
            onChange={(e) =>
              update("name_reservation_status", e.target.value)
            }
          >
            <option value="NAME_NOT_STARTED">Aún no iniciada</option>
            <option value="NAME_RESERVATION_REQUIRED">Debe realizarse</option>
            <option value="NAME_RESERVED">Aprobada / vigente</option>
            <option value="NAME_REJECTED">Rechazada</option>
            <option value="NAME_EXPIRED">Vencida</option>
          </Select>
        </Field>

        <Field label="Número de reserva">
          <Input
            value={form.reserva_numero}
            onChange={(e) => update("reserva_numero", e.target.value)}
            disabled={form.name_reservation_status !== "NAME_RESERVED"}
          />
        </Field>

        <Field label="Fecha de reserva">
          <Input
            type="date"
            value={form.reserva_fecha}
            onChange={(e) => update("reserva_fecha", e.target.value)}
            disabled={form.name_reservation_status !== "NAME_RESERVED"}
          />
        </Field>

        <Field label="Vigencia hasta">
          <Input
            type="date"
            value={form.reserva_vigencia_hasta}
            onChange={(e) =>
              update("reserva_vigencia_hasta", e.target.value)
            }
            disabled={form.name_reservation_status !== "NAME_RESERVED"}
          />
        </Field>
      </div>

      <SaveBar
        saving={saving}
        label="Guardar empresa y continuar"
        onClick={onSave}
      />
    </div>
  );
}

function ShareholdersStep({
  rows,
  setRows,
  saving,
  onSave,
}: {
  rows: Shareholder[];
  setRows: (value: Shareholder[]) => void;
  saving: boolean;
  onSave: () => void;
}) {
  const [cedulaLookup, setCedulaLookup] = useState<
    Record<number, { loading: boolean; message: string; found: boolean }>
  >({});

  const patch = (index: number, changes: Partial<Shareholder>) => {
    setRows(rows.map((row, i) => (i === index ? { ...row, ...changes } : row)));
  };

  const consultarCedulaAccionista = async (
    index: number,
    cedula: string
  ) => {
    setCedulaLookup((current) => ({
      ...current,
      [index]: { loading: true, message: "Consultando cédula...", found: false },
    }));

    try {
      const result = await consultarCedulaExistente(cedula);

      if (result.found && result.data) {
        patch(index, {
          identificacion: cedula,
          nombres: result.data.nombres,
          apellidos: result.data.apellidos,
          nacionalidad: result.data.nacionalidad,
          domicilio: result.data.direccion,
        });
      }

      setCedulaLookup((current) => ({
        ...current,
        [index]: {
          loading: false,
          message: result.message,
          found: result.found,
        },
      }));
    } catch (e: any) {
      setCedulaLookup((current) => ({
        ...current,
        [index]: {
          loading: false,
          message: e?.message || "No se pudo consultar la cédula.",
          found: false,
        },
      }));
    }
  };

  const patchExtra = (
    index: number,
    key: keyof Shareholder["datos_adicionales"],
    value: string
  ) => {
    const current = rows[index];
    patch(index, {
      datos_adicionales: {
        ...current.datos_adicionales,
        [key]: value,
      },
    });
  };

  const copyInvite = async (url?: string | null) => {
    if (!url) return;
    await navigator.clipboard.writeText(url);
  };

  return (
    <div className="space-y-6">
      <Message tone="info">
        Puedes completar los datos con autorización del accionista o invitarlo
        para que los proporcione directamente. Las invitaciones usan un enlace
        temporal y no solicitan credenciales SCVS.
      </Message>

      {rows.map((row, index) => (
        <div
          key={row.secuencial || `new-${index}`}
          className="rounded-[28px] border border-slate-200 p-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                Accionista {index + 1}
              </p>
              <h3 className="mt-1 text-lg font-black">
                {row.tipo_persona === "JURIDICA"
                  ? row.razon_social || "Persona jurídica"
                  : `${row.nombres} ${row.apellidos}`.trim() ||
                    "Persona natural"}
              </h3>
            </div>

            {rows.length > 1 && (
              <button
                onClick={() => setRows(rows.filter((_, i) => i !== index))}
                className="rounded-xl border border-rose-200 p-2 text-rose-600"
                type="button"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Tipo de propietario">
              <Select
                value={row.tipo_persona}
                onChange={(e) =>
                  patch(index, {
                    tipo_persona: e.target.value as Shareholder["tipo_persona"],
                  })
                }
              >
                <option value="NATURAL">Persona natural</option>
                <option value="JURIDICA">Persona jurídica</option>
              </Select>
            </Field>

            <Field label="¿Quién completa sus datos?">
              <Select
                value={row.modo_carga}
                onChange={(e) =>
                  patch(index, {
                    modo_carga: e.target.value as Shareholder["modo_carga"],
                  })
                }
              >
                <option value="DIRECTO">Los completo ahora</option>
                <option value="INVITAR">Invitar por correo</option>
              </Select>
            </Field>
          </div>

          {row.modo_carga === "INVITAR" && (
            <div className="mt-4 rounded-2xl border border-cyan-200 bg-cyan-50/60 p-4">
              <Field label="Correo de la invitación">
                <Input
                  type="email"
                  value={row.correo}
                  onChange={(e) => patch(index, { correo: e.target.value })}
                  placeholder="socio@correo.com"
                />
              </Field>

              {row.invite_url && (
                <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <div className="min-w-0 flex-1 truncate rounded-xl border border-cyan-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600">
                    {row.invite_url}
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyInvite(row.invite_url)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-xs font-black text-white"
                  >
                    <Copy size={14} />
                    Copiar enlace
                  </button>
                </div>
              )}

              <p className="mt-2 text-xs font-semibold text-cyan-800">
                Estado: {row.estado_invitacion || "La invitación se creará al guardar"}
              </p>
            </div>
          )}

          {row.modo_carga === "DIRECTO" && (
            <>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Tipo de identificación">
                  <Select
                    value={row.tipo_identificacion}
                    onChange={(e) =>
                      patch(index, { tipo_identificacion: e.target.value })
                    }
                  >
                    <option value="CEDULA">Cédula</option>
                    <option value="PASAPORTE">Pasaporte</option>
                    <option value="RUC">RUC</option>
                    <option value="OTRO">Otro</option>
                  </Select>
                </Field>

                <Field label="Identificación">
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <Input
                        value={row.identificacion}
                        inputMode={
                          row.tipo_identificacion === "CEDULA"
                            ? "numeric"
                            : undefined
                        }
                        maxLength={
                          row.tipo_identificacion === "CEDULA" ? 10 : undefined
                        }
                        onChange={(e) => {
                          const raw = e.target.value;
                          const value =
                            row.tipo_identificacion === "CEDULA"
                              ? raw.replace(/\D/g, "").slice(0, 10)
                              : raw;

                          patch(index, {
                            identificacion: value,
                            ...(row.tipo_persona === "NATURAL" &&
                            row.tipo_identificacion === "CEDULA"
                              ? {
                                  nombres: "",
                                  apellidos: "",
                                }
                              : {}),
                          });

                          if (
                            row.tipo_persona === "NATURAL" &&
                            row.tipo_identificacion === "CEDULA" &&
                            value.length === 10
                          ) {
                            void consultarCedulaAccionista(index, value);
                          }
                        }}
                      />

                      {row.tipo_persona === "NATURAL" &&
                        row.tipo_identificacion === "CEDULA" && (
                          <button
                            type="button"
                            disabled={
                              row.identificacion.length !== 10 ||
                              cedulaLookup[index]?.loading
                            }
                            onClick={() =>
                              void consultarCedulaAccionista(
                                index,
                                row.identificacion
                              )
                            }
                            className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 text-xs font-black text-slate-700 disabled:opacity-40"
                          >
                            {cedulaLookup[index]?.loading
                              ? "Buscando..."
                              : "Buscar"}
                          </button>
                        )}
                    </div>

                    {row.tipo_persona === "NATURAL" &&
                      row.tipo_identificacion === "CEDULA" &&
                      cedulaLookup[index]?.message && (
                        <p
                          className={[
                            "text-[11px] font-bold leading-relaxed",
                            cedulaLookup[index]?.found
                              ? "text-emerald-600"
                              : "text-amber-600",
                          ].join(" ")}
                        >
                          {cedulaLookup[index].message}
                        </p>
                      )}

                    {row.tipo_persona === "NATURAL" &&
                      row.tipo_identificacion === "CEDULA" &&
                      cedulaLookup[index] &&
                      !cedulaLookup[index].found &&
                      !cedulaLookup[index].loading && (
                        <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">
                          Captura manual habilitada
                        </p>
                      )}
                  </div>
                </Field>

                {row.tipo_persona === "NATURAL" ? (
                  <>
                    <Field label="Nombres">
                      <Input
                        value={row.nombres}
                        onChange={(e) =>
                          patch(index, { nombres: e.target.value })
                        }
                      />
                    </Field>
                    <Field label="Apellidos">
                      <Input
                        value={row.apellidos}
                        onChange={(e) =>
                          patch(index, { apellidos: e.target.value })
                        }
                      />
                    </Field>
                    <Field label="Nacionalidad">
                      <Input
                        value={row.nacionalidad}
                        onChange={(e) =>
                          patch(index, { nacionalidad: e.target.value })
                        }
                      />
                    </Field>
                  </>
                ) : (
                  <Field label="Razón social" className="sm:col-span-2">
                    <Input
                      value={row.razon_social}
                      onChange={(e) =>
                        patch(index, { razon_social: e.target.value })
                      }
                    />
                  </Field>
                )}

                <Field label="País">
                  <Input
                    value={row.pais}
                    onChange={(e) => patch(index, { pais: e.target.value })}
                  />
                </Field>

                <Field label="Correo">
                  <Input
                    type="email"
                    value={row.correo}
                    onChange={(e) => patch(index, { correo: e.target.value })}
                  />
                </Field>

                <Field label="Teléfono">
                  <Input
                    value={row.telefono}
                    onChange={(e) => patch(index, { telefono: e.target.value })}
                  />
                </Field>

                <Field label="Domicilio" className="sm:col-span-2">
                  <Input
                    value={row.domicilio}
                    onChange={(e) => patch(index, { domicilio: e.target.value })}
                  />
                </Field>

                <Field label="Firma electrónica">
                  <Select
                    value={row.firma_estado}
                    onChange={(e) =>
                      patch(index, { firma_estado: e.target.value })
                    }
                  >
                    <option value="SIGNATURE_UNKNOWN">No lo sé</option>
                    <option value="SIGNATURE_READY">Lista</option>
                    <option value="AWAITING_SIGNATURE_CERT">Aún no dispone</option>
                  </Select>
                </Field>
              </div>

              {row.tipo_persona === "JURIDICA" && (
                <div className="mt-5 rounded-[22px] border border-slate-200 bg-slate-50 p-4">
                  <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-slate-500">
                    Datos estructurados de persona jurídica
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Representante legal">
                      <Input
                        value={row.datos_adicionales.representante_legal || ""}
                        onChange={(e) =>
                          patchExtra(
                            index,
                            "representante_legal",
                            e.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Identificación representante">
                      <Input
                        value={
                          row.datos_adicionales.representante_identificacion ||
                          ""
                        }
                        onChange={(e) =>
                          patchExtra(
                            index,
                            "representante_identificacion",
                            e.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Control / registro SCVS">
                      <Input
                        value={row.datos_adicionales.control_scvs || ""}
                        onChange={(e) =>
                          patchExtra(index, "control_scvs", e.target.value)
                        }
                      />
                    </Field>
                    <Field label="Existencia legal">
                      <Input
                        value={row.datos_adicionales.existencia_legal || ""}
                        onChange={(e) =>
                          patchExtra(index, "existencia_legal", e.target.value)
                        }
                      />
                    </Field>
                    <Field label="Poder / autorización" className="sm:col-span-2">
                      <Textarea
                        rows={3}
                        value={row.datos_adicionales.poder || ""}
                        onChange={(e) =>
                          patchExtra(index, "poder", e.target.value)
                        }
                      />
                    </Field>
                    <Field label="Cadena societaria" className="sm:col-span-2">
                      <Textarea
                        rows={4}
                        value={row.datos_adicionales.ownership_chain || ""}
                        onChange={(e) =>
                          patchExtra(index, "ownership_chain", e.target.value)
                        }
                        placeholder="Describe la cadena de propiedad hasta las personas naturales finales cuando corresponda."
                      />
                    </Field>
                    <Field
                      label="Beneficiarios / personas naturales finales"
                      className="sm:col-span-2"
                    >
                      <Textarea
                        rows={3}
                        value={
                          row.datos_adicionales.beneficiarios_finales || ""
                        }
                        onChange={(e) =>
                          patchExtra(
                            index,
                            "beneficiarios_finales",
                            e.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Apostilla / legalización">
                      <Input
                        value={
                          row.datos_adicionales.apostilla_legalizacion || ""
                        }
                        onChange={(e) =>
                          patchExtra(
                            index,
                            "apostilla_legalizacion",
                            e.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Traducción">
                      <Input
                        value={row.datos_adicionales.traduccion || ""}
                        onChange={(e) =>
                          patchExtra(index, "traduccion", e.target.value)
                        }
                      />
                    </Field>
                  </div>
                </div>
              )}

              <div className="mt-5 grid gap-3">
                <CheckRow
                  checked={row.consentimiento_privacidad}
                  onChange={(checked) =>
                    patch(index, { consentimiento_privacidad: checked })
                  }
                  title="Aviso de privacidad"
                  text="Confirmo que cuento con la autorización/base correspondiente para proporcionar estos datos o que el propio accionista los está completando."
                />
                <CheckRow
                  checked={row.acepta_participacion}
                  onChange={(checked) =>
                    patch(index, { acepta_participacion: checked })
                  }
                  title="Participación"
                  text="La persona o entidad acepta participar en la constitución bajo la información registrada."
                />
              </div>
            </>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={() => setRows([...rows, emptyShareholder()])}
        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-700"
      >
        <Plus size={16} />
        Añadir accionista
      </button>

      <SaveBar
        saving={saving}
        label="Guardar accionistas y continuar"
        onClick={onSave}
      />
    </div>
  );
}

function CapitalStep({
  shareholders,
  setShareholders,
  capital,
  setCapital,
  contributions,
  setContributions,
  saving,
  onDistribute,
  onSave,
  blocked,
}: {
  shareholders: Shareholder[];
  setShareholders: (rows: Shareholder[]) => void;
  capital: string;
  setCapital: (value: string) => void;
  contributions: Contribution[];
  setContributions: (rows: Contribution[]) => void;
  saving: boolean;
  onDistribute: () => void;
  onSave: () => void;
  blocked: boolean;
}) {
  const pctTotal = shareholders.reduce(
    (sum, s) => sum + Number(s.porcentaje || 0),
    0
  );
  const valueTotal = shareholders.reduce(
    (sum, s) => sum + Number(s.valor_participacion || 0),
    0
  );
  const contributionTotal = contributions.reduce(
    (sum, a) => sum + Number(a.valor || 0),
    0
  );

  const shareholderName = (id: number) => {
    const s = shareholders.find((row) => row.secuencial === id);
    if (!s) return `Accionista #${id}`;
    return s.tipo_persona === "JURIDICA"
      ? s.razon_social || `Accionista #${id}`
      : `${s.nombres} ${s.apellidos}`.trim() || `Accionista #${id}`;
  };

  return (
    <div className="space-y-7">
      <Message tone="info">
        NoPay valida que las participaciones sumen 100 %, que su valor coincida
        con el capital y que los aportes expliquen completamente ese capital.
      </Message>

      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <Field label="Capital inicial (USD)">
          <Input
            type="number"
            min="0"
            step="0.01"
            value={capital}
            onChange={(e) => setCapital(e.target.value)}
          />
        </Field>
        <button
          type="button"
          onClick={onDistribute}
          className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white"
        >
          Calcular valores
        </button>
      </div>

      <SectionTitle
        title="Distribución"
        text="Define el porcentaje de propiedad de cada accionista."
      />

      <div className="space-y-3">
        {shareholders.map((s, index) => (
          <div
            key={s.secuencial || index}
            className="grid gap-3 rounded-2xl border border-slate-200 p-4 sm:grid-cols-[1fr_150px_170px]"
          >
            <div>
              <p className="text-xs font-black text-slate-800">
                {s.tipo_persona === "JURIDICA"
                  ? s.razon_social
                  : `${s.nombres} ${s.apellidos}`.trim()}
              </p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                {s.identificacion || "Sin identificación"}
              </p>
            </div>
            <Field label="%">
              <Input
                type="number"
                min="0"
                max="100"
                step="0.0001"
                value={s.porcentaje ?? ""}
                onChange={(e) =>
                  setShareholders(
                    shareholders.map((row, i) =>
                      i === index
                        ? {
                            ...row,
                            porcentaje: Number(e.target.value || 0),
                          }
                        : row
                    )
                  )
                }
              />
            </Field>
            <Field label="Valor USD">
              <Input
                type="number"
                min="0"
                step="0.01"
                value={s.valor_participacion ?? ""}
                onChange={(e) =>
                  setShareholders(
                    shareholders.map((row, i) =>
                      i === index
                        ? {
                            ...row,
                            valor_participacion: Number(e.target.value || 0),
                          }
                        : row
                    )
                  )
                }
              />
            </Field>
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Metric
          label="Participaciones"
          value={`${pctTotal.toFixed(4)} %`}
          ok={Math.abs(pctTotal - 100) < 0.0001}
        />
        <Metric
          label="Valor distribuido"
          value={`USD ${money(valueTotal)}`}
          ok={Math.abs(valueTotal - Number(capital || 0)) < 0.01}
        />
        <Metric
          label="Capital"
          value={`USD ${money(capital)}`}
          ok={Number(capital || 0) > 0}
        />
      </div>

      <SectionTitle
        title="Aportes"
        text="Registra la naturaleza real de lo que aporta cada accionista. Un cambio importante puede cambiar la ruta y nunca se aplicará silenciosamente."
      />

      <div className="space-y-4">
        {contributions.map((a, index) => (
          <div
            key={a.secuencial || index}
            className="rounded-[22px] border border-slate-200 p-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Accionista">
                <Select
                  value={String(a.secuencial_accionista || "")}
                  onChange={(e) =>
                    setContributions(
                      contributions.map((row, i) =>
                        i === index
                          ? {
                              ...row,
                              secuencial_accionista: Number(e.target.value),
                            }
                          : row
                      )
                    )
                  }
                >
                  <option value="">Seleccionar</option>
                  {shareholders
                    .filter((s) => !!s.secuencial)
                    .map((s) => (
                      <option key={s.secuencial} value={s.secuencial}>
                        {shareholderName(Number(s.secuencial))}
                      </option>
                    ))}
                </Select>
              </Field>

              <Field label="Tipo de aporte">
                <Select
                  value={a.tipo}
                  onChange={(e) =>
                    setContributions(
                      contributions.map((row, i) =>
                        i === index
                          ? {
                              ...row,
                              tipo: e.target.value as Contribution["tipo"],
                            }
                          : row
                      )
                    )
                  }
                >
                  <option value="DINERO">Dinero</option>
                  <option value="VEHICULO">Vehículo</option>
                  <option value="INMUEBLE">Inmueble</option>
                  <option value="DERECHOS">Derechos / propiedad intelectual</option>
                  <option value="OTRO">Otro</option>
                </Select>
              </Field>

              <Field label="Descripción">
                <Input
                  value={a.descripcion}
                  onChange={(e) =>
                    setContributions(
                      contributions.map((row, i) =>
                        i === index
                          ? { ...row, descripcion: e.target.value }
                          : row
                      )
                    )
                  }
                />
              </Field>

              <Field label="Valor USD">
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={a.valor || ""}
                  onChange={(e) =>
                    setContributions(
                      contributions.map((row, i) =>
                        i === index
                          ? { ...row, valor: Number(e.target.value || 0) }
                          : row
                      )
                    )
                  }
                />
              </Field>
            </div>

            <button
              type="button"
              onClick={() =>
                setContributions(
                  contributions.filter((_, i) => i !== index)
                )
              }
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-black text-rose-600"
            >
              <Trash2 size={14} />
              Eliminar aporte
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() =>
          setContributions([
            ...contributions,
            {
              secuencial_accionista:
                Number(shareholders.find((s) => !!s.secuencial)?.secuencial) ||
                0,
              tipo: "DINERO",
              descripcion: "",
              valor: 0,
            },
          ])
        }
        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-5 py-3 text-sm font-black"
      >
        <Plus size={16} />
        Añadir aporte
      </button>

      <Metric
        label="Total aportes"
        value={`USD ${money(contributionTotal)}`}
        ok={Math.abs(contributionTotal - Number(capital || 0)) < 0.01}
      />

      {blocked && (
        <Message tone="warning">
          La ruta está pendiente de revisión. Puedes revisar los datos, pero el
          expediente no avanzará hasta resolver el cambio de ruta.
        </Message>
      )}

      <SaveBar
        saving={saving}
        label="Guardar capital y continuar"
        onClick={onSave}
      />
    </div>
  );
}

function RepresentativesStep({
  rows,
  setRows,
  shareholders,
  saving,
  onSave,
  blocked,
}: {
  rows: Representative[];
  setRows: (rows: Representative[]) => void;
  shareholders: Shareholder[];
  saving: boolean;
  onSave: () => void;
  blocked: boolean;
}) {
  const [cedulaLookup, setCedulaLookup] = useState<
    Record<number, { loading: boolean; message: string; found: boolean }>
  >({});

  const patch = (index: number, changes: Partial<Representative>) => {
    setRows(rows.map((row, i) => (i === index ? { ...row, ...changes } : row)));
  };

  const consultarCedulaRepresentante = async (
    index: number,
    cedula: string
  ) => {
    setCedulaLookup((current) => ({
      ...current,
      [index]: { loading: true, message: "Consultando cédula...", found: false },
    }));

    try {
      const result = await consultarCedulaExistente(cedula);

      if (result.found && result.data) {
        patch(index, {
          secuencial_accionista: null,
          identificacion: cedula,
          nombres: result.data.nombres,
          apellidos: result.data.apellidos,
          nacionalidad: result.data.nacionalidad,
          domicilio: result.data.direccion,
        });
      }

      setCedulaLookup((current) => ({
        ...current,
        [index]: {
          loading: false,
          message: result.message,
          found: result.found,
        },
      }));
    } catch (e: any) {
      setCedulaLookup((current) => ({
        ...current,
        [index]: {
          loading: false,
          message: e?.message || "No se pudo consultar la cédula.",
          found: false,
        },
      }));
    }
  };

  const fillFromShareholder = (index: number, shareholderId: number) => {
    const s = shareholders.find((x) => x.secuencial === shareholderId);
    if (!s) {
      patch(index, { secuencial_accionista: null });
      return;
    }

    patch(index, {
      secuencial_accionista: shareholderId,
      identificacion: s.identificacion,
      tipo_identificacion: s.tipo_identificacion,
      nombres: s.nombres,
      apellidos: s.apellidos,
      nacionalidad: s.nacionalidad,
      domicilio: s.domicilio,
      correo: s.correo,
      telefono: s.telefono,
      firma_estado: s.firma_estado,
    });
  };

  return (
    <div className="space-y-6">
      {rows.map((row, index) => (
        <div
          key={row.secuencial || index}
          className="rounded-[28px] border border-slate-200 p-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">
                Representante {index + 1}
              </p>
              <h3 className="mt-1 text-lg font-black">
                {`${row.nombres} ${row.apellidos}`.trim() ||
                  "Representante legal"}
              </h3>
            </div>
            {rows.length > 1 && (
              <button
                type="button"
                onClick={() => setRows(rows.filter((_, i) => i !== index))}
                className="rounded-xl border border-rose-200 p-2 text-rose-600"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="¿Es un accionista existente?" className="sm:col-span-2">
              <Select
                value={String(row.secuencial_accionista || "")}
                onChange={(e) =>
                  fillFromShareholder(index, Number(e.target.value || 0))
                }
              >
                <option value="">Otra persona</option>
                {shareholders
                  .filter((s) => s.tipo_persona === "NATURAL" && !!s.secuencial)
                  .map((s) => (
                    <option key={s.secuencial} value={s.secuencial}>
                      {`${s.nombres} ${s.apellidos}`.trim()}
                    </option>
                  ))}
              </Select>
            </Field>

            <Field label="Tipo identificación">
              <Select
                value={row.tipo_identificacion}
                onChange={(e) =>
                  patch(index, { tipo_identificacion: e.target.value })
                }
              >
                <option value="CEDULA">Cédula</option>
                <option value="PASAPORTE">Pasaporte</option>
                <option value="OTRO">Otro</option>
              </Select>
            </Field>

            <Field label="Identificación">
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    value={row.identificacion}
                    inputMode={
                      row.tipo_identificacion === "CEDULA"
                        ? "numeric"
                        : undefined
                    }
                    maxLength={
                      row.tipo_identificacion === "CEDULA" ? 10 : undefined
                    }
                    onChange={(e) => {
                      const raw = e.target.value;
                      const value =
                        row.tipo_identificacion === "CEDULA"
                          ? raw.replace(/\D/g, "").slice(0, 10)
                          : raw;

                      patch(index, {
                        identificacion: value,
                        ...(row.tipo_identificacion === "CEDULA"
                          ? { nombres: "", apellidos: "" }
                          : {}),
                      });

                      if (
                        row.tipo_identificacion === "CEDULA" &&
                        value.length === 10
                      ) {
                        void consultarCedulaRepresentante(index, value);
                      }
                    }}
                  />

                  {row.tipo_identificacion === "CEDULA" && (
                    <button
                      type="button"
                      disabled={
                        row.identificacion.length !== 10 ||
                        cedulaLookup[index]?.loading
                      }
                      onClick={() =>
                        void consultarCedulaRepresentante(
                          index,
                          row.identificacion
                        )
                      }
                      className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 text-xs font-black text-slate-700 disabled:opacity-40"
                    >
                      {cedulaLookup[index]?.loading
                        ? "Buscando..."
                        : "Buscar"}
                    </button>
                  )}
                </div>

                {row.tipo_identificacion === "CEDULA" &&
                  cedulaLookup[index]?.message && (
                    <p
                      className={[
                        "text-[11px] font-bold leading-relaxed",
                        cedulaLookup[index]?.found
                          ? "text-emerald-600"
                          : "text-amber-600",
                      ].join(" ")}
                    >
                      {cedulaLookup[index].message}
                    </p>
                  )}

                {row.tipo_identificacion === "CEDULA" &&
                  cedulaLookup[index] &&
                  !cedulaLookup[index].found &&
                  !cedulaLookup[index].loading && (
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">
                      Captura manual habilitada
                    </p>
                  )}
              </div>
            </Field>

            <Field label="Nombres">
              <Input
                value={row.nombres}
                onChange={(e) => patch(index, { nombres: e.target.value })}
              />
            </Field>

            <Field label="Apellidos">
              <Input
                value={row.apellidos}
                onChange={(e) => patch(index, { apellidos: e.target.value })}
              />
            </Field>

            <Field label="Nacionalidad">
              <Input
                value={row.nacionalidad}
                onChange={(e) => patch(index, { nacionalidad: e.target.value })}
              />
            </Field>

            <Field label="Correo">
              <Input
                type="email"
                value={row.correo}
                onChange={(e) => patch(index, { correo: e.target.value })}
              />
            </Field>

            <Field label="Teléfono">
              <Input
                value={row.telefono}
                onChange={(e) => patch(index, { telefono: e.target.value })}
              />
            </Field>

            <Field label="Domicilio" className="sm:col-span-2">
              <Input
                value={row.domicilio}
                onChange={(e) => patch(index, { domicilio: e.target.value })}
              />
            </Field>

            <Field label="Cargo">
              <Input
                value={row.cargo}
                onChange={(e) => patch(index, { cargo: e.target.value })}
              />
            </Field>

            <Field label="Período">
              <Input
                value={row.periodo}
                onChange={(e) => patch(index, { periodo: e.target.value })}
                placeholder="Ej.: 5 años"
              />
            </Field>

            <Field label="Firma electrónica">
              <Select
                value={row.firma_estado}
                onChange={(e) =>
                  patch(index, { firma_estado: e.target.value })
                }
              >
                <option value="SIGNATURE_UNKNOWN">No lo sé</option>
                <option value="SIGNATURE_READY">Lista</option>
                <option value="AWAITING_SIGNATURE_CERT">Aún no dispone</option>
              </Select>
            </Field>

            <Field label="Facultades" className="sm:col-span-2">
              <Textarea
                rows={4}
                value={row.facultades}
                onChange={(e) => patch(index, { facultades: e.target.value })}
                placeholder="Describe las facultades que tendrá el representante."
              />
            </Field>
          </div>

          <div className="mt-4">
            <CheckRow
              checked={row.aceptacion_expresa}
              onChange={(checked) =>
                patch(index, { aceptacion_expresa: checked })
              }
              title="Aceptación del nombramiento"
              text="Confirmo que el representante acepta expresamente el cargo bajo la información registrada."
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => setRows([...rows, emptyRepresentative()])}
        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-5 py-3 text-sm font-black"
      >
        <Plus size={16} />
        Añadir representante
      </button>

      {blocked && (
        <Message tone="warning">
          La ruta está pendiente de revisión. Los datos pueden guardarse, pero
          el expediente no avanzará al handoff.
        </Message>
      )}

      <SaveBar
        saving={saving}
        label="Guardar administración y continuar"
        onClick={onSave}
      />
    </div>
  );
}

function DocumentsStep({
  requirements,
  documents,
  selectedFiles,
  setSelectedFiles,
  saving,
  onUpload,
  onDelete,
  blocked,
}: {
  requirements: DocumentRequirement[];
  documents: SasDocument[];
  selectedFiles: Record<string, File | null>;
  setSelectedFiles: (
    value: Record<string, File | null> | ((value: Record<string, File | null>) => Record<string, File | null>)
  ) => void;
  saving: boolean;
  onUpload: (requirement: DocumentRequirement) => void;
  onDelete: (docId: number) => void;
  blocked: boolean;
}) {
  return (
    <div className="space-y-6">
      <Message tone="info">
        El checklist se genera a partir de la estructura real del expediente.
        NoPay no solicita archivos P12/PFX, contraseñas ni claves privadas de
        firma electrónica.
      </Message>

      {requirements.length === 0 && (
        <Message tone="warning">
          Completa primero accionistas y representación para generar el
          checklist documental.
        </Message>
      )}

      <div className="space-y-4">
        {requirements.map((req) => {
          const key = requirementKey(req);
          const related = documents.filter(
            (d) =>
              upper(d.tipo_documento) === upper(req.code) &&
              Number(d.secuencial_accionista || 0) ===
                Number(req.shareholder_id || 0)
          );

          return (
            <div
              key={key}
              className={[
                "rounded-[24px] border p-5",
                req.uploaded
                  ? "border-emerald-200 bg-emerald-50/40"
                  : "border-slate-200",
              ].join(" ")}
            >
              <div className="flex items-start gap-3">
                <div
                  className={[
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl",
                    req.uploaded
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-400",
                  ].join(" ")}
                >
                  {req.uploaded ? <Check size={18} /> : <FileText size={18} />}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-black">{req.title}</h3>
                    {req.required && (
                      <span className="rounded-full bg-rose-50 px-2 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-rose-600">
                        Requerido
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs font-medium leading-relaxed text-slate-500">
                    {req.help}
                  </p>

                  {related.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {related.map((doc) => (
                        <div
                          key={doc.secuencial}
                          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-white px-3 py-2"
                        >
                          <span className="min-w-0 truncate text-xs font-bold text-slate-700">
                            {doc.nombre_archivo}
                          </span>
                          <button
                            type="button"
                            onClick={() => onDelete(doc.secuencial)}
                            className="shrink-0 text-rose-600"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                    <input
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg"
                      onChange={(e) =>
                        setSelectedFiles((current) => ({
                          ...current,
                          [key]: e.target.files?.[0] || null,
                        }))
                      }
                      className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      disabled={saving || !selectedFiles[key]}
                      onClick={() => onUpload(req)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-2 text-xs font-black text-white disabled:opacity-40"
                    >
                      <UploadCloud size={14} />
                      Cargar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {blocked && (
        <Message tone="warning">
          Existe un cambio de ruta pendiente. Los documentos pueden cargarse,
          pero el expediente no será validado hasta que la revisión profesional
          resuelva esa condición.
        </Message>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-black"
        >
          Documentos guardados automáticamente
        </button>
      </div>
    </div>
  );
}

function ReviewStep({
  data,
  reviewConfirmed,
  setReviewConfirmed,
  privacyConfirmed,
  setPrivacyConfirmed,
  saving,
  onValidate,
  readyForScvs,
  scvsNumber,
  setScvsNumber,
  onRegisterScvs,
  routeBlocked,
}: {
  data: ProcessData | null;
  reviewConfirmed: boolean;
  setReviewConfirmed: (value: boolean) => void;
  privacyConfirmed: boolean;
  setPrivacyConfirmed: (value: boolean) => void;
  saving: boolean;
  onValidate: () => void;
  readyForScvs: boolean;
  scvsNumber: string;
  setScvsNumber: (value: string) => void;
  onRegisterScvs: () => void;
  routeBlocked: boolean;
}) {
  const blockingTasks = (data?.tareas || []).filter(
    (task) => task.bloqueo && task.estado === "PENDING"
  );

  return (
    <div className="space-y-7">
      <SectionTitle
        title="Resumen del expediente"
        text="Revisa la información antes de validar. NoPay solo marcará el expediente como listo cuando las verificaciones internas se cumplan."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Summary
          label="Compañía"
          value={data?.empresa?.denominacion || data?.nombre_empresa || "—"}
        />
        <Summary
          label="Ruta"
          value={routeNames[data?.route_code || ""] || data?.route_code || "—"}
        />
        <Summary
          label="Capital"
          value={`USD ${money(data?.empresa?.capital)}`}
        />
        <Summary
          label="Accionistas"
          value={String(data?.accionistas?.length || 0)}
        />
        <Summary
          label="Representantes"
          value={String(data?.representantes?.length || 0)}
        />
        <Summary
          label="Documentos"
          value={`${data?.documentos?.length || 0} cargados`}
        />
      </div>

      <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
          Checklist antes de validar
        </p>
        <div className="mt-4 space-y-2">
          <ReviewLine
            ok={!!data?.empresa?.denominacion}
            text="Datos de compañía registrados"
          />
          <ReviewLine
            ok={(data?.accionistas?.length || 0) > 0}
            text="Accionistas registrados"
          />
          <ReviewLine
            ok={Math.abs(
              (data?.accionistas || []).reduce(
                (sum, s) => sum + Number(s.porcentaje || 0),
                0
              ) - 100
            ) < 0.0001}
            text="Participaciones suman 100 %"
          />
          <ReviewLine
            ok={(data?.representantes?.length || 0) > 0}
            text="Representación legal registrada"
          />
          <ReviewLine
            ok={(data?.document_checklist || [])
              .filter((r) => r.required)
              .every((r) => r.uploaded)}
            text="Documentos requeridos cargados"
          />
          <ReviewLine
            ok={!routeBlocked}
            text="Sin cambio de ruta pendiente"
          />
        </div>
      </div>

      {blockingTasks.length > 0 && (
        <div className="space-y-3">
          <SectionTitle
            title="Acciones pendientes"
            text="Estas tareas bloquean el avance hasta que se resuelvan."
          />
          {blockingTasks.map((task) => (
            <div key={task.secuencial}>
              <Message tone="warning">
                <strong>{task.titulo}.</strong> {task.descripcion}
              </Message>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-3">
        <CheckRow
          checked={reviewConfirmed}
          onChange={setReviewConfirmed}
          title="Confirmación de información"
          text="He revisado denominación, accionistas, participaciones, capital, representantes, actividad y documentos."
        />

        <CheckRow
          checked={privacyConfirmed}
          onChange={setPrivacyConfirmed}
          title="Privacidad y tratamiento"
          text="Confirmo el tratamiento de los datos necesarios para preparar y gestionar este expediente conforme al aviso de privacidad de NoPay."
        />
      </div>

      <button
        type="button"
        disabled={saving || routeBlocked}
        onClick={onValidate}
        className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-black text-white disabled:opacity-40"
      >
        {saving ? <Loader2 size={17} className="animate-spin" /> : <ShieldCheck size={17} />}
        Validar expediente
      </button>

      {readyForScvs && (
        <div className="overflow-hidden rounded-[30px] border border-emerald-200 bg-emerald-50/50">
          <div className="p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                <BadgeCheck size={22} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-emerald-700">
                  Expediente preparado
                </p>
                <h3 className="mt-1 text-2xl font-black tracking-tight">
                  Tu expediente está listo para continuar en SCVS
                </h3>
                <p className="mt-2 max-w-3xl text-sm font-medium leading-relaxed text-slate-600">
                  La autenticación, firma y presentación final se realizan
                  personalmente en el portal oficial. NoPay nunca solicitará tu
                  contraseña SCVS ni custodiará tu clave privada.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SCVS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white"
              >
                <ExternalLink size={16} />
                Abrir portal oficial SCVS
              </a>
            </div>

            <div className="mt-6 rounded-[22px] border border-emerald-200 bg-white p-5">
              <div className="flex items-center gap-2">
                <LockKeyhole size={16} className="text-emerald-600" />
                <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500">
                  Después de presentar
                </p>
              </div>

              <p className="mt-2 text-sm font-medium text-slate-600">
                Registra aquí el número de trámite generado por SCVS para que
                NoPay pueda mantener el seguimiento del expediente.
              </p>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <Input
                  value={scvsNumber}
                  onChange={(e) => setScvsNumber(e.target.value)}
                  placeholder="Número de trámite SCVS"
                />
                <button
                  type="button"
                  disabled={saving || !scvsNumber.trim()}
                  onClick={onRegisterScvs}
                  className="shrink-0 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black text-white disabled:opacity-40"
                >
                  Registrar trámite
                </button>
              </div>
            </div>

            {data?.empresa?.scvs_process_number && (
              <div className="mt-4 rounded-2xl bg-emerald-100/70 p-4 text-sm font-black text-emerald-900">
                Trámite SCVS registrado: {data.empresa.scvs_process_number}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function requirementKey(req: DocumentRequirement) {
  return `${req.code}:${req.shareholder_id || 0}`;
}

function Message({
  tone,
  children,
}: {
  tone: "success" | "warning" | "danger" | "info";
  children: ReactNode;
}) {
  const map = {
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
    danger: "border-rose-200 bg-rose-50 text-rose-700",
    info: "border-cyan-200 bg-cyan-50 text-cyan-800",
  };

  return (
    <div
      className={`flex gap-3 rounded-[22px] border p-4 text-sm font-semibold leading-relaxed ${map[tone]}`}
    >
      <Info size={17} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}

function SectionTitle({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h3 className="text-lg font-black tracking-tight">{title}</h3>
      <p className="mt-1 text-sm font-medium leading-relaxed text-slate-500">
        {text}
      </p>
    </div>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.14em] text-slate-500">
        {label}
      </span>
      {children}
    </label>
  );
}

function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-semibold outline-none transition focus:border-slate-400 disabled:bg-slate-100 ${
        props.className || ""
      }`}
    />
  );
}

function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-semibold outline-none transition focus:border-slate-400 ${
        props.className || ""
      }`}
    />
  );
}

function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-semibold outline-none transition focus:border-slate-400 ${
        props.className || ""
      }`}
    />
  );
}

function CheckRow({
  checked,
  onChange,
  title,
  text,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  title: string;
  text: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-[20px] border border-slate-200 bg-white p-4">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4"
      />
      <span>
        <span className="block text-sm font-black">{title}</span>
        <span className="mt-1 block text-xs font-medium leading-relaxed text-slate-500">
          {text}
        </span>
      </span>
    </label>
  );
}

function SaveBar({
  saving,
  label,
  onClick,
}: {
  saving: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <div className="flex justify-end border-t border-slate-100 pt-6">
      <button
        type="button"
        disabled={saving}
        onClick={onClick}
        className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-black text-white disabled:opacity-50"
      >
        {saving ? (
          <Loader2 size={17} className="animate-spin" />
        ) : (
          <Save size={17} />
        )}
        {label}
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

function Metric({
  label,
  value,
  ok,
}: {
  label: string;
  value: string;
  ok: boolean;
}) {
  return (
    <div
      className={[
        "rounded-2xl border p-4",
        ok
          ? "border-emerald-200 bg-emerald-50/60"
          : "border-amber-200 bg-amber-50/60",
      ].join(" ")}
    >
      <p className="text-[9px] font-black uppercase tracking-[0.14em] text-slate-500">
        {label}
      </p>
      <p className="mt-1 text-lg font-black">{value}</p>
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-[9px] font-black uppercase tracking-[0.14em] text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-sm font-black text-slate-900">{value}</p>
    </div>
  );
}

function ReviewLine({ ok, text }: { ok: boolean; text: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white px-3 py-2.5">
      <span
        className={[
          "flex h-6 w-6 items-center justify-center rounded-full",
          ok
            ? "bg-emerald-100 text-emerald-700"
            : "bg-amber-100 text-amber-700",
        ].join(" ")}
      >
        {ok ? <Check size={14} /> : <AlertCircle size={14} />}
      </span>
      <span className="text-xs font-bold text-slate-700">{text}</span>
    </div>
  );
}