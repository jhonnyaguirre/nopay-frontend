"use client";

import {
  useEffect,
  useState,
  type ReactNode,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { useParams } from "next/navigation";
import {
  AlertCircle,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { API_BASE_URL } from "config/apiConfig";

type InviteData = {
  ok: boolean;
  secuencial: number;
  tipo_persona: "NATURAL" | "JURIDICA";
  correo: string;
  estado_invitacion: string;
  identificacion?: string | null;
  tipo_identificacion?: string | null;
  nombres?: string | null;
  apellidos?: string | null;
  razon_social?: string | null;
  nacionalidad?: string | null;
  pais?: string | null;
  telefono?: string | null;
  domicilio?: string | null;
  firma_estado?: string | null;
  datos_adicionales?: Record<string, string>;
  nombre_empresa: string;
  codigo_tramite: string;
};

export default function SasInvitacionPage() {
  const params = useParams();
  const token = String(
    Array.isArray(params?.token) ? params.token[0] : params?.token || ""
  );

  const [data, setData] = useState<InviteData | null>(null);
  const [form, setForm] = useState({
    tipo_persona: "NATURAL" as "NATURAL" | "JURIDICA",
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
    representante_legal: "",
    representante_identificacion: "",
    control_scvs: "",
    existencia_legal: "",
    poder: "",
    ownership_chain: "",
    beneficiarios_finales: "",
    apostilla_legalizacion: "",
    traduccion: "",
    consentimiento_privacidad: false,
    acepta_participacion: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const patch = (key: string, value: unknown) =>
    setForm((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE_URL}/sas-proceso/invitacion/${token}`,
          { cache: "no-store" }
        );
        const payload = await response.json().catch(() => null);

        if (!response.ok) {
          throw new Error(payload?.error || "La invitación no está disponible.");
        }

        setData(payload);
        const extra = payload?.datos_adicionales || {};

        setForm((current) => ({
          ...current,
          tipo_persona: payload.tipo_persona || "NATURAL",
          identificacion: payload.identificacion || "",
          tipo_identificacion: payload.tipo_identificacion || "CEDULA",
          nombres: payload.nombres || "",
          apellidos: payload.apellidos || "",
          razon_social: payload.razon_social || "",
          nacionalidad: payload.nacionalidad || "ECUATORIANA",
          pais: payload.pais || "ECUADOR",
          correo: payload.correo || "",
          telefono: payload.telefono || "",
          domicilio: payload.domicilio || "",
          firma_estado: payload.firma_estado || "SIGNATURE_UNKNOWN",
          representante_legal: extra.representante_legal || "",
          representante_identificacion:
            extra.representante_identificacion || "",
          control_scvs: extra.control_scvs || "",
          existencia_legal: extra.existencia_legal || "",
          poder: extra.poder || "",
          ownership_chain: extra.ownership_chain || "",
          beneficiarios_finales: extra.beneficiarios_finales || "",
          apostilla_legalizacion: extra.apostilla_legalizacion || "",
          traduccion: extra.traduccion || "",
        }));
      } catch (e: any) {
        setError(e?.message || "No se pudo abrir la invitación.");
      } finally {
        setLoading(false);
      }
    };

    if (token) void load();
  }, [token]);

  const submit = async () => {
    try {
      setSaving(true);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/sas-proceso/invitacion/${token}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tipo_persona: form.tipo_persona,
            identificacion: form.identificacion,
            tipo_identificacion: form.tipo_identificacion,
            nombres: form.nombres,
            apellidos: form.apellidos,
            razon_social: form.razon_social,
            nacionalidad: form.nacionalidad,
            pais: form.pais,
            correo: form.correo,
            telefono: form.telefono,
            domicilio: form.domicilio,
            firma_estado: form.firma_estado,
            consentimiento_privacidad: form.consentimiento_privacidad,
            acepta_participacion: form.acepta_participacion,
            datos_adicionales: {
              representante_legal: form.representante_legal,
              representante_identificacion:
                form.representante_identificacion,
              control_scvs: form.control_scvs,
              existencia_legal: form.existencia_legal,
              poder: form.poder,
              ownership_chain: form.ownership_chain,
              beneficiarios_finales: form.beneficiarios_finales,
              apostilla_legalizacion: form.apostilla_legalizacion,
              traduccion: form.traduccion,
            },
          }),
        }
      );

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(payload?.error || "No se pudieron guardar tus datos.");
      }

      setDone(true);
    } catch (e: any) {
      setError(e?.message || "No se pudieron guardar tus datos.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FBFBFE] px-5 py-12 text-slate-950">
      <div className="mx-auto max-w-3xl">
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
            <ShieldCheck size={22} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
              NoPay · invitación segura
            </p>
            <h1 className="text-2xl font-black tracking-tight">
              Participación en constitución SAS
            </h1>
          </div>
        </div>

        {loading && (
          <div className="flex items-center gap-3 rounded-[28px] border border-slate-200 bg-white p-7 font-bold text-slate-500">
            <Loader2 className="animate-spin" size={20} />
            Validando invitación...
          </div>
        )}

        {error && (
          <div className="rounded-[24px] border border-rose-200 bg-rose-50 p-5 text-sm font-semibold text-rose-700">
            <div className="flex gap-3">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          </div>
        )}

        {!loading && data && !done && (
          <>
            <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                  <Building2 size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                    Te han invitado a
                  </p>
                  <h2 className="mt-1 text-2xl font-black tracking-tight">
                    {data.nombre_empresa}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-slate-500">
                    Completa únicamente tus propios datos. El creador del
                    expediente no necesita conocer ni escribir información que
                    puedes proporcionar directamente.
                  </p>
                </div>
              </div>
            </section>

            <section className="mt-5 rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <UserRound size={20} />
                <h3 className="text-xl font-black">Tus datos</h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Tipo">
                  <Select
                    value={form.tipo_persona}
                    onChange={(e) => patch("tipo_persona", e.target.value)}
                  >
                    <option value="NATURAL">Persona natural</option>
                    <option value="JURIDICA">Persona jurídica</option>
                  </Select>
                </Field>

                <Field label="Tipo identificación">
                  <Select
                    value={form.tipo_identificacion}
                    onChange={(e) =>
                      patch("tipo_identificacion", e.target.value)
                    }
                  >
                    <option value="CEDULA">Cédula</option>
                    <option value="PASAPORTE">Pasaporte</option>
                    <option value="RUC">RUC</option>
                    <option value="OTRO">Otro</option>
                  </Select>
                </Field>

                <Field label="Identificación">
                  <Input
                    value={form.identificacion}
                    onChange={(e) => patch("identificacion", e.target.value)}
                  />
                </Field>

                {form.tipo_persona === "NATURAL" ? (
                  <>
                    <Field label="Nombres">
                      <Input
                        value={form.nombres}
                        onChange={(e) => patch("nombres", e.target.value)}
                      />
                    </Field>
                    <Field label="Apellidos">
                      <Input
                        value={form.apellidos}
                        onChange={(e) => patch("apellidos", e.target.value)}
                      />
                    </Field>
                    <Field label="Nacionalidad">
                      <Input
                        value={form.nacionalidad}
                        onChange={(e) => patch("nacionalidad", e.target.value)}
                      />
                    </Field>
                  </>
                ) : (
                  <Field label="Razón social" className="sm:col-span-2">
                    <Input
                      value={form.razon_social}
                      onChange={(e) => patch("razon_social", e.target.value)}
                    />
                  </Field>
                )}

                <Field label="País">
                  <Input
                    value={form.pais}
                    onChange={(e) => patch("pais", e.target.value)}
                  />
                </Field>

                <Field label="Correo">
                  <Input
                    type="email"
                    value={form.correo}
                    onChange={(e) => patch("correo", e.target.value)}
                  />
                </Field>

                <Field label="Teléfono">
                  <Input
                    value={form.telefono}
                    onChange={(e) => patch("telefono", e.target.value)}
                  />
                </Field>

                <Field label="Domicilio" className="sm:col-span-2">
                  <Input
                    value={form.domicilio}
                    onChange={(e) => patch("domicilio", e.target.value)}
                  />
                </Field>

                <Field label="Firma electrónica">
                  <Select
                    value={form.firma_estado}
                    onChange={(e) => patch("firma_estado", e.target.value)}
                  >
                    <option value="SIGNATURE_UNKNOWN">No lo sé</option>
                    <option value="SIGNATURE_READY">Tengo firma electrónica válida</option>
                    <option value="AWAITING_SIGNATURE_CERT">Aún no dispongo</option>
                  </Select>
                </Field>
              </div>

              {form.tipo_persona === "JURIDICA" && (
                <div className="mt-6 rounded-[22px] border border-slate-200 bg-slate-50 p-5">
                  <p className="mb-4 text-xs font-black uppercase tracking-[0.16em] text-slate-500">
                    Información de la entidad
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Representante legal">
                      <Input
                        value={form.representante_legal}
                        onChange={(e) =>
                          patch("representante_legal", e.target.value)
                        }
                      />
                    </Field>
                    <Field label="Identificación representante">
                      <Input
                        value={form.representante_identificacion}
                        onChange={(e) =>
                          patch(
                            "representante_identificacion",
                            e.target.value
                          )
                        }
                      />
                    </Field>
                    <Field label="Control / registro SCVS">
                      <Input
                        value={form.control_scvs}
                        onChange={(e) => patch("control_scvs", e.target.value)}
                      />
                    </Field>
                    <Field label="Existencia legal">
                      <Input
                        value={form.existencia_legal}
                        onChange={(e) =>
                          patch("existencia_legal", e.target.value)
                        }
                      />
                    </Field>
                    <Field label="Poder / autorización" className="sm:col-span-2">
                      <Textarea
                        rows={3}
                        value={form.poder}
                        onChange={(e) => patch("poder", e.target.value)}
                      />
                    </Field>
                    <Field label="Cadena societaria" className="sm:col-span-2">
                      <Textarea
                        rows={4}
                        value={form.ownership_chain}
                        onChange={(e) =>
                          patch("ownership_chain", e.target.value)
                        }
                      />
                    </Field>
                    <Field
                      label="Beneficiarios finales"
                      className="sm:col-span-2"
                    >
                      <Textarea
                        rows={3}
                        value={form.beneficiarios_finales}
                        onChange={(e) =>
                          patch("beneficiarios_finales", e.target.value)
                        }
                      />
                    </Field>
                    <Field label="Apostilla / legalización">
                      <Input
                        value={form.apostilla_legalizacion}
                        onChange={(e) =>
                          patch("apostilla_legalizacion", e.target.value)
                        }
                      />
                    </Field>
                    <Field label="Traducción">
                      <Input
                        value={form.traduccion}
                        onChange={(e) => patch("traduccion", e.target.value)}
                      />
                    </Field>
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-3">
                <CheckRow
                  checked={form.consentimiento_privacidad}
                  onChange={(value) =>
                    patch("consentimiento_privacidad", value)
                  }
                  title="Aviso de privacidad"
                  text="Acepto el tratamiento de los datos estrictamente necesarios para este proceso."
                />
                <CheckRow
                  checked={form.acepta_participacion}
                  onChange={(value) => patch("acepta_participacion", value)}
                  title="Aceptación de participación"
                  text="Confirmo mi participación en el proceso societario bajo la información registrada."
                />
              </div>

              <div className="mt-6 rounded-[20px] border border-amber-200 bg-amber-50 p-4 text-xs font-semibold leading-relaxed text-amber-800">
                NoPay no solicita ni almacena archivos P12/PFX, contraseñas de
                firma electrónica ni claves privadas.
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={submit}
                className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 text-sm font-black text-white disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <ShieldCheck size={17} />
                )}
                Guardar mis datos
              </button>
            </section>
          </>
        )}

        {done && (
          <section className="rounded-[30px] border border-emerald-200 bg-emerald-50 p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white">
              <CheckCircle2 size={26} />
            </div>
            <p className="mt-5 text-[10px] font-black uppercase tracking-[0.18em] text-emerald-700">
              Datos registrados
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight">
              Tu información quedó vinculada al expediente
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-slate-600">
              El creador de la constitución verá que completaste tus datos y
              podrá continuar con las siguientes etapas.
            </p>
          </section>
        )}
      </div>
    </main>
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
      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-semibold outline-none focus:border-slate-400"
    />
  );
}

function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-semibold outline-none focus:border-slate-400"
    />
  );
}

function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm font-semibold outline-none focus:border-slate-400"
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