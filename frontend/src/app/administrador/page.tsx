"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdministradorPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin@otto.local");
  const [password, setPassword] = useState("admin");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin@otto.local" && password === "admin") {
      router.push("/administrador/dashboard");
    } else {
      alert("Credenciales incorrectas. Usa admin@otto.local / admin");
    }
  };

  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-white text-utem-dark flex flex-col md:flex-row-reverse">
      <div className="w-full md:w-5/12 bg-utem-dark p-10 flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10 font-[var(--font-outfit)] text-2xl font-black text-white tracking-tighter flex justify-end w-full">
          HUB<span className="text-utem-innova ml-1">INNOVA</span>
        </div>
        
        <div className="relative z-10 my-16">
          <h1 className="font-[var(--font-outfit)] text-4xl md:text-5xl text-white font-black leading-tight mb-4">
            Gestión Central<br/> Plataforma
          </h1>
          <p className="text-white/80 text-lg font-medium leading-relaxed max-w-sm">
            Control de usuarios, asignación de Kits OTTO, auditoría del sistema y revisión del dashboard de métricas de la red piloto.
          </p>
        </div>

        <div className="relative z-10 text-white/50 text-sm font-semibold flex justify-end">
          © 2026 Admin - UTEM
        </div>
        
        <div className="absolute top-0 left-0 w-80 h-80 bg-utem-innova/20 rounded-full blur-[60px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-10 w-60 h-60 bg-utem-light/10 rounded-full blur-[40px] pointer-events-none" />
      </div>

      <div className="w-full md:w-7/12 p-8 md:p-16 flex flex-col justify-center relative">
        <div className="absolute top-6 left-6">
          <Link href="/" className="text-utem-dark/50 hover:text-utem-dark font-semibold transition-colors flex items-center gap-2">
            ← Volver a la vista principal
          </Link>
        </div>

        <div className="max-w-md mx-auto w-full">
          <h2 className="text-3xl font-black text-utem-dark mb-2">Administración</h2>
          <p className="text-utem-dark/60 font-medium mb-10">Ingresa tus credenciales de super-administrador del Hub Innova.</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-utem-dark/70 uppercase tracking-wider">Usuario Admin</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-utem-gray border-2 border-transparent focus:border-utem-dark rounded-xl px-4 py-3 text-lg font-bold text-utem-dark outline-none transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-utem-dark/70 uppercase tracking-wider">Contraseña</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-utem-gray border-2 border-transparent focus:border-utem-dark rounded-xl px-4 py-3 text-lg font-bold text-utem-dark outline-none transition-all"
              />
            </div>

            <button type="submit" className="w-full bg-utem-dark hover:bg-black text-white font-bold text-lg px-6 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all mt-4 transform hover:-translate-y-1">
              Ingresar al Panel de Control
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
