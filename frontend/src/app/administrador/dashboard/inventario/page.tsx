"use client";

import { useEffect, useMemo, useState } from "react";
import { getApiData } from "@/lib/api-client";
import Modal from "@/components/admin/Modal";

type KitStatus = "Activo" | "En Bodega" | "Mantenimiento";

interface Kit {
  id: string;
  type: string;
  school: string;
  teacher: string;
  status: KitStatus;
}

interface Colegio {
  id: number;
  nombre: string;
}

const KIT_TYPES = ["OTTO DIY", "OTTO Humanoid", "OTTO Remix"];
const KIT_STATUSES: KitStatus[] = ["Activo", "En Bodega", "Mantenimiento"];

const BoxIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
    <path d="m3.3 7 8.7 5 8.7-5"/>
    <path d="M12 22V12"/>
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"/>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const statusBadge: Record<KitStatus, string> = {
  Activo: "bg-green-50 text-green-700 border-green-200",
  "En Bodega": "bg-gray-50 text-gray-400 border-gray-100",
  Mantenimiento: "bg-orange-50 text-orange-700 border-orange-200",
};

const inputClass =
  "w-full bg-utem-gray border-2 border-transparent focus:border-utem-dark rounded-xl px-4 py-3 text-base font-bold text-utem-dark outline-none transition-all";
const labelClass = "text-sm font-bold text-utem-dark/70 uppercase tracking-wider mb-1 block";
const submitClass =
  "w-full bg-utem-dark hover:bg-black text-white font-bold text-base px-6 py-4 rounded-xl shadow-lg transition-all mt-4";

interface KitFormData {
  type: string;
  school: string;
  teacher: string;
  status: KitStatus;
}

function KitForm({
  initial,
  colegios,
  onSubmit,
  loading,
  error,
}: {
  initial: KitFormData;
  colegios: Colegio[];
  onSubmit: (data: KitFormData) => void;
  loading: boolean;
  error: string | null;
}) {
  const [form, setForm] = useState<KitFormData>(initial);
  function set(field: keyof KitFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }} className="flex flex-col gap-4">
      <div>
        <label className={labelClass}>Tipo</label>
        <select className={inputClass} value={form.type} onChange={(e) => set("type", e.target.value)} required>
          {KIT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label className={labelClass}>Colegio</label>
        <select className={inputClass} value={form.school} onChange={(e) => set("school", e.target.value)} required>
          <option value="">Seleccionar colegio…</option>
          {colegios.map((c) => <option key={c.id} value={c.nombre}>{c.nombre}</option>)}
          <option value="UTEM HUB">UTEM HUB</option>
        </select>
      </div>
      <div>
        <label className={labelClass}>Docente</label>
        <input className={inputClass} value={form.teacher} onChange={(e) => set("teacher", e.target.value)} required placeholder="Nombre del docente" />
      </div>
      <div>
        <label className={labelClass}>Estado</label>
        <select className={inputClass} value={form.status} onChange={(e) => set("status", e.target.value as KitStatus)}>
          {KIT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
      <button type="submit" className={submitClass} disabled={loading}>{loading ? "Guardando…" : "Guardar"}</button>
    </form>
  );
}

interface BatchFormData {
  prefix: string;
  count: number;
  type: string;
  school: string;
  teacher: string;
}

function BatchForm({
  colegios,
  firstSeq,
  onSubmit,
  loading,
  error,
  success,
}: {
  colegios: Colegio[];
  firstSeq: number;
  onSubmit: (data: BatchFormData) => void;
  loading: boolean;
  error: string | null;
  success: string | null;
}) {
  const [form, setForm] = useState<BatchFormData>({
    prefix: "RC",
    count: 10,
    type: "OTTO DIY",
    school: "",
    teacher: "",
  });

  function set(field: keyof BatchFormData, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const lastSeq = firstSeq + form.count - 1;

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(form); }} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Prefijo</label>
          <input
            className={inputClass}
            value={form.prefix}
            maxLength={4}
            onChange={(e) => set("prefix", e.target.value.toUpperCase())}
            required
            placeholder="RC"
          />
        </div>
        <div>
          <label className={labelClass}>Cantidad</label>
          <input
            className={inputClass}
            type="number"
            min={1}
            max={200}
            value={form.count}
            onChange={(e) => set("count", Number(e.target.value))}
            required
          />
        </div>
      </div>
      <div>
        <label className={labelClass}>Tipo</label>
        <select className={inputClass} value={form.type} onChange={(e) => set("type", e.target.value)}>
          {KIT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label className={labelClass}>Colegio asignado</label>
        <select className={inputClass} value={form.school} onChange={(e) => set("school", e.target.value)} required>
          <option value="">Seleccionar colegio…</option>
          {colegios.map((c) => <option key={c.id} value={c.nombre}>{c.nombre}</option>)}
          <option value="UTEM HUB">UTEM HUB</option>
        </select>
      </div>
      <div>
        <label className={labelClass}>Docente responsable</label>
        <input className={inputClass} value={form.teacher} onChange={(e) => set("teacher", e.target.value)} required placeholder="Nombre del docente" />
      </div>

      {/* Preview */}
      {form.prefix && form.count > 0 && (
        <div className="bg-utem-dark/5 rounded-xl px-4 py-3">
          <p className="text-[11px] font-black text-utem-dark/60 uppercase tracking-widest mb-1">Vista previa</p>
          <p className="text-sm font-bold text-utem-dark">
            Se generarán <span className="text-utem-innova">{form.count}</span> kits con IDs{" "}
            <span className="font-mono">{form.prefix}-{firstSeq}</span> →{" "}
            <span className="font-mono">{form.prefix}-{lastSeq}</span>
          </p>
        </div>
      )}

      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
      {success && <p className="text-sm font-bold text-green-600">{success}</p>}
      <button type="submit" className={submitClass} disabled={loading}>
        {loading ? "Generando…" : `Generar ${form.count} kits`}
      </button>
    </form>
  );
}

