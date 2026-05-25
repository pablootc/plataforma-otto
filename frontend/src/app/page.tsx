"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { HomeNavDrawer, HomeNavMenuButton } from "@/components/HomeNavDrawer";
import { HeadInterior } from "@/components/otto/HeadInterior";

// Parts of the shell
type OTTO_PART = "head" | "body" | "legs" | "feet" | null;
// Internal components
type INTERNAL_COMP = "nano" | "ultrasonic" | "servo_body" | "servo_feet" | null;

const COMPONENT_INFO = {
  head_shell: {
    title: "Carcasa Superior (Cabeza)",
    desc: "Pieza impresa en 3D que aloja los componentes lógicos. Haz clic para abrirla y ver el interior: placa, tornillos, cableado, Arduino Nano y sensor ultrasonido montados."
  },
  body_shell: {
    title: "Chasis Central (Cuerpo)",
    desc: "Estructura principal que distribuye el peso de OTTO y aloja los servomotores superiores. Haz clic para ver sus componentes."
  },
  legs_shell: {
    title: "Extremidades (Piernas)",
    desc: "Piezas articulares que conectan los servos superiores con los inferiores."
  },
  feet_shell: {
    title: "Base de Locomoción (Pies)",
    desc: "Soportes que garantizan la estabilidad bipedal. Haz clic para ver los servos de rotación."
  },
  nano: {
    title: "Arduino Nano (El Cerebro)",
    desc: "Microcontrolador donde se procesa tu código C++ o bloques. Es el encargado de enviar pulsos eléctricos a los servos y leer el sensor."
  },
  ultrasonic: {
    title: "Ojos Ultrasonido (HC-SR04)",
    desc: "Mide distancias enviando pulsos de alta frecuencia. Permite que OTTO detecte paredes y las esquive de manera autónoma."
  },
  servo_body: {
    title: "Servomotores de Oscilación",
    desc: "Micro servos SG90 ajustados a 90°. Se encargan de mover las piernas hacia adelante y hacia atrás."
  },
  servo_feet: {
    title: "Servomotores de Rotación",
    desc: "Micro servos SG90 responsables de inclinar a OTTO de lado a lado para trasladar su centro de gravedad al caminar."
  }
};

const COLORS = [
  { name: "Verde Institucional", bg: "bg-[#00A368]", solid: "#00A368"},
  { name: "Azul Innova", bg: "bg-[#2A5A9B]", solid: "#2A5A9B"},
  { name: "Naranja Atómico", bg: "bg-orange-500", solid: "#F97316"},
  { name: "Violeta Cuántico", bg: "bg-purple-500", solid: "#A855F7"},
];

