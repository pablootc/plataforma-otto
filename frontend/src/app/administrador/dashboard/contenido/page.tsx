"use client";

import { useEffect, useState } from "react";
import { getApiData } from "@/lib/api-client";
import Modal from "@/components/admin/Modal";

// ─── Types ────────────────────────────────────────────────────────────────────

type ActividadTipo = "Armado" | "Programación" | "Desafío" | "Matemáticas" | "Ciencias";
type NivelEtario = "parvularia" | "basica_inicial" | "basica_media";

interface Actividad {
  id: number;
  titulo: string;
  tipo: ActividadTipo;
  nivel_etario: NivelEtario;
  duracion_min: number;
  objetivo_aprendizaje: string;
  activa: boolean;
}

interface Resource {
  id: number;
  title: string;
  type: "PDF" | "DOCX" | "MP4";
  size: string;
  date: string;
  level: string;
  category: string;
  downloads: number;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const ACTIVIDAD_TIPOS: ActividadTipo[] = ["Armado", "Programación", "Desafío", "Matemáticas", "Ciencias"];
const NIVELES: { value: NivelEtario; label: string }[] = [
  { value: "parvularia", label: "Parvularia (4–6)" },
  { value: "basica_inicial", label: "Básica Inicial (7–9)" },
  { value: "basica_media", label: "Básica Media (10–12)" },
];
const RESOURCE_TYPES: Array<"PDF" | "DOCX" | "MP4"> = ["PDF", "DOCX", "MP4"];
const RESOURCE_CATEGORIES = ["Manuales y Guías", "Tutoriales", "Recursos Externos"];

// ─── Styles ───────────────────────────────────────────────────────────────────

const inputClass =
  "w-full bg-utem-gray border-2 border-transparent focus:border-utem-dark rounded-xl px-4 py-3 text-base font-bold text-utem-dark outline-none transition-all";
const labelClass = "text-sm font-bold text-utem-dark/70 uppercase tracking-wider mb-1 block";
const submitClass =
  "w-full bg-utem-dark hover:bg-black text-white font-bold text-base px-6 py-4 rounded-xl shadow-lg transition-all mt-4";

// ─── Badge helpers ─────────────────────────────────────────────────────────────

const tipoBadgeColor: Record<ActividadTipo, string> = {
  Armado: "bg-blue-100 text-blue-700",
  "Programación": "bg-purple-100 text-purple-700",
  Desafío: "bg-orange-100 text-orange-700",
  Matemáticas: "bg-green-100 text-green-700",
  Ciencias: "bg-teal-100 text-teal-700",
};

const nivelLabel: Record<NivelEtario, string> = {
  parvularia: "Parvularia",
  basica_inicial: "Básica Inicial",
  basica_media: "Básica Media",
};

// ─── Icons ────────────────────────────────────────────────────────────────────

const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const FileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

// ─── Actividad Form ───────────────────────────────────────────────────────────

interface ActividadFormData {
  titulo: string;
  tipo: ActividadTipo;
  nivel_etario: NivelEtario;
  duracion_min: number;
  objetivo_aprendizaje: string;
  activa: boolean;
}

const EMPTY_ACTIVIDAD: ActividadFormData = {
  titulo: "",
  tipo: "Armado",
  nivel_etario: "basica_inicial",
  duracion_min: 45,
  objetivo_aprendizaje: "",
  activa: true,
};

function ActividadForm({
  initial,
  onSubmit,
  loading,
  error,
}: {
  initial: ActividadFormData;
  onSubmit: (data: ActividadFormData) => void;
  loading: boolean;
  error: string | null;
}) {
  const [form, setForm] = useState<ActividadFormData>(initial);
  function set<K extends keyof ActividadFormData>(field: K, value: ActividadFormData[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }} className="flex flex-col gap-4">
      <div>
        <label className={labelClass}>Título</label>
        <input className={inputClass} value={form.titulo} onChange={(e) => set("titulo", e.target.value)} required placeholder="Nombre de la actividad" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Tipo</label>
          <select className={inputClass} value={form.tipo} onChange={(e) => set("tipo", e.target.value as ActividadTipo)}>
            {ACTIVIDAD_TIPOS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Nivel Etario</label>
          <select className={inputClass} value={form.nivel_etario} onChange={(e) => set("nivel_etario", e.target.value as NivelEtario)}>
            {NIVELES.map((n) => <option key={n.value} value={n.value}>{n.label}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className={labelClass}>Duración (minutos)</label>
        <input className={inputClass} type="number" min={5} max={300} value={form.duracion_min} onChange={(e) => set("duracion_min", Number(e.target.value))} required />
      </div>
      <div>
        <label className={labelClass}>Objetivo de Aprendizaje</label>
        <textarea className={`${inputClass} resize-none`} rows={3} value={form.objetivo_aprendizaje} onChange={(e) => set("objetivo_aprendizaje", e.target.value)} required placeholder="El estudiante será capaz de…" />
      </div>
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={form.activa} onChange={(e) => set("activa", e.target.checked)} className="w-4 h-4 accent-utem-dark" />
        <span className="text-sm font-bold text-utem-dark/70 uppercase tracking-wider">Activa</span>
      </label>
      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
      <button type="submit" className={submitClass} disabled={loading}>{loading ? "Guardando…" : "Guardar"}</button>
    </form>
  );
}

// ─── Resource Form ────────────────────────────────────────────────────────────

interface ResourceFormData {
  title: string;
  type: "PDF" | "DOCX" | "MP4";
  level: string;
  category: string;
  size: string;
}

const EMPTY_RESOURCE: ResourceFormData = { title: "", type: "PDF", level: "", category: "Manuales y Guías", size: "" };

function ResourceForm({
  initial,
  onSubmit,
  loading,
  error,
}: {
  initial: ResourceFormData;
  onSubmit: (data: ResourceFormData) => void;
  loading: boolean;
  error: string | null;
}) {
  const [form, setForm] = useState<ResourceFormData>(initial);
  function set<K extends keyof ResourceFormData>(field: K, value: ResourceFormData[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }} className="flex flex-col gap-4">
      <div>
        <label className={labelClass}>Título</label>
        <input className={inputClass} value={form.title} onChange={(e) => set("title", e.target.value)} required placeholder="Nombre del recurso" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Tipo</label>
          <select className={inputClass} value={form.type} onChange={(e) => set("type", e.target.value as "PDF" | "DOCX" | "MP4")}>
            {RESOURCE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Categoría</label>
          <select className={inputClass} value={form.category} onChange={(e) => set("category", e.target.value)}>
            {RESOURCE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className={labelClass}>Nivel / Audiencia</label>
        <input className={inputClass} value={form.level} onChange={(e) => set("level", e.target.value)} required placeholder="Ej: Sexto año, Docentes…" />
      </div>
      <div>
        <label className={labelClass}>Tamaño estimado (opcional)</label>
        <input className={inputClass} value={form.size} onChange={(e) => set("size", e.target.value)} placeholder="Ej: 3.2 MB" />
      </div>
      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
      <button type="submit" className={submitClass} disabled={loading}>{loading ? "Guardando…" : "Guardar"}</button>
    </form>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

type Tab = "actividades" | "recursos";

export default function ContenidoPage() {
  const [activeTab, setActiveTab] = useState<Tab>("actividades");

  // Actividades state
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const [actLoading, setActLoading] = useState(false);
  const [actError, setActError] = useState<string | null>(null);
  const [actMutError, setActMutError] = useState<string | null>(null);
  const [modalActCreate, setModalActCreate] = useState(false);
  const [modalActEdit, setModalActEdit] = useState(false);
  const [modalActDelete, setModalActDelete] = useState(false);
  const [actEditTarget, setActEditTarget] = useState<Actividad | null>(null);
  const [actDeleteTarget, setActDeleteTarget] = useState<Actividad | null>(null);

  // Resources state
  const [resources, setResources] = useState<Resource[]>([]);
  const [resLoading, setResLoading] = useState(false);
  const [resError, setResError] = useState<string | null>(null);
  const [resMutError, setResMutError] = useState<string | null>(null);
  const [modalResCreate, setModalResCreate] = useState(false);
  const [modalResEdit, setModalResEdit] = useState(false);
  const [modalResDelete, setModalResDelete] = useState(false);
  const [resEditTarget, setResEditTarget] = useState<Resource | null>(null);
  const [resDeleteTarget, setResDeleteTarget] = useState<Resource | null>(null);

  async function loadActividades(): Promise<void> {
    const data = await getApiData<Actividad[]>("/api/admin/actividades");
    setActividades(data);
  }

  async function loadResources(): Promise<void> {
    try {
      const data = await getApiData<Resource[]>("/api/admin/resources");
      setResources(data);
      setResError(null);
    } catch {
      setResError("No se pudieron cargar los recursos.");
    }
  }

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        await Promise.all([loadActividades(), loadResources()]);
      } catch {
        if (!mounted) return;
        setActError("No se pudo cargar contenido.");
      }
    }
    void load();
    return () => { mounted = false; };
  }, []);

  // ── Actividad mutations ──────────────────────────────────────────────────────

  async function handleActCreate(data: ActividadFormData): Promise<void> {
    setActLoading(true); setActMutError(null);
    try {
      const res = await fetch("/api/admin/actividades", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) { const j = (await res.json()) as { error?: string }; throw new Error(j.error ?? "Error"); }
      await loadActividades();
      setModalActCreate(false);
    } catch (e) { setActMutError(e instanceof Error ? e.message : "Error"); }
    finally { setActLoading(false); }
  }

  async function handleActEdit(data: ActividadFormData): Promise<void> {
    if (!actEditTarget) return;
    setActLoading(true); setActMutError(null);
    try {
      const res = await fetch(`/api/admin/actividades/${actEditTarget.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) { const j = (await res.json()) as { error?: string }; throw new Error(j.error ?? "Error"); }
      await loadActividades();
      setModalActEdit(false); setActEditTarget(null);
    } catch (e) { setActMutError(e instanceof Error ? e.message : "Error"); }
    finally { setActLoading(false); }
  }

  async function handleActDelete(): Promise<void> {
    if (!actDeleteTarget) return;
    setActLoading(true); setActMutError(null);
    try {
      const res = await fetch(`/api/admin/actividades/${actDeleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) { const j = (await res.json()) as { error?: string }; throw new Error(j.error ?? "Error"); }
      await loadActividades();
      setModalActDelete(false); setActDeleteTarget(null);
    } catch (e) { setActMutError(e instanceof Error ? e.message : "Error"); }
    finally { setActLoading(false); }
  }

  // ── Resource mutations ───────────────────────────────────────────────────────

  async function handleResCreate(data: ResourceFormData): Promise<void> {
    setResLoading(true); setResMutError(null);
    try {
      const res = await fetch("/api/admin/resources", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) { const j = (await res.json()) as { error?: string }; throw new Error(j.error ?? "Error"); }
      await loadResources();
      setModalResCreate(false);
    } catch (e) { setResMutError(e instanceof Error ? e.message : "Error"); }
    finally { setResLoading(false); }
  }

  async function handleResEdit(data: ResourceFormData): Promise<void> {
    if (!resEditTarget) return;
    setResLoading(true); setResMutError(null);
    try {
      const res = await fetch(`/api/admin/resources/${resEditTarget.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) { const j = (await res.json()) as { error?: string }; throw new Error(j.error ?? "Error"); }
      await loadResources();
      setModalResEdit(false); setResEditTarget(null);
    } catch (e) { setResMutError(e instanceof Error ? e.message : "Error"); }
    finally { setResLoading(false); }
  }

  async function handleResDelete(): Promise<void> {
    if (!resDeleteTarget) return;
    setResLoading(true); setResMutError(null);
    try {
      const res = await fetch(`/api/admin/resources/${resDeleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) { const j = (await res.json()) as { error?: string }; throw new Error(j.error ?? "Error"); }
      await loadResources();
      setModalResDelete(false); setResDeleteTarget(null);
    } catch (e) { setResMutError(e instanceof Error ? e.message : "Error"); }
    finally { setResLoading(false); }
  }

  return (
    <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 flex flex-col space-y-10">
      {/* Header */}
      <div className="flex justify-between items-start bg-gray-50/50 p-8 rounded-[2rem] border border-gray-100">
        <div>
          <h1 className="text-3xl font-black font-[var(--font-outfit)] text-utem-dark tracking-tighter uppercase underline decoration-utem-green underline-offset-8">
            Contenido Maestro
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px] mt-2">
            Gestión de actividades y material pedagógico
          </p>
        </div>
        <div className="flex gap-2">
          {activeTab === "actividades" ? (
            <button
              onClick={() => { setActMutError(null); setModalActCreate(true); }}
              className="bg-utem-dark text-white font-black px-6 py-4 rounded-2xl shadow-xl hover:bg-black hover:scale-105 transition-all text-xs uppercase tracking-widest flex items-center gap-2"
            >
              <PlusIcon /> Nueva Actividad
            </button>
          ) : (
            <button
              onClick={() => { setResMutError(null); setModalResCreate(true); }}
              className="bg-utem-dark text-white font-black px-6 py-4 rounded-2xl shadow-xl hover:bg-black hover:scale-105 transition-all text-xs uppercase tracking-widest flex items-center gap-2"
            >
              <UploadIcon /> Nuevo Recurso
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 px-2">
        {(["actividades", "recursos"] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-[11px] font-black uppercase tracking-widest px-6 py-3 rounded-xl border-2 transition-all ${
              activeTab === tab
                ? "bg-utem-dark text-white border-utem-dark"
                : "bg-gray-50 text-gray-400 border-gray-100 hover:border-utem-dark/30"
            }`}
          >
            {tab === "actividades" ? "Actividades" : "Recursos Pedagógicos"}
          </button>
        ))}
      </div>

      {/* ── Actividades Tab ── */}
      {activeTab === "actividades" && (
        <div className="overflow-x-auto px-2">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-gray-50">
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Título</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Tipo</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Nivel</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Duración</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Estado</th>
                <th className="px-6 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {actividades.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm font-bold text-gray-400">
                    {actError ?? "Cargando actividades…"}
                  </td>
                </tr>
              ) : (
                actividades.map((act) => (
                  <tr key={act.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <span className="font-black text-utem-dark">{act.titulo}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${tipoBadgeColor[act.tipo]}`}>
                        {act.tipo}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-xs font-bold text-gray-500">{nivelLabel[act.nivel_etario]}</span>
                    </td>
                    <td className="px-6 py-5 text-sm font-bold text-gray-400">{act.duracion_min} min</td>
                    <td className="px-6 py-5">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-black px-3 py-1.5 rounded-lg border ${act.activa ? "bg-green-50 text-green-700 border-green-200" : "bg-gray-50 text-gray-400 border-gray-200"}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${act.activa ? "bg-green-500" : "bg-gray-400"}`} />
                        {act.activa ? "Activa" : "Inactiva"}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right flex items-center justify-end gap-4">
                      <button onClick={() => { setActMutError(null); setActEditTarget(act); setModalActEdit(true); }} className="text-utem-innova/60 hover:text-utem-innova font-black text-[11px] uppercase tracking-widest transition-colors">Editar</button>
                      <button onClick={() => { setActMutError(null); setActDeleteTarget(act); setModalActDelete(true); }} className="text-red-400 hover:text-red-600 font-black text-[11px] uppercase tracking-widest transition-colors">Eliminar</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {actError && <p className="mt-4 text-sm font-bold text-red-500">{actError}</p>}
        </div>
      )}

      {/* ── Recursos Tab ── */}
      {activeTab === "recursos" && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-2">
            {resources.length === 0 ? (
              <p className="text-sm font-bold text-gray-400 col-span-3">
                {resError ?? "Cargando recursos…"}
              </p>
            ) : (
              resources.map((m) => (
                <div key={m.id} className="border-2 border-gray-50 p-8 rounded-[2.5rem] bg-gray-50/50 hover:bg-white transition-all shadow-sm hover:shadow-2xl group flex flex-col justify-between">
                  <div>
                    <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center text-white font-black shadow-lg shadow-black/10 group-hover:scale-110 transition-transform ${m.level === "Docentes" ? "bg-utem-dark" : "bg-utem-innova"}`}>
                      <FileIcon />
                    </div>
                    <h3 className="font-black text-xl text-utem-dark leading-tight mb-2 tracking-tight">{m.title}</h3>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">{m.level}</p>
                    <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{m.category} · {m.type}</p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest flex items-center gap-2">
                      <DownloadIcon /> {m.downloads}
                    </span>
                    <div className="flex gap-3">
                      <button onClick={() => { setResMutError(null); setResEditTarget(m); setModalResEdit(true); }} className="text-utem-innova/60 hover:text-utem-innova font-black text-[10px] uppercase tracking-widest transition-colors">Editar</button>
                      <button onClick={() => { setResMutError(null); setResDeleteTarget(m); setModalResDelete(true); }} className="text-red-400 hover:text-red-600 font-black text-[10px] uppercase tracking-widest transition-colors">Eliminar</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          {resError && <p className="mt-4 text-sm font-bold text-red-500">{resError}</p>}
        </div>
      )}

      {/* ── Actividad Modals ── */}
      <Modal open={modalActCreate} onClose={() => setModalActCreate(false)} title="Nueva Actividad" size="md">
        <ActividadForm initial={EMPTY_ACTIVIDAD} onSubmit={(d) => void handleActCreate(d)} loading={actLoading} error={actMutError} />
      </Modal>

      <Modal open={modalActEdit} onClose={() => { setModalActEdit(false); setActEditTarget(null); }} title="Editar Actividad" size="md">
        {actEditTarget && (
          <ActividadForm
            initial={{
              titulo: actEditTarget.titulo,
              tipo: actEditTarget.tipo,
              nivel_etario: actEditTarget.nivel_etario,
              duracion_min: actEditTarget.duracion_min,
              objetivo_aprendizaje: actEditTarget.objetivo_aprendizaje,
              activa: actEditTarget.activa,
            }}
            onSubmit={(d) => void handleActEdit(d)}
            loading={actLoading}
            error={actMutError}
          />
        )}
      </Modal>

      <Modal open={modalActDelete} onClose={() => { setModalActDelete(false); setActDeleteTarget(null); }} title="Eliminar Actividad" size="sm">
        <div className="flex flex-col gap-6">
          <p className="text-base font-bold text-utem-dark">
            ¿Eliminar la actividad <span className="font-black">{actDeleteTarget?.titulo}</span>? Esta acción no se puede deshacer.
          </p>
          {actMutError && <p className="text-sm font-bold text-red-500">{actMutError}</p>}
          <div className="flex gap-3">
            <button onClick={() => { setModalActDelete(false); setActDeleteTarget(null); }} className="flex-1 border-2 border-gray-200 text-gray-500 font-bold px-4 py-3 rounded-xl hover:border-gray-400 transition-all">Cancelar</button>
            <button onClick={() => void handleActDelete()} disabled={actLoading} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-3 rounded-xl shadow transition-all">{actLoading ? "Eliminando…" : "Sí, eliminar"}</button>
          </div>
        </div>
      </Modal>

      {/* ── Resource Modals ── */}
      <Modal open={modalResCreate} onClose={() => setModalResCreate(false)} title="Nuevo Recurso" size="md">
        <ResourceForm initial={EMPTY_RESOURCE} onSubmit={(d) => void handleResCreate(d)} loading={resLoading} error={resMutError} />
      </Modal>

      <Modal open={modalResEdit} onClose={() => { setModalResEdit(false); setResEditTarget(null); }} title="Editar Recurso" size="md">
        {resEditTarget && (
          <ResourceForm
            initial={{
              title: resEditTarget.title,
              type: resEditTarget.type,
              level: resEditTarget.level,
              category: resEditTarget.category,
              size: resEditTarget.size,
            }}
            onSubmit={(d) => void handleResEdit(d)}
            loading={resLoading}
            error={resMutError}
          />
        )}
      </Modal>

      <Modal open={modalResDelete} onClose={() => { setModalResDelete(false); setResDeleteTarget(null); }} title="Eliminar Recurso" size="sm">
        <div className="flex flex-col gap-6">
          <p className="text-base font-bold text-utem-dark">
            ¿Eliminar el recurso <span className="font-black">&quot;{resDeleteTarget?.title}&quot;</span>? Esta acción no se puede deshacer.
          </p>
          {resMutError && <p className="text-sm font-bold text-red-500">{resMutError}</p>}
          <div className="flex gap-3">
            <button onClick={() => { setModalResDelete(false); setResDeleteTarget(null); }} className="flex-1 border-2 border-gray-200 text-gray-500 font-bold px-4 py-3 rounded-xl hover:border-gray-400 transition-all">Cancelar</button>
            <button onClick={() => void handleResDelete()} disabled={resLoading} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-3 rounded-xl shadow transition-all">{resLoading ? "Eliminando…" : "Sí, eliminar"}</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
