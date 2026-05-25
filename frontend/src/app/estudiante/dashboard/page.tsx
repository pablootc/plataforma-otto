"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getApiData } from "@/lib/api-client";

// Professional SVG Icons
const FireIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2c1 2 2 3.5 1 5.5-1 2-4 1.5-5 3.5s1 4.5 3 5c-2 1-3 2.5-3 4.5 0 2 1.5 3.5 4 3.5s4-1.5 4-3.5c0-2-1-3.5-3-4.5 2-.5 4-3 3-5s-4-1.5-5-3.5c-1-2 0-3.5 1-5.5Z"/></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>;
const CodeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;

type StudentMode = "parvularia" | "basica_inicial" | "basica_media";

const MODE_INFO: Record<StudentMode, { title: string; copy: string; badge: string; accent: string }> = {
  parvularia: {
    title: "Modo parvularia",
    copy: "Navegación por íconos, audio guiado y actividades cortas con adulto acompañante.",
    badge: "3 pasos",
    accent: "bg-yellow-50 text-yellow-700 border-yellow-200",
  },
  basica_inicial: {
    title: "Modo básica inicial",
    copy: "Texto simple + imagen y desafíos guiados para construir confianza paso a paso.",
    badge: "5 pasos",
    accent: "bg-blue-50 text-blue-700 border-blue-200",
  },
  basica_media: {
    title: "Modo básica media",
    copy: "Bloques, secuencias y retroalimentación visible para resolver problemas más complejos.",
    badge: "Proyectos",
    accent: "bg-green-50 text-green-700 border-green-200",
  },
};

