"use client";

import { useState } from "react";

// Professional SVG Icons
const PlayIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;

const CATEGORIES = [
  { name: "Movimiento", color: "bg-blue-500", text: "text-blue-600" },
  { name: "Sensores", color: "bg-orange-500", text: "text-orange-600" },
  { name: "Lógica", color: "bg-red-500", text: "text-red-600" },
  { name: "Variables", color: "bg-teal-500", text: "text-teal-600" },
  { name: "Sonido", color: "bg-purple-500", text: "text-purple-600" },
];

const AVAILABLE_BLOCKS = [
  { id: "mov1", text: "Avanzar 1 paso", cat: "Movimiento", color: "bg-blue-500", anim: "walk" },
  { id: "mov2", text: "Girar Derecha", cat: "Movimiento", color: "bg-blue-500", anim: "turn" },
  { id: "sen1", text: "Si Distancia < 20cm", cat: "Sensores", color: "bg-orange-500", anim: "detect" },
  { id: "sen2", text: "Si Luz detectada", cat: "Sensores", color: "bg-orange-500", anim: "eyes" },
  { id: "log1", text: "Bucle: Repetir 5x", cat: "Lógica", color: "bg-red-500", anim: "dance" },
  { id: "log2", text: "Si: Obstáculo", cat: "Lógica", color: "bg-red-500", anim: "eyes" },
  { id: "var1", text: "Velocidad = 10", cat: "Variables", color: "bg-teal-500", anim: "walk" },
  { id: "var2", text: "Color = OTTO_G", cat: "Variables", color: "bg-teal-500", anim: "eyes" },
  { id: "snd1", text: "Tono: DO Mayor", cat: "Sonido", color: "bg-purple-500", anim: "beep" },
];

