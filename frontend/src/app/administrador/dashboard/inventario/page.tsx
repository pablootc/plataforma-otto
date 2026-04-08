"use client";

import { useEffect, useState } from "react";
import { getApiData } from "@/lib/api-client";

// Professional SVG Icons
const BoxIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>;
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;

export default function InventarioPage() {
  const [kits, setKits] = useState<Array<{ id: string; type: string; school: string; teacher: string; status: string }>>([]);
  const [stats, setStats] = useState({ total: 0, assigned: 0, available: 0 });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        const response = await getApiData<{ kits: Array<{ id: string; type: string; school: string; teacher: string; status: string }>; stats: { total: number; assigned: number; available: number } }>("/api/admin/kits");
        if (!mounted) return;
        setKits(response.kits);
        setStats(response.stats);
      } catch {
        if (!mounted) return;
        setError("No se pudo cargar inventario.");
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 flex flex-col space-y-10">
      <div className="flex justify-between items-center bg-gray-50/50 p-8 rounded-[2rem] border border-gray-100">
        <div>
          <h1 className="text-3xl font-black font-[var(--font-outfit)] text-utem-dark tracking-tighter uppercase underline decoration-utem-innova underline-offset-8">Control de Hardware</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px] mt-2">Seguimiento de kits por establecimiento y docente</p>
        </div>
        <button className="bg-utem-dark text-white font-black px-8 py-4 rounded-2xl shadow-xl hover:bg-black hover:scale-105 transition-all text-xs uppercase tracking-widest flex items-center gap-2">
          <BoxIcon /> Generar Lote
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 group hover:bg-white hover:shadow-xl transition-all">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Stock Comuna</p>
          <p className="text-4xl font-black text-utem-dark">{stats.total}</p>
        </div>
        <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 group hover:bg-white hover:shadow-xl transition-all">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Asignados</p>
          <p className="text-4xl font-black text-utem-green">{stats.assigned}</p>
        </div>
        <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 group hover:bg-white hover:shadow-xl transition-all">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Disponibles</p>
          <p className="text-4xl font-black text-utem-innova">{stats.available}</p>
        </div>
      </div>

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
            {kits.map((kit) => (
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
                  <span className={`inline-flex items-center gap-2 text-[10px] font-black px-3 py-1.5 rounded-lg border uppercase tracking-[0.1em] ${kit.status === 'Activo' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-50 text-gray-400 border-gray-100 grayscale'}`}>
                    <CheckIcon />
                    {kit.status}
                  </span>
                </td>
                <td className="px-6 py-6 text-right">
                  <button className="text-gray-300 hover:text-utem-dark transition-colors font-black text-xs uppercase tracking-widest">Ver Registro</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
    </div>
  );
}
