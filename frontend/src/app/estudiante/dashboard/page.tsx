"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getApiData } from "@/lib/api-client";
import { BADGES, getSessionKitId, hydrateBadgesFromServer, type BadgeId } from "@/lib/badges";
import { BadgeIcon } from "@/components/BadgeIcon";

// Professional SVG Icons
const FireIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2c1 2 2 3.5 1 5.5-1 2-4 1.5-5 3.5s1 4.5 3 5c-2 1-3 2.5-3 4.5 0 2 1.5 3.5 4 3.5s4-1.5 4-3.5c0-2-1-3.5-3-4.5 2-.5 4-3 3-5s-4-1.5-5-3.5c-1-2 0-3.5 1-5.5Z"/></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.72v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>;
const CodeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;
const LockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;

export default function EstudianteDashboard() {
  const [stats, setStats] = useState({
    streakPoints: 0,
    buildProgress: 0,
    currentLevel: "Explorador",
    levelProgress: 0,
  });
  const [unlockedIds, setUnlockedIds] = useState<BadgeId[]>([]);

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      const kitId = getSessionKitId();
      if (!kitId) return;

      let localBuildProgress = 0;
      try {
        const key = `otto_manual_progress_${kitId.trim().toUpperCase()}_v1`;
        const raw = localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw) as boolean[];
          const completed = parsed.filter(Boolean).length;
          const total = parsed.length;
          if (total > 0) {
            localBuildProgress = Math.round((completed / total) * 100);
          }
        }
      } catch {
        // ignore
      }

      const badges = await hydrateBadgesFromServer(kitId);
      if (mounted) setUnlockedIds(badges);

      try {
        const response = await getApiData<{ streakPoints: number; buildProgress: number; currentLevel: string; levelProgress: number }>(
          `/api/estudiante/dashboard?kitId=${encodeURIComponent(kitId)}`,
        );
        if (!mounted) return;
        setStats({
          ...response,
          buildProgress: localBuildProgress,
        });
      } catch {
        if (!mounted) return;
        setStats(prev => ({
          ...prev,
          buildProgress: localBuildProgress,
        }));
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-6 sm:mt-10 space-y-6 sm:space-y-10">
      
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
                 <span>Progreso del Kit</span>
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

        {/* Card Recompensas */}
        <div className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] p-5 sm:p-8 md:p-10 shadow-xl border border-gray-100 flex flex-col">
          <div className="flex items-center justify-between mb-5 sm:mb-6">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Mis Insignias</h2>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-xl">
              {unlockedIds.length}/{BADGES.length}
            </span>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-2.5 sm:gap-3">
            {BADGES.slice(0, 4).map(badge => {
              const unlocked = unlockedIds.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`p-3 sm:p-4 rounded-2xl border flex flex-col items-center justify-center text-center transition-all group ${
                    unlocked ? "bg-gray-50 border-gray-100 hover:bg-white hover:shadow-md" : "bg-gray-50 border-gray-100 opacity-35 grayscale"
                  }`}
                  title={badge.descripcion}
                >
                  <div className={`w-11 h-11 sm:w-12 sm:h-12 ${unlocked ? badge.bgColor : "bg-gray-300"} text-white rounded-2xl flex items-center justify-center mb-2 shadow-sm ${unlocked ? "group-hover:scale-110 transition-transform" : ""}`}>
                    {unlocked ? <BadgeIcon type={badge.iconType} size={20} /> : <LockIcon />}
                  </div>
                  <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-gray-400 leading-tight">{badge.nombre}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-5 sm:mt-6 pt-5 border-t border-gray-100">
            <p className="text-center font-black text-[11px] sm:text-[12px] text-utem-dark uppercase tracking-[0.2em] mb-3">
              Nivel Actual: <span className="text-utem-innova">{stats.currentLevel}</span>
            </p>
            <div className="w-full bg-gray-100 h-2 rounded-full">
              <div className="bg-utem-innova h-full rounded-full" style={{ width: `${stats.levelProgress}%` }} />
            </div>
          </div>
        </div>

      </section>

      {/* Colección completa de insignias */}
      <section className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] p-5 sm:p-8 md:p-10 shadow-xl border border-gray-100">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Colección de Insignias</h2>
            <p className="text-gray-400 font-medium mt-1 text-sm">Completa misiones para desbloquear todas las insignias.</p>
          </div>
          <span className="text-[11px] font-black text-utem-innova bg-utem-innova/10 px-4 py-2 rounded-2xl uppercase tracking-widest">
            {unlockedIds.length} / {BADGES.length}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
          {BADGES.map(badge => {
            const unlocked = unlockedIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`flex flex-col items-center gap-2.5 p-4 rounded-2xl border-2 transition-all group ${
                  unlocked ? `${badge.borderColor} bg-white hover:shadow-md hover:-translate-y-0.5` : "border-gray-100 bg-gray-50 opacity-40 grayscale"
                }`}
              >
                <div className={`w-12 h-12 ${unlocked ? badge.bgColor : "bg-gray-300"} text-white rounded-2xl flex items-center justify-center shadow-sm ${unlocked ? "group-hover:scale-110 transition-transform" : ""}`}>
                  {unlocked ? <BadgeIcon type={badge.iconType} size={22} /> : <LockIcon />}
                </div>
                <div className="text-center">
                  <p className="text-[9px] font-black uppercase tracking-widest text-gray-600 leading-tight">{badge.nombre}</p>
                  <p className="text-[9px] text-gray-400 font-medium mt-0.5 leading-tight hidden sm:block">{badge.descripcion}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