export default function CodigoPage() {
  type WorkspaceBlock = {
    id: string;
    text: string;
    cat: string;
    color: string;
    anim: string;
    instanceId: number;
  };

  const [workspace, setWorkspace] = useState<WorkspaceBlock[]>([]);
  const [activeTab, setActiveTab] = useState("Movimiento");
  const [isRunning, setIsRunning] = useState(false);
  const [currentAnim, setCurrentAnim] = useState<string | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  
  // Robot Multi-Part Configuration
  const [headColor, setHeadColor] = useState("#2ECC71"); // Head color
  const [trunkColor, setTrunkColor] = useState("#F8FAFC"); // Trunk color
  const [legsColor, setLegsColor] = useState("#2ECC71"); // Legs color

  const addBlock = (block: Omit<WorkspaceBlock, "instanceId">) => {
    setWorkspace([...workspace, { ...block, instanceId: Date.now() }]);
  };

  const removeBlock = (instanceId: number) => {
    setWorkspace(workspace.filter(b => b.instanceId !== instanceId));
  };

  const runCode = () => {
    if (workspace.length === 0) return;
    setIsRunning(true);
    let i = 0;
    const executeNext = () => {
      if (i < workspace.length) {
        setCurrentAnim(workspace[i].anim);
        i++;
        setTimeout(executeNext, 1200);
      } else {
        setIsRunning(false);
        setCurrentAnim(null);
      }
    };
    executeNext();
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 mt-3 sm:mt-6 mb-2 flex flex-col gap-4 sm:gap-6 font-[var(--font-inter)] bg-slate-50/50 rounded-2xl sm:rounded-[2.5rem] lg:rounded-[3rem] p-3 sm:p-4 min-h-0">
      <style jsx global>{`
        @keyframes walk {
          0%, 100% { transform: translateY(0) rotate(0); }
          25% { transform: translateY(-10px) rotate(5deg); }
          75% { transform: translateY(-10px) rotate(-5deg); }
        }
        @keyframes dance {
          0%, 100% { transform: scale(1) translateY(0); }
          25% { transform: scale(1.1) rotate(15deg); }
          50% { transform: scale(1) rotate(-15deg); }
        }
        @keyframes turn {
          0%, 100% { transform: rotateY(0); }
          50% { transform: rotateY(180deg); }
        }
        @keyframes detect {
            0%, 100% { opacity: 1; filter: drop-shadow(0 0 5px orange); }
            50% { opacity: 0.8; filter: drop-shadow(0 0 20px orange); }
        }
        .anim-walk { animation: walk 0.6s infinite; }
        .anim-dance { animation: dance 0.4s infinite; }
        .anim-turn { animation: turn 1s infinite; }
        .anim-detect { animation: detect 0.4s infinite; }
        
        .blueprint-bg {
           background-image: linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px);
           background-size: 40px 40px;
        }
      `}</style>

      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 shrink-0 px-1 sm:px-2">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-[var(--font-outfit)] font-black text-utem-dark tracking-tighter uppercase underline decoration-utem-green underline-offset-4 sm:underline-offset-8 leading-tight">
            Zona de Programación
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] sm:text-[11px] mt-2 sm:mt-4">
            Laboratorio OTTO PRO
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setShowConfig(!showConfig)}
            className={`w-full sm:w-auto min-h-[48px] justify-center px-5 py-3 rounded-2xl border-2 font-black text-xs sm:text-sm uppercase inline-flex items-center gap-2 transition-all ${showConfig ? "bg-utem-dark text-white shadow-xl" : "bg-white border-gray-100 text-gray-400 hover:border-utem-dark hover:text-utem-dark"}`}
          >
            <SettingsIcon /> {showConfig ? "Guardar" : "Colores"}
          </button>
          <button
            type="button"
            disabled={isRunning}
            onClick={runCode}
            className={`w-full sm:w-auto min-h-[48px] justify-center font-black px-6 sm:px-10 py-3 rounded-2xl shadow-xl transition-all inline-flex items-center gap-3 active:scale-95 ${isRunning ? "bg-gray-300 text-gray-500" : "bg-utem-green text-white hover:bg-black hover:scale-[1.02]"}`}
          >
            <PlayIcon /> {isRunning ? "En línea..." : "Subir script"}
          </button>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row lg:gap-6 flex-1 min-h-0 gap-4 lg:min-h-[min(70vh,720px)]">
        <aside className="w-full lg:w-80 shrink-0 bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col overflow-hidden max-h-[42vh] lg:max-h-none">
          <div className="flex flex-row gap-2 p-2 sm:p-3 bg-gray-50/50 border-b border-gray-100 overflow-x-auto scrollbar-hide snap-x snap-mandatory touch-pan-x">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setActiveTab(cat.name)}
                className={`shrink-0 snap-start min-h-[44px] px-4 py-2.5 rounded-xl sm:rounded-[1.2rem] text-[10px] font-black uppercase tracking-widest transition-all border-2 whitespace-nowrap ${activeTab === cat.name ? `${cat.color} text-white border-transparent shadow-lg` : `bg-white ${cat.text} border-transparent hover:border-gray-200`}`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="p-4 sm:p-6 flex-1 overflow-y-auto min-h-0 scrollbar-hide">
            <div className="space-y-3 sm:space-y-4">
              {AVAILABLE_BLOCKS.filter((b) => b.cat === activeTab).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => addBlock(b)}
                  className={`${b.color} text-white font-black w-full text-left p-4 sm:p-5 rounded-xl sm:rounded-[1.5rem] shadow-md active:scale-[0.99] transition-all text-xs sm:text-sm border-b-4 border-black/20 flex justify-between items-center gap-3 min-h-[48px]`}
                >
                  <span className="uppercase tracking-tighter leading-snug">{b.text}</span>
                  <span className="opacity-60 shrink-0 text-lg" aria-hidden>
                    +
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col gap-4 sm:gap-6 min-h-0 overflow-hidden relative pb-safe lg:pb-0">
          <div className="min-h-[200px] h-[min(38vh,400px)] sm:h-[360px] lg:h-[400px] bg-slate-100 rounded-2xl sm:rounded-[2.5rem] lg:rounded-[3rem] shadow-2xl relative overflow-hidden flex items-center justify-center border-2 sm:border-4 border-white blueprint-bg transition-all px-2">
            <div className="absolute top-4 left-4 sm:top-8 sm:left-10 flex items-center gap-2 sm:gap-3 max-w-[70%]">
              <div className={`w-3 h-3 rounded-full shrink-0 ${isRunning ? "bg-red-500 animate-pulse shadow-[0_0_10px_red]" : "bg-gray-400"}`} />
              <span className="text-[9px] sm:text-[11px] font-black text-utem-dark uppercase tracking-[0.2em] sm:tracking-[0.4em] opacity-30 truncate">
                OTTO DIY LAB v4.5
              </span>
            </div>

            <div className={`relative flex flex-col items-center justify-center w-full max-w-[min(100%,280px)] transition-all duration-300 ${currentAnim ? `anim-${currentAnim}` : ""}`}>
              <svg
                viewBox="0 0 240 280"
                className="w-full h-auto max-h-[min(50vh,320px)] drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)]"
                width="240"
                height="280"
                aria-hidden
              >
                    <defs>
                       {/* 100% Solid Gradients (No transparency) */}
                       <linearGradient id="gradHead" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor={headColor} />
                          <stop offset="100%" stopColor={headColor} filter="brightness(0.8)" />
                       </linearGradient>
                       <linearGradient id="gradTrunk" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor={trunkColor} />
                          <stop offset="100%" stopColor={trunkColor} filter="brightness(0.9)" />
                       </linearGradient>
                       <linearGradient id="gradLegs" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor={legsColor} />
                          <stop offset="100%" stopColor={legsColor} filter="brightness(0.8)" />
                       </linearGradient>
                    </defs>
                    
                    {/* Head - Nearly as large as the body (Minimal difference) */}
                    <rect x="35" y="10" width="170" height="95" rx="2" fill="url(#gradHead)" stroke="#000000" strokeWidth="2" />
                    
                    {/* Sonar Eyes - Flat Geometric */}
                    <g transform="translate(85, 60)">
                       <circle r="18" fill="#1a202c" />
                       <circle r="14" fill="#4a5568" stroke="#000000" strokeWidth="1" />
                       <circle r="5" fill="#111827" />
                    </g>
                    <g transform="translate(155, 60)">
                       <circle r="18" fill="#1a202c" />
                       <circle r="14" fill="#4a5568" stroke="#000000" strokeWidth="1" />
                       <circle r="5" fill="#111827" />
                    </g>
                    
                    {/* Detection Alert */}
                    {(currentAnim === 'eyes' || currentAnim === 'detect') && (
                       <g transform="translate(35, 45)">
                          <rect width="170" height="30" fill="#ef4444" rx="2" className="animate-pulse" />
                       </g>
                    )}
                    
                    {/* Trunk - Large anchored main body (Larger than head) */}
                    <rect x="30" y="85" width="180" height="90" rx="4" fill="url(#gradTrunk)" stroke="#000000" strokeWidth="2" />
                    
                    {/* Legs - Adjusted stance to prevent overlap (No chocan) */}
                    <g transform="translate(35, 175)">
                       {/* Leg Bone */}
                       <rect width="50" height="75" rx="2" fill="url(#gradLegs)" stroke="#000000" strokeWidth="2" />
                       {/* Foot Surface - Optimized width to avoid central collision */}
                       <rect x="-25" y="75" width="100" height="15" rx="2" fill="url(#gradLegs)" stroke="#000000" strokeWidth="2" />
                    </g>
                    <g transform="translate(150, 175)">
                       {/* Leg Bone */}
                       <rect width="50" height="75" rx="2" fill="url(#gradLegs)" stroke="#000000" strokeWidth="2" />
                       {/* Foot Surface - Optimized width to avoid central collision */}
                       <rect x="-25" y="75" width="100" height="15" rx="2" fill="url(#gradLegs)" stroke="#000000" strokeWidth="2" />
                    </g>
                 </svg>
              </div>
           </div>

          <main className="flex-1 min-h-[180px] sm:min-h-[220px] bg-white rounded-2xl sm:rounded-[2.5rem] lg:rounded-[3rem] p-4 sm:p-8 lg:p-10 shadow-inner border-2 sm:border-4 border-dashed border-gray-100 overflow-y-auto relative flex flex-col gap-3 sm:gap-4">
            {workspace.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-20 px-4">
                <p className="font-black text-sm sm:text-xl lg:text-2xl uppercase tracking-[0.15em] sm:tracking-[0.3em] text-gray-300 text-center leading-snug">
                  Toca bloques arriba para programar
                </p>
              </div>
            ) : (
              workspace.map((block, idx) => (
                <div
                  key={block.instanceId}
                  className={`${block.color} text-white font-black p-4 sm:p-6 rounded-xl sm:rounded-[2rem] shadow-xl border-b-4 sm:border-b-8 border-black/10 flex justify-between items-center gap-3 transition-all ${currentAnim === block.anim && isRunning ? "ring-4 ring-utem-green ring-offset-2 sm:ring-offset-4 scale-[1.01]" : ""}`}
                >
                  <div className="flex items-center gap-3 sm:gap-6 min-w-0">
                    <span className="bg-black/10 px-3 py-2 sm:px-4 rounded-xl sm:rounded-2xl text-[10px] font-mono shadow-inner shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-sm sm:text-lg lg:text-xl uppercase tracking-tighter leading-snug truncate">{block.text}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeBlock(block.instanceId)}
                    className="bg-white/10 hover:bg-black/20 p-3 rounded-2xl transition-all min-h-[44px] min-w-[44px] inline-flex items-center justify-center shrink-0"
                    aria-label="Quitar bloque"
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))
            )}
          </main>

          {showConfig && (
            <>
              <button
                type="button"
                className="fixed inset-0 z-[55] bg-black/40 lg:hidden"
                aria-label="Cerrar panel de colores"
                onClick={() => setShowConfig(false)}
              />
              <div className="fixed lg:absolute z-[60] inset-x-0 bottom-0 lg:inset-x-auto lg:right-0 lg:top-0 lg:bottom-0 lg:left-auto w-full lg:w-80 max-h-[min(85dvh,100%)] lg:max-h-none overflow-y-auto overscroll-contain bg-white shadow-2xl rounded-t-[1.75rem] lg:rounded-t-none lg:rounded-l-[3rem] border-t lg:border-t-0 lg:border-l-4 border-gray-100 p-6 sm:p-8 lg:p-10 pb-[max(1.5rem,env(safe-area-inset-bottom))] lg:pb-10">
                <div className="flex items-center justify-between gap-3 mb-6 lg:mb-10 pb-4 border-b border-gray-50">
                  <h2 className="text-xl sm:text-2xl font-black font-[var(--font-outfit)] uppercase tracking-tight text-utem-dark">
                    Taller de pintura
                  </h2>
                  <button
                    type="button"
                    className="lg:hidden min-h-[44px] min-w-[44px] rounded-xl bg-gray-100 font-black text-sm text-gray-600"
                    onClick={() => setShowConfig(false)}
                    aria-label="Cerrar"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-8 sm:space-y-12">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Color cabeza</p>
                      <div className="w-6 h-6 rounded-full border border-gray-300" style={{ backgroundColor: headColor }} />
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {["#2ECC71", "#FF5733", "#3498DB", "#9B59B6", "#F1C40F", "#FFFFFF", "#34495E", "#000000"].map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setHeadColor(c)}
                          className="w-9 h-9 sm:w-8 sm:h-8 rounded-full border-2 border-white shadow-sm active:scale-95 transition-transform min-h-[36px] min-w-[36px]"
                          style={{ backgroundColor: c }}
                          aria-label={`Color ${c}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Color tronco</p>
                      <div className="w-6 h-6 rounded-full border border-gray-300" style={{ backgroundColor: trunkColor }} />
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {["#F8FAFC", "#2ECC71", "#3498DB", "#FF5733", "#F1C40F", "#9B59B6", "#FFFFFF", "#000000"].map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setTrunkColor(c)}
                          className="w-9 h-9 sm:w-8 sm:h-8 rounded-full border-2 border-white shadow-sm active:scale-95 transition-transform min-h-[36px] min-w-[36px]"
                          style={{ backgroundColor: c }}
                          aria-label={`Color ${c}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Color piernas</p>
                      <div className="w-6 h-6 rounded-full border border-gray-300" style={{ backgroundColor: legsColor }} />
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {["#2ECC71", "#3498DB", "#FF5733", "#F1C40F", "#9B59B6", "#F8FAFC", "#FFFFFF", "#000000"].map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setLegsColor(c)}
                          className="w-9 h-9 sm:w-8 sm:h-8 rounded-full border-2 border-white shadow-sm active:scale-95 transition-transform min-h-[36px] min-w-[36px]"
                          style={{ backgroundColor: c }}
                          aria-label={`Color ${c}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowConfig(false)}
                  className="mt-8 sm:mt-12 w-full bg-utem-dark text-white font-black py-4 min-h-[48px] rounded-2xl text-xs uppercase tracking-widest hover:bg-black shadow-xl"
                >
                  Aplicar
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
