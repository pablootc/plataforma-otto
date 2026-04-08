"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getApiData } from "@/lib/api-client";

// Professional SVG Icons
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const GraphIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>;
const BotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>;

export default function ProfesorDashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<{
    activeStudents: number;
    globalProgress: number;
    aiOnline: boolean;
    rows: Array<{ school: string; course: string; kitHash: string; progress: number }>;
  } | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        const response = await getApiData<{
          activeStudents: number;
          globalProgress: number;
          aiOnline: boolean;
          rows: Array<{ school: string; course: string; kitHash: string; progress: number }>;
        }>("/api/profesor/dashboard");
        if (!mounted) return;
        setData(response);
      } catch {
        if (!mounted) return;
        setError("No se pudo cargar el dashboard");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, []);

  const rows = data?.rows ?? [];

  return (
    <div className="p-8 md:p-12 space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black font-[var(--font-outfit)] mb-2 tracking-tighter text-utem-dark uppercase underline decoration-utem-green underline-offset-8">Panel Gestor Docente</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[12px]">Monitoreo de aula y telemetría de kits OTTO</p>
        </div>
        <div className="flex gap-4 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
           <div className="flex flex-col px-4 text-right">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Semestre Vigente</span>
              <span className="text-xs font-black text-utem-innova">2026 - Primavera</span>
           </div>
        </div>
      </header>

      {/* Stats Cards Refinados */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="flex justify-between items-start">
             <div className="text-utem-dark opacity-20"><UsersIcon /></div>
             <span className="text-[10px] font-black bg-gray-100 text-gray-400 px-3 py-1 rounded-full uppercase tracking-widest">Alumnos Activos</span>
          </div>
          <p className="text-5xl font-black text-utem-dark mt-6">{loading ? "--" : data?.activeStudents ?? 0}</p>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gray-50 rounded-full group-hover:scale-125 transition-transform opacity-50"></div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="flex justify-between items-start">
             <div className="text-utem-green opacity-20"><GraphIcon /></div>
             <span className="text-[10px] font-black bg-gray-100 text-gray-400 px-3 py-1 rounded-full uppercase tracking-widest">Avance Global</span>
          </div>
          <p className="text-5xl font-black text-utem-green mt-6">{loading ? "--" : `${data?.globalProgress ?? 0}%`}</p>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-utem-green/5 rounded-full group-hover:scale-125 transition-transform opacity-50"></div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] transition-transform border-l-8 border-utem-innova">
          <div className="flex justify-between items-start">
             <div className="text-utem-innova opacity-20"><BotIcon /></div>
             <span className="text-[10px] font-black bg-gray-100 text-gray-400 px-3 py-1 rounded-full uppercase tracking-widest">Asistente IA</span>
          </div>
          <div className="flex items-center gap-3 mt-6">
             <span className={`w-4 h-4 rounded-full shadow-[0_0_10px_#22c55e] ${data?.aiOnline ? "bg-green-500 animate-pulse" : "bg-gray-300"}`}></span>
             <p className="text-2xl font-black text-utem-innova uppercase tracking-tighter">{loading ? "Cargando" : data?.aiOnline ? "En Linea" : "Offline"}</p>
          </div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-utem-innova/5 rounded-full group-hover:scale-125 transition-transform opacity-50"></div>
        </div>
      </div>

      {/* Cursos Table Refinado */}
      <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-50 overflow-hidden">
        <div className="px-10 py-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
          <h2 className="font-black text-xl tracking-tight uppercase text-utem-dark">Progreso por Establecimiento</h2>
          <Link href="/profesor/dashboard/telemetria" className="text-[11px] font-black text-utem-innova bg-white border border-gray-200 px-6 py-2 rounded-full uppercase tracking-widest hover:bg-utem-innova hover:text-white transition-colors">Ver Detalles Globales</Link>
        </div>
        
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white">
              <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">Colegio</th>
              <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">Curso</th>
              <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50 text-center">Kit Hash</th>
              <th className="px-10 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">Estado de Armado</th>
              <th className="px-10 py-5 text-right border-b border-gray-50"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {rows.map((row) => (
              <tr key={row.kitHash}>
                <td className="px-10 py-6 font-black text-utem-dark">{row.school}</td>
                <td className="px-10 py-6"><span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg font-black text-[10px] uppercase tracking-widest border border-blue-100">{row.course}</span></td>
                <td className="px-10 py-6 text-center font-mono text-gray-400 text-xs tracking-widest">{row.kitHash}</td>
                <td className="px-10 py-6">
                  <div className="flex items-center gap-4">
                    <div className="flex-1 bg-gray-100 h-2.5 rounded-full overflow-hidden shadow-inner">
                      <div className="bg-utem-green h-full rounded-full shadow-lg" style={{ width: `${row.progress}%` }}></div>
                    </div>
                    <span className="text-[10px] font-black text-utem-green uppercase font-mono tracking-widest">{row.progress}%</span>
                  </div>
                </td>
                <td className="px-10 py-6 text-right">
                  <button className="text-utem-innova hover:scale-105 transition-all font-black text-xs uppercase tracking-widest">Gestionar</button>
                </td>
              </tr>
            ))}
            {!loading && rows.length === 0 && (
              <tr>
                <td className="px-10 py-8 text-sm font-bold text-gray-400" colSpan={5}>No hay cursos para mostrar.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
    </div>
  );
}