export default function Home() {
  const [activePart, setActivePart] = useState<OTTO_PART>(null);
  const [activeComp, setActiveComp] = useState<INTERNAL_COMP>(null);
  const [ottoColor, setOttoColor] = useState(COLORS[0]);
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  const handleShellClick = (part: OTTO_PART) => {
    if (activePart === part) {
      setActivePart(null);
      setActiveComp(null);
    } else {
      setActivePart(part);
      setActiveComp(null);
    }
  };

  const handleCompClick = (e: React.MouseEvent, comp: INTERNAL_COMP) => {
    e.stopPropagation();
    setActiveComp(comp);
  };

  const closeZoom = useCallback(() => {
    setActivePart(null);
    setActiveComp(null);
  }, []);

  useEffect(() => {
    if (!activePart && !activeComp) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (sideMenuOpen) return;
        e.preventDefault();
        closeZoom();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePart, activeComp, closeZoom, sideMenuOpen]);

  // Determine what text to show
  let currentTitle = "PLATAFORMA OTTO";
  let currentDesc = "Haz clic en las piezas de nuestro robot interactivo para aplicar zoom y descubrir sus componentes electrónicos internos.";
  
  if (activeComp) {
    currentTitle = COMPONENT_INFO[activeComp].title;
    currentDesc = COMPONENT_INFO[activeComp].desc;
  } else if (activePart) {
    const key = `${activePart}_shell` as keyof typeof COMPONENT_INFO;
    currentTitle = COMPONENT_INFO[key].title;
    currentDesc = COMPONENT_INFO[key].desc;
  }

  return (
    <div className="font-[var(--font-inter)] flex min-h-screen flex-col overflow-x-hidden overflow-y-auto bg-gray-50 text-utem-dark selection:bg-utem-light selection:text-white">
      
      {/* Navbar: se oculta al abrir la cabeza para ganar altura útil */}
      <nav
        aria-hidden={activePart === "head"}
        className={`relative z-50 flex w-full shrink-0 items-center justify-between border-utem-green bg-utem-dark shadow-xl transition-all duration-500 ease-out md:px-12 ${
          activePart === "head"
            ? "pointer-events-none h-0 min-h-0 overflow-hidden border-0 p-0 opacity-0"
            : "border-b-[6px] px-6 py-5 opacity-100"
        }`}
      >
        <Link
          href="/"
          className="font-[var(--font-outfit)] text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tighter drop-shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-utem-green focus-visible:ring-offset-2 focus-visible:ring-offset-utem-dark rounded-lg transition-opacity hover:opacity-90 shrink-0 min-w-0"
        >
          INNOVA<span className="text-utem-green ml-1 bg-white px-2 py-0.5 rounded-lg shadow-inner">UTEM</span>
        </Link>
        {/* Móvil: menú lateral con vistas + redes (enlaces también en escritorio dentro del panel) */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <HomeNavMenuButton onOpen={() => setSideMenuOpen(true)} expanded={sideMenuOpen} />
        </div>
        <div className="hidden md:flex gap-4 items-center">
          <Link href="/administrador" className="text-white/50 hover:text-white/80 text-[11px] uppercase tracking-widest font-semibold transition-all hidden lg:flex items-center px-3 py-1 rounded hover:bg-white/10">
            Hub
          </Link>
          <Link href="/profesor" className="text-white/70 hover:text-white hover:scale-105 text-[14px] font-semibold transition-all">
            Profesores
          </Link>
          <Link href="/municipal" className="text-white/70 hover:text-white hover:scale-105 text-[14px] font-semibold transition-all">
            Municipal
          </Link>
          <Link href="/estudiante" className="bg-utem-green border-b-4 border-[#5a9a1a] hover:translate-y-1 hover:border-b-0 text-white text-[13px] uppercase tracking-wider font-black px-6 py-3 rounded-xl shadow-md transition-all flex items-center">
            Estudiantes
          </Link>
          <HomeNavMenuButton onOpen={() => setSideMenuOpen(true)} expanded={sideMenuOpen} />
        </div>
      </nav>

      <HomeNavDrawer open={sideMenuOpen} onClose={() => setSideMenuOpen(false)} />

      {/* Main Interactive Area - Occupying Full Space */}
      <main
        className={`relative z-10 flex min-h-0 w-full flex-1 flex-col p-4 sm:p-6 md:p-12 ${
          activePart === "head"
            ? "min-h-screen items-start justify-center overflow-visible pt-2 pb-16 sm:min-h-[100dvh] sm:pt-4 sm:pb-20"
            : "items-center justify-center"
        }`}
      >
        {/* Móvil: información en menú desplegable (details); escritorio sigue con panel lateral */}
        <details className="group pointer-events-auto relative z-40 mb-3 w-full max-w-lg mx-auto shrink-0 rounded-2xl border border-gray-200 bg-white/95 shadow-lg backdrop-blur-sm md:hidden [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 font-[var(--font-outfit)] text-base font-black tracking-tight text-utem-dark transition-colors hover:bg-gray-50">
            <span className={`min-w-0 flex-1 truncate ${activePart || activeComp ? "text-utem-innova" : ""}`}>
              {currentTitle}
            </span>
            <span
              className="shrink-0 text-utem-innova transition-transform duration-200 group-open:rotate-180"
              aria-hidden
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </summary>
          <div className="border-t border-gray-100 px-4 pb-4 pt-3">
            <p className="text-sm leading-relaxed text-gray-600">{currentDesc}</p>
            {activePart && (
              <button
                type="button"
                onClick={closeZoom}
                className="mt-4 min-h-[44px] w-full rounded-full bg-gray-200 px-4 py-2 text-sm font-bold uppercase tracking-wide text-gray-700 transition-colors hover:bg-gray-300"
              >
                ← Alejar zoom
              </button>
            )}
          </div>
        </details>

        <div
          className={`relative flex min-h-0 w-full flex-1 flex-col items-center justify-center ${
            activePart === "head" ? "" : ""
          }`}
        >
        {/* Cerrar zoom al clic fuera del robot (por encima del fondo, debajo de robot y paleta) */}
        {activePart && (
          <button
            type="button"
            aria-label="Cerrar vista ampliada"
            className="fixed inset-0 z-[25] cursor-default border-0 bg-black/15 p-0"
            onClick={closeZoom}
          />
        )}

        {/* Background Circle to anchor the visual weight */}
        <div className="absolute top-1/2 left-1/2 z-0 h-[70vw] w-[70vw] max-h-[800px] max-w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gray-100 bg-white shadow-[0_20px_80px_-15px_rgba(0,0,0,0.05)]" />

        {/* Paleta fuera del círculo para que siga por encima del backdrop al hacer zoom */}
        <div className="pointer-events-auto absolute bottom-[max(1.25rem,6svh)] left-1/2 z-[45] flex -translate-x-1/2 gap-4 rounded-full bg-gray-50/90 px-6 py-3 shadow-md backdrop-blur">
          <span className="mr-1 flex items-center text-sm font-bold text-gray-400">Color:</span>
          {COLORS.map((color) => (
            <button
              key={color.name}
              type="button"
              onClick={() => setOttoColor(color)}
              className={`h-6 w-6 rounded-full border-2 shadow-inner transition-transform hover:scale-110 active:scale-95 ${color.bg} ${ottoColor.name === color.name ? "scale-110 border-white ring-2 ring-gray-300 ring-offset-2" : "border-transparent"}`}
              title={color.name}
            />
          ))}
        </div>

        {/* Dynamic Text Panel - Left Side Floating */}
        <div className="absolute left-12 top-1/2 -translate-y-1/2 w-80 max-w-[30vw] z-40 hidden md:block pointer-events-none">
          <div className="animate-in fade-in slide-in-from-left-8 duration-500">
             <h1 className={`font-[var(--font-outfit)] text-5xl xl:text-6xl font-black text-utem-dark leading-[0.95] tracking-tighter mb-4 ${activePart || activeComp ? 'text-4xl xl:text-5xl text-utem-innova' : ''} transition-all duration-500`}>
                {currentTitle}
             </h1>
             <p className="text-xl text-gray-600 font-medium leading-relaxed">
                {currentDesc}
             </p>
{/* Return button if zoomed */}
{activePart && (
             <button type="button" onClick={closeZoom} className="mt-8 pointer-events-auto bg-gray-200 hover:bg-gray-300 text-gray-600 font-bold px-6 py-2 rounded-full transition-colors text-sm uppercase tracking-wide flex items-center gap-2">
               ← Alejar Zoom
             </button>
)}
          </div>
        </div>

        {/* Big Interactive OTTO Robot */}
        {/* When activePart is selected, we scale up massively and shift to center */}
        <div
          className={`relative z-[30] flex flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            activePart === "head" ? "origin-top" : "origin-center"
          }
            ${
              activePart === "head"
                ? "translate-y-0 scale-[1.08] max-[380px]:scale-100 md:scale-[1.5] lg:scale-[1.72]"
                : activePart
                  ? "scale-[1.45] max-[380px]:scale-[1.2] md:scale-[2.2] lg:scale-[2.6]"
                  : "scale-100 md:scale-110 lg:scale-[1.3] hover:scale-[1.35]"
            }
            ${activePart === "body" ? "translate-y-[5%]" : ""}
            ${activePart === "legs" ? "translate-y-[-20%]" : ""}
            ${activePart === "feet" ? "translate-y-[-40%]" : ""}
        `}
        >
          
           {/** HEAD SECTION **/}
           <div className={`relative flex flex-col items-center z-30 transition-transform duration-700
              ${activePart && activePart !== 'head' ? 'opacity-30 blur-sm scale-95 pointer-events-none' : ''}
           `}>
             <div 
               onClick={() => handleShellClick("head")}
               className={`w-64 h-36 rounded-t-[2.5rem] flex items-end justify-center pb-4 transition-all duration-[800ms] cursor-pointer shadow-xl relative preserve-3d overflow-visible
                 ${ottoColor.bg} 
                 ${activePart === "head" ? "min-h-[22rem] h-auto rounded-b-[2.5rem] bg-opacity-10 border-4 border-dashed border-gray-400 py-3 pt-4 shadow-none sm:min-h-[23rem] md:min-h-[24rem]" : ""}
               `}
             >
                {/* Interior: placa, tornillos, cables, Nano y HC-SR04 */}
                <div
                  className={`absolute inset-0 flex items-start justify-center overflow-visible px-1 pb-2 pt-3 transition-opacity duration-500 max-[380px]:px-0.5 max-[380px]:pt-2 sm:px-4 sm:pb-4 sm:pt-5 ${
                    activePart === "head" ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <HeadInterior activeComp={activeComp} onCompClick={handleCompClick} />
                </div>

                {/* Ojos (ultrasonido) solo con cabeza cerrada; con cabeza abierta se usa el módulo dentro de HeadInterior */}
                {activePart !== "head" && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShellClick("head");
                      setActiveComp("ultrasonic");
                    }}
                    className={`absolute top-8 left-1/2 flex -translate-x-1/2 cursor-pointer gap-4 rounded-2xl border border-white/20 bg-white/10 p-2 shadow-lg backdrop-blur-sm transition-all duration-500 hover:scale-110 ${
                      activeComp === "ultrasonic" ? "ring-2 ring-blue-500" : ""
                    }`}
                  >
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-gray-300 bg-gray-100 shadow-inner">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-900">
                        <div
                          className={`h-3 w-3 rounded-full transition-colors ${activeComp === "ultrasonic" ? "bg-red-500 shadow-[0_0_10px_#ef4444]" : "bg-white/20"}`}
                        />
                      </div>
                    </div>
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-gray-300 bg-gray-100 shadow-inner">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-900">
                        <div
                          className={`h-3 w-3 rounded-full transition-colors ${activeComp === "ultrasonic" ? "bg-blue-500 shadow-[0_0_10px_#3b82f6]" : "bg-white/20"}`}
                        />
                      </div>
                    </div>
                  </div>
                )}
             </div>
           </div>

           {/** BODY SECTION **/}
           <div className={`relative flex flex-col items-center z-20 transition-transform duration-700
              ${activePart && activePart !== 'body' ? 'opacity-30 blur-sm scale-95 pointer-events-none' : ''}
              ${activePart === 'body' ? 'z-50' : ''}
           `}>
              <div 
                onClick={() => handleShellClick("body")}
                className={`w-64 h-32 rounded-b-[2.5rem] bg-white border-x border-b border-gray-200 flex items-center justify-center transition-all duration-[800ms] cursor-pointer shadow-md relative
                  ${activePart === "body" ? "bg-opacity-0 border-4 border-dashed border-gray-400 shadow-none scale-105" : "hover:bg-gray-50"}
                `}
              >
                 {activePart === "body" && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-2 pt-6 opacity-100 transition-opacity duration-500">
                       {/* BODY SERVOS (Micro SG90) */}
                       <div className="flex gap-4">
                          {[1, 2].map((i) => (
                            <div 
                              key={i}
                              onClick={(e) => handleCompClick(e, "servo_body")}
                              className={`w-14 h-14 bg-blue-600 rounded-lg shadow-xl border-x-4 border-b-4 border-blue-800 flex flex-col items-center justify-center cursor-pointer hover:scale-110
                                ${activeComp === 'servo_body' ? 'ring-2 ring-blue-400 scale-110 shadow-[0_0_20px_blue]' : ''}
                              `}
                            >
                               <div className="w-6 h-6 bg-white rounded-full flex justify-center items-center shadow-inner">
                                  <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                               </div>
                               <span className="text-[6px] text-white font-mono mt-1 font-bold">SG90</span>
                            </div>
                          ))}
                       </div>
                    </div>
                 )}
              </div>
           </div>

           {/** LEGS SECTION **/}
           <div className={`flex justify-center gap-14 -mt-2 transition-transform duration-700 cursor-pointer relative z-10
              ${activePart && activePart !== 'legs' ? 'opacity-30 blur-sm scale-95 pointer-events-none' : ''}
           `}>
              <div onClick={() => handleShellClick("legs")} className={`w-12 h-16 rounded-b-lg shadow-sm transition-all duration-500 ${ottomStyle(activePart === 'legs', ottoColor.bg)}`}></div>
              <div onClick={() => handleShellClick("legs")} className={`w-12 h-16 rounded-b-lg shadow-sm transition-all duration-500 ${ottomStyle(activePart === 'legs', ottoColor.bg)}`}></div>
           </div>

           {/** FEET SECTION **/}
           <div className={`flex justify-center gap-6 relative transition-transform duration-700 cursor-pointer -mt-2 z-20
              ${activePart && activePart !== 'feet' ? 'opacity-30 blur-sm scale-95 pointer-events-none' : ''}
           `}>
              {/* FOOT LEFT */}
              <div 
                onClick={() => handleShellClick("feet")} 
                className={`w-28 h-10 rounded-xl shadow-md flex items-center justify-center transition-all duration-500 relative ${ottomStyle(activePart === 'feet', ottoColor.bg)}`}
              >
                 {activePart === "feet" && (
                   <div 
                     onClick={(e) => handleCompClick(e, "servo_feet")}
                     className={`w-10 h-10 bg-blue-600 rounded-lg border-2 border-blue-800 absolute -top-5 text-[6px] text-white flex flex-col items-center justify-center font-mono hover:scale-110
                       ${activeComp === 'servo_feet' ? 'ring-2 ring-white scale-125 rotate-0 shadow-[0_0_20px_blue] z-50' : 'rotate-12'}
                     `}
                   >
                     <div className="w-4 h-4 rounded-full bg-white mb-1 flex items-center justify-center"><div className="w-1 h-1 bg-gray-400 rounded-full"></div></div>
                     SG90
                   </div>
                 )}
              </div>
              
              {/* FOOT RIGHT */}
              <div 
                onClick={() => handleShellClick("feet")} 
                className={`w-28 h-10 rounded-xl shadow-md flex items-center justify-center transition-all duration-500 relative ${ottomStyle(activePart === 'feet', ottoColor.bg)}`}
              >
                 {activePart === "feet" && (
                   <div 
                     onClick={(e) => handleCompClick(e, "servo_feet")}
                     className={`w-10 h-10 bg-blue-600 rounded-lg border-2 border-blue-800 absolute -top-5 text-[6px] text-white flex flex-col items-center justify-center font-mono hover:scale-110
                       ${activeComp === 'servo_feet' ? 'ring-2 ring-white scale-125 rotate-0 shadow-[0_0_20px_blue] z-50' : '-rotate-12'}
                     `}
                   >
                     <div className="w-4 h-4 rounded-full bg-white mb-1 flex items-center justify-center"><div className="w-1 h-1 bg-gray-400 rounded-full"></div></div>
                     SG90
                   </div>
                 )}
              </div>
           </div>

        </div>
        </div>
      </main>
    </div>
  );
}

// Helper para estilo de piezas que pierden su color o cambian
function ottomStyle(isActivePart: boolean, originalColorClass: string) {
  if (isActivePart) {
    return "bg-gray-100 border-2 border-dashed border-gray-400 shadow-none scale-[1.15]";
  }
  return originalColorClass;
}
