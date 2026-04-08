"use client";

import { useState } from "react";

// Professional SVG Components

const NanoBoard = () => (
  <svg viewBox="0 0 300 150" className="w-full h-full drop-shadow-2xl transition-transform hover:scale-105">
    <rect x="10" y="10" width="280" height="130" rx="15" fill="#1A237E" stroke="#0D47A1" strokeWidth="3" />
    <rect x="230" y="45" width="60" height="60" rx="8" fill="#ECEFF1" stroke="#CFD8DC" strokeWidth="2" />
    <path d="M235 55h40M235 75h40M235 95h40" stroke="#90A4AE" strokeWidth="2" strokeLinecap="round" />
    <rect x="50" y="50" width="120" height="50" rx="5" fill="#37474F" stroke="#263238" strokeWidth="2" />
    <text x="110" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="bold" fontFamily="monospace">ARDUINO NANO</text>
    <rect x="180" y="70" width="20" height="10" rx="2" fill="#E53935" />
    <circle cx="15" cy="15" r="5" fill="#FFFFFF" opacity="0.4" />
    <circle cx="15" cy="135" r="5" fill="#FFFFFF" opacity="0.4" />
    <circle cx="285" cy="15" r="5" fill="#FFFFFF" opacity="0.4" />
    <circle cx="285" cy="135" r="5" fill="#FFFFFF" opacity="0.4" />
  </svg>
);

const SonarSensor = () => (
  <svg viewBox="0 0 200 120" className="w-full h-full drop-shadow-2xl transition-transform hover:scale-110">
    <rect x="10" y="20" width="180" height="80" rx="10" fill="#1A237E" stroke="#0D47A1" strokeWidth="2" />
    <circle cx="55" cy="60" r="35" fill="#455A64" stroke="#263238" strokeWidth="4" />
    <circle cx="55" cy="60" r="20" fill="#263238" />
    <circle cx="145" cy="60" r="35" fill="#455A64" stroke="#263238" strokeWidth="4" />
    <circle cx="145" cy="60" r="20" fill="#263238" />
    <rect x="70" y="100" width="60" height="15" fill="#546E7A" />
    <text x="100" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="black" fontFamily="monospace" opacity="0.3">HC-SR04</text>
  </svg>
);

const MicroServo = () => (
  <svg viewBox="0 0 150 150" className="w-full h-full drop-shadow-xl transition-transform hover:rotate-6">
    <rect x="40" y="40" width="70" height="70" rx="5" fill="#1E88E5" stroke="#1565C0" strokeWidth="3" />
    <circle cx="75" cy="60" r="20" fill="#FFFFFF" stroke="#BBDEFB" strokeWidth="2" />
    <path d="M75 40v40M55 60h40" stroke="#E3F2FD" strokeWidth="2" />
    <rect x="40" y="110" width="70" height="15" fill="#FDD835" />
    <text x="75" y="122" textAnchor="middle" fill="#000000" fontSize="8" fontWeight="black" fontFamily="monospace">SG90 - 9g</text>
    <path d="M75 125v20" stroke="#000000" strokeWidth="4" />
  </svg>
);

