"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { CHALLENGES, validateChallenge, loadChallengeProgress, markChallengeComplete, getChallengeTotalPoints, type Challenge } from "@/lib/challenges";
import { unlockBadge, BADGES, type BadgeDef } from "@/lib/badges";
import { BadgeIcon } from "@/components/BadgeIcon";
import {
  OTTOBLOCKLY_EMBED_SRC,
  bindOttoBlocklyDragSafety,
  bindOttoBlocklyResizeObserver,
  scheduleOttoBlocklyResize,
} from "@/lib/ottoblockly-iframe";

const OTTOBLOCKLY_SRC = OTTOBLOCKLY_EMBED_SRC;

function readIframeCode(el: HTMLIFrameElement | null): string {
  if (!el) return "";
  try {
    const win = el.contentWindow as (Window & {
      Blockly?: { Arduino?: { workspaceToCode: (w: object) => string } };
      BlocklyDuino?: { workspace: object };
    }) | null;
    if (win?.Blockly?.Arduino?.workspaceToCode && win.BlocklyDuino?.workspace) {
      return win.Blockly.Arduino.workspaceToCode(win.BlocklyDuino.workspace);
    }
    const pre = el.contentDocument?.getElementById("pre_previewArduino");
    return pre?.textContent ?? "";
  } catch {
    return "";
  }
}

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const TargetIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
  </svg>
);

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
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
    <div className="fixed bottom-6 right-4 sm:right-6 z-50 w-72 sm:w-80 pointer-events-auto">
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

function PointsToast({ points, onClose }: { points: number | null; onClose: () => void }) {
  useEffect(() => {
    if (points === null) return;
    const t = setTimeout(onClose, 2500);
    return () => clearTimeout(t);
  }, [points, onClose]);

  if (points === null) return null;

  return (
    <div className="fixed bottom-20 right-4 sm:right-6 z-50 pointer-events-auto">
      <div className="bg-yellow-400 text-yellow-900 font-black text-lg rounded-2xl shadow-2xl px-5 py-3 flex items-center gap-2 animate-bounce">
        <StarIcon />
        <span>+{points} puntos</span>
      </div>
    </div>
  );
}

