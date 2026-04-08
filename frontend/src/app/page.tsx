"use client";

import Link from "next/link";
import { useState } from "react";

// Parts of the shell
type OTTO_PART = "head" | "body" | "legs" | "feet" | null;
// Internal components
type INTERNAL_COMP = "nano" | "ultrasonic" | "servo_body" | "servo_feet" | null;

const COMPONENT_INFO = {
  head_shell: {
    title: "Carcasa Superior (Cabeza)",
    desc: "Pieza impresa en 3D que aloja los componentes lógicos. Haz clic para abrirla y ver el interior."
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
    <div className="font-[var(--font-inter)] min-h-screen bg-gray-50 text-utem-dark overflow-hidden selection:bg-utem-light selection:text-white flex flex-col">
      
      {/* Navbar Sólido Institucional */}
      <nav className="w-full px-6 py-5 md:px-12 flex justify-between items-center relative z-50 bg-utem-dark shadow-xl border-b-[6px] border-utem-green">
        <Link
          href="/"
          className="font-[var(--font-outfit)] text-3xl font-black text-white tracking-tighter drop-shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-utem-green focus-visible:ring-offset-2 focus-visible:ring-offset-utem-dark rounded-lg transition-opacity hover:opacity-90"
        >
          INNOVA<span className="text-utem-green ml-1 bg-white px-2 py-0.5 rounded-lg shadow-inner">UTEM</span>
        </Link>
        <div className="hidden md:flex gap-6 items-center">
          {/* LOW PRIORITY: Gestión Hub - Muy Discreto */}
          <Link href="/administrador" className="text-white/50 hover:text-white/80 text-[11px] uppercase tracking-widest font-semibold transition-all hidden lg:flex items-center px-3 py-1 rounded hover:bg-white/10">
            Hub
          </Link>
          
          {/* SECONDARY FOCUS: Profesores - Texto Neutral */}
          <Link href="/profesor" className="text-white/70 hover:text-white hover:scale-105 text-[14px] font-semibold transition-all">
            Profesores
          </Link>
          
          {/* PRIMARY FOCUS: Estudiantes - Destacado en Verde */}
          <Link href="/estudiante" className="bg-utem-green border-b-4 border-[#5a9a1a] hover:translate-y-1 hover:border-b-0 text-white text-[13px] uppercase tracking-wider font-black px-6 py-3 rounded-xl shadow-md transition-all flex items-center">
            Estudiantes
          </Link>
        </div>
      </nav>

      {/* Main Interactive Area - Occupying Full Space */}
      <main className="flex-1 relative w-full h-full flex items-center justify-center p-6 md:p-12 z-10">
        
        {/* Background Circle to anchor the visual weight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-white rounded-full shadow-[0_20px_80px_-15px_rgba(0,0,0,0.05)] flex items-end justify-center pb-12 z-0 border border-gray-100">
           {/* Color Palette Inside the Circle */}
           <div className="flex gap-4 px-6 py-3 rounded-full bg-gray-50/80 backdrop-blur z-50">
                <span className="text-sm font-bold text-gray-400 mr-1 flex items-center">Color:</span>
                {COLORS.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setOttoColor(color)}
                    className={`w-6 h-6 rounded-full shadow-inner transition-transform hover:scale-110 active:scale-95 border-2 ${color.bg} ${ottoColor.name === color.name ? 'ring-2 ring-offset-2 ring-gray-300 border-white scale-110' : 'border-transparent'}`}
                    title={color.name}
                  />
                ))}
            </div>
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
             <button onClick={() => {setActivePart(null); setActiveComp(null);}} className="mt-8 pointer-events-auto bg-gray-200 hover:bg-gray-300 text-gray-600 font-bold px-6 py-2 rounded-full transition-colors text-sm uppercase tracking-wide flex items-center gap-2">
               ← Alejar Zoom
             </button>
)}
          </div>
        </div>

        {/* Big Interactive OTTO Robot */}
        {/* When activePart is selected, we scale up massively and shift to center */}
        <div className={`relative z-20 flex flex-col items-center transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] origin-center
            ${activePart ? "scale-[1.8] md:scale-[2.4] lg:scale-[2.8]" : "scale-100 md:scale-110 lg:scale-[1.3] hover:scale-[1.35]"} 
            ${activePart === 'head' ? 'translate-y-[25%]' : ''}
            ${activePart === 'body' ? 'translate-y-[5%]' : ''}
            ${activePart === 'legs' ? 'translate-y-[-20%]' : ''}
            ${activePart === 'feet' ? 'translate-y-[-40%]' : ''}
        `}>
          
           {/** HEAD SECTION **/}
           <div className={`relative flex flex-col items-center z-30 transition-transform duration-700
              ${activePart && activePart !== 'head' ? 'opacity-30 blur-sm scale-95 pointer-events-none' : ''}
           `}>
             <div 
               onClick={() => handleShellClick("head")}
               className={`w-64 h-36 rounded-t-[2.5rem] flex items-end justify-center pb-4 transition-all duration-[800ms] cursor-pointer shadow-xl relative preserve-3d
                 ${ottoColor.bg} 
                 ${activePart === "head" ? "h-48 rounded-b-[2.5rem] bg-opacity-10 border-4 border-dashed border-gray-400 shadow-none -translate-y-4" : ""}
               `}
             >
                {/* INNARDS OF THE HEAD */}
                <div className={`absolute inset-0 flex items-center justify-center p-4 transition-opacity duration-500 ${activePart === 'head' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                   {/* Arduino Nano Mock */}
                   <div 
                     onClick={(e) => handleCompClick(e, "nano")}
                     className={`w-28 h-20 bg-[#00979C] rounded-lg shadow-xl border-b-4 border-[#007b7f] flex flex-col items-center justify-center cursor-pointer transition-transform hover:scale-110
                       ${activeComp === 'nano' ? 'ring-2 ring-white scale-110 shadow-[0_0_30px_#00979C]' : ''}
                     `}
                   >
                      <div className="w-16 h-4 bg-gray-900 mb-2 rounded flex gap-1 px-1 items-center justify-between">
                         {[...Array(8)].map((_, i) => <div key={i} className="w-1 h-3 bg-gray-400 rounded-sm"></div>)}
                      </div>
                      <span className="text-white text-[8px] font-black tracking-widest uppercase">Arduino Nano</span>
                   </div>
                </div>

                {/* EYES (Ultrasonic) - Normal State vs Zoom State */}
                <div 
                  onClick={(e) => { 
                    if(activePart === 'head') { handleCompClick(e, "ultrasonic"); } 
                    else { e.stopPropagation(); handleShellClick("head"); setActiveComp("ultrasonic"); }
                  }}
                  className={`absolute top-8 left-1/2 -translate-x-1/2 flex gap-4 p-2 transition-all duration-500 cursor-pointer
                     ${activePart === 'head' ? 'top-auto bottom-2 scale-75 bg-gray-200 rounded-3xl drop-shadow-xl border-2 border-gray-400' : 'bg-white/10 rounded-2xl drop-shadow-lg backdrop-blur-sm border border-white/20 hover:scale-110'}
                     ${activeComp === 'ultrasonic' ? 'ring-2 ring-blue-500 bg-gray-300 scale-90' : ''}
                  `}
                >
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center shadow-inner border-[3px] border-gray-300 relative">
                     <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
                       <div className={`w-3 h-3 rounded-full bg-white/20 transition-colors ${activeComp === 'ultrasonic' ? 'bg-red-500 shadow-[0_0_10px_red]' : ''}`}></div>
                     </div>
                  </div>
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center shadow-inner border-[3px] border-gray-300 relative">
                     <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
                       <div className={`w-3 h-3 rounded-full bg-white/20 transition-colors ${activeComp === 'ultrasonic' ? 'bg-blue-500 shadow-[0_0_10px_blue]' : ''}`}></div>
                     </div>
                  </div>
                </div>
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