export default function ArmadoPage() {
  const [step, setStep] = useState(1);
  const steps = [
    { id: 1, title: "Inventario Técnico", desc: "Prepara tu Arduino Nano y su Shield. Asegúrate de que los pines estén derechos antes de encender el interruptor.", component: <NanoBoard /> },
    { id: 2, title: "Sensores Ópticos", desc: "Conecta los ojos (HC-SR04) a los pines 10 y 9 del shield. El cable rojo (VCC) siempre a la línea de 5V.", component: <SonarSensor /> },
    { id: 3, title: "Locomoción (Músculos)", desc: "Instala los 4 servomotores SG90. Recuerda: Pin 2, 3, 4 y 5. Los cables negros siempre van hacia afuera (GND).", component: <MicroServo /> },
    { id: 4, title: "Energía y Buzzer", desc: "Conecta el Buzzer al Pin 13 y el pack de pilas AA al Vin/GND. ¡Ya casi estamos listos para cobrar vida!", component: <div className="text-8xl">⚡🎮</div> },
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 mt-12 mb-20 flex flex-col items-center font-[var(--font-inter)]">
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-black font-[var(--font-outfit)] mb-3 tracking-tighter uppercase text-utem-dark flex items-center gap-4">
           Guía Visual de OTTO <span className="text-utem-green">DIY</span>
        </h1>
        <p className="text-gray-400 font-bold uppercase tracking-widest text-[12px] flex items-center gap-2">
           <span className="w-8 h-px bg-gray-200"></span> Laboratorio de Robótica Educativa <span className="w-8 h-px bg-gray-200"></span>
        </p>
      </header>

      <section className="w-full mb-10 flex flex-col items-center gap-4" aria-label="Folleto en PDF">
        <a
          href="/recursos/MPR_triptico_progr_ver2.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-utem-green text-white font-black py-4 px-10 rounded-3xl hover:opacity-90 uppercase tracking-widest text-xs shadow-xl transition-transform hover:scale-[1.02]"
        >
          Descargar folleto (PDF)
        </a>
        <p className="text-sm text-gray-500 font-medium text-center max-w-xl">
          Folleto del programa Mi Primer Robot. Ábrelo en otra pestaña o revísalo aquí en pantallas grandes.
        </p>
        <iframe
          title="Folleto Mi Primer Robot (PDF)"
          src="/recursos/MPR_triptico_progr_ver2.pdf"
          className="hidden lg:block w-full min-h-[600px] max-w-4xl rounded-3xl border border-gray-200 shadow-lg"
        />
      </section>

      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        <div className="bg-white rounded-[4rem] p-14 shadow-2xl border-4 border-white ring-1 ring-gray-100 flex items-center justify-center min-h-[400px] overflow-hidden group relative">
           <div className={`transition-all duration-700 w-full max-w-[400px]`}>
              {steps[step-1].component}
           </div>
           <div className="absolute top-10 left-10 bg-utem-dark text-white font-black px-6 py-2 rounded-2xl text-xs uppercase tracking-[0.2em] shadow-xl">
              Paso 0{step} :: {steps.length}
           </div>
        </div>

        <div className="flex flex-col justify-center gap-8">
           <div className="space-y-4">
              <h2 className="text-4xl font-black text-utem-dark leading-none tracking-tight transition-all uppercase underline decoration-utem-innova underline-offset-8 decoration-8 pb-4">{steps[step-1].title}</h2>
              <p className="text-[19px] text-gray-500 font-medium leading-relaxed">{steps[step-1].desc}</p>
           </div>
           <div className="flex gap-3">
              {steps.map((s) => (
                <button key={s.id} onClick={() => setStep(s.id)} className={`flex-1 h-3 rounded-full transition-all duration-500 ${step >= s.id ? "bg-utem-innova scale-y-110 shadow-lg" : "bg-gray-200"}`} />
              ))}
           </div>
           <div className="flex gap-4">
              <button disabled={step === 1} onClick={() => setStep(step - 1)} className="flex-1 bg-white border-2 border-gray-100 disabled:opacity-30 text-gray-400 font-black py-5 rounded-3xl hover:bg-gray-50 uppercase tracking-widest text-xs">Anterior</button>
              <button disabled={step === steps.length} onClick={() => setStep(step + 1)} className="flex-2 bg-utem-dark text-white font-black py-5 px-10 rounded-3xl hover:bg-black shadow-2xl hover:scale-[1.03] uppercase tracking-widest text-xs flex items-center justify-center gap-3">
                {step === steps.length ? "Configuración Completa" : "Siguiente Módulo"}
              </button>
           </div>
           <div className="mt-4 p-6 bg-orange-50 rounded-3xl border border-orange-100 flex items-center gap-4">
              <span className="text-3xl">📝</span>
              <p className="text-[13px] text-orange-800 font-bold uppercase tracking-widest leading-relaxed">Consultar el **[Manual Técnico](file:///home/yoel31/Documentos/GitHub/TT2/MANUAL_TECNICO.md)** para detalles del pinout.</p>
           </div>
        </div>
      </div>
    </div>
  );
}
