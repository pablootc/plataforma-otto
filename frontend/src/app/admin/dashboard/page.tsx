"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type {
  HubColegioDto,
  HubCursoDto,
  HubEventoDto,
  HubKitDto,
  HubMonitorDto,
} from "@/lib/backend/hub-types";

type View = "colegios" | "eventos" | "monitores";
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
  const [eventoForm, setEventoForm] = useState({ nombre: "", ubicacion: "", descripcion: "" });

  const [showAsignarEventoModal, setShowAsignarEventoModal] = useState(false);
  const [selectedColegioForEvent, setSelectedColegioForEvent] = useState<string | null>(null);

  const [showCursoForm, setShowCursoForm] = useState(false);
  const [selectedColegioId, setSelectedColegioId] = useState<string | null>(null);
  const [cursoForm, setCursoForm] = useState({ grado: "", letra: "" });

  const [showKitForm, setShowKitForm] = useState(false);
  const [selectedCursoId, setSelectedCursoId] = useState<string | null>(null);
  const [kitForm, setKitForm] = useState({ kitId: "" });

  const [selectedEventoId, setSelectedEventoId] = useState<string>("");
  const [monitores, setMonitores] = useState<HubMonitorDto[]>([]);
  const [entregas, setEntregas] = useState<EntregaRow[]>([]);
  const [monitorForm, setMonitorForm] = useState({ nombre: "", email: "" });
  const [entregaForm, setEntregaForm] = useState({ kitId: "", monitorId: "" });

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [c, e] = await Promise.all([
        hubApi<HubColegioDto[]>("/api/hub/colegios"),
        hubApi<HubEventoDto[]>("/api/hub/eventos"),
      ]);
      setColegios(c);
      setEventos(e);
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
      body: JSON.stringify(eventoForm),
    });
    setEventoForm({ nombre: "", ubicacion: "", descripcion: "" });
    setShowEventoForm(false);
    await reload();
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
    if (!selectedCursoId) return;
    await hubApi<HubKitDto>(`/api/hub/cursos/${selectedCursoId}/kits`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(kitForm.kitId ? { kitId: kitForm.kitId } : {}),
    });
    setKitForm({ kitId: "" });
    setShowKitForm(false);
    setSelectedCursoId(null);
    await reload();
  };

  const handleDeleteKit = async (kitId: string) => {
    await fetch(`/api/hub/kits/${encodeURIComponent(kitId)}`, { method: "DELETE" });
    await reload();
  };

  const handleAddMonitor = async () => {
    if (!monitorForm.nombre || !selectedEventoId) return;
    await hubApi(`/api/hub/eventos/${selectedEventoId}/monitores`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(monitorForm),
    });
    setMonitorForm({ nombre: "", email: "" });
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

  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-utem-gray text-utem-dark">
      <div className="bg-white shadow-lg border-b-4 border-orange-400/20">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="font-[var(--font-outfit)] text-3xl sm:text-4xl font-black text-utem-dark">
              Dashboard Hub
            </h1>
            <Link
              href="/hub/login/hub"
              className="bg-orange-500 text-white font-bold px-6 py-3 rounded-full hover:bg-orange-600 transition-colors text-sm sm:text-base"
            >
              Cerrar sesión
            </Link>
          </div>
          <div className="flex gap-3 flex-wrap">
            {(["colegios", "eventos", "monitores"] as View[]).map((viewName) => (
              <button
                key={viewName}
                type="button"
                onClick={() => setView(viewName)}
                className={`px-6 py-3 rounded-2xl font-bold transition-all ${
                  view === viewName
                    ? "bg-orange-500 text-white shadow-lg"
                    : "bg-utem-gray border-4 border-orange-400/20 text-utem-dark hover:border-orange-500"
                }`}
              >
                {viewName === "colegios"
                  ? "🏫 Colegios"
                  : viewName === "eventos"
                    ? "🎯 Eventos"
                    : "👨‍🏫 Monitores"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {loading && <p className="text-center text-gray-500 mb-4">Cargando...</p>}
        {error && <p className="text-center text-red-500 mb-4 font-bold">{error}</p>}

        {view === "colegios" && (
          <div>
            <button
              type="button"
              onClick={() => setShowColegioForm(true)}
              className="mb-8 bg-orange-500 text-white font-black text-lg px-8 py-4 rounded-2xl shadow-lg hover:bg-orange-600 transition-all"
            >
              + Agregar Colegio
            </button>

            {showColegioForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full border-4 border-orange-400/10">
                  <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-6">Nuevo Colegio</h2>
                  <input
                    type="text"
                    placeholder="Nombre del colegio"
                    value={colegioForm.nombre}
                    onChange={(e) => setColegioForm({ ...colegioForm, nombre: e.target.value })}
                    className="w-full bg-utem-gray rounded-2xl px-6 py-4 mb-4 font-semibold outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Dirección"
                    value={colegioForm.direccion}
                    onChange={(e) => setColegioForm({ ...colegioForm, direccion: e.target.value })}
                    className="w-full bg-utem-gray rounded-2xl px-6 py-4 mb-6 font-semibold outline-none"
                  />
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setShowColegioForm(false)} className="flex-1 bg-gray-300 font-bold px-6 py-3 rounded-2xl">
                      Cancelar
                    </button>
                    <button type="button" onClick={() => void handleAddColegio()} className="flex-1 bg-orange-500 text-white font-bold px-6 py-3 rounded-2xl">
                      Guardar
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {colegios.length === 0 && !loading ? (
                <div className="bg-white rounded-2xl shadow-lg p-8 text-center border-4 border-orange-400/10">
                  <p className="text-gray-500">No hay colegios registrados.</p>
                </div>
              ) : (
                colegios.map((colegio) => (
                  <div key={colegio.id} className="bg-white rounded-2xl shadow-lg p-8 border-4 border-orange-400/10">
                    <div className="flex justify-between items-start mb-6 gap-4 flex-wrap">
                      <div>
                        <h2 className="font-[var(--font-outfit)] text-2xl font-black mb-2">{colegio.nombre}</h2>
                        <p className="text-utem-dark/60">📍 {colegio.direccion}</p>
                        {colegio.eventosAsignados.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {colegio.eventosAsignados.map((eventoId) => (
                              <span key={eventoId} className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">
                                {getEventoNombre(eventoId)}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedColegioForEvent(colegio.id);
                            setShowAsignarEventoModal(true);
                          }}
                          className="bg-blue-500 text-white font-bold px-4 py-2 rounded-lg"
                        >
                          Asignar Evento
                        </button>
                        <button type="button" onClick={() => void handleDeleteColegio(colegio.id)} className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg">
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
                      className="mb-6 bg-orange-500 text-white font-bold px-6 py-3 rounded-2xl"
                    >
                      + Agregar Curso
                    </button>

                    {colegio.cursos.map((curso) => (
                      <div key={curso.id} className="bg-orange-50 rounded-xl border-4 border-orange-200 p-5 mb-4">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-[var(--font-outfit)] text-xl font-bold">Curso: {cursoLabel(curso)}</h3>
                          <button type="button" onClick={() => void handleDeleteCurso(curso.id)} className="bg-red-500 text-white font-bold px-3 py-1 rounded-lg text-sm">
                            Eliminar
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCursoId(curso.id);
                            setShowKitForm(true);
                          }}
                          className="mb-4 bg-orange-500 text-white font-bold text-sm px-4 py-2 rounded-xl"
                        >
                          + Asignar Kit ID
                        </button>
                        {curso.kits.length === 0 ? (
                          <p className="text-gray-400 text-sm italic">Sin kits asignados</p>
                        ) : (
                          <div className="bg-white rounded-lg p-4 space-y-2">
                            {curso.kits.map((kit) => (
                              <div key={kit.id} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0">
                                <span className="font-mono font-bold text-utem-dark">{kit.kitId}</span>
                                <span className="text-xs text-gray-500 mr-2">{kit.estado}</span>
                                <button type="button" onClick={() => void handleDeleteKit(kit.kitId)} className="text-red-500 font-bold text-sm">
                                  Quitar
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>

            {showCursoForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
                  <h2 className="text-2xl font-black mb-6">Nuevo Curso</h2>
                  <input type="text" placeholder="Grado" value={cursoForm.grado} onChange={(e) => setCursoForm({ ...cursoForm, grado: e.target.value })} className="w-full bg-utem-gray rounded-2xl px-6 py-4 mb-4" />
                  <input type="text" placeholder="Letra (opcional)" value={cursoForm.letra} onChange={(e) => setCursoForm({ ...cursoForm, letra: e.target.value })} className="w-full bg-utem-gray rounded-2xl px-6 py-4 mb-6" />
                  <div className="flex gap-4">
                    <button type="button" onClick={() => { setShowCursoForm(false); setSelectedColegioId(null); }} className="flex-1 bg-gray-300 font-bold py-3 rounded-2xl">Cancelar</button>
                    <button type="button" onClick={() => void handleAddCurso()} className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-2xl">Guardar</button>
                  </div>
                </div>
              </div>
            )}

            {showKitForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
                  <h2 className="text-2xl font-black mb-2">Asignar Kit</h2>
                  <p className="text-sm text-gray-500 mb-4">Dejar vacío para generar ID automático (RC-xxxx)</p>
                  <input type="text" placeholder="Kit ID (opcional)" value={kitForm.kitId} onChange={(e) => setKitForm({ kitId: e.target.value })} className="w-full bg-utem-gray rounded-2xl px-6 py-4 mb-6 font-mono" />
                  <div className="flex gap-4">
                    <button type="button" onClick={() => { setShowKitForm(false); setSelectedCursoId(null); }} className="flex-1 bg-gray-300 font-bold py-3 rounded-2xl">Cancelar</button>
                    <button type="button" onClick={() => void handleAddKit()} className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-2xl">Asignar</button>
                  </div>
                </div>
              </div>
            )}

            {showAsignarEventoModal && selectedColegioForEvent && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
                  <h2 className="text-2xl font-black mb-6">Asignar Evento</h2>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {eventos.map((evento) => {
                      const isAssigned = colegios.find((c) => c.id === selectedColegioForEvent)?.eventosAsignados.includes(evento.id);
                      return (
                        <button
                          key={evento.id}
                          type="button"
                          disabled={isAssigned}
                          onClick={() => {
                            void handleAssignEventToColegio(selectedColegioForEvent, evento.id).then(() => {
                              setShowAsignarEventoModal(false);
                              setSelectedColegioForEvent(null);
                            });
                          }}
                          className={`w-full text-left p-4 rounded-xl border-4 ${isAssigned ? "opacity-50" : "border-orange-300 hover:border-orange-600"}`}
                        >
                          <p className="font-bold">{evento.nombre}</p>
                          <p className="text-sm text-gray-500">{evento.ubicacion}</p>
                        </button>
                      );
                    })}
                  </div>
                  <button type="button" onClick={() => setShowAsignarEventoModal(false)} className="mt-6 w-full bg-gray-300 font-bold py-3 rounded-2xl">
                    Cerrar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {view === "eventos" && (
          <div>
            <button type="button" onClick={() => setShowEventoForm(true)} className="mb-8 bg-orange-500 text-white font-black text-lg px-8 py-4 rounded-2xl">
              + Crear Evento
            </button>

            {showEventoForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
                  <h2 className="text-2xl font-black mb-6">Nuevo Evento</h2>
                  <input type="text" placeholder="Nombre" value={eventoForm.nombre} onChange={(e) => setEventoForm({ ...eventoForm, nombre: e.target.value })} className="w-full bg-utem-gray rounded-2xl px-6 py-4 mb-4" />
                  <input type="text" placeholder="Ubicación" value={eventoForm.ubicacion} onChange={(e) => setEventoForm({ ...eventoForm, ubicacion: e.target.value })} className="w-full bg-utem-gray rounded-2xl px-6 py-4 mb-4" />
                  <textarea placeholder="Descripción" value={eventoForm.descripcion} onChange={(e) => setEventoForm({ ...eventoForm, descripcion: e.target.value })} className="w-full bg-utem-gray rounded-2xl px-6 py-4 mb-6 h-24" />
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setShowEventoForm(false)} className="flex-1 bg-gray-300 font-bold py-3 rounded-2xl">Cancelar</button>
                    <button type="button" onClick={() => void handleAddEvento()} className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-2xl">Guardar</button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-6">
              {eventos.map((evento) => (
                <div key={evento.id} className="bg-white rounded-2xl shadow-lg p-8 border-4 border-orange-400/10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-2xl font-black">{evento.nombre}</h2>
                      <p className="text-utem-dark/70">📍 {evento.ubicacion}</p>
                      <p className="text-utem-dark/60 mt-2">{evento.descripcion}</p>
                    </div>
                    <button type="button" onClick={() => void handleDeleteEvento(evento.id)} className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg">
                      Eliminar
                    </button>
                  </div>
                  {evento.colegios.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {evento.colegios.map((colegioId) => (
                        <div key={colegioId} className="flex justify-between bg-orange-50 p-3 rounded-lg">
                          <span className="font-semibold">{getColegioNombre(colegioId)}</span>
                          <button type="button" onClick={() => void handleRemoveEventFromColegio(colegioId, evento.id)} className="text-red-500 font-bold text-sm">
                            Desasignar
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {view === "monitores" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6 border-4 border-orange-400/10">
              <label className="block text-sm font-bold text-gray-500 mb-2">Evento</label>
              <select
                value={selectedEventoId}
                onChange={(e) => setSelectedEventoId(e.target.value)}
                className="w-full bg-utem-gray rounded-2xl px-6 py-3 font-semibold"
              >
                {eventos.map((e) => (
                  <option key={e.id} value={e.id}>{e.nombre}</option>
                ))}
              </select>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="bg-white rounded-2xl shadow-lg p-6 border-4 border-orange-400/10">
                <h3 className="text-xl font-black mb-4">Monitores</h3>
                <div className="flex gap-2 mb-4 flex-wrap">
                  <input type="text" placeholder="Nombre" value={monitorForm.nombre} onChange={(e) => setMonitorForm({ ...monitorForm, nombre: e.target.value })} className="flex-1 min-w-[120px] bg-utem-gray rounded-xl px-4 py-2" />
                  <input type="email" placeholder="Email (opcional)" value={monitorForm.email} onChange={(e) => setMonitorForm({ ...monitorForm, email: e.target.value })} className="flex-1 min-w-[120px] bg-utem-gray rounded-xl px-4 py-2" />
                  <button type="button" onClick={() => void handleAddMonitor()} className="bg-orange-500 text-white font-bold px-4 py-2 rounded-xl">+</button>
                </div>
                <ul className="space-y-2">
                  {monitores.map((m) => (
                    <li key={m.id} className="flex justify-between items-center bg-orange-50 p-3 rounded-lg">
                      <span className="font-semibold">{m.nombre}</span>
                      <button type="button" onClick={() => void handleDeleteMonitor(m.id)} className="text-red-500 text-sm font-bold">Eliminar</button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 border-4 border-orange-400/10">
                <h3 className="text-xl font-black mb-4">Registrar entrega de kit</h3>
                <input type="text" placeholder="Kit ID" value={entregaForm.kitId} onChange={(e) => setEntregaForm({ ...entregaForm, kitId: e.target.value })} className="w-full bg-utem-gray rounded-xl px-4 py-3 mb-3 font-mono" />
                <select value={entregaForm.monitorId} onChange={(e) => setEntregaForm({ ...entregaForm, monitorId: e.target.value })} className="w-full bg-utem-gray rounded-xl px-4 py-3 mb-4">
                  <option value="">Seleccionar monitor</option>
                  {monitores.map((m) => (
                    <option key={m.id} value={m.id}>{m.nombre}</option>
                  ))}
                </select>
                <button type="button" onClick={() => void handleRegisterEntrega()} className="w-full bg-orange-500 text-white font-bold py-3 rounded-xl">
                  Registrar entrega
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border-4 border-orange-400/10 overflow-x-auto">
              <h3 className="text-xl font-black mb-4">Entregas registradas</h3>
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs uppercase text-gray-400">
                    <th className="py-2">Kit ID</th>
                    <th className="py-2">Monitor</th>
                    <th className="py-2">Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {entregas.map((e) => (
                    <tr key={e.id} className="border-t border-gray-100">
                      <td className="py-3 font-mono font-bold">{e.kitId}</td>
                      <td className="py-3">{e.monitorNombre}</td>
                      <td className="py-3 text-sm text-gray-500">{new Date(e.entregadoEn).toLocaleString("es-CL")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
