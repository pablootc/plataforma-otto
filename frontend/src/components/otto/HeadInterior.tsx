"use client";

import type { MouseEvent } from "react";

export type HeadInteriorComp = "nano" | "ultrasonic";

type ActiveComp = HeadInteriorComp | "servo_body" | "servo_feet" | null;

type HeadInteriorProps = {
  activeComp: ActiveComp;
  onCompClick: (e: MouseEvent, comp: HeadInteriorComp) => void;
};

function Screw({ className }: { className: string }) {
  return (
    <div
      className={`pointer-events-none absolute z-30 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-gray-700 bg-gray-600 shadow-sm ${className}`}
      aria-hidden
    >
      <span className="absolute h-2 w-px bg-gray-300" />
      <span className="absolute h-px w-2 bg-gray-300" />
    </div>
  );
}

/** Esquema tipo manual: HC-SR04 arriba, cables a shield (solo zona cabeza / pines 8-9). */
function HeadSchematicWires() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      viewBox="0 0 200 96"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      {/* Vcc verde -> V sobre 9 */}
      <path
        d="M 100 6 L 100 22 Q 100 38 128 52 L 148 68"
        fill="none"
        stroke="#22c55e"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Trig azul -> S pin 8 */}
      <path
        d="M 88 6 L 88 24 Q 82 42 72 58 L 58 72"
        fill="none"
        stroke="#2563eb"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Echo magenta -> S pin 9 */}
      <path
        d="M 112 6 L 112 24 Q 118 42 128 58 L 142 72"
        fill="none"
        stroke="#db2777"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Gnd gris -> G sobre 8 */}
      <path
        d="M 76 6 L 76 26 Q 68 44 52 60 L 38 72"
        fill="none"
        stroke="#6b7280"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="100" cy="6" r="2.5" fill="#bbf7d0" className="animate-pulse" />
      <circle cx="88" cy="6" r="2.5" fill="#bfdbfe" className="animate-pulse" style={{ animationDelay: "0.12s" }} />
      <circle cx="112" cy="6" r="2.5" fill="#fbcfe8" className="animate-pulse" style={{ animationDelay: "0.24s" }} />
      <circle cx="76" cy="6" r="2.5" fill="#e5e7eb" className="animate-pulse" style={{ animationDelay: "0.36s" }} />
    </svg>
  );
}

