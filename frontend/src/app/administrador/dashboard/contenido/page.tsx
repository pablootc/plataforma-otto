"use client";

import { useEffect, useState } from "react";
import { getApiData } from "@/lib/api-client";

// Professional SVG Icons
const UploadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>;
const FileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;

export default function ContenidoPage() {
  const [manuals, setManuals] = useState<Array<{ id: number; title: string; level: string; type: string; downloads: number }>>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        const response = await getApiData<Array<{ id: number; title: string; level: string; type: string; downloads: number }>>("/api/admin/resources");
        if (!mounted) return;
        setManuals(response);
      } catch {
        if (!mounted) return;
        setError("No se pudo cargar contenido.");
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
          <h1 className="text-3xl font-black font-[var(--font-outfit)] text-utem-dark tracking-tighter uppercase underline decoration-utem-green underline-offset-8">Contenido Maestro</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px] mt-2">Gestión de activos digitales y material pedagógico</p>
        </div>
        <button className="bg-utem-dark text-white font-black px-8 py-4 rounded-2xl shadow-xl hover:bg-black hover:scale-105 transition-all text-xs uppercase tracking-widest flex items-center gap-2">
          <UploadIcon /> Subir Recurso
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-2">
        {manuals.map((m) => (
          <div key={m.id} className="border-2 border-gray-50 p-8 rounded-[2.5rem] bg-gray-50/50 hover:bg-white transition-all shadow-sm hover:shadow-2xl cursor-pointer group flex flex-col justify-between">
            <div>
              <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center text-white font-black shadow-lg shadow-black/10 group-hover:scale-110 transition-transform ${m.level === 'Docentes' ? 'bg-utem-dark' : 'bg-utem-innova'}`}>
                <FileIcon />
              </div>
              <h3 className="font-black text-xl text-utem-dark leading-tight mb-3 tracking-tight">{m.title}</h3>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{m.level}</p>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-between items-center">
              <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest flex items-center gap-2">
                 <DownloadIcon /> {m.downloads}
              </span>
              <button className="text-utem-innova font-black hover:underline text-[10px] uppercase tracking-widest">Configurar</button>
            </div>
          </div>
        ))}
      </div>
      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
    </div>
  );
}
