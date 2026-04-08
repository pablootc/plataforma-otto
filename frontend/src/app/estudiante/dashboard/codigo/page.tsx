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
    <div className="max-w-7xl mx-auto px-6 mt-6 h-screen max-h-[85vh] flex flex-col gap-6 font-[var(--font-inter)] bg-slate-50/50 rounded-[3rem] p-4">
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
      
      {/* Header with Config Toggle */}
      <header className="flex justify-between items-end shrink-0 px-4">
        <div>
          <h1 className="text-4xl font-[var(--font-outfit)] font-black text-utem-dark tracking-tighter uppercase underline decoration-utem-green underline-offset-8">Zona de Programación</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px] mt-4">Laboratorio OTTO PRO :: Customization Module</p>
        </div>
        <div className="flex gap-4">
           <button 
             onClick={() => setShowConfig(!showConfig)}
             className={`px-6 py-3 rounded-2xl border-2 font-black text-sm uppercase flex items-center gap-2 transition-all ${showConfig ? 'bg-utem-dark text-white shadow-xl' : 'bg-white border-gray-100 text-gray-400 hover:border-utem-dark hover:text-utem-dark'}`}
           >
             <SettingsIcon /> {showConfig ? 'Guardar Cambios' : 'Configurar Robot'}
           </button>
           <button 
            disabled={isRunning}
            onClick={runCode}
            className={`font-black px-10 py-3 rounded-2xl shadow-xl transition-all flex items-center gap-3 active:scale-95 ${isRunning ? 'bg-gray-300 text-gray-500' : 'bg-utem-green text-white hover:bg-black hover:scale-105'}`}
          >
            <PlayIcon /> {isRunning ? "En Línea..." : "Subir Script"}
          </button>
        </div>
      </header>

      <div className="flex-1 flex gap-6 overflow-hidden min-h-0 mb-6">
        
        {/* Toolbox */}
        <aside className="w-80 bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col overflow-hidden">
          <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50/50 border-b border-gray-100">
             {CATEGORIES.map(cat => (
               <button
                 key={cat.name}
                 onClick={() => setActiveTab(cat.name)}
                 className={`py-3 rounded-[1.2rem] text-[10px] font-black uppercase tracking-widest transition-all border-2 ${activeTab === cat.name ? `${cat.color} text-white border-transparent shadow-lg scale-105` : `bg-white ${cat.text} border-transparent hover:border-gray-200`}`}
               >
                 {cat.name}
               </button>
             ))}
          </div>
          
          <div className="p-6 flex-1 overflow-y-auto scrollbar-hide">
             <div className="space-y-4">
                {AVAILABLE_BLOCKS.filter(b => b.cat === activeTab).map((b) => (
                   <div 
                     key={b.id} 
                     onClick={() => addBlock(b)}
                     className={`${b.color} text-white font-black p-5 rounded-[1.5rem] shadow-md cursor-pointer hover:translate-x-2 transition-all text-sm border-b-4 border-black/20 flex justify-between items-center group relative overflow-hidden`}
                   >
                      <div className="relative z-10 uppercase tracking-tighter">{b.text}</div>
                      <span className="opacity-40 group-hover:opacity-100 relative z-10">+</span>
                      <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                   </div>
                ))}
             </div>
          </div>
        </aside>

        {/* Workspace + Simulator Area */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden relative">
           
           {/* ULTRA REALISTIC SIMULATOR */}
           <div className="h-[400px] bg-slate-100 rounded-[3rem] shadow-2xl relative overflow-hidden flex items-center justify-center border-4 border-white blueprint-bg transition-all">
              {/* Terminal Branding */}
              <div className="absolute top-8 left-10 flex items-center gap-3">
                 <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-red-500 animate-pulse shadow-[0_0_10px_red]' : 'bg-gray-400'}`}></div>
                 <span className="text-[11px] font-black text-utem-dark uppercase tracking-[0.4em] opacity-30">OTTO DIY LABORATORY v4.5</span>
              </div>
              
              {/* SOLID GEOMETRIC OTTO Model - Large Body Edition */}
              <div className={`relative flex flex-col items-center transition-all duration-300 ${currentAnim ? `anim-${currentAnim}` : ''}`}>
                 <svg width="240" height="280" viewBox="0 0 240 280" className="drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)]">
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

           {/* Workspace List */}
           <main className="flex-1 bg-white rounded-[3rem] p-10 shadow-inner border-4 border-dashed border-gray-100 overflow-y-auto relative flex flex-col gap-4">
              {workspace.length === 0 ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-20">
                   <p className="font-black text-2xl uppercase tracking-[0.3em] text-gray-300">Arrastra bloques para programar</p>
                </div>
              ) : (
                workspace.map((block, idx) => (
                   <div 
                     key={block.instanceId}
                     className={`${block.color} text-white font-black p-6 rounded-[2rem] shadow-xl border-b-8 border-black/10 flex justify-between items-center transition-all ${currentAnim === block.anim && isRunning ? 'ring-4 ring-utem-green ring-offset-4 scale-[1.03]' : ''}`}
                   >
                     <div className="flex items-center gap-6">
                        <span className="bg-black/10 px-4 py-2 rounded-2xl text-[10px] font-mono shadow-inner">{idx + 1}</span>
                        <span className="text-xl uppercase tracking-tighter">{block.text}</span>
                     </div>
                     <button onClick={() => removeBlock(block.instanceId)} className="bg-white/10 hover:bg-black/20 p-3 rounded-2xl transition-all">
                       <TrashIcon />
                     </button>
                   </div>
                ))
              )}
           </main>

           {/* Multi-Part Configurator Overlay */}
           {showConfig && (
              <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl rounded-l-[3rem] border-l-4 border-gray-100 z-50 p-10 animate-in slide-in-from-right duration-300">
                 <h2 className="text-2xl font-black font-[var(--font-outfit)] mb-10 pb-4 border-b border-gray-50 uppercase tracking-tight text-utem-dark">Taller de Pintura</h2>
                 
                 <div className="space-y-12">
                    {/* Section Head */}
                    <div>
                       <div className="flex justify-between items-center mb-4">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Color Cabeza</p>
                          <div className="w-6 h-6 rounded-full border border-gray-300" style={{ backgroundColor: headColor }}></div>
                       </div>
                       <div className="grid grid-cols-4 gap-2">
                          {["#2ECC71", "#FF5733", "#3498DB", "#9B59B6", "#F1C40F", "#FFFFFF", "#34495E", "#000000"].map(c => (
                             <button key={c} onClick={() => setHeadColor(c)} className="w-8 h-8 rounded-full border-2 border-white shadow-sm hover:scale-110 transition-transform" style={{ backgroundColor: c }} />
                          ))}
                       </div>
                    </div>

                    {/* Section Trunk */}
                    <div>
                       <div className="flex justify-between items-center mb-4">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Color Tronco</p>
                          <div className="w-6 h-6 rounded-full border border-gray-300" style={{ backgroundColor: trunkColor }}></div>
                       </div>
                       <div className="grid grid-cols-4 gap-2">
                          {["#F8FAFC", "#2ECC71", "#3498DB", "#FF5733", "#F1C40F", "#9B59B6", "#FFFFFF", "#000000"].map(c => (
                             <button key={c} onClick={() => setTrunkColor(c)} className="w-8 h-8 rounded-full border-2 border-white shadow-sm hover:scale-110 transition-transform" style={{ backgroundColor: c }} />
                          ))}
                       </div>
                    </div>

                    {/* Section Legs */}
                    <div>
                       <div className="flex justify-between items-center mb-4">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Color Piernas</p>
                          <div className="w-6 h-6 rounded-full border border-gray-300" style={{ backgroundColor: legsColor }}></div>
                       </div>
                       <div className="grid grid-cols-4 gap-2">
                          {["#2ECC71", "#3498DB", "#FF5733", "#F1C40F", "#9B59B6", "#F8FAFC", "#FFFFFF", "#000000"].map(c => (
                             <button key={c} onClick={() => setLegsColor(c)} className="w-8 h-8 rounded-full border-2 border-white shadow-sm hover:scale-110 transition-transform" style={{ backgroundColor: c }} />
                          ))}
                       </div>
                    </div>
                 </div>

                 <button 
                  onClick={() => setShowConfig(false)}
                  className="mt-12 w-full bg-utem-dark text-white font-black py-4 rounded-2xl text-xs uppercase tracking-widest hover:bg-black shadow-xl"
                 >
                    Aplicar Configuración
                 </button>
              </div>
           )}
        </div>

      </div>
    </div>
  );
}