export function HeadInterior({ activeComp, onCompClick }: HeadInteriorProps) {
  const nanoActive = activeComp === "nano";
  const usActive = activeComp === "ultrasonic";

  return (
    <div className="relative mx-auto w-[11.5rem] min-w-[11rem] max-w-[13rem] transition-all duration-500 sm:w-[12.5rem]">
      <div className="relative flex flex-col gap-0 rounded-xl bg-[#00A368]/15 p-2 shadow-lg ring-1 ring-[#003B5C]/20">
        <Screw className="left-0 top-2" />
        <Screw className="right-0 top-2" />
        <Screw className="bottom-1 left-0" />
        <Screw className="bottom-1 right-0" />
        {/* Leyenda pines sensor (como callout naranja del manual) */}
        <div className="mb-1 flex justify-center px-1">
          <div className="rounded-md border-2 border-orange-500 bg-orange-400/95 px-2 py-1 text-[5px] font-black uppercase leading-tight text-white shadow sm:text-[6px]">
            <span className="opacity-90">8</span> Trig · <span className="opacity-90">9</span> Echo
          </div>
        </div>

        {/* HC-SR04 — módulo azul, estilo diagrama */}
        <button
          type="button"
          onClick={(e) => onCompClick(e, "ultrasonic")}
          className={`relative z-20 mx-auto flex w-[92%] touch-manipulation flex-col items-center gap-1 rounded-lg border-2 border-[#1e3a5f] bg-[#2A5A9B] px-2 pb-2 pt-1.5 shadow-md transition-all duration-500 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4E89D4] focus-visible:ring-offset-2 ${
            usActive ? "scale-[1.03] ring-2 ring-orange-400 shadow-lg" : ""
          }`}
        >
          <div className="flex w-full justify-between gap-1 text-[4px] font-bold uppercase tracking-tight text-white/90 sm:text-[5px]">
            <span>Vcc</span>
            <span>Trig</span>
            <span>Echo</span>
            <span>Gnd</span>
          </div>
          <div className="flex gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#1a2f4a] bg-[#4E89D4]/40 shadow-inner">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0f172a]">
                <div
                  className={`h-3 w-3 rounded-full transition-all ${usActive ? "bg-[#7AE830] shadow-[0_0_10px_#7AE830]" : "bg-slate-600"}`}
                />
              </div>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#1a2f4a] bg-[#4E89D4]/40 shadow-inner">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0f172a]">
                <div
                  className={`h-3 w-3 rounded-full transition-all ${usActive ? "bg-[#4E89D4] shadow-[0_0_10px_#4E89D4]" : "bg-slate-600"}`}
                />
              </div>
            </div>
          </div>
          <span className="text-[6px] font-black uppercase tracking-[0.15em] text-white sm:text-[7px]">HC-SR04</span>
        </button>

        <div className="relative z-[5] min-h-[4.75rem] w-full shrink-0 sm:min-h-[5rem]">
          <HeadSchematicWires />
        </div>

        {/* Arduino Nano + Shield: un solo clic */}
        <button
          type="button"
          onClick={(e) => onCompClick(e, "nano")}
          className={`relative z-20 mt-1 w-full touch-manipulation rounded-lg border-2 border-[#1e293b] bg-[#334155] p-2 pb-2.5 text-left shadow-inner transition-all duration-500 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7AE830] focus-visible:ring-offset-2 focus-visible:ring-offset-gray-100 ${
            nanoActive ? "ring-2 ring-[#7AE830] shadow-[0_0_20px_rgba(122,232,48,0.35)]" : ""
          }`}
        >
          {/* Chip Arduino Nano (estilo manual / placa teal) */}
          <div
            className={`mb-1.5 flex w-full flex-col items-center rounded-md border-b-[3px] border-[#007b7f] bg-[#00979C] px-1.5 py-2 shadow-md transition-transform duration-300 ${
              nanoActive ? "ring-1 ring-white/80" : ""
            }`}
          >
            <div className="mb-1.5 flex h-3.5 w-[90%] items-center justify-between rounded bg-gray-950 px-1 py-px">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-2 w-0.5 rounded-sm bg-gray-500" />
              ))}
            </div>
            <span className="text-[5px] font-black uppercase tracking-[0.25em] text-white sm:text-[6px]">
              Arduino Nano
            </span>
          </div>
          <p className="mb-1 text-center text-[5px] font-black uppercase tracking-widest text-[#94a3b8] sm:text-[6px]">
            Shield Nano OTTO
          </p>
          <div className="flex gap-1.5">
            <div className="flex w-4 shrink-0 flex-col justify-end gap-3 pb-6 text-[5px] font-black leading-none text-[#fbbf24] sm:text-[6px]">
              <span>G</span>
              <span>V</span>
              <span>S</span>
            </div>
            <div className="min-w-0 flex-1">
              {/* Franja amarilla tipo pin header */}
              <div className="mb-1 flex h-2 justify-between gap-px rounded-sm bg-[#ca8a04] px-0.5 py-px">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="flex-1 rounded-[1px] bg-[#fde047]" />
                ))}
              </div>
              <div className="relative flex justify-between gap-0.5 px-0.5">
                {[
                  { n: "13" },
                  { n: "9", head: true, echo: true },
                  { n: "8", head: true, trig: true },
                  { n: "5" },
                  { n: "4" },
                  { n: "3" },
                  { n: "2" },
                ].map((pin) => (
                  <div key={pin.n} className="flex flex-1 flex-col items-center gap-0.5">
                    <div
                      className={`flex min-h-[2.25rem] w-full flex-col justify-end gap-px rounded border border-slate-600 bg-[#1e293b] px-px pt-1 ${pin.head ? "ring-1 ring-orange-500/60" : ""}`}
                    >
                      <div className="h-1 w-full rounded-sm bg-slate-600" />
                      <div className="h-1 w-full rounded-sm bg-slate-600" />
                      <div className="h-1 w-full rounded-sm bg-slate-600" />
                    </div>
                    <span
                      className={`text-[5px] font-black tabular-nums sm:text-[6px] ${pin.head ? "text-[#7AE830]" : "text-slate-400"}`}
                    >
                      {pin.n}
                    </span>
                    {pin.trig && (
                      <span className="text-[4px] font-black uppercase text-orange-400 sm:text-[5px]">Trig</span>
                    )}
                    {pin.echo && (
                      <span className="text-[4px] font-black uppercase text-orange-400 sm:text-[5px]">Echo</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