export default function EstudianteDashboard() {
  const [stats, setStats] = useState({
    streakPoints: 0,
    buildProgress: 0,
    currentLevel: "Explorador",
    levelProgress: 0,
  });
  const [mode, setMode] = useState<StudentMode>("basica_media");

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        const response = await getApiData<{ streakPoints: number; buildProgress: number; currentLevel: string; levelProgress: number }>("/api/estudiante/dashboard");
        if (!mounted) return;
        setStats(response);
      } catch {
        // Keep defaults if request fails.
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, []);

  const modeInfo = MODE_INFO[mode];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 sm:mt-10 space-y-6 sm:space-y-10">
      <section className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] p-4 sm:p-6 md:p-8 shadow-xl border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-400">Adaptación por nivel etario</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black tracking-tighter text-utem-dark">{modeInfo.title}</h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-gray-500">{modeInfo.copy}</p>
          </div>
          <div className={`inline-flex items-center justify-center rounded-full border-2 px-4 py-2 text-xs font-black uppercase tracking-widest ${modeInfo.accent}`}>
            {modeInfo.badge}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {(["parvularia", "basica_inicial", "basica_media"] as StudentMode[]).map((nextMode) => (
            <button
              key={nextMode}
              type="button"
              onClick={() => setMode(nextMode)}
              className={`min-h-[48px] rounded-2xl border-2 px-4 py-3 text-left text-sm font-black uppercase tracking-widest transition-all ${
                mode === nextMode
                  ? "border-utem-dark bg-utem-dark text-white shadow-lg"
                  : "border-gray-100 bg-gray-50 text-gray-500 hover:border-utem-innova hover:text-utem-innova"
              }`}
            >
              {MODE_INFO[nextMode].title}
            </button>
          ))}
        </div>
      </section>

      {/* Header Dashboard Refinado */}
      <section className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] p-5 sm:p-8 md:p-10 shadow-2xl border border-gray-100 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-6 md:gap-8 relative overflow-hidden">
        <div className="relative z-10 min-w-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-[var(--font-outfit)] mb-2 sm:mb-3 tracking-tighter text-utem-dark leading-tight">Mi Centro de Misiones</h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-500 font-medium max-w-lg leading-relaxed">¡Es hora de darle vida a OTTO! Completa los desafíos para ganar puntos y desbloquear niveles.</p>
        </div>
        <div className="flex items-center gap-4 sm:gap-6 bg-orange-50 border-4 border-white px-6 py-4 sm:px-10 sm:py-6 rounded-2xl sm:rounded-[2.5rem] shadow-xl relative z-10 animate-bounce-slow shrink-0 w-full md:w-auto justify-center md:justify-start">
          <span className="text-orange-500 shrink-0"><FireIcon /></span>
          <div>
            <p className="font-black text-orange-600/50 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] mb-1">Racha de Logros</p>
            <p className="font-[var(--font-outfit)] font-black text-3xl sm:text-4xl text-orange-600">{stats.streakPoints.toLocaleString()} <span className="text-base sm:text-lg opacity-50">PTS</span></p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-utem-innova/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" aria-hidden />
      </section>

      {/* Dashboard Grid Refinado */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
        
        {/* Card Armado */}
        <Link 
          href="/estudiante/dashboard/armado"
          className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] p-5 sm:p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all border-t-[8px] sm:border-t-[12px] border-utem-innova group flex flex-col justify-between min-h-[44px] active:scale-[0.99]"
        >
          <div>
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-utem-innova/10 text-utem-innova rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
               <SettingsIcon />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black mb-3 sm:mb-4 group-hover:text-utem-innova transition-colors tracking-tight">Manual de Armado</h2>
            <p className="text-gray-500 mb-6 sm:mb-8 font-medium leading-relaxed text-base sm:text-lg">Guía visual detallada para ensamblar el hardware de tu robot OTTO.</p>
            <div className="space-y-4 mb-4">
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-gray-400">
                 <span>Progreso Local</span>
                 <span>{stats.buildProgress}%</span>
              </div>
              <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                 <div className="bg-utem-innova h-full rounded-full" style={{ width: `${stats.buildProgress}%` }}></div>
              </div>
            </div>
          </div>
          <div className="mt-6 sm:mt-8 bg-utem-innova text-white font-black py-3.5 sm:py-4 min-h-[48px] rounded-xl sm:rounded-2xl text-center uppercase tracking-widest text-[10px] sm:text-[11px] group-hover:translate-y-[-5px] transition-transform shadow-lg shadow-utem-innova/30 flex items-center justify-center">
            Continuar Guía
          </div>
        </Link>

        {/* Card Código */}
        <Link 
          href="/estudiante/dashboard/codigo"
          className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] p-5 sm:p-8 md:p-10 shadow-xl hover:shadow-2xl transition-all border-t-[8px] sm:border-t-[12px] border-utem-green group flex flex-col justify-between min-h-[44px] active:scale-[0.99]"
        >
          <div>
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-utem-green/10 text-utem-green rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
               <CodeIcon />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black mb-3 sm:mb-4 group-hover:text-utem-green transition-colors tracking-tight">Zona de Programación</h2>
            <p className="text-gray-500 mb-6 sm:mb-8 font-medium leading-relaxed text-base sm:text-lg">Editor visual basado en bloques para crear la lógica de tu robot.</p>
            <div className="flex flex-wrap gap-2 mb-4">
               {["Lógica", "Sensores", "Motores"].map(tag => (
                 <span key={tag} className="bg-gray-50 text-gray-400 border border-gray-200 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">{tag}</span>
               ))}
            </div>
          </div>
          <div className="mt-6 sm:mt-8 bg-utem-green text-white font-black py-3.5 sm:py-4 min-h-[48px] rounded-xl sm:rounded-2xl text-center uppercase tracking-widest text-[10px] sm:text-[11px] group-hover:translate-y-[-5px] transition-transform shadow-lg shadow-utem-green/30 flex items-center justify-center">
            Abrir Editor Blockly
          </div>
        </Link>

        {/* Card Recompensas Refinado */}
        <div className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] p-5 sm:p-8 md:p-10 shadow-xl border border-gray-100 flex flex-col">
          <h2 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-8 tracking-tight">Mis Insignias</h2>
          <div className="flex-1 grid grid-cols-2 gap-3 sm:gap-4">
             <div className="bg-gray-50 p-4 sm:p-6 rounded-2xl sm:rounded-[2.5rem] border border-gray-100 flex flex-col items-center justify-center text-center hover:bg-white hover:shadow-md transition-all group">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-yellow-400 text-white rounded-2xl flex items-center justify-center mb-2 sm:mb-3 shadow-lg group-hover:rotate-12 transition-transform">
                   <FireIcon />
                </div>
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-gray-400">{mode === "parvularia" ? "Explorador" : "Constructor"}</span>
             </div>
             <div className="bg-gray-50 p-4 sm:p-6 rounded-2xl sm:rounded-[2.5rem] border border-gray-100 flex flex-col items-center justify-center text-center opacity-40 grayscale">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gray-200 text-white rounded-2xl flex items-center justify-center mb-2 sm:mb-3 shadow-inner">
                   <CodeIcon />
                </div>
                <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-gray-400">{mode === "basica_media" ? "Master Code" : "Siguiente reto"}</span>
             </div>
          </div>
          <div className="mt-6 sm:mt-8 pt-6 border-t border-gray-100">
             <p className="text-center font-black text-[11px] sm:text-[12px] text-utem-dark uppercase tracking-[0.2em] mb-4">Nivel Actual: <span className="text-utem-innova">{stats.currentLevel}</span></p>
             <div className="w-full bg-gray-100 h-2 rounded-full"><div className="bg-utem-innova h-full rounded-full" style={{ width: `${stats.levelProgress}%` }}></div></div>
          </div>
        </div>

      </section>
    </div>
  );
}
