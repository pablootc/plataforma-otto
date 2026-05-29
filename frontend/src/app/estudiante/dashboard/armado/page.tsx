"use client";

import { useState, useEffect, useCallback } from "react";
import { unlockBadge, BADGES, type BadgeDef, getSessionKitId } from "@/lib/badges";
import { BadgeIcon } from "@/components/BadgeIcon";

// ─── Utility icons ────────────────────────────────────────────────

const CheckCircleIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const CircleIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// ─── CSS Diagrams (pure HTML/CSS, sin imágenes) ───────────────────

function DiagramComponentes() {
  return (
    <div className="grid grid-cols-2 gap-3 p-1 w-full">
      <div className="flex flex-col items-center gap-1.5">
        <div className="relative w-20 h-10 bg-teal-700 rounded-lg border-4 border-teal-900 flex flex-col justify-between px-1.5 py-1">
          <div className="flex justify-between">
            {[...Array(5)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-teal-300 rounded-full" />)}
          </div>
          <div className="self-center w-8 h-2.5 bg-teal-950 rounded-sm" />
          <div className="flex justify-between">
            {[...Array(5)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-teal-300 rounded-full" />)}
          </div>
          <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-2.5 h-3 bg-gray-400 rounded-sm border border-gray-600" />
        </div>
        <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider text-center">Arduino Nano</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <div className="w-20 h-10 bg-blue-700 rounded-lg border-4 border-blue-900 flex items-center justify-around px-2">
          <div className="w-5 h-5 bg-gray-100 rounded-full border-2 border-gray-300 shadow-inner" />
          <div className="w-5 h-5 bg-gray-100 rounded-full border-2 border-gray-300 shadow-inner" />
        </div>
        <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider text-center">Sensor HC-SR04</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex gap-1.5">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="relative w-9 h-9 bg-gray-500 rounded-lg border-2 border-gray-700 flex items-center justify-center">
              <div className="w-4 h-4 bg-gray-300 rounded-full border-2 border-gray-500" />
              <div className="absolute -top-1 right-1 w-2.5 h-1.5 bg-gray-300 rounded-sm" />
            </div>
          ))}
        </div>
        <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider text-center">4× Servomotor</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex flex-col gap-1 w-16 py-1">
          {(["bg-red-400", "bg-gray-800", "bg-yellow-300", "bg-blue-400"] as const).map((c, i) => (
            <div key={i} className={`h-1.5 rounded-full ${c}`} />
          ))}
        </div>
        <span className="text-[9px] font-black text-gray-400 uppercase tracking-wider text-center">Cables Dupont</span>
      </div>
    </div>
  );
}

function DiagramEspacio() {
  return (
    <div className="flex flex-col items-center gap-3 p-1">
      <div className="relative w-36 h-24 bg-amber-50 border-4 border-amber-200 rounded-2xl flex items-center justify-center">
        <span className="text-[10px] font-black text-amber-500 text-center leading-tight">Mesa limpia<br />y ordenada</span>
        <div className="absolute top-2 right-2 w-7 h-5 bg-gray-200 rounded-sm border border-gray-300 flex items-center justify-center">
          <span className="text-[7px] text-gray-400 font-bold">PDF</span>
        </div>
        <div className="absolute top-2 left-2 w-5 h-5 bg-amber-300 rounded border border-amber-500 flex items-center justify-center">
          <span className="text-[7px] font-black text-amber-700">✦</span>
        </div>
        <div className="absolute bottom-2 right-3 w-8 h-3 bg-gray-300 rounded-full border border-gray-400" />
      </div>
      <p className="text-[10px] text-center text-gray-400 font-medium">Espacio con buena iluminación</p>
    </div>
  );
}

function DiagramCarcasa() {
  return (
    <div className="flex flex-col items-center gap-2 p-1">
      <div className="flex gap-2">
        <div className="w-20 h-14 bg-slate-200 border-4 border-dashed border-slate-400 rounded-2xl flex items-center justify-center">
          <span className="text-[9px] font-black text-slate-500">Frente</span>
        </div>
        <div className="w-20 h-14 bg-slate-100 border-4 border-dashed border-slate-300 rounded-2xl flex items-center justify-center">
          <span className="text-[9px] font-black text-slate-400">Tapa</span>
        </div>
      </div>
      <div className="flex gap-2">
        {["Pierna L", "Pierna R", "Pie L", "Pie R"].map(label => (
          <div key={label} className="w-12 h-6 bg-slate-100 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center">
            <span className="text-[7px] font-black text-slate-400">{label}</span>
          </div>
        ))}
      </div>
      <p className="text-[10px] text-center text-gray-400 font-medium">6 piezas de la carcasa</p>
    </div>
  );
}

function DiagramServos() {
  return (
    <div className="flex flex-col items-center gap-3 p-1">
      <div className="relative w-28 h-24 bg-slate-100 border-4 border-slate-300 rounded-2xl flex items-center justify-center">
        <span className="text-[9px] font-black text-slate-400">Cuerpo</span>
        {([
          { cls: "absolute -left-8 top-1", wire: "left-0 top-3.5 w-4", wc: "bg-orange-400" },
          { cls: "absolute -right-8 top-1", wire: "right-0 top-3.5 w-4", wc: "bg-yellow-400" },
          { cls: "absolute -left-8 bottom-1", wire: "left-0 bottom-3.5 w-4", wc: "bg-blue-400" },
          { cls: "absolute -right-8 bottom-1", wire: "right-0 bottom-3.5 w-4", wc: "bg-green-400" },
        ] as const).map(({ cls, wire, wc }, i) => (
          <div key={i}>
            <div className={`${cls} w-8 h-6 bg-gray-500 rounded border-2 border-gray-700 flex items-center justify-center`}>
              <div className="w-3 h-3 bg-gray-300 rounded-full border border-gray-500" />
            </div>
            <div className={`absolute h-1 ${wire} ${wc} rounded`} />
          </div>
        ))}
      </div>
      <p className="text-[10px] text-center text-gray-400 font-medium">2 servos de piernas + 2 de pies</p>
    </div>
  );
}

function DiagramArduino() {
  return (
    <div className="flex flex-col items-center gap-3 p-1">
      <div className="relative w-28 h-14 bg-teal-700 rounded-xl border-4 border-teal-900 flex flex-col justify-between px-2 py-1.5">
        <div className="flex justify-between">
          {[...Array(8)].map((_, i) => <div key={i} className="w-2 h-2 bg-teal-300 rounded-full" />)}
        </div>
        <div className="self-center w-14 h-5 bg-teal-950 rounded-md flex items-center justify-center">
          <span className="text-[7px] font-black text-teal-400">ATmega328</span>
        </div>
        <div className="flex justify-between">
          {[...Array(8)].map((_, i) => <div key={i} className="w-2 h-2 bg-teal-300 rounded-full" />)}
        </div>
        <div className="absolute -left-2.5 top-1/2 -translate-y-1/2 w-3 h-4 bg-gray-400 rounded-sm border border-gray-600" />
      </div>
      <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-xl px-3 py-2 w-36 text-center">
        <span className="text-[9px] font-black text-slate-400">USB apunta hacia afuera</span>
      </div>
    </div>
  );
}

function DiagramSensor() {
  return (
    <div className="flex flex-col items-center gap-3 p-1">
      <div className="flex flex-col items-center gap-0.5">
        <div className="w-24 h-12 bg-blue-700 rounded-xl border-4 border-blue-900 flex items-center justify-around px-2">
          <div className="w-7 h-7 bg-gray-100 rounded-full border-4 border-gray-300 shadow-inner" />
          <div className="w-7 h-7 bg-gray-100 rounded-full border-4 border-gray-300 shadow-inner" />
        </div>
        <div className="flex gap-4">
          {([
            { label: "VCC", color: "bg-red-400" },
            { label: "TRIG", color: "bg-blue-400" },
            { label: "ECHO", color: "bg-pink-400" },
            { label: "GND", color: "bg-gray-800" },
          ] as const).map(p => (
            <div key={p.label} className="flex flex-col items-center gap-0.5">
              <div className={`w-2 h-4 ${p.color} rounded-sm`} />
              <span className="text-[7px] font-black text-gray-400">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1 text-[9px] font-bold">
        {([
          { dot: "bg-red-400", txt: "5V → VCC" },
          { dot: "bg-blue-400", txt: "Pin 8 → TRIG" },
          { dot: "bg-pink-400", txt: "Pin 9 → ECHO" },
          { dot: "bg-gray-800", txt: "GND → GND" },
        ] as const).map(r => (
          <div key={r.txt} className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full shrink-0 ${r.dot}`} />
            <span className="text-gray-600">{r.txt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DiagramRevision() {
  return (
    <div className="flex flex-col items-center gap-2 p-1">
      {([
        { from: "5V Arduino", to: "VCC Sensor", color: "bg-red-400" },
        { from: "Pin 8", to: "TRIG Sensor", color: "bg-blue-400" },
        { from: "Pin 9", to: "ECHO Sensor", color: "bg-pink-400" },
        { from: "GND", to: "GND Sensor", color: "bg-gray-800" },
        { from: "Pin 2", to: "Servo L", color: "bg-orange-400" },
        { from: "Pin 3", to: "Servo R", color: "bg-yellow-400" },
      ] as const).map(conn => (
        <div key={conn.from} className="flex items-center gap-1 w-full">
          <span className="text-[8px] font-bold text-gray-500 w-16 text-right shrink-0">{conn.from}</span>
          <div className={`flex-1 h-1.5 ${conn.color} rounded-full`} />
          <span className="text-[8px] font-bold text-gray-500 w-20 shrink-0">{conn.to}</span>
        </div>
      ))}
    </div>
  );
}

function DiagramListo() {
  return (
    <div className="flex flex-col items-center gap-2 p-1">
      <div className="flex flex-col items-center">
        <div className="w-16 h-8 bg-blue-700 border-4 border-blue-900 rounded-xl flex items-center justify-around px-1 mb-0.5">
          <div className="w-3 h-3 bg-gray-100 rounded-full" />
          <div className="w-3 h-3 bg-gray-100 rounded-full" />
        </div>
        <div className="w-20 h-16 bg-slate-200 border-4 border-slate-400 rounded-2xl flex items-center justify-center">
          <div className="w-10 h-8 bg-teal-700 border-2 border-teal-900 rounded-lg" />
        </div>
        <div className="flex gap-3 mt-0.5">
          {(["L", "R"] as const).map(side => (
            <div key={side} className="flex flex-col items-center">
              <div className="w-5 h-8 bg-slate-300 border-2 border-slate-500 rounded" />
              <div className="w-8 h-4 bg-slate-300 border-2 border-slate-500 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
      <div className="bg-green-100 border-2 border-green-300 rounded-xl px-3 py-1.5">
        <p className="text-[10px] font-black text-green-700 text-center uppercase tracking-wider">¡Listo para programar!</p>
      </div>
    </div>
  );
}

// ─── Step definitions ─────────────────────────────────────────────

interface ManualStep {
  id: number;
  titulo: string;
  descripcion: string;
  checks: string[];
  tip?: string;
  Diagram: React.FC;
}

const STEPS: ManualStep[] = [
  {
    id: 1,
    titulo: "Identifica los Componentes",
    descripcion: "Antes de comenzar, verifica que tienes todas las piezas del kit. Si falta algo, avísale a tu profesor.",
    checks: ["1× Arduino Nano", "1× Sensor HC-SR04", "4× Servomotor SG90", "Cables Dupont (varios colores)", "Carcasa OTTO (6 piezas)", "Tornillos M2"],
    tip: "Separa cada componente sobre la mesa para tener mejor visibilidad.",
    Diagram: DiagramComponentes,
  },
  {
    id: 2,
    titulo: "Prepara el Espacio de Trabajo",
    descripcion: "Un espacio ordenado evita errores. Necesitas una superficie limpia, buena iluminación y las herramientas a mano.",
    checks: ["Mesa limpia sin elementos que estorben", "Buena iluminación", "Destornillador Phillips pequeño", "Este manual visible"],
    Diagram: DiagramEspacio,
  },
  {
    id: 3,
    titulo: "Ensambla la Carcasa",
    descripcion: "Une las 6 piezas de la carcasa de OTTO. La pieza frontal y la tapa trasera se conectan por encastre.",
    checks: ["Une la pieza frontal con la tapa trasera", "Encaja las dos piernas en la base del cuerpo", "Conecta los dos pies a las piernas", "Verifica que todas las piezas estén firmes"],
    tip: "No uses fuerza excesiva. Si algo no encaja, revisa la orientación de la pieza.",
    Diagram: DiagramCarcasa,
  },
  {
    id: 4,
    titulo: "Instala los Servomotores",
    descripcion: "Los 4 servomotores son los músculos de OTTO: 2 mueven las piernas y 2 mueven los pies.",
    checks: ["Inserta el servo de la pierna izquierda", "Inserta el servo de la pierna derecha", "Inserta el servo del pie izquierdo", "Inserta el servo del pie derecho", "Asegura cada servo con sus tornillos M2"],
    tip: "Los servos tienen una muesca que indica posición neutral. Colócalos centrados antes de fijarlos.",
    Diagram: DiagramServos,
  },
  {
    id: 5,
    titulo: "Monta el Arduino Nano",
    descripcion: "El Arduino Nano es el cerebro de OTTO. Va en el centro del cuerpo con el puerto USB apuntando hacia un lado de la carcasa.",
    checks: ["Coloca el Arduino Nano en la ranura central", "El puerto USB apunta hacia afuera", "Asegúrate de que los pines estén alineados con el PCB"],
    Diagram: DiagramArduino,
  },
  {
    id: 6,
    titulo: "Conecta el Sensor HC-SR04",
    descripcion: "El sensor ultrasónico va en la frente de OTTO y le permite detectar obstáculos. Conecta sus 4 pines al Arduino.",
    checks: ["VCC del sensor → Pin 5V del Arduino", "GND del sensor → Pin GND del Arduino", "TRIG del sensor → Pin 8 del Arduino", "ECHO del sensor → Pin 9 del Arduino", "Revisa que cada cable esté bien insertado"],
    tip: "Usa colores distintos para cada cable: rojo=VCC, negro=GND, azul=TRIG, rosa=ECHO.",
    Diagram: DiagramSensor,
  },
  {
    id: 7,
    titulo: "¡OTTO está Listo!",
    descripcion: "Has ensamblado tu robot OTTO. Revisa todas las conexiones una última vez antes de pasar a la zona de programación.",
    checks: ["Todos los servos están fijos", "El Arduino Nano está en posición", "Los 4 cables del sensor están conectados", "La carcasa está cerrada correctamente", "No hay cables pellizcados entre las piezas"],
    Diagram: DiagramListo,
  },
];

// ─── Progress storage ─────────────────────────────────────────────

const PROGRESS_KEY = "otto_manual_progress_v1";

function getProgressKey(): string {
  const kitId = getSessionKitId();
  return kitId ? `otto_manual_progress_${kitId.trim().toUpperCase()}_v1` : PROGRESS_KEY;
}

function loadProgress(): boolean[] {
  if (typeof window === "undefined") return STEPS.map(() => false);
  try {
    const raw = localStorage.getItem(getProgressKey());
    if (!raw) return STEPS.map(() => false);
    const parsed = JSON.parse(raw) as boolean[];
    return parsed.length === STEPS.length ? parsed : STEPS.map(() => false);
  } catch {
    return STEPS.map(() => false);
  }
}

function saveProgress(p: boolean[]): void {
  try { localStorage.setItem(getProgressKey(), JSON.stringify(p)); } catch { /* noop */ }
}

// ─── Badge toast ──────────────────────────────────────────────────

function BadgeToast({ badge, onClose }: { badge: BadgeDef | null; onClose: () => void }) {
  useEffect(() => {
    if (!badge) return;
    const t = setTimeout(onClose, 4500);
    return () => clearTimeout(t);
  }, [badge, onClose]);

  if (!badge) return null;

  return (
    <div className="fixed bottom-24 md:bottom-8 right-4 sm:right-6 z-50 w-72 sm:w-80">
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

// ─── Step card ────────────────────────────────────────────────────

function StepCard({
  step, index, done, open, onToggleOpen, onMarkDone,
}: {
  step: ManualStep; index: number; done: boolean; open: boolean;
  onToggleOpen: () => void; onMarkDone: () => void;
}) {
  const { Diagram } = step;

  return (
    <div className={`rounded-2xl border-2 transition-all overflow-hidden ${
      done ? "border-green-300 bg-green-50/40" : open ? "border-utem-innova bg-white shadow-lg shadow-utem-innova/10" : "border-gray-100 bg-white"
    }`}>
      <button onClick={onToggleOpen} className="w-full flex items-center gap-4 p-5 sm:p-6 text-left">
        <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shadow-sm transition-colors ${
          done ? "bg-green-400 text-white" : open ? "bg-utem-innova text-white" : "bg-gray-100 text-gray-400"
        }`}>
          {done ? <CheckCircleIcon size={18} /> : <span>{index + 1}</span>}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`font-black text-base sm:text-lg leading-tight ${done ? "text-green-700" : "text-utem-dark"}`}>
            {step.titulo}
          </p>
          {!open && !done && <p className="text-sm text-gray-400 font-medium mt-0.5">{step.checks.length} verificaciones</p>}
          {done && <p className="text-xs text-green-600 font-black uppercase tracking-widest mt-0.5">Completado ✓</p>}
        </div>
        <div className={`shrink-0 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}>
          <ChevronDownIcon />
        </div>
      </button>

      {open && (
        <div className="px-5 sm:px-6 pb-6 space-y-5 border-t border-gray-100">
          <div className="flex flex-col sm:flex-row gap-5 pt-4">
            <div className="bg-gray-50 rounded-2xl p-3 sm:p-4 flex items-center justify-center shrink-0 sm:w-56 min-h-36">
              <Diagram />
            </div>
            <div className="space-y-4 flex-1">
              <p className="text-gray-600 font-medium leading-relaxed">{step.descripcion}</p>
              {step.tip && (
                <div className="bg-blue-50 border-l-4 border-utem-innova rounded-r-xl px-4 py-3">
                  <p className="text-[10px] font-black text-utem-innova uppercase tracking-widest mb-1">Consejo</p>
                  <p className="text-sm text-blue-900 font-medium leading-snug">{step.tip}</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Lista de verificación</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {step.checks.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5 bg-gray-50 rounded-xl px-3 py-2.5">
                  <div className="shrink-0 text-gray-300 mt-0.5"><CircleIcon size={14} /></div>
                  <span className="text-sm text-gray-700 font-medium leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {!done && (
            <button
              onClick={onMarkDone}
              className="w-full bg-utem-innova text-white font-black py-3.5 min-h-[48px] rounded-xl text-[11px] uppercase tracking-widest hover:bg-utem-innova/90 transition-all shadow-lg shadow-utem-innova/30 flex items-center justify-center gap-2"
            >
              <CheckCircleIcon size={16} />
              Marcar paso como completado
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────

export default function ArmadoPage() {
  const [progress, setProgress] = useState<boolean[]>(() => STEPS.map(() => false));
  const [openStep, setOpenStep] = useState<number>(0);
  const [toastBadge, setToastBadge] = useState<BadgeDef | null>(null);
  const [mounted, setMounted] = useState(false);

  const syncManualProgress = useCallback((completedCount: number) => {
    const kitId = getSessionKitId();
    if (!kitId) return;

    let estado: "PENDIENTE" | "EN_PROGRESO" | "COMPLETADO" = "PENDIENTE";
    let puntaje = 0;

    if (completedCount === STEPS.length) {
      estado = "COMPLETADO";
      puntaje = 50;
    } else if (completedCount >= 4) {
      estado = "EN_PROGRESO";
      puntaje = 25;
    } else if (completedCount >= 1) {
      estado = "EN_PROGRESO";
      puntaje = 10;
    }

    void fetch("/api/estudiante/progreso", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kitId, tipoActividad: "ARMADO", estado, puntaje }),
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const saved = loadProgress();
    setProgress(saved);
    const firstIncomplete = saved.findIndex(d => !d);
    setOpenStep(firstIncomplete === -1 ? 0 : firstIncomplete);
    setMounted(true);

    const completed = saved.filter(Boolean).length;
    syncManualProgress(completed);

    if (unlockBadge("manual-abierto")) {
      setToastBadge(BADGES.find(b => b.id === "manual-abierto") ?? null);
    }
  }, [syncManualProgress]);

  useEffect(() => {
    if (!mounted) return;
    const completedCount = progress.filter(Boolean).length;
    if (completedCount === 0) return;

    if (completedCount >= Math.ceil(STEPS.length / 2)) {
      if (unlockBadge("constructor")) {
        setToastBadge(BADGES.find(b => b.id === "constructor") ?? null);
      }
    }
    if (completedCount === STEPS.length) {
      if (unlockBadge("perfeccionista")) {
        setToastBadge(BADGES.find(b => b.id === "perfeccionista") ?? null);
      }
    }
  }, [progress, mounted]);

  const markDone = useCallback((index: number) => {
    setProgress(prev => {
      const next = [...prev];
      next[index] = true;
      saveProgress(next);
      const nextIncomplete = next.findIndex(d => !d);
      setOpenStep(nextIncomplete === -1 ? index : nextIncomplete);

      const completed = next.filter(Boolean).length;
      syncManualProgress(completed);

      return next;
    });
  }, [syncManualProgress]);

  const dismissToast = useCallback(() => setToastBadge(null), []);

  const completedCount = progress.filter(Boolean).length;
  const progressPct = mounted ? Math.round((completedCount / STEPS.length) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 pb-10 pt-4 sm:pt-6">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-3xl sm:text-4xl font-black text-utem-dark tracking-tight mb-1.5">Manual de Armado</h1>
        <p className="text-gray-500 font-medium mb-5 text-base sm:text-lg">Guía interactiva paso a paso para ensamblar tu robot OTTO.</p>

        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-md border border-gray-100 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">Tu progreso</span>
            <span className="text-[11px] font-black text-utem-innova">{completedCount}/{STEPS.length} pasos</span>
          </div>
          <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
            <div
              className="bg-utem-innova h-full rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-bold text-gray-400">
            <span>{progressPct}% completado</span>
            <a
              href="/recursos/MPR_triptico_progr_ver2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-utem-innova hover:underline"
            >
              Folleto PDF original →
            </a>
          </div>
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-3 sm:space-y-4">
        {STEPS.map((step, index) => (
          <StepCard
            key={step.id}
            step={step}
            index={index}
            done={progress[index] ?? false}
            open={openStep === index}
            onToggleOpen={() => setOpenStep(prev => prev === index ? -1 : index)}
            onMarkDone={() => markDone(index)}
          />
        ))}
      </div>

      <BadgeToast badge={toastBadge} onClose={dismissToast} />
    </div>
  );
}
