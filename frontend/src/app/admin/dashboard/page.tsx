"use client";

import { useCallback, useEffect, useState } from "react";
import { FilterPills } from "@/components/layout/FilterPills";
import { MissionHeader } from "@/components/layout/MissionHeader";
import type {
  HubColegioDto,
  HubCursoDto,
  HubEventoDto,
  HubKitDto,
  HubMonitorDto,
  HubProfesorDto,
  HubRecursoDto,
  HubUsuarioDto,
} from "@/lib/backend/hub-types";
import type { HubMonitorAccesoDto, HubMonitorCreateResult } from "@/lib/backend/monitor-types";

type View = "colegios" | "eventos" | "monitores" | "recursos" | "dotacion";

const RESOURCE_CATEGORIES = ["Todos", "Manuales y Guías", "Tutoriales"] as const;
type EntregaRow = { id: string; kitId: string; monitorNombre: string; entregadoEn: string };

async function hubApi<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, cache: "no-store" });
  if (!res.ok) throw new Error(String(res.status));
  const payload = (await res.json()) as { data: T };
  return payload.data;
}

function cursoLabel(curso: HubCursoDto): string {
  return curso.letra ? `${curso.grado}${curso.letra}` : curso.grado;
}

export default function AdminDashboard() {
  const [view, setView] = useState<View>("colegios");
  const [colegios, setColegios] = useState<HubColegioDto[]>([]);
  const [eventos, setEventos] = useState<HubEventoDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showColegioForm, setShowColegioForm] = useState(false);
  const [colegioForm, setColegioForm] = useState({ nombre: "", direccion: "" });

  const [showEventoForm, setShowEventoForm] = useState(false);
  const [eventoForm, setEventoForm] = useState({
    nombre: "",
    ubicacion: "",
    descripcion: "",
    metaArmadoTotal: "5000",
    fechaFin: "",
  });

  const [showAsignarEventoModal, setShowAsignarEventoModal] = useState(false);
  const [selectedColegioForEvent, setSelectedColegioForEvent] = useState<string | null>(null);

  const [showCursoForm, setShowCursoForm] = useState(false);
  const [selectedColegioId, setSelectedColegioId] = useState<string | null>(null);
  const [cursoForm, setCursoForm] = useState({ grado: "", letra: "" });

  const [showKitForm, setShowKitForm] = useState(false);
  const [selectedCursoId, setSelectedCursoId] = useState<string | null>(null);
  const [kitForm, setKitForm] = useState({ kitId: "" });
  const [kitFormError, setKitFormError] = useState("");

  const [selectedEventoId, setSelectedEventoId] = useState<string>("");
  const [monitores, setMonitores] = useState<HubMonitorDto[]>([]);
  const [entregas, setEntregas] = useState<EntregaRow[]>([]);
  const [monitorForm, setMonitorForm] = useState({
    nombre: "",
    email: "",
    metaArmadoIndividual: "",
  });
  const [accesoModal, setAccesoModal] = useState<{
    monitorNombre: string;
    acceso: HubMonitorAccesoDto;
  } | null>(null);
  const [entregaForm, setEntregaForm] = useState({ kitId: "", monitorId: "" });

  const [profesores, setProfesores] = useState<HubProfesorDto[]>([]);
  const [dotacion, setDotacion] = useState<HubUsuarioDto[]>([]);
  const [recursos, setRecursos] = useState<HubRecursoDto[]>([]);
  const [resourceQuery, setResourceQuery] = useState("");
  const [resourceCategory, setResourceCategory] = useState<string>("Todos");
  const [showProfesorForm, setShowProfesorForm] = useState(false);
  const [profesorForm, setProfesorForm] = useState({ nombre: "", email: "", colegioNombre: "" });
  const [profesorFormError, setProfesorFormError] = useState("");
  const [profesorFormSuccess, setProfesorFormSuccess] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [c, e, p] = await Promise.all([
        hubApi<HubColegioDto[]>("/api/hub/colegios"),
        hubApi<HubEventoDto[]>("/api/hub/eventos"),
        hubApi<HubProfesorDto[]>("/api/hub/profesores"),
      ]);
      setColegios(c);
      setEventos(e);
      setProfesores(p);
      if (!selectedEventoId && e.length > 0) {
        setSelectedEventoId(e[0].id);
      }
    } catch {
      setError("No se pudo cargar datos del Hub.");
    } finally {
      setLoading(false);
    }
  }, [selectedEventoId]);

  const reloadMonitores = useCallback(async (eventoId: string) => {
    if (!eventoId) return;
    const [m, ent] = await Promise.all([
      hubApi<HubMonitorDto[]>(`/api/hub/eventos/${eventoId}/monitores`),
      hubApi<EntregaRow[]>(`/api/hub/eventos/${eventoId}/entregas`),
    ]);
    setMonitores(m);
    setEntregas(ent);
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  useEffect(() => {
    if (selectedEventoId) void reloadMonitores(selectedEventoId);
  }, [selectedEventoId, reloadMonitores]);

  const reloadDotacion = useCallback(async () => {
    const rows = await hubApi<HubUsuarioDto[]>("/api/hub/dotacion");
    setDotacion(rows);
  }, []);

  const reloadRecursos = useCallback(async (q?: string) => {
    const suffix = q?.trim() ? `?q=${encodeURIComponent(q.trim())}` : "";
    const rows = await hubApi<HubRecursoDto[]>(`/api/hub/recursos${suffix}`);
    setRecursos(rows);
  }, []);

  useEffect(() => {
    if (view !== "dotacion") return;
    void reloadDotacion().catch(() => setError("No se pudo cargar la dotación."));
  }, [view, reloadDotacion]);

  useEffect(() => {
    if (view !== "recursos") return;
    const timer = window.setTimeout(() => {
      void reloadRecursos(resourceQuery).catch(() => setError("No se pudieron cargar los recursos."));
    }, 350);
    return () => window.clearTimeout(timer);
  }, [view, resourceQuery, reloadRecursos]);

  const getColegioNombre = (colegioId: string) =>
    colegios.find((c) => c.id === colegioId)?.nombre ?? "Colegio desconocido";

  const getEventoNombre = (eventoId: string) =>
    eventos.find((e) => e.id === eventoId)?.nombre ?? "Evento desconocido";

  const handleAddColegio = async () => {
    if (!colegioForm.nombre || !colegioForm.direccion) return;
    await hubApi("/api/hub/colegios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(colegioForm),
    });
    setColegioForm({ nombre: "", direccion: "" });
    setShowColegioForm(false);
    await reload();
  };

  const handleDeleteColegio = async (id: string) => {
    await fetch(`/api/hub/colegios/${id}`, { method: "DELETE" });
    await reload();
  };

  const handleAssignEventToColegio = async (colegioId: string, eventoId: string) => {
    await hubApi(`/api/hub/eventos/${eventoId}/colegios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ colegioId }),
    });
    await reload();
  };

  const handleRemoveEventFromColegio = async (colegioId: string, eventoId: string) => {
    await fetch(`/api/hub/eventos/${eventoId}/colegios?colegioId=${colegioId}`, {
      method: "DELETE",
    });
    await reload();
  };

  const handleAddEvento = async () => {
    if (!eventoForm.nombre || !eventoForm.ubicacion || !eventoForm.descripcion) return;
    await hubApi("/api/hub/eventos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: eventoForm.nombre,
        ubicacion: eventoForm.ubicacion,
        descripcion: eventoForm.descripcion,
        metaArmadoTotal: parseInt(eventoForm.metaArmadoTotal, 10) || 0,
        fechaFin: eventoForm.fechaFin || undefined,
      }),
    });
    setEventoForm({
      nombre: "",
      ubicacion: "",
      descripcion: "",
      metaArmadoTotal: "5000",
      fechaFin: "",
    });
    setShowEventoForm(false);
    await reload();
  };

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore
    }
  };

  const handleDeleteEvento = async (id: string) => {
    await fetch(`/api/hub/eventos/${id}`, { method: "DELETE" });
    await reload();
  };

  const handleAddCurso = async () => {
    if (!cursoForm.grado || !selectedColegioId) return;
    await hubApi(`/api/hub/colegios/${selectedColegioId}/cursos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cursoForm),
    });
    setCursoForm({ grado: "", letra: "" });
    setShowCursoForm(false);
    setSelectedColegioId(null);
    await reload();
  };

  const handleDeleteCurso = async (cursoId: string) => {
    await fetch(`/api/hub/cursos/${cursoId}`, { method: "DELETE" });
    await reload();
  };

  const handleAddKit = async () => {
    if (!selectedCursoId || !kitForm.kitId.trim()) {
      setKitFormError("Debes ingresar un ID de kit.");
      return;
    }
    setKitFormError("");
    try {
      const res = await fetch(`/api/hub/cursos/${selectedCursoId}/kits`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kitId: kitForm.kitId.trim() }),
      });
      if (!res.ok) {
        const payload = (await res.json()) as { error?: string };
        setKitFormError(payload.error ?? "No se pudo asignar el kit.");
        return;
      }
      setKitForm({ kitId: "" });
      setShowKitForm(false);
      setSelectedCursoId(null);
      await reload();
    } catch {
      setKitFormError("Error de conexión al asignar el kit.");
    }
  };

  const handleSuggestKitId = async () => {
    try {
      const res = await fetch("/api/hub/kits/suggest", { cache: "no-store" });
      if (!res.ok) return;
      const payload = (await res.json()) as { data: { kitId: string } };
      setKitForm({ kitId: payload.data.kitId });
      setKitFormError("");
    } catch {
      // ignore
    }
  };

  const handleDeleteKit = async (kitId: string) => {
    await fetch(`/api/hub/kits/${encodeURIComponent(kitId)}`, { method: "DELETE" });
    await reload();
  };

  const handleAddMonitor = async () => {
    if (!monitorForm.nombre || !selectedEventoId) return;
    const result = await hubApi<HubMonitorCreateResult>(
      `/api/hub/eventos/${selectedEventoId}/monitores`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: monitorForm.nombre,
          email: monitorForm.email || undefined,
          metaArmadoIndividual: monitorForm.metaArmadoIndividual
            ? parseInt(monitorForm.metaArmadoIndividual, 10)
            : undefined,
        }),
      },
    );
    setMonitorForm({ nombre: "", email: "", metaArmadoIndividual: "" });
    setAccesoModal({ monitorNombre: result.monitor.nombre, acceso: result.acceso });
    await reloadMonitores(selectedEventoId);
  };

  const handleDeleteMonitor = async (monitorId: string) => {
    await fetch(
      `/api/hub/eventos/${selectedEventoId}/monitores?monitorId=${monitorId}`,
      { method: "DELETE" },
    );
    await reloadMonitores(selectedEventoId);
  };

  const handleRegisterEntrega = async () => {
    if (!entregaForm.kitId || !entregaForm.monitorId || !selectedEventoId) return;
    await hubApi(`/api/hub/eventos/${selectedEventoId}/entregas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entregaForm),
    });
    setEntregaForm({ kitId: "", monitorId: "" });
    await reloadMonitores(selectedEventoId);
  };

  const handleAssignProfesor = async (cursoId: string, profesorId: string | null) => {
    await hubApi(`/api/hub/cursos/${cursoId}/profesor`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profesorId }),
    });
    await reload();
  };

  const handleAddProfesor = async () => {
    if (!profesorForm.nombre || !profesorForm.email || !profesorForm.colegioNombre) {
      setProfesorFormError("Completa nombre, email y colegio.");
      return;
    }
    setProfesorFormError("");
    setProfesorFormSuccess("");
    try {
      const res = await fetch("/api/hub/profesores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profesorForm),
      });
      if (!res.ok) {
        const payload = (await res.json()) as { error?: string };
        setProfesorFormError(payload.error ?? "No se pudo crear el profesor.");
        return;
      }
      setProfesorFormSuccess(
        `Cuenta creada. El docente ingresa en /profesor con ${profesorForm.email.trim()} y contraseña piloto "profesor".`,
      );
      setProfesorForm({ nombre: "", email: "", colegioNombre: "" });
      await reload();
      if (view === "dotacion") await reloadDotacion();
      setTimeout(() => {
        setShowProfesorForm(false);
        setProfesorFormSuccess("");
      }, 4000);
    } catch {
      setProfesorFormError("Error de conexión al crear el profesor.");
    }
  };

  const profesoresForColegio = (colegioNombre: string) =>
    profesores.filter(
      (p) => p.colegioNombre.toLowerCase() === colegioNombre.toLowerCase(),
    );

  const filteredRecursos =
    resourceCategory === "Todos"
      ? recursos
      : recursos.filter((r) => r.category === resourceCategory);

  const viewOptions = [
    { id: "colegios" as View, label: "Colegios" },
    { id: "eventos" as View, label: "Eventos" },
    { id: "monitores" as View, label: "Monitores" },
    { id: "recursos" as View, label: "Recursos" },
    { id: "dotacion" as View, label: "Dotación" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 sm:mt-10 space-y-6 sm:space-y-8 pb-8">
      <MissionHeader
        title="Centro de operaciones Hub"
        description="Gestiona colegios, cursos, kits, eventos Mi Primer Robot y entregas de monitores en la red piloto OTTO."
      />

      <FilterPills options={viewOptions} value={view} onChange={setView} activeVariant="innova" />

      <div>
        {loading && (
          <p className="text-center text-gray-500 text-lg font-medium mb-4">Cargando datos del Hub...</p>
        )}
        {error && (
          <p className="text-center text-red-500 text-lg font-bold mb-4">{error}</p>
        )}

        {/* ==================== VISTA COLEGIOS ==================== */}
        {view === "colegios" && (
          <div>
            <button
              type="button"
              onClick={() => setShowColegioForm(true)}
              className="mb-8 bg-utem-innova text-white font-black text-lg px-8 py-4 rounded-2xl sm:rounded-[2rem] shadow-lg hover:bg-utem-innova hover:-translate-y-0.5 transition-all active:scale-[0.99]"
            >
              + Agregar Colegio
            </button>

            {showColegioForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 max-w-md w-full border-4 border-gray-100">
                  <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-6 text-utem-dark">Nuevo Colegio</h2>
                  <input
                    type="text"
                    placeholder="Nombre del colegio"
                    value={colegioForm.nombre}
                    onChange={(e) => setColegioForm({ ...colegioForm, nombre: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="Dirección"
                    value={colegioForm.direccion}
                    onChange={(e) => setColegioForm({ ...colegioForm, direccion: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-6 font-semibold text-utem-dark outline-none transition-colors"
                  />
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setShowColegioForm(false)} className="flex-1 bg-gray-300 text-utem-dark font-bold px-6 py-3 rounded-2xl hover:bg-gray-400 transition-colors">
                      Cancelar
                    </button>
                    <button type="button" onClick={() => void handleAddColegio()} className="flex-1 bg-utem-innova text-white font-bold px-6 py-3 rounded-2xl hover:bg-utem-innova transition-colors">
                      Guardar
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {colegios.length === 0 && !loading ? (
                <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-8 text-center border-4 border-gray-100">
                  <p className="text-gray-500 text-lg font-medium">No hay colegios registrados. ¡Agrega uno para comenzar!</p>
                </div>
              ) : (
                colegios.map((colegio) => (
                  <div key={colegio.id} className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-xl p-6 sm:p-8 border border-gray-100">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex-1">
                        <h2 className="font-[var(--font-outfit)] text-2xl sm:text-3xl font-black text-utem-dark mb-2">
                          {colegio.nombre}
                        </h2>
                        <p className="text-utem-dark/60 font-medium">📍 {colegio.direccion}</p>
                        {colegio.eventosAsignados.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-gray-200">
                            <p className="text-sm font-bold text-utem-innova mb-2">Eventos asignados:</p>
                            <div className="flex flex-wrap gap-2">
                              {colegio.eventosAsignados.map((eventoId) => (
                                <span key={eventoId} className="bg-utem-innova/15 text-utem-innova px-3 py-1 rounded-full text-sm font-semibold">
                                  {getEventoNombre(eventoId)}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="ml-4 flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedColegioForEvent(colegio.id);
                            setShowAsignarEventoModal(true);
                          }}
                          className="bg-blue-500 text-white font-bold px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap"
                        >
                          Asignar Evento
                        </button>
                        <button type="button" onClick={() => void handleDeleteColegio(colegio.id)} className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
                          Eliminar
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedColegioId(colegio.id);
                        setShowCursoForm(true);
                      }}
                      className="mb-6 bg-utem-innova text-white font-bold text-base px-6 py-3 rounded-2xl sm:rounded-[1.5rem] hover:bg-utem-innova transition-colors"
                    >
                      + Agregar Curso
                    </button>

                    {colegio.cursos.length === 0 ? (
                      <p className="text-gray-400 text-center py-4 italic">No hay cursos en este colegio</p>
                    ) : (
                      <div className="space-y-4">
                        {colegio.cursos.map((curso) => (
                          <div key={curso.id} className="bg-white rounded-xl border border-gray-100 border-t-[8px] border-t-utem-innova shadow-md p-5">
                            <div className="flex justify-between items-center mb-4">
                              <h3 className="font-[var(--font-outfit)] text-xl font-bold text-utem-dark">
                                Curso: {cursoLabel(curso)}
                              </h3>
                              <button type="button" onClick={() => void handleDeleteCurso(curso.id)} className="bg-red-500 text-white font-bold px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition-colors">
                                Eliminar
                              </button>
                            </div>
                            <div className="mb-4 p-4 bg-utem-gray/60 rounded-xl border border-gray-100">
                              <label className="block text-xs font-bold text-utem-innova uppercase tracking-widest mb-2">
                                Profesor asignado
                              </label>
                              {curso.profesorNombre ? (
                                <p className="text-sm font-semibold text-utem-dark mb-2">
                                  {curso.profesorNombre}
                                  {curso.profesorEmail ? ` · ${curso.profesorEmail}` : ""}
                                </p>
                              ) : (
                                <p className="text-sm text-gray-400 italic mb-2">Sin profesor asignado</p>
                              )}
                              <select
                                value={curso.profesorId ?? ""}
                                onChange={(e) =>
                                  void handleAssignProfesor(
                                    curso.id,
                                    e.target.value ? e.target.value : null,
                                  )
                                }
                                className="w-full bg-white border-2 border-transparent focus:border-utem-innova rounded-xl px-4 py-3 font-semibold text-utem-dark outline-none transition-colors text-sm"
                              >
                                <option value="">Seleccionar profesor…</option>
                                {profesoresForColegio(colegio.nombre).map((p) => (
                                  <option key={p.id} value={p.id}>
                                    {p.nombre} ({p.email})
                                  </option>
                                ))}
                                {profesoresForColegio(colegio.nombre).length === 0 &&
                                  profesores.map((p) => (
                                    <option key={p.id} value={p.id}>
                                      {p.nombre} — {p.colegioNombre}
                                    </option>
                                  ))}
                              </select>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedCursoId(curso.id);
                                setShowKitForm(true);
                              }}
                              className="mb-4 bg-utem-innova text-white font-bold text-sm px-4 py-2 rounded-xl hover:bg-utem-innova transition-colors"
                            >
                              + Asignar Kit ID
                            </button>
                            {curso.kits.length === 0 ? (
                              <p className="text-gray-400 text-sm italic">No hay kits en este curso</p>
                            ) : (
                              <div className="bg-white rounded-lg p-4 space-y-3">
                                {curso.kits.map((kit) => (
                                  <div key={kit.id} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                                    <span className="font-mono font-black text-utem-dark tracking-wide">{kit.kitId}</span>
                                    <span className="text-xs font-semibold text-gray-500">{kit.estado}</span>
                                    <button type="button" onClick={() => void handleDeleteKit(kit.kitId)} className="text-red-500 hover:text-red-700 font-bold text-sm">
                                      Quitar
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {showCursoForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 max-w-md w-full border-4 border-gray-100">
                  <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-6 text-utem-dark">Nuevo Curso</h2>
                  <input
                    type="text"
                    placeholder="Grado (ej: 1, 2, 3...)"
                    value={cursoForm.grado}
                    onChange={(e) => setCursoForm({ ...cursoForm, grado: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="Letra (opcional, ej: A, B, C...)"
                    value={cursoForm.letra}
                    onChange={(e) => setCursoForm({ ...cursoForm, letra: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-6 font-semibold text-utem-dark outline-none transition-colors"
                  />
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowCursoForm(false);
                        setSelectedColegioId(null);
                        setCursoForm({ grado: "", letra: "" });
                      }}
                      className="flex-1 bg-gray-300 text-utem-dark font-bold px-6 py-3 rounded-2xl hover:bg-gray-400 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button type="button" onClick={() => void handleAddCurso()} className="flex-1 bg-utem-innova text-white font-bold px-6 py-3 rounded-2xl hover:bg-utem-innova transition-colors">
                      Guardar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {showKitForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 max-w-md w-full border-4 border-gray-100">
                  <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-2 text-utem-dark">Asignar Kit ID</h2>
                  <p className="text-sm text-utem-dark/60 font-medium mb-4">
                    Ingresa el ID que usará el estudiante para acceder a la plataforma.
                  </p>
                  <input
                    type="text"
                    required
                    placeholder="Ej: OTTO-0001"
                    value={kitForm.kitId}
                    onChange={(e) => {
                      setKitForm({ kitId: e.target.value });
                      setKitFormError("");
                    }}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-3 font-mono font-black text-utem-dark outline-none transition-colors tracking-widest"
                  />
                  <button
                    type="button"
                    onClick={() => void handleSuggestKitId()}
                    className="mb-4 w-full rounded-xl border-2 border-utem-innova/30 bg-utem-innova/10 px-4 py-2 text-sm font-bold text-utem-innova transition-colors hover:bg-utem-innova/20"
                  >
                    Generar ID sugerido
                  </button>
                  {kitFormError && (
                    <p className="mb-4 text-sm font-bold text-red-600">{kitFormError}</p>
                  )}
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowKitForm(false);
                        setSelectedCursoId(null);
                        setKitForm({ kitId: "" });
                        setKitFormError("");
                      }}
                      className="flex-1 bg-gray-300 text-utem-dark font-bold px-6 py-3 rounded-2xl hover:bg-gray-400 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      disabled={!kitForm.kitId.trim()}
                      onClick={() => void handleAddKit()}
                      className="flex-1 bg-utem-innova text-white font-bold px-6 py-3 rounded-2xl hover:bg-utem-innova transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Asignar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {showAsignarEventoModal && selectedColegioForEvent && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 max-w-md w-full border-4 border-gray-100">
                  <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-6 text-utem-dark">
                    Asignar Evento a {getColegioNombre(selectedColegioForEvent)}
                  </h2>
                  {eventos.length === 0 ? (
                    <p className="text-gray-500 text-center py-8 font-medium">No hay eventos disponibles. Crea uno primero.</p>
                  ) : (
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {eventos.map((evento) => {
                        const isAssigned = colegios
                          .find((c) => c.id === selectedColegioForEvent)
                          ?.eventosAsignados.includes(evento.id);
                        return (
                          <button
                            key={evento.id}
                            type="button"
                            disabled={isAssigned}
                            onClick={() => {
                              if (!isAssigned) {
                                void handleAssignEventToColegio(selectedColegioForEvent, evento.id).then(() => {
                                  setShowAsignarEventoModal(false);
                                  setSelectedColegioForEvent(null);
                                });
                              }
                            }}
                            className={`w-full text-left p-4 rounded-xl border-4 transition-all ${
                              isAssigned
                                ? "bg-gray-100 border-gray-300 opacity-50 cursor-not-allowed"
                                : "bg-utem-innova/10 border-utem-innova/30 hover:border-utem-innova cursor-pointer"
                            }`}
                          >
                            <p className="font-bold text-utem-dark">{evento.nombre}</p>
                            <p className="text-sm text-utem-dark/60">{evento.ubicacion}</p>
                            {isAssigned && <p className="text-xs text-green-600 font-bold mt-1">✓ Asignado</p>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  <div className="mt-6 flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAsignarEventoModal(false);
                        setSelectedColegioForEvent(null);
                      }}
                      className="flex-1 bg-gray-300 text-utem-dark font-bold px-6 py-3 rounded-2xl hover:bg-gray-400 transition-colors"
                    >
                      Cerrar
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== VISTA EVENTOS ==================== */}
        {view === "eventos" && (
          <div>
            <button
              type="button"
              onClick={() => setShowEventoForm(true)}
              className="mb-8 bg-utem-innova text-white font-black text-lg px-8 py-4 rounded-2xl sm:rounded-[2rem] shadow-lg hover:bg-utem-innova hover:-translate-y-0.5 transition-all active:scale-[0.99]"
            >
              + Crear Evento
            </button>

            {showEventoForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 max-w-md w-full border-4 border-gray-100">
                  <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-6 text-utem-dark">Nuevo Evento</h2>
                  <input
                    type="text"
                    placeholder="Nombre del evento"
                    value={eventoForm.nombre}
                    onChange={(e) => setEventoForm({ ...eventoForm, nombre: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="Ubicación"
                    value={eventoForm.ubicacion}
                    onChange={(e) => setEventoForm({ ...eventoForm, ubicacion: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
                  />
                  <textarea
                    placeholder="Descripción breve"
                    value={eventoForm.descripcion}
                    onChange={(e) => setEventoForm({ ...eventoForm, descripcion: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors resize-none h-24"
                  />
                  <input
                    type="number"
                    min={0}
                    placeholder="Meta armado total (ej. 5000)"
                    value={eventoForm.metaArmadoTotal}
                    onChange={(e) => setEventoForm({ ...eventoForm, metaArmadoTotal: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
                  />
                  <input
                    type="datetime-local"
                    value={eventoForm.fechaFin}
                    onChange={(e) => setEventoForm({ ...eventoForm, fechaFin: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 mb-6 font-semibold text-utem-dark outline-none transition-colors"
                  />
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowEventoForm(false);
                        setEventoForm({
                          nombre: "",
                          ubicacion: "",
                          descripcion: "",
                          metaArmadoTotal: "5000",
                          fechaFin: "",
                        });
                      }}
                      className="flex-1 bg-gray-300 text-utem-dark font-bold px-6 py-3 rounded-2xl hover:bg-gray-400 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button type="button" onClick={() => void handleAddEvento()} className="flex-1 bg-utem-innova text-white font-bold px-6 py-3 rounded-2xl hover:bg-utem-innova transition-colors">
                      Guardar
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {eventos.length === 0 && !loading ? (
                <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-8 text-center border-4 border-gray-100">
                  <p className="text-gray-500 text-lg font-medium">No hay eventos creados. ¡Crea uno para comenzar!</p>
                </div>
              ) : (
                eventos.map((evento) => (
                  <div key={evento.id} className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-6 sm:p-8 border-4 border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h2 className="font-[var(--font-outfit)] text-2xl sm:text-3xl font-black text-utem-dark mb-2">
                          {evento.nombre}
                        </h2>
                        <p className="text-utem-dark/70 font-semibold">📍 {evento.ubicacion}</p>
                        <p className="text-utem-dark/60 mt-3">{evento.descripcion}</p>
                        <p className="text-sm font-bold text-utem-innova mt-2">
                          Meta armado: {evento.metaArmadoTotal ?? 0} kits
                          {evento.fechaFin
                            ? ` · Expira: ${new Date(evento.fechaFin).toLocaleString("es-CL")}`
                            : ""}
                        </p>
                      </div>
                      <button type="button" onClick={() => void handleDeleteEvento(evento.id)} className="ml-4 bg-red-500 text-white font-bold px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
                        Eliminar
                      </button>
                    </div>
                    {evento.colegios.length > 0 && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-sm font-bold text-utem-innova mb-3">Colegios asignados:</p>
                        <div className="space-y-2">
                          {evento.colegios.map((colegioId) => (
                            <div key={colegioId} className="flex justify-between items-center bg-utem-innova/10 p-3 rounded-lg border border-utem-innova/20">
                              <span className="font-semibold text-utem-dark">{getColegioNombre(colegioId)}</span>
                              <button type="button" onClick={() => void handleRemoveEventFromColegio(colegioId, evento.id)} className="text-red-500 hover:text-red-700 font-bold text-sm">
                                Desasignar
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ==================== VISTA MONITORES ==================== */}
        {view === "monitores" && (
          <div className="space-y-6">
            {accesoModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 max-w-md w-full border-4 border-utem-green/30">
                  <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-2 text-utem-dark">
                    Acceso creado
                  </h2>
                  <p className="text-sm text-gray-500 mb-6">
                    Monitor: <strong>{accesoModal.monitorNombre}</strong>. Copia ahora — la contraseña no se
                    mostrará de nuevo.
                  </p>
                  <div className="space-y-3 mb-6 text-sm">
                    <div className="bg-utem-gray p-3 rounded-xl">
                      <p className="text-xs font-bold uppercase text-gray-400">Usuario</p>
                      <p className="font-mono font-black">{accesoModal.acceso.login}</p>
                    </div>
                    <div className="bg-utem-gray p-3 rounded-xl">
                      <p className="text-xs font-bold uppercase text-gray-400">Contraseña</p>
                      <p className="font-mono font-black">{accesoModal.acceso.password}</p>
                    </div>
                    <div className="bg-utem-gray p-3 rounded-xl break-all">
                      <p className="text-xs font-bold uppercase text-gray-400">Link</p>
                      <p className="font-mono text-xs">{accesoModal.acceso.url}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => void copyText(accesoModal.acceso.url)}
                      className="w-full bg-utem-innova text-white font-bold py-3 rounded-2xl"
                    >
                      Copiar link
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void copyText(
                          `Usuario: ${accesoModal.acceso.login}\nContraseña: ${accesoModal.acceso.password}\nLink: ${accesoModal.acceso.url}`,
                        )
                      }
                      className="w-full bg-utem-green text-white font-bold py-3 rounded-2xl"
                    >
                      Copiar todo
                    </button>
                    <button
                      type="button"
                      onClick={() => setAccesoModal(null)}
                      className="w-full bg-gray-200 font-bold py-3 rounded-2xl"
                    >
                      Cerrar
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-6 sm:p-8 border-4 border-gray-100">
              <label className="block text-sm font-bold text-utem-innova mb-3 uppercase tracking-widest">Evento</label>
              <select
                value={selectedEventoId}
                onChange={(e) => setSelectedEventoId(e.target.value)}
                className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 font-semibold text-utem-dark outline-none transition-colors"
              >
                {eventos.length === 0 ? (
                  <option value="">Sin eventos disponibles</option>
                ) : (
                  eventos.map((e) => (
                    <option key={e.id} value={e.id}>{e.nombre}</option>
                  ))
                )}
              </select>
              {selectedEventoId && (
                <p className="mt-4 text-sm font-semibold text-utem-dark/70">
                  Meta evento:{" "}
                  {eventos.find((e) => e.id === selectedEventoId)?.metaArmadoTotal ?? 0} kits · Armados
                  reportados: {monitores.reduce((s, m) => s + m.kitsArmados, 0)}
                </p>
              )}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-6 sm:p-8 border-4 border-gray-100 min-w-0">
                <h3 className="font-[var(--font-outfit)] text-xl font-black text-utem-dark mb-4">Monitores</h3>
                <div className="space-y-3 mb-6 min-w-0">
                  <input
                    type="text"
                    placeholder="Nombre"
                    value={monitorForm.nombre}
                    onChange={(e) => setMonitorForm({ ...monitorForm, nombre: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-5 py-3 font-semibold outline-none transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email (opcional)"
                    value={monitorForm.email}
                    onChange={(e) => setMonitorForm({ ...monitorForm, email: e.target.value })}
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-5 py-3 font-semibold outline-none transition-colors"
                  />
                  <input
                    type="number"
                    min={0}
                    placeholder="Meta individual armado (ej. 250)"
                    value={monitorForm.metaArmadoIndividual}
                    onChange={(e) =>
                      setMonitorForm({ ...monitorForm, metaArmadoIndividual: e.target.value })
                    }
                    className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-5 py-3 font-semibold outline-none transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => void handleAddMonitor()}
                    className="w-full bg-utem-innova text-white font-bold px-6 py-3 rounded-2xl hover:opacity-90 transition-opacity shrink-0"
                  >
                    + Agregar monitor
                  </button>
                </div>
                {monitores.length === 0 ? (
                  <p className="text-gray-400 text-sm italic text-center py-4">No hay monitores en este evento</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="text-[10px] uppercase tracking-widest text-gray-400">
                          <th className="py-2 pr-2">Monitor</th>
                          <th className="py-2 pr-2">Mesa</th>
                          <th className="py-2 pr-2">Presentes</th>
                          <th className="py-2 pr-2">Armados</th>
                          <th className="py-2 pr-2">Acceso</th>
                          <th className="py-2" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {monitores.map((m) => (
                          <tr key={m.id}>
                            <td className="py-3 pr-2 font-semibold">{m.nombre}</td>
                            <td className="py-3 pr-2">{m.mesaNumero ?? "—"}</td>
                            <td className="py-3 pr-2">{m.presentesCount}</td>
                            <td className="py-3 pr-2">
                              {m.kitsArmados}/{m.metaArmadoIndividual || "—"}
                            </td>
                            <td className="py-3 pr-2">
                              <span
                                className={`text-xs font-bold px-2 py-1 rounded-full ${
                                  m.accesoActivo
                                    ? "bg-green-100 text-green-700"
                                    : "bg-gray-100 text-gray-500"
                                }`}
                              >
                                {m.accesoActivo ? "Activo" : "Expirado"}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  void copyText(
                                    `${window.location.origin}/monitor/login?login=${encodeURIComponent(m.accesoLogin)}`,
                                  )
                                }
                                className="block text-xs text-utem-innova font-bold mt-1"
                              >
                                Copiar link
                              </button>
                            </td>
                            <td className="py-3">
                              <button
                                type="button"
                                onClick={() => void handleDeleteMonitor(m.id)}
                                className="text-red-500 font-bold text-xs"
                              >
                                Eliminar
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-6 sm:p-8 border-4 border-gray-100">
                <h3 className="font-[var(--font-outfit)] text-xl font-black text-utem-dark mb-4">Registrar entrega de kit</h3>
                <input
                  type="text"
                  placeholder="Kit ID"
                  value={entregaForm.kitId}
                  onChange={(e) => setEntregaForm({ ...entregaForm, kitId: e.target.value })}
                  className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-6 py-4 mb-4 font-mono font-black tracking-widest outline-none transition-colors"
                />
                <select
                  value={entregaForm.monitorId}
                  onChange={(e) => setEntregaForm({ ...entregaForm, monitorId: e.target.value })}
                  className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-6 py-4 mb-6 font-semibold outline-none transition-colors"
                >
                  <option value="">Seleccionar monitor</option>
                  {monitores.map((m) => (
                    <option key={m.id} value={m.id}>{m.nombre}</option>
                  ))}
                </select>
                <button type="button" onClick={() => void handleRegisterEntrega()} className="w-full bg-utem-innova text-white font-black text-lg px-6 py-4 rounded-2xl sm:rounded-[2rem] shadow-lg hover:bg-utem-innova hover:-translate-y-0.5 transition-all active:scale-[0.99]">
                  Registrar entrega
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-6 sm:p-8 border-4 border-gray-100 overflow-x-auto">
              <h3 className="font-[var(--font-outfit)] text-xl font-black text-utem-dark mb-4">Entregas registradas</h3>
              {entregas.length === 0 ? (
                <p className="text-gray-400 text-sm italic text-center py-6">Aún no hay entregas en este evento</p>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-gray-400">Kit ID</th>
                      <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-gray-400">Monitor</th>
                      <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-gray-400">Fecha</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {entregas.map((e) => (
                      <tr key={e.id}>
                        <td className="px-4 py-4 font-mono font-black text-utem-dark">{e.kitId}</td>
                        <td className="px-4 py-4 font-semibold text-gray-600">{e.monitorNombre}</td>
                        <td className="px-4 py-4 text-sm font-medium text-gray-500">{new Date(e.entregadoEn).toLocaleString("es-CL")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* ==================== VISTA RECURSOS ==================== */}
        {view === "recursos" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-6 sm:p-8 border-4 border-gray-100">
              <h3 className="font-[var(--font-outfit)] text-2xl font-black text-utem-dark mb-2">
                Material para profesores
              </h3>
              <p className="text-utem-dark/60 font-semibold mb-6">
                Mismo repositorio pedagógico que ven los docentes: guías, manuales y tutoriales.
              </p>
              <input
                type="search"
                placeholder="Buscar recurso…"
                value={resourceQuery}
                onChange={(e) => setResourceQuery(e.target.value)}
                className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-6 py-4 font-semibold text-utem-dark outline-none transition-colors"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {RESOURCE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setResourceCategory(cat)}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors ${
                    resourceCategory === cat
                      ? "bg-utem-innova text-white"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            {filteredRecursos.length === 0 ? (
              <p className="text-gray-400 text-center py-8 italic">No hay recursos para mostrar</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRecursos.map((res) => (
                  <div
                    key={res.id}
                    className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg p-6 sm:p-8 border-4 border-gray-100 border-t-[8px] border-t-utem-innova flex flex-col"
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest text-utem-innova mb-2">
                      {res.category}
                    </span>
                    <h4 className="font-[var(--font-outfit)] text-lg font-black text-utem-dark mb-2 leading-snug">
                      {res.title}
                    </h4>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-auto pt-4">
                      {res.type} · {res.size} · Nivel {res.level}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{res.downloads} descargas</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ==================== VISTA DOTACIÓN ==================== */}
        {view === "dotacion" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="font-[var(--font-outfit)] text-2xl font-black text-utem-dark">
                  Dotación de usuarios
                </h3>
                <p className="text-utem-dark/60 font-semibold mt-1">
                  Usuarios de la plataforma y alta de profesores para asignar a cursos.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowProfesorForm(true)}
                className="bg-utem-innova text-white font-bold text-base px-6 py-3 rounded-2xl sm:rounded-[1.5rem] hover:opacity-90 transition-opacity shrink-0"
              >
                + Nuevo profesor
              </button>
            </div>
            <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-lg border-4 border-gray-100 overflow-x-auto">
              {dotacion.length === 0 ? (
                <p className="text-gray-400 text-center py-10 italic">No hay usuarios registrados</p>
              ) : (
                <table className="w-full text-left min-w-[640px]">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Nombre</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Email</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Rol</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Colegio</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {dotacion.map((u) => (
                      <tr key={u.id}>
                        <td className="px-6 py-4 font-bold text-utem-dark">{u.nombre}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-utem-innova">{u.rol}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{u.colegioNombre}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`text-xs font-black uppercase px-3 py-1 rounded-full ${
                              u.estado === "Activo"
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {u.estado}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {showProfesorForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 max-w-md w-full border-4 border-gray-100">
              <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-6 text-utem-dark">Nuevo profesor</h2>
              <p className="text-sm text-utem-dark/60 font-medium mb-4">
                Tras crear la cuenta, asigna al docente a un curso. Acceso en /profesor con contraseña piloto{" "}
                <span className="font-mono font-bold">profesor</span>.
              </p>
              <input
                type="text"
                placeholder="Nombre completo"
                value={profesorForm.nombre}
                onChange={(e) => {
                  setProfesorForm({ ...profesorForm, nombre: e.target.value });
                  setProfesorFormError("");
                }}
                className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
              />
              <input
                type="email"
                placeholder="Email"
                value={profesorForm.email}
                onChange={(e) => {
                  setProfesorForm({ ...profesorForm, email: e.target.value });
                  setProfesorFormError("");
                }}
                className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
              />
              <input
                type="text"
                placeholder="Colegio (nombre exacto)"
                value={profesorForm.colegioNombre}
                onChange={(e) => {
                  setProfesorForm({ ...profesorForm, colegioNombre: e.target.value });
                  setProfesorFormError("");
                }}
                list="hub-colegios-list"
                className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-6 py-4 mb-4 font-semibold text-utem-dark outline-none transition-colors"
              />
              {profesorFormError && (
                <p className="mb-4 text-sm font-bold text-red-600">{profesorFormError}</p>
              )}
              {profesorFormSuccess && (
                <p className="mb-4 text-sm font-bold text-utem-green leading-relaxed">{profesorFormSuccess}</p>
              )}
              <datalist id="hub-colegios-list">
                {colegios.map((c) => (
                  <option key={c.id} value={c.nombre} />
                ))}
              </datalist>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowProfesorForm(false);
                    setProfesorForm({ nombre: "", email: "", colegioNombre: "" });
                    setProfesorFormError("");
                    setProfesorFormSuccess("");
                  }}
                  className="flex-1 bg-gray-300 text-utem-dark font-bold px-6 py-3 rounded-2xl hover:bg-gray-400 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => void handleAddProfesor()}
                  className="flex-1 bg-utem-innova text-white font-bold px-6 py-3 rounded-2xl hover:opacity-90 transition-opacity"
                >
                  Guardar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
