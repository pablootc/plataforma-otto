"use client";

import { useState, useEffect, useCallback } from "react";
import { unlockBadge, BADGES, type BadgeDef } from "@/lib/badges";
import { BadgeIcon } from "@/components/BadgeIcon";

const OTTOBLOCKLY_SRC = "/ottoblockly/index.html";

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

function BadgeToast({ badge, onClose }: { badge: BadgeDef | null; onClose: () => void }) {
  useEffect(() => {
    if (!badge) return;
    const t = setTimeout(onClose, 4500);
    return () => clearTimeout(t);
  }, [badge, onClose]);

  if (!badge) return null;

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-50 w-72 sm:w-80">
      <div className="bg-white border-2 border-yellow-300 rounded-2xl shadow-2xl p-4 flex items-center gap-3.5">
        <div className={`w-12 h-12 ${badge.bgColor} rounded-xl flex items-center justify-center shrink-0 text-white shadow-lg`}>
          <BadgeIcon type={badge.iconType} size={22} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-black uppercase tracking-widest text-yellow-600 mb-0.5">¡Insignia Desbloqueada!</p>
          <p className="font-black text-utem-dark text-sm leading-tight">{badge.nombre}</p>
          <p className="text-[11px] text-gray-400 leading-tight mt-0.5">{badge.descripcion}</p>
        </div>
        <button onClick={onClose} className="shrink-0 text-gray-300 hover:text-gray-500 transition-colors p-1 -mr-1">
          <XIcon />
        </button>
      </div>
    </div>
  );
}

export default function CodigoPage() {
  const [toastBadge, setToastBadge] = useState<BadgeDef | null>(null);
  const dismissToast = useCallback(() => setToastBadge(null), []);

  useEffect(() => {
    if (unlockBadge("primer-codigo")) {
      setToastBadge(BADGES.find(b => b.id === "primer-codigo") ?? null);
    }
  }, []);

  return (
    <div className="w-full h-screen flex flex-col bg-white">
      {/* Header */}
      <div className="flex-shrink-0 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 border-b border-gray-200 bg-gradient-to-r from-utem-innova/5 to-utem-green/5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-utem-dark uppercase tracking-tight">
              Zona de Código
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-bold uppercase tracking-widest mt-1">
              Programación Visual con OttoBlockly
            </p>
          </div>
        </div>
      </div>

      {/* OttoBlockly Container */}
      <div className="flex-1 overflow-hidden">
        <iframe
          title="OttoBlockly - Zona de Código"
          src={OTTOBLOCKLY_SRC}
          className="w-full h-full border-0"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-downloads allow-modals"
        />
      </div>

      <BadgeToast badge={toastBadge} onClose={dismissToast} />
    </div>
  );
}
