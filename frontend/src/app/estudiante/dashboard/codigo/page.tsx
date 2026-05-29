"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { CHALLENGES, validateChallenge, loadChallengeProgress, markChallengeComplete, getChallengeTotalPoints, type Challenge } from "@/lib/challenges";
import { unlockBadge, BADGES, type BadgeDef, getSessionKitId } from "@/lib/badges";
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

/* ── icons ── */
const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const TargetIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
  </svg>
);
const ChevronRightIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const StarFillIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

/* ── toasts ── */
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
        <button onClick={onClose} className="shrink-0 text-gray-300 hover:text-gray-500 transition-colors p-1 -mr-1"><XIcon /></button>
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
    <div className="fixed bottom-20 right-4 sm:right-6 z-50">
      <div className="bg-yellow-400 text-yellow-900 font-black text-base rounded-2xl shadow-2xl px-5 py-3 flex items-center gap-2">
        <StarFillIcon size={15} />
        <span>+{points} puntos</span>
      </div>
    </div>
  );
}

/* ── challenge panel ── */
function ChallengesPanel({
  completedIds,
  totalPoints,
  selected,
  onSelect,
  onVerify,
  onClose,
  verifyResult,
  mounted,
}: {
  completedIds: string[];
  totalPoints: number;
  selected: Challenge;
  onSelect: (c: Challenge) => void;
  onVerify: () => void;
  onClose: () => void;
  verifyResult: "idle" | "success" | "fail";
  mounted: boolean;
}) {
  const btnClass =
    verifyResult === "success"
      ? "bg-green-500 hover:bg-green-600 text-white"
      : verifyResult === "fail"
      ? "bg-red-500 hover:bg-red-600 text-white"
      : "bg-utem-dark hover:bg-utem-innova text-white";

  const btnLabel =
    verifyResult === "success"
      ? "✓ ¡Correcto!"
      : verifyResult === "fail"
      ? "✗ Inténtalo de nuevo"
      : "Verificar Código";

  const pts = mounted ? totalPoints : 0;
  const done = mounted ? completedIds.length : 0;

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200 overflow-hidden">
      {/* Panel header */}
      <div className="flex-shrink-0 flex items-center justify-between gap-2 px-4 py-3 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center gap-2">
          <TargetIcon size={16} />
          <span className="font-black text-utem-dark text-sm uppercase tracking-widest">Desafíos</span>
          <span className="text-[10px] font-bold text-gray-400">{done}/{CHALLENGES.length}</span>
        </div>
        <div className="flex items-center gap-2">
          {pts > 0 && (
            <span className="bg-yellow-100 text-yellow-700 font-black text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
              <StarFillIcon />{pts}
            </span>
          )}
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 transition-colors p-1 rounded-lg hover:bg-gray-200"
            aria-label="Minimizar desafíos"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col">
        {/* Challenge grid */}
        <div className="p-3 border-b border-gray-100">
          <div className="grid grid-cols-2 gap-1.5">
            {CHALLENGES.map((c) => {
              const isDone = mounted && completedIds.includes(c.id);
              const isActive = selected.id === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => onSelect(c)}
                  className={`relative text-left p-2.5 rounded-xl border-2 transition-all flex flex-col gap-1 ${
                    isActive
                      ? "border-utem-dark bg-utem-dark text-white shadow-md"
                      : isDone
                      ? "border-green-200 bg-green-50"
                      : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-white"
                  }`}
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-white ${isActive ? "bg-white/25" : c.bgColor}`}>
                    <BadgeIcon type={c.iconType} size={13} />
                  </div>
                  <p className={`text-[11px] font-black leading-tight ${isActive ? "text-white" : isDone ? "text-green-700" : "text-gray-800"}`}>
                    {c.titulo}
                  </p>
                  <p className={`text-[10px] font-bold ${isActive ? "text-white/60" : "text-gray-400"}`}>{c.puntaje} pts</p>
                  {isDone && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white">
                      <CheckIcon />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected challenge detail */}
        <div className="p-4 flex flex-col gap-3 flex-1">
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 ${selected.bgColor} rounded-xl flex items-center justify-center text-white shrink-0 shadow`}>
              <BadgeIcon type={selected.iconType} size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-black text-utem-dark text-base leading-tight">{selected.titulo}</h2>
                {mounted && completedIds.includes(selected.id) && (
                  <span className="bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-full">Listo</span>
                )}
              </div>
              <p className={`text-[11px] font-black uppercase tracking-widest mt-0.5 ${selected.textColor}`}>{selected.puntaje} puntos</p>
            </div>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed">{selected.descripcion}</p>

          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1.5">Pasos</p>
            <ol className="flex flex-col gap-1.5">
              {selected.instrucciones.map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-[9px] font-black shrink-0 mt-0.5">{i + 1}</span>
                  <span className="text-xs text-gray-700 leading-snug">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1.5">Bloques requeridos</p>
            <div className="flex flex-wrap gap-1">
              {selected.bloques.map((b, i) => (
                <span key={i} className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${selected.borderColor} ${selected.textColor} bg-white`}>
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Verify button */}
      <div className="flex-shrink-0 p-4 border-t border-gray-100 bg-gray-50 flex flex-col gap-1.5">
        <button
          onClick={onVerify}
          className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow ${btnClass}`}
        >
          {btnLabel}
        </button>
        {verifyResult === "fail" && (
          <p className="text-[11px] text-red-500 font-bold text-center">El código no cumple los requisitos. ¡Revisa los bloques!</p>
        )}
        {verifyResult === "success" && (
          <p className="text-[11px] text-green-600 font-bold text-center">
            {mounted && completedIds.includes(selected.id) ? "¡Ya completado! Sigue practicando." : "¡Felicitaciones!"}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── page ── */
export default function CodigoPage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const iframeContainerRef = useRef<HTMLDivElement>(null);
  const dragCleanupRef = useRef<(() => void) | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [totalPoints, setTotalPoints] = useState(0);
  const [selected, setSelected] = useState<Challenge>(CHALLENGES[0]);
  const [verifyResult, setVerifyResult] = useState<"idle" | "success" | "fail">("idle");
  const [toastBadge, setToastBadge] = useState<BadgeDef | null>(null);
  const [toastPoints, setToastPoints] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  const dismissBadge = useCallback(() => setToastBadge(null), []);
  const dismissPoints = useCallback(() => setToastPoints(null), []);

  const syncCodingProgress = useCallback((completed: string[], points: number) => {
    const kitId = getSessionKitId();
    if (!kitId) return;

    const totalChallenges = CHALLENGES.length;
    let estado: "PENDIENTE" | "EN_PROGRESO" | "COMPLETADO" = "PENDIENTE";

    if (completed.length === totalChallenges) {
      estado = "COMPLETADO";
    } else if (completed.length >= 1) {
      estado = "EN_PROGRESO";
    }

    void fetch("/api/estudiante/progreso", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kitId, tipoActividad: "CODIGO", estado, puntaje: points }),
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const p = loadChallengeProgress();
    setCompletedIds(p.completedIds);
    const ptsTotal = getChallengeTotalPoints();
    setTotalPoints(ptsTotal);
    setMounted(true);

    syncCodingProgress(p.completedIds, ptsTotal);

    if (unlockBadge("primer-codigo")) {
      setToastBadge(BADGES.find(b => b.id === "primer-codigo") ?? null);
    }
  }, [syncCodingProgress]);

  useEffect(() => {
    const container = iframeContainerRef.current;
    const iframe = iframeRef.current;
    if (!container) return;
    return bindOttoBlocklyResizeObserver(container, iframe);
  }, [panelOpen]);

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
      setTimeout(() => setVerifyResult("idle"), 2500);
      return;
    }

    setVerifyResult("success");

    const alreadyDone = completedIds.includes(selected.id);
    if (!alreadyDone) {
      markChallengeComplete(selected.id);
      const updated = [...completedIds, selected.id];
      setCompletedIds(updated);
      const newTotal = totalPoints + selected.puntaje;
      setTotalPoints(newTotal);
      setToastPoints(selected.puntaje);

      syncCodingProgress(updated, newTotal);

      if (updated.length === 1 && unlockBadge("pionero")) {
        setTimeout(() => setToastBadge(BADGES.find(b => b.id === "pionero") ?? null), 700);
      } else if (updated.length >= 5 && unlockBadge("master-code")) {
        setTimeout(() => setToastBadge(BADGES.find(b => b.id === "master-code") ?? null), 700);
      }
      if (newTotal >= 1000 && unlockBadge("racha-fuego")) {
        setTimeout(() => setToastBadge(BADGES.find(b => b.id === "racha-fuego") ?? null), 1300);
      }
    }

    setTimeout(() => setVerifyResult("idle"), 3000);
  }, [selected, completedIds, totalPoints, syncCodingProgress]);

  const selectChallenge = useCallback((c: Challenge) => {
    setSelected(c);
    setVerifyResult("idle");
  }, []);

  const completedCount = mounted ? completedIds.length : 0;
  const pts = mounted ? totalPoints : 0;

  return (
    <div className="flex flex-col flex-1 min-h-0 w-full bg-white overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 px-3 sm:px-6 lg:px-8 py-2 md:py-2.5 border-b border-gray-200 bg-gradient-to-r from-utem-innova/5 to-utem-green/5">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          <div className="min-w-0 flex items-baseline gap-2 sm:gap-3 flex-wrap">
            <h1 className="text-base sm:text-xl md:text-2xl font-black text-utem-dark uppercase tracking-tight truncate">
              Zona de Código
            </h1>
            <p className="text-[10px] sm:text-xs text-gray-500 font-bold uppercase tracking-widest truncate hidden sm:inline">
              OttoBlockly
            </p>
          </div>

          {/* Desafíos toggle */}
          <button
            onClick={() => setPanelOpen(v => !v)}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl font-black text-[10px] sm:text-xs uppercase tracking-widest transition-all shadow-sm min-h-[44px] shrink-0 ${
              panelOpen
                ? "bg-utem-dark text-white shadow-lg"
                : "bg-white border-2 border-gray-200 text-gray-600 hover:border-utem-dark hover:text-utem-dark"
            }`}
          >
            <TargetIcon size={16} />
            <span className="hidden sm:inline">Desafíos</span>
            {completedCount > 0 && (
              <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${panelOpen ? "bg-white/20 text-white" : "bg-yellow-400 text-yellow-900"}`}>
                {completedCount}/{CHALLENGES.length}
              </span>
            )}
            {pts > 0 && !panelOpen && (
              <span className="hidden sm:flex items-center gap-0.5 text-[10px] font-black text-yellow-600 bg-yellow-100 px-1.5 py-0.5 rounded-full">
                <StarFillIcon />{pts}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* OttoBlockly iframe */}
        <div ref={iframeContainerRef} className="flex-1 min-w-0 min-h-0 overflow-hidden relative">
          <iframe
            ref={iframeRef}
            title="OttoBlockly - Zona de Código"
            src={OTTOBLOCKLY_SRC}
            onLoad={handleIframeLoad}
            className="absolute inset-0 w-full h-full border-0"
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-downloads allow-modals"
          />
        </div>

        {/* Challenges panel — desktop side panel */}
        {panelOpen && (
          <div className="hidden md:flex w-[min(100%,360px)] xl:w-[400px] flex-shrink-0 min-h-0">
            <ChallengesPanel
              completedIds={completedIds}
              totalPoints={pts}
              selected={selected}
              onSelect={selectChallenge}
              onVerify={handleVerify}
              onClose={() => setPanelOpen(false)}
              verifyResult={verifyResult}
              mounted={mounted}
            />
          </div>
        )}
      </div>

      {/* Mobile bottom sheet */}
      {panelOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/40" onClick={() => setPanelOpen(false)} />
          <div className="relative bg-white rounded-t-3xl shadow-2xl flex flex-col max-h-[min(85dvh,85vh)] min-h-0">
            <div className="flex items-center justify-center pt-3 pb-1">
              <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>
            <ChallengesPanel
              completedIds={completedIds}
              totalPoints={pts}
              selected={selected}
              onSelect={selectChallenge}
              onVerify={handleVerify}
              onClose={() => setPanelOpen(false)}
              verifyResult={verifyResult}
              mounted={mounted}
            />
          </div>
        </div>
      )}

      <BadgeToast badge={toastBadge} onClose={dismissBadge} />
      <PointsToast points={toastPoints} onClose={dismissPoints} />
    </div>
  );
}