export default function DesafiosPage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const iframeContainerRef = useRef<HTMLDivElement>(null);
  const dragCleanupRef = useRef<(() => void) | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [selected, setSelected] = useState<Challenge>(CHALLENGES[0]);
  const [activeTab, setActiveTab] = useState<"desafios" | "editor">("desafios");
  const [verifyResult, setVerifyResult] = useState<"idle" | "success" | "fail">("idle");
  const [toastBadge, setToastBadge] = useState<BadgeDef | null>(null);
  const [toastPoints, setToastPoints] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  const dismissBadge = useCallback(() => setToastBadge(null), []);
  const dismissPoints = useCallback(() => setToastPoints(null), []);

  useEffect(() => {
    const p = loadChallengeProgress();
    setCompletedIds(p.completedIds);
    setTotalPoints(getChallengeTotalPoints());
    setMounted(true);
  }, []);

  useEffect(() => {
    const container = iframeContainerRef.current;
    const iframe = iframeRef.current;
    if (!container) return;
    return bindOttoBlocklyResizeObserver(container, iframe);
  }, [activeTab]);

  useEffect(() => {
    return () => {
      dragCleanupRef.current?.();
    };
  }, []);

  const handleIframeLoad = useCallback(() => {
    scheduleOttoBlocklyResize(iframeRef.current);
    dragCleanupRef.current?.();
    dragCleanupRef.current = bindOttoBlocklyDragSafety(iframeRef.current);
  }, []);

  const handleVerify = useCallback(() => {
    const code = readIframeCode(iframeRef.current);
    const pass = validateChallenge(selected, code);

    if (!pass) {
      setVerifyResult("fail");
      setTimeout(() => setVerifyResult("idle"), 2000);
      return;
    }

    setVerifyResult("success");

    const alreadyDone = completedIds.includes(selected.id);
    if (!alreadyDone) {
      markChallengeComplete(selected.id);
      const updated = [...completedIds, selected.id];
      setCompletedIds(updated);
      setTotalPoints(prev => prev + selected.puntaje);
      setToastPoints(selected.puntaje);

      if (updated.length === 1) {
        if (unlockBadge("pionero")) {
          setTimeout(() => setToastBadge(BADGES.find(b => b.id === "pionero") ?? null), 600);
        }
      }
      if (updated.length >= 5) {
        if (unlockBadge("master-code")) {
          setTimeout(() => setToastBadge(BADGES.find(b => b.id === "master-code") ?? null), 600);
        }
      }

      const newTotal = totalPoints + selected.puntaje;
      if (newTotal >= 1000) {
        if (unlockBadge("racha-fuego")) {
          setTimeout(() => setToastBadge(BADGES.find(b => b.id === "racha-fuego") ?? null), 1200);
        }
      }
    }

    setTimeout(() => setVerifyResult("idle"), 3000);
  }, [selected, completedIds, totalPoints]);

  const selectChallenge = (c: Challenge) => {
    setSelected(c);
    setVerifyResult("idle");
    setActiveTab("desafios");
  };

  const verifyButtonClass = () => {
    if (verifyResult === "success") return "bg-green-500 hover:bg-green-600 text-white";
    if (verifyResult === "fail") return "bg-red-500 hover:bg-red-600 text-white";
    return "bg-utem-dark hover:bg-utem-innova text-white";
  };

  const verifyButtonLabel = () => {
    if (verifyResult === "success") return "✓ ¡Correcto!";
    if (verifyResult === "fail") return "✗ Inténtalo de nuevo";
    return "Verificar Código";
  };

  const completedCount = mounted ? completedIds.length : 0;
  const displayPoints = mounted ? totalPoints : 0;

  return (
    <div className="w-full h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <div className="flex-shrink-0 px-4 sm:px-6 py-3 border-b border-gray-200 bg-white flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-utem-dark rounded-xl flex items-center justify-center text-white shrink-0">
            <TargetIcon />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-utem-dark uppercase tracking-tight leading-none">Desafíos</h1>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Programación con OTTO</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-3 py-1.5 flex items-center gap-1.5">
            <StarIcon />
            <span className="font-black text-yellow-700 text-sm">{displayPoints} pts</span>
          </div>
          <div className="bg-gray-100 rounded-xl px-3 py-1.5 hidden sm:flex items-center gap-1.5">
            <span className="font-black text-gray-600 text-sm">{completedCount}/{CHALLENGES.length}</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">completados</span>
          </div>
        </div>
      </div>

      {/* Mobile tab switcher */}
      <div className="lg:hidden flex-shrink-0 bg-white border-b border-gray-200 px-4 flex gap-2 py-2">
        <button
          onClick={() => setActiveTab("desafios")}
          className={`flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === "desafios" ? "bg-utem-dark text-white" : "text-gray-500 bg-gray-100"}`}
        >
          Desafíos
        </button>
        <button
          onClick={() => setActiveTab("editor")}
          className={`flex-1 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === "editor" ? "bg-utem-dark text-white" : "text-gray-500 bg-gray-100"}`}
        >
          Editor
        </button>
      </div>

      {/* Body: split layout on desktop, tabs on mobile */}
      <div className="flex-1 flex overflow-hidden">

        {/* Left panel: challenges list + detail */}
        <div className={`${activeTab === "editor" ? "hidden" : "flex"} lg:flex w-full lg:w-[420px] xl:w-[460px] flex-col border-r border-gray-200 bg-white overflow-y-auto`}>

          {/* Challenge list */}
          <div className="p-3 border-b border-gray-100">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
              {CHALLENGES.map((c) => {
                const done = completedIds.includes(c.id);
                const active = selected.id === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => selectChallenge(c)}
                    className={`relative text-left p-3 rounded-xl border-2 transition-all min-h-[70px] flex flex-col justify-between gap-1 ${
                      active
                        ? "border-utem-dark bg-utem-dark text-white shadow-lg scale-[1.02]"
                        : done
                        ? "border-green-300 bg-green-50 text-green-800"
                        : "border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300 hover:bg-white"
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0 ${active ? "bg-white/20" : c.bgColor}`}>
                      <BadgeIcon type={c.iconType} size={14} />
                    </div>
                    <div>
                      <p className={`text-[11px] font-black leading-tight ${active ? "text-white" : done ? "text-green-700" : "text-gray-800"}`}>{c.titulo}</p>
                      <p className={`text-[10px] font-bold ${active ? "text-white/70" : "text-gray-400"}`}>{c.puntaje} pts</p>
                    </div>
                    {done && (
                      <span className="absolute top-2 right-2 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white">
                        <CheckIcon />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected challenge detail */}
          <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto">
            {/* Title & points */}
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 ${selected.bgColor} rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg`}>
                <BadgeIcon type={selected.iconType} size={22} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-black text-utem-dark text-lg leading-tight">{selected.titulo}</h2>
                  {completedIds.includes(selected.id) && (
                    <span className="bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full">Completado</span>
                  )}
                </div>
                <p className={`text-xs font-black uppercase tracking-widest mt-0.5 ${selected.textColor}`}>{selected.puntaje} puntos</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed">{selected.descripcion}</p>

            {/* Instructions */}
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Pasos a seguir</p>
              <ol className="flex flex-col gap-2">
                {selected.instrucciones.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">{i + 1}</span>
                    <span className="text-sm text-gray-700 leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Required blocks */}
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Bloques requeridos</p>
              <div className="flex flex-wrap gap-1.5">
                {selected.bloques.map((b, i) => (
                  <span key={i} className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${selected.borderColor} ${selected.bgColor.replace("bg-", "bg-").replace("-400", "-50")} ${selected.textColor}`}>
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Verify button */}
            <div className="mt-auto pt-2">
              <button
                onClick={() => {
                  setActiveTab("editor");
                  setTimeout(handleVerify, 100);
                }}
                className={`lg:hidden w-full py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-lg ${verifyButtonClass()}`}
              >
                {verifyButtonLabel()}
              </button>
              <button
                onClick={handleVerify}
                className={`hidden lg:block w-full py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all shadow-lg ${verifyButtonClass()}`}
              >
                {verifyButtonLabel()}
              </button>
              {verifyResult === "fail" && (
                <p className="text-xs text-red-500 font-bold text-center mt-2">
                  El código no cumple los requisitos del desafío. ¡Revisa los bloques!
                </p>
              )}
              {verifyResult === "success" && (
                <p className="text-xs text-green-600 font-bold text-center mt-2">
                  {completedIds.includes(selected.id) ? "¡Desafío ya completado! Sigue practicando." : "¡Felicitaciones! Desafío completado."}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right panel: OttoBlockly iframe */}
        <div ref={iframeContainerRef} className={`${activeTab === "desafios" ? "hidden" : "flex"} lg:flex flex-1 flex-col min-h-0 overflow-hidden`}>
          {/* Verify bar visible on desktop in editor pane */}
          <div className="hidden lg:flex flex-shrink-0 items-center justify-between gap-3 px-4 py-2 bg-white border-b border-gray-200">
            <p className="text-xs font-bold text-gray-500 truncate">
              Editando: <span className="text-utem-dark font-black">{selected.titulo}</span>
            </p>
            <button
              onClick={handleVerify}
              className={`px-5 py-2 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow ${verifyButtonClass()}`}
            >
              {verifyButtonLabel()}
            </button>
          </div>
          <iframe
            ref={iframeRef}
            title="OttoBlockly - Editor de Desafíos"
            src={OTTOBLOCKLY_SRC}
            onLoad={handleIframeLoad}
            className="w-full flex-1 min-h-0 border-0"
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-downloads allow-modals"
          />
        </div>
      </div>

      <BadgeToast badge={toastBadge} onClose={dismissBadge} />
      <PointsToast points={toastPoints} onClose={dismissPoints} />
    </div>
  );
}
