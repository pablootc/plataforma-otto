"use client";

import { useEffect, useState } from "react";
import { getApiData } from "@/lib/api-client";

// Professional SVG Icons
const KitsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>;
const TeacherIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const MapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>;
const TimeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;

export default function AdministradorDashboard() {
  const [metrics, setMetrics] = useState({
    activeKits: 0,
    teachers: 0,
    schools: 0,
    averageUsageMinutes: 0,
  });

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        const response = await getApiData<{ activeKits: number; teachers: number; schools: number; averageUsageMinutes: number }>("/api/admin/metrics");
        if (!mounted) return;
        setMetrics(response);
      } catch {
        // Keep defaults if request fails.
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-10">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl font-black font-[var(--font-outfit)] mb-2 tracking-tighter uppercase text-utem-dark">Métricas Maestras</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px] mb-8">Estado sincronizado del ecosistema Innova UTEM</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          <div className="bg-gray-50/80 p-6 rounded-3xl border border-gray-100 flex flex-col justify-between group hover:bg-white hover:shadow-xl transition-all">
             <div className="text-utem-innova opacity-20"><KitsIcon /></div>
             <div className="mt-4">
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Kits Activos</p>
               <p className="text-3xl font-black text-utem-dark">{metrics.activeKits.toLocaleString()}</p>
             </div>
          </div>
          <div className="bg-gray-50/80 p-6 rounded-3xl border border-gray-100 flex flex-col justify-between group hover:bg-white hover:shadow-xl transition-all">
             <div className="text-utem-dark opacity-20"><TeacherIcon /></div>
             <div className="mt-4">
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Docentes</p>
               <p className="text-3xl font-black text-utem-dark">{metrics.teachers}</p>
             </div>
          </div>
          <div className="bg-gray-50/80 p-6 rounded-3xl border border-gray-100 flex flex-col justify-between group hover:bg-white hover:shadow-xl transition-all">
             <div className="text-utem-green opacity-20"><MapIcon /></div>
             <div className="mt-4">
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Colegios Comuna</p>
               <p className="text-3xl font-black text-utem-dark">{metrics.schools}</p>
             </div>
          </div>
          <div className="bg-gray-50/80 p-6 rounded-3xl border border-gray-100 flex flex-col justify-between group hover:bg-white hover:shadow-xl transition-all border-l-4 border-utem-light">
             <div className="text-utem-light opacity-20"><TimeIcon /></div>
             <div className="mt-4">
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Uso Promedio</p>
               <p className="text-3xl font-black text-utem-dark font-[var(--font-outfit)]">{metrics.averageUsageMinutes}<span className="text-sm opacity-30 ml-1">MIN</span></p>
             </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100">
        <div className="flex justify-between items-center mb-10 pb-6 border-b border-gray-50">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tighter text-utem-dark">Hash Provisioning</h2>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">Generación de lotes criptográficos para hardware OTTO</p>
          </div>
          <button className="bg-utem-dark text-white font-black px-6 py-3 rounded-2xl shadow-xl hover:bg-black hover:scale-105 transition-all text-xs uppercase tracking-widest">
            + Batch Generation
          </button>
        </div>
        
        <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
           <div className="font-mono text-[13px] text-gray-500 space-y-3">
             <div className="flex gap-4">
               <span className="text-utem-innova font-black opacity-40">[&gt;]</span>
               <span>BATCH 09/25 [RC-1200_1300] :: <span className="text-green-600 font-bold uppercase">Asignado</span> - Liceo Cumbre de Cóndores</span>
             </div>
             <div className="flex gap-4">
               <span className="text-utem-innova font-black opacity-40">[&gt;]</span>
               <span>BATCH 09/25 [RC-1301_1400] :: <span className="text-gray-400 font-bold uppercase">En Stock Cubierto</span> - Hub Municipal</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
