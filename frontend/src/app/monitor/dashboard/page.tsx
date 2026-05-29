"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { KitScanner } from "@/components/monitor/KitScanner";
import type { MonitorAsistenciaDto, MonitorProfileDto } from "@/lib/backend/monitor-types";
import {
  clearSessionMonitorToken,
  getSessionMonitorToken,
  monitorApi,
} from "@/lib/monitor-session";

export default function MonitorDashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<MonitorProfileDto | null>(null);
  const [asistencias, setAsistencias] = useState<MonitorAsistenciaDto[]>([]);
  const [mesaNumero, setMesaNumero] = useState("");
  const [cursoId, setCursoId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingSetup, setSavingSetup] = useState(false);
  const [scanning, setScanning] = useState(false);

  const load = useCallback(async () => {
    if (!getSessionMonitorToken()) {
      router.replace("/monitor/login");
      return;
    }
    try {
      const [me, list] = await Promise.all([
        monitorApi<MonitorProfileDto>("/api/monitor/me"),
        monitorApi<MonitorAsistenciaDto[]>("/api/monitor/asistencias"),
      ]);
      setProfile(me);
      setAsistencias(list);
      if (me.mesaNumero != null) setMesaNumero(String(me.mesaNumero));
      if (me.cursoId) setCursoId(me.cursoId);
    } catch {
      clearSessionMonitorToken();
      router.replace("/monitor/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSaveSetup = async () => {
    const mesa = parseInt(mesaNumero, 10);
    if (!mesa || mesa < 1 || mesa > 999 || !cursoId) {
      setError("Indica mesa (1–999) y curso.");
      return;
    }
    setSavingSetup(true);
    setError("");
    try {
      const updated = await monitorApi<MonitorProfileDto>("/api/monitor/setup", {
        method: "PATCH",
        body: JSON.stringify({ mesaNumero: mesa, cursoId }),
      });
      setProfile(updated);
      setMessage("Mesa y curso guardados.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al guardar");
    } finally {
      setSavingSetup(false);
    }
  };

  const handleScan = async (kitId: string) => {
    if (!profile?.setupCompleto) {
      setError("Configura mesa y curso antes de escanear.");
      return;
    }
    setScanning(true);
    setError("");
    setMessage("");
    try {
      await monitorApi<{ asistencia: MonitorAsistenciaDto }>("/api/monitor/asistencia", {
        method: "POST",
        body: JSON.stringify({ kitId }),
      });
      setMessage(`Kit ${kitId} — presente en Mesa ${profile.mesaNumero}`);
      const list = await monitorApi<MonitorAsistenciaDto[]>("/api/monitor/asistencias");
      setAsistencias(list);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al registrar");
    } finally {
      setScanning(false);
    }
  };

  const handleArmadoChange = async (delta: number) => {
    if (!profile) return;
    const next = Math.max(0, profile.kitsArmados + delta);
    try {
      const updated = await monitorApi<MonitorProfileDto>("/api/monitor/armado", {
        method: "PATCH",
        body: JSON.stringify({ kitsArmados: next }),
      });
      setProfile(updated);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al actualizar");
    }
  };

  const handleLogout = () => {
    clearSessionMonitorToken();
    router.push("/monitor/login");
  };

  if (loading || !profile) {
    return (
      <div className="min-h-screen bg-utem-gray flex items-center justify-center">
        <p className="font-bold text-utem-dark/60">Cargando portal...</p>
      </div>
    );
  }

  const metaPct =
    profile.metaArmadoIndividual > 0
      ? Math.min(100, Math.round((profile.kitsArmados / profile.metaArmadoIndividual) * 100))
      : 0;
  const eventoPct =
    profile.metaArmadoTotal > 0
      ? Math.min(100, Math.round((profile.kitsArmadosEvento / profile.metaArmadoTotal) * 100))
      : 0;

  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-utem-gray text-utem-dark pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <header className="bg-utem-innova text-white px-4 py-5 sm:px-6">
        <div className="max-w-lg mx-auto flex justify-between items-start gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest opacity-80">Monitor</p>
            <h1 className="font-[var(--font-outfit)] text-xl font-black leading-tight">{profile.nombre}</h1>
            <p className="text-sm opacity-90 mt-1">{profile.eventoNombre}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="bg-white/20 px-3 py-2 rounded-xl text-sm font-bold shrink-0"
          >
            Salir
          </button>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-5 space-y-5">
        {/* Setup */}
        <section className="bg-white rounded-2xl shadow-lg p-5 border-4 border-gray-100">
          <h2 className="font-[var(--font-outfit)] text-lg font-black mb-4">Tu mesa y curso</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold uppercase text-gray-400">Número de mesa</label>
              <input
                type="number"
                min={1}
                max={999}
                value={mesaNumero}
                onChange={(e) => setMesaNumero(e.target.value)}
                className="w-full mt-1 bg-utem-gray rounded-2xl px-4 py-3 font-black text-xl outline-none focus:ring-2 focus:ring-utem-innova"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-gray-400">Curso</label>
              <select
                value={cursoId}
                onChange={(e) => setCursoId(e.target.value)}
                className="w-full mt-1 bg-utem-gray rounded-2xl px-4 py-3 font-semibold outline-none focus:ring-2 focus:ring-utem-innova"
              >
                <option value="">Seleccionar curso</option>
                {profile.cursosDisponibles.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre} — {c.colegioNombre}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              disabled={savingSetup}
              onClick={() => void handleSaveSetup()}
              className="w-full bg-utem-dark text-white font-bold py-3 rounded-2xl disabled:opacity-60"
            >
              {savingSetup ? "Guardando..." : "Guardar mesa y curso"}
            </button>
          </div>
          {profile.setupCompleto && (
            <p className="mt-3 text-sm font-semibold text-utem-green">
              Mesa {profile.mesaNumero} · {profile.cursoNombre}
            </p>
          )}
        </section>

        {/* Scan */}
        <section className="bg-white rounded-2xl shadow-lg p-5 border-4 border-gray-100">
          <h2 className="font-[var(--font-outfit)] text-lg font-black mb-2">Registrar presente</h2>
          <p className="text-sm text-gray-500 mb-4">Escanea el ID del kit en la mesa</p>
          <KitScanner onScan={(id) => void handleScan(id)} disabled={!profile.setupCompleto || scanning} />
          {message && (
            <p className="mt-3 text-sm font-bold text-utem-green bg-green-50 p-3 rounded-xl">{message}</p>
          )}
          {error && (
            <p className="mt-3 text-sm font-bold text-red-700 bg-red-50 p-3 rounded-xl">{error}</p>
          )}
        </section>

        {/* Armado */}
        <section className="bg-white rounded-2xl shadow-lg p-5 border-4 border-gray-100">
          <h2 className="font-[var(--font-outfit)] text-lg font-black mb-2">Kits armados</h2>
          <p className="text-sm text-gray-500 mb-4">
            Tu meta: {profile.kitsArmados} / {profile.metaArmadoIndividual || "—"}
          </p>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
            <div
              className="h-full bg-utem-green transition-all"
              style={{ width: `${metaPct}%` }}
            />
          </div>
          <p className="text-xs text-gray-400 mb-4">
            Evento total: {profile.kitsArmadosEvento} / {profile.metaArmadoTotal || "—"} ({eventoPct}%)
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => void handleArmadoChange(-1)}
              disabled={profile.kitsArmados <= 0}
              className="flex-1 bg-gray-200 font-black text-2xl py-4 rounded-2xl disabled:opacity-40"
            >
              −1
            </button>
            <div className="flex items-center justify-center font-black text-3xl px-4">{profile.kitsArmados}</div>
            <button
              type="button"
              onClick={() => void handleArmadoChange(1)}
              className="flex-1 bg-utem-green text-white font-black text-2xl py-4 rounded-2xl"
            >
              +1
            </button>
          </div>
        </section>

        {/* List */}
        <section className="bg-white rounded-2xl shadow-lg p-5 border-4 border-gray-100">
          <h2 className="font-[var(--font-outfit)] text-lg font-black mb-4">
            Presentes hoy ({asistencias.length})
          </h2>
          {asistencias.length === 0 ? (
            <p className="text-sm text-gray-400 italic text-center py-4">Aún no hay kits registrados</p>
          ) : (
            <ul className="space-y-2 max-h-64 overflow-y-auto">
              {asistencias.map((a) => (
                <li
                  key={a.id}
                  className="flex justify-between items-center bg-utem-gray/50 px-3 py-2 rounded-xl"
                >
                  <span className="font-mono font-black">{a.kitId}</span>
                  <span className="text-xs text-gray-500">
                    {new Date(a.presenteEn).toLocaleTimeString("es-CL", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
