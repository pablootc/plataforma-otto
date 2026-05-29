"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getApiData } from "@/lib/api-client";
import { getSessionProfesorEmail } from "@/lib/profesor-session";

// Professional SVG Icons
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const GraphIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>;
const TrophyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>;
const ActivityIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>;

type StudentRow = {
  kitId: string;
  course: string;
  level: string;
  points: number;
  challenges: number;
  lastActivity: string;
  status: string;
};

export default function ProfesorDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<{
    totalStudents: number;
    averageProgress: number;
    completedChallenges: number;
    activeToday: number;
    students: StudentRow[];
  } | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      const email = getSessionProfesorEmail();
      if (!email) {
        router.replace("/profesor");
        return;
      }
      try {
        const response = await getApiData<{
          totalStudents: number;
          averageProgress: number;
          completedChallenges: number;
          activeToday: number;
          students: StudentRow[];
        }>(`/api/profesor/dashboard?email=${encodeURIComponent(email)}`);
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
  }, [router]);

  const students = data?.students ?? [];

  const statusColors: Record<string, string> = {
    Activo: "bg-green-50 text-green-700 border-green-200",
    Inactivo: "bg-orange-50 text-orange-700 border-orange-200",
    Completado: "bg-blue-50 text-blue-700 border-blue-200",
  };

  const statusDot: Record<string, string> = {
    Activo: "bg-green-500",
    Inactivo: "bg-orange-500",
    Completado: "bg-blue-500",
  };

  return (
    <div className="p-8 md:p-12 space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black font-[var(--font-outfit)] mb-2 tracking-tighter text-utem-dark uppercase underline decoration-utem-green underline-offset-8">Mis Cursos</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[12px]">Monitoreo de estudiantes y progreso de kits OTTO</p>
        </div>
        <div className="flex gap-4 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
           <div className="flex flex-col px-4 text-right">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Semestre Vigente</span>
              <span className="text-xs font-black text-utem-innova">2026 - Primavera</span>
           </div>
        </div>
      </header>

      {/* 4 Stats Cards — matching proposal §2.7.1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="flex justify-between items-start">
             <div className="text-utem-dark opacity-20"><UsersIcon /></div>
             <span className="text-[10px] font-black bg-gray-100 text-gray-400 px-3 py-1 rounded-full uppercase tracking-widest">Estudiantes Totales</span>
          </div>
          <p className="text-5xl font-black text-utem-dark mt-6">{loading ? "--" : data?.totalStudents ?? 0}</p>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gray-50 rounded-full group-hover:scale-125 transition-transform opacity-50"></div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="flex justify-between items-start">
             <div className="text-utem-green opacity-20"><GraphIcon /></div>
             <span className="text-[10px] font-black bg-gray-100 text-gray-400 px-3 py-1 rounded-full uppercase tracking-widest">Progreso Promedio</span>
          </div>
          <p className="text-5xl font-black text-utem-green mt-6">{loading ? "--" : `${data?.averageProgress ?? 0}%`}</p>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-utem-green/5 rounded-full group-hover:scale-125 transition-transform opacity-50"></div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] transition-transform">
          <div className="flex justify-between items-start">
             <div className="text-utem-innova opacity-20"><TrophyIcon /></div>
             <span className="text-[10px] font-black bg-gray-100 text-gray-400 px-3 py-1 rounded-full uppercase tracking-widest">Desafíos Completados</span>
          </div>
          <p className="text-5xl font-black text-utem-innova mt-6">{loading ? "--" : data?.completedChallenges ?? 0}</p>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-utem-innova/5 rounded-full group-hover:scale-125 transition-transform opacity-50"></div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 flex flex-col justify-between relative overflow-hidden group hover:scale-[1.02] transition-transform border-l-8 border-utem-light">
          <div className="flex justify-between items-start">
             <div className="text-utem-light opacity-20"><ActivityIcon /></div>
             <span className="text-[10px] font-black bg-gray-100 text-gray-400 px-3 py-1 rounded-full uppercase tracking-widest">Activos Hoy</span>
          </div>
          <p className="text-5xl font-black text-utem-light mt-6">{loading ? "--" : data?.activeToday ?? 0}</p>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-utem-light/5 rounded-full group-hover:scale-125 transition-transform opacity-50"></div>
        </div>
      </div>

      {/* Módulo de Estudiantes — matching proposal §2.7.1 */}
      <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-50 overflow-hidden">
        <div className="px-10 py-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
          <h2 className="font-black text-xl tracking-tight uppercase text-utem-dark">Módulo de Estudiantes</h2>
          <span className="text-[10px] font-black text-gray-400 bg-white border border-gray-200 px-4 py-2 rounded-full uppercase tracking-widest">
            Ley 21.719 · Sin datos personales
          </span>
        </div>
        
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white">
              <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">Kit ID</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">Curso</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">Nivel</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50 text-center">Puntos</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50 text-center">Desafíos</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">Última Actividad</th>
              <th className="px-6 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-50">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {students.map((s) => (
              <tr key={s.kitId} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-8 py-5 font-mono text-[13px] font-black text-utem-innova tracking-[0.1em]">{s.kitId}</td>
                <td className="px-6 py-5">
                  <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg font-black text-[10px] uppercase tracking-widest border border-blue-100">{s.course}</span>
                </td>
                <td className="px-6 py-5">
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                    s.level === "Avanzado" ? "bg-purple-50 text-purple-700 border border-purple-200" :
                    s.level === "Intermedio" ? "bg-amber-50 text-amber-700 border border-amber-200" :
                    "bg-gray-100 text-gray-500 border border-gray-200"
                  }`}>{s.level}</span>
                </td>
                <td className="px-6 py-5 text-center font-black text-utem-dark text-lg">{s.points}</td>
                <td className="px-6 py-5 text-center font-black text-utem-dark">{s.challenges}</td>
                <td className="px-6 py-5 text-xs font-bold text-gray-400 tracking-tight">{s.lastActivity}</td>
                <td className="px-6 py-5">
                  <span className={`inline-flex items-center gap-2 text-[10px] font-black px-3 py-1.5 rounded-lg border ${statusColors[s.status] ?? "bg-gray-50 text-gray-400 border-gray-100"}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${statusDot[s.status] ?? "bg-gray-400"}`}></span>
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}
            {!loading && students.length === 0 && (
              <tr>
                <td className="px-8 py-8 text-sm font-bold text-gray-400" colSpan={7}>No hay estudiantes para mostrar.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
    </div>
  );
}
