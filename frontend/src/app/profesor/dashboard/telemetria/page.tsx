"use client";

import { useEffect, useState } from "react";
import { getApiData } from "@/lib/api-client";

// Professional SVG Icons
const ChartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>;
const MapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>;

export default function TelemetriaPage() {
  const [stats, setStats] = useState<Array<{ label: string; value: string; tone: "dark" | "green" | "innova" }>>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        const response = await getApiData<{ stats: Array<{ label: string; value: string; tone: "dark" | "green" | "innova" }> }>("/api/profesor/telemetria");
        if (!mounted) return;
        setStats(response.stats);
      } catch {
        if (!mounted) return;
        setError("No se pudo cargar la telemetria.");
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, []);

  const cardStyles: Record<"dark" | "green" | "innova", { color: string; bg: string }> = {
    dark: { color: "text-utem-dark", bg: "bg-gray-50" },
    green: { color: "text-utem-green", bg: "bg-utem-green/5" },
    innova: { color: "text-utem-innova", bg: "bg-utem-innova/5" },
  };

  return (
    <div className="p-8 md:p-12 space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black font-[var(--font-outfit)] mb-2 tracking-tighter uppercase text-utem-dark">Telemetría de red</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px]">Consolidado de datos del ecosistema OTTO en la red piloto</p>
        </div>
        <div className="flex bg-white rounded-2xl border border-gray-100 p-2 shadow-sm">
           <div className="px-4 py-2 text-xs font-black text-utem-innova uppercase tracking-widest">Periodo: Mensual</div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stats.map((stat, i) => {
          const style = cardStyles[stat.tone];
          return (
            <div key={i} className={`p-10 rounded-[3rem] shadow-xl border border-gray-50 relative overflow-hidden group hover:scale-[1.02] transition-transform ${style.bg}`}>
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">{stat.label}</h3>
              <p className={`text-6xl font-black tracking-tighter ${style.color}`}>{stat.value}</p>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform"></div>
            </div>
          );
        })}
      </div>

      <div className="bg-white p-14 rounded-[4rem] shadow-2xl border border-gray-100 flex flex-col items-center justify-center min-h-[450px] relative overflow-hidden group">
        <div className="absolute inset-0 bg-gray-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="text-center relative z-10">
          <div className="w-24 h-24 bg-utem-dark text-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl group-hover:rotate-12 transition-transform">
             <ChartIcon />
          </div>
          <h2 className="text-3xl font-black text-utem-dark mb-4 tracking-tight uppercase">Visualización Comunitaria</h2>
          <p className="font-bold text-gray-400 max-w-sm mx-auto leading-relaxed text-lg uppercase tracking-widest text-[11px]">
            Integración de mapas de calor y gráficas de uso en tiempo real para reportes institucionales.
          </p>
          <div className="mt-10 flex gap-4 justify-center">
             <button className="bg-utem-dark text-white font-black px-10 py-4 rounded-2xl hover:bg-black transition-all shadow-xl hover:-translate-y-1 uppercase tracking-widest text-[11px] flex items-center gap-2">
                <MapIcon /> Ver Mapa de Calor
             </button>
          </div>
        </div>
      </div>
      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
    </div>
  );
}