const EMPTY_KIT: KitFormData = { type: "OTTO DIY", school: "", teacher: "", status: "En Bodega" };

export default function InventarioPage() {
  const [kits, setKits] = useState<Kit[]>([]);
  const [colegios, setColegios] = useState<Colegio[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [mutError, setMutError] = useState<string | null>(null);
  const [batchSuccess, setBatchSuccess] = useState<string | null>(null);

  const [modalCreate, setModalCreate] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);
  const [modalDelete, setModalDelete] = useState(false);
  const [modalBatch, setModalBatch] = useState(false);
  const [editTarget, setEditTarget] = useState<Kit | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Kit | null>(null);

  const stats = useMemo(() => {
    const total = kits.length;
    const activo = kits.filter((k) => k.status === "Activo").length;
    const bodega = kits.filter((k) => k.status === "En Bodega").length;
    const mant = kits.filter((k) => k.status === "Mantenimiento").length;
    return { total, activo, bodega, mant };
  }, [kits]);

  // Estimate next seq from current max ID
  const nextSeq = useMemo(() => {
    let max = 1404;
    for (const k of kits) {
      const parts = k.id.split("-");
      const n = Number(parts[parts.length - 1]);
      if (!isNaN(n) && n > max) max = n;
    }
    return max + 1;
  }, [kits]);

  async function loadKits(): Promise<void> {
    const response = await getApiData<{ kits: Kit[] }>("/api/admin/kits");
    setKits(response.kits);
  }

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        const [, colegiosData] = await Promise.all([
          loadKits(),
          getApiData<Colegio[]>("/api/admin/colegios"),
        ]);
        if (!mounted) return;
        setColegios(colegiosData);
      } catch {
        if (!mounted) return;
        setError("No se pudo cargar inventario.");
      }
    }
    void load();
    return () => { mounted = false; };
  }, []);

  async function handleCreate(data: KitFormData): Promise<void> {
    setLoading(true);
    setMutError(null);
    try {
      const res = await fetch("/api/admin/kits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) { const j = (await res.json()) as { error?: string }; throw new Error(j.error ?? "Error"); }
      await loadKits();
      setModalCreate(false);
    } catch (e) {
      setMutError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  async function handleEdit(data: KitFormData): Promise<void> {
    if (!editTarget) return;
    setLoading(true);
    setMutError(null);
    try {
      const res = await fetch(`/api/admin/kits/${editTarget.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) { const j = (await res.json()) as { error?: string }; throw new Error(j.error ?? "Error"); }
      await loadKits();
      setModalEdit(false);
      setEditTarget(null);
    } catch (e) {
      setMutError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(): Promise<void> {
    if (!deleteTarget) return;
    setLoading(true);
    setMutError(null);
    try {
      const res = await fetch(`/api/admin/kits/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) { const j = (await res.json()) as { error?: string }; throw new Error(j.error ?? "Error"); }
      await loadKits();
      setModalDelete(false);
      setDeleteTarget(null);
    } catch (e) {
      setMutError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  async function handleBatch(data: BatchFormData): Promise<void> {
    setLoading(true);
    setMutError(null);
    setBatchSuccess(null);
    try {
      const res = await fetch("/api/admin/kits/batch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) { const j = (await res.json()) as { error?: string }; throw new Error(j.error ?? "Error"); }
      const j = (await res.json()) as { data: { count: number } };
      await loadKits();
      setBatchSuccess(`Se generaron ${j.data.count} kits exitosamente.`);
    } catch (e) {
      setMutError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 flex flex-col space-y-10">
      {/* Header */}
      <div className="flex justify-between items-center bg-gray-50/50 p-8 rounded-[2rem] border border-gray-100">
        <div>
          <h1 className="text-3xl font-black font-[var(--font-outfit)] text-utem-dark tracking-tighter uppercase underline decoration-utem-innova underline-offset-8">
            Control de Hardware
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px] mt-2">
            Seguimiento de kits por establecimiento y docente
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => { setMutError(null); setModalCreate(true); }}
            className="bg-white border-2 border-utem-dark text-utem-dark font-black px-6 py-4 rounded-2xl shadow hover:bg-utem-dark hover:text-white transition-all text-xs uppercase tracking-widest flex items-center gap-2"
          >
            <PlusIcon /> Nuevo Kit
          </button>
          <button
            onClick={() => { setMutError(null); setBatchSuccess(null); setModalBatch(true); }}
            className="bg-utem-dark text-white font-black px-8 py-4 rounded-2xl shadow-xl hover:bg-black hover:scale-105 transition-all text-xs uppercase tracking-widest flex items-center gap-2"
          >
            <BoxIcon /> Generar Lote
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 hover:bg-white hover:shadow-xl transition-all">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total</p>
          <p className="text-4xl font-black text-utem-dark">{stats.total}</p>
        </div>
        <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 hover:bg-white hover:shadow-xl transition-all">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Activos</p>
          <p className="text-4xl font-black text-utem-green">{stats.activo}</p>
        </div>
        <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 hover:bg-white hover:shadow-xl transition-all">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">En Bodega</p>
          <p className="text-4xl font-black text-utem-innova">{stats.bodega}</p>
        </div>
        <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 hover:bg-white hover:shadow-xl transition-all">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Mantenimiento</p>
          <p className="text-4xl font-black text-orange-500">{stats.mant}</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto px-2">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-gray-50">
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Hash ID</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Modelo</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Lugar de Misión</th>
              <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Estado</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {kits.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-sm font-bold text-gray-400">
                  {error ?? "Cargando..."}
                </td>
              </tr>
            ) : (
              kits.map((kit) => (
                <tr key={kit.id} className="hover:bg-gray-50/50 transition-all font-medium">
                  <td className="px-6 py-6">
                    <span className="font-mono text-[13px] font-black text-utem-innova tracking-[0.1em]">{kit.id}</span>
                  </td>
                  <td className="px-6 py-6 text-gray-500 font-bold uppercase text-xs">{kit.type}</td>
                  <td className="px-6 py-6">
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-utem-dark">{kit.school}</span>
                      <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{kit.teacher}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span className={`inline-flex items-center gap-2 text-[10px] font-black px-3 py-1.5 rounded-lg border uppercase tracking-[0.1em] ${statusBadge[kit.status]}`}>
                      <CheckIcon /> {kit.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-right flex items-center justify-end gap-4">
                    <button
                      onClick={() => { setMutError(null); setEditTarget(kit); setModalEdit(true); }}
                      className="text-gray-400 hover:text-utem-dark transition-colors font-black text-[11px] uppercase tracking-widest"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => { setMutError(null); setDeleteTarget(kit); setModalDelete(true); }}
                      className="text-red-400 hover:text-red-600 font-black text-[11px] uppercase tracking-widest transition-colors"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {error && <p className="text-sm font-bold text-red-500">{error}</p>}

      {/* Create modal */}
      <Modal open={modalCreate} onClose={() => setModalCreate(false)} title="Nuevo Kit" size="md">
        <KitForm initial={EMPTY_KIT} colegios={colegios} onSubmit={(d) => void handleCreate(d)} loading={loading} error={mutError} />
      </Modal>

      {/* Edit modal */}
      <Modal open={modalEdit} onClose={() => { setModalEdit(false); setEditTarget(null); }} title="Editar Kit" size="md">
        {editTarget && (
          <KitForm
            initial={{ type: editTarget.type, school: editTarget.school, teacher: editTarget.teacher, status: editTarget.status }}
            colegios={colegios}
            onSubmit={(d) => void handleEdit(d)}
            loading={loading}
            error={mutError}
          />
        )}
      </Modal>

      {/* Delete modal */}
      <Modal open={modalDelete} onClose={() => { setModalDelete(false); setDeleteTarget(null); }} title="Eliminar Kit" size="sm">
        <div className="flex flex-col gap-6">
          <p className="text-base font-bold text-utem-dark">
            ¿Eliminar el kit <span className="font-mono font-black text-utem-innova">{deleteTarget?.id}</span>?
            Esta acción no se puede deshacer.
          </p>
          {mutError && <p className="text-sm font-bold text-red-500">{mutError}</p>}
          <div className="flex gap-3">
            <button onClick={() => { setModalDelete(false); setDeleteTarget(null); }} className="flex-1 border-2 border-gray-200 text-gray-500 font-bold px-4 py-3 rounded-xl hover:border-gray-400 transition-all">Cancelar</button>
            <button onClick={() => void handleDelete()} disabled={loading} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-3 rounded-xl shadow transition-all">{loading ? "Eliminando…" : "Sí, eliminar"}</button>
          </div>
        </div>
      </Modal>

      {/* Batch modal */}
      <Modal open={modalBatch} onClose={() => { setModalBatch(false); setBatchSuccess(null); }} title="Generar Lote de Kits" size="md">
        <BatchForm colegios={colegios} firstSeq={nextSeq} onSubmit={(d) => void handleBatch(d)} loading={loading} error={mutError} success={batchSuccess} />
      </Modal>
    </div>
  );
}
