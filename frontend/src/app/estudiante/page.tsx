"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function EstudiantePage() {
  const router = useRouter();
  const [kitId, setKitId] = useState("0000");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (kitId === "0000") {
      router.push("/estudiante/dashboard");
    } else {
      alert("ID de Kit incorrecto. Intenta con 0000.");
    }
  };

  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-utem-gray text-utem-dark flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      <div className="absolute top-6 left-6 z-20">
        <Link href="/" className="bg-white text-utem-dark font-bold px-6 py-3 rounded-full shadow-md hover:-translate-x-2 transition-transform inline-flex items-center gap-2">
          <span className="text-xl leading-none">←</span> Volver al inicio
        </Link>
      </div>

      <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-utem-innova/10 rounded-full blur-[80px]" />
      <div className="absolute bottom-[-100px] left-[-100px] w-96 h-96 bg-utem-green/10 rounded-full blur-[80px]" />

      <main className="bg-white rounded-[3rem] shadow-2xl p-10 md:p-16 max-w-2xl w-full text-center relative z-10 border-4 border-utem-innova/10">
        
        <div className="w-32 h-24 bg-utem-innova mx-auto rounded-3xl border-b-4 border-utem-dark flex justify-center items-center gap-4 mb-8">
          <div className="w-8 h-8 bg-white rounded-full flex justify-center items-center shadow-inner">
            <div className="w-3 h-3 bg-utem-dark rounded-full animate-pulse"></div>
          </div>
          <div className="w-8 h-8 bg-white rounded-full flex justify-center items-center shadow-inner">
            <div className="w-3 h-3 bg-utem-dark rounded-full animate-pulse"></div>
          </div>
        </div>

        <h1 className="font-[var(--font-outfit)] text-4xl md:text-5xl font-black text-utem-dark mb-4 drop-shadow-sm">
          ¡Hola Creador! 
        </h1>
        <p className="text-xl text-utem-dark/70 font-medium mb-10">
          Ingresa el ID secreto de tu <span className="font-bold text-utem-innova">Kit OTTO Robot</span> para entrar a tu perfil.
        </p>

        <form onSubmit={handleLogin} className="flex flex-col gap-6 max-w-md mx-auto">
          <input 
            type="text" 
            value={kitId}
            onChange={(e) => setKitId(e.target.value)}
            placeholder="Escribe tu ID de Kit aquí..." 
            className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-[2rem] px-8 py-5 text-2xl font-black text-center text-utem-dark outline-none transition-colors tracking-widest"
          />
          
          <button type="submit" className="w-full bg-utem-green text-white font-black text-2xl px-8 py-5 rounded-[2rem] shadow-lg hover:bg-[#008f5a] hover:-translate-y-1 transition-all">
            ¡Entrar a Jugar!
          </button>
        </form>

        <div className="mt-12 pt-8 border-t-2 border-dashed border-utem-dark/10">
          <h3 className="text-lg font-bold text-utem-dark/50 mb-4 uppercase tracking-widest">¿A qué nivel de misión vas?</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-orange-100 text-orange-600 px-6 py-3 rounded-full font-bold text-lg shadow-sm border-2 border-orange-200">Parvularia</div>
            <div className="bg-blue-100 text-blue-600 px-6 py-3 rounded-full font-bold text-lg shadow-sm border-2 border-blue-200">Básica Inicial</div>
            <div className="bg-purple-100 text-purple-600 px-6 py-3 rounded-full font-bold text-lg shadow-sm border-2 border-purple-200">Básica Media</div>
          </div>
        </div>

      </main>
    </div>
  );
}
