"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfesorPage() {
  const router = useRouter();
  const [email, setEmail] = useState("profesor@otto.local");
  const [password, setPassword] = useState("profesor");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "profesor@otto.local" && password === "profesor") {
      router.push("/profesor/dashboard");
    } else {
      alert("Credenciales incorrectas. Usa profesor@otto.local / profesor");
    }
  };

  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-white text-utem-dark flex flex-col md:flex-row">
      <div className="w-full md:w-5/12 bg-utem-innova p-10 flex flex-col justify-between relative overflow-hidden">
        <Link
          href="/"
          className="relative z-10 font-[var(--font-outfit)] text-2xl font-black text-white tracking-tighter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-utem-innova rounded-lg transition-opacity hover:opacity-90 inline-block"
        >
          INNOVA<span className="text-utem-green ml-1 rounded-sm">UTEM</span>
        </Link>
        
        <div className="relative z-10 my-16">
          <h1 className="font-[var(--font-outfit)] text-4xl md:text-5xl text-white font-black leading-tight mb-4">
            Portal para <br/> Profesores
          </h1>
          <p className="text-white/80 text-lg font-medium leading-relaxed max-w-sm">
            Control de aulas, asistencia, telemetría de estudiantes y uso del asistente guiado (Chatbot LLM).
          </p>
        </div>

        <div className="relative z-10 text-white/50 text-sm font-semibold">
          © 2026 Universidad Tecnológica Metropolitana.
        </div>
        
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-[40px] pointer-events-none" />
        <div className="absolute top-1/4 -right-20 w-60 h-60 bg-utem-green/20 rounded-full blur-[60px] pointer-events-none" />
      </div>

      <div className="w-full md:w-7/12 p-8 md:p-16 flex flex-col justify-center relative">
        <div className="absolute top-6 right-6">
          <Link href="/" className="text-utem-dark/50 hover:text-utem-innova font-semibold transition-colors flex items-center gap-2">
            Volver a la vista principal
          </Link>
        </div>

        <div className="max-w-md mx-auto w-full">
          <h2 className="text-3xl font-black text-utem-dark mb-2">Ingresa a tu cuenta</h2>
          <p className="text-utem-dark/60 font-medium mb-10">Inicia sesión con tus credenciales asignadas.</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-utem-dark/70 uppercase tracking-wider">Correo Electrónico Institucional</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-utem-gray border-2 border-transparent focus:border-utem-innova rounded-xl px-4 py-3 text-lg font-medium text-utem-dark outline-none transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-utem-dark/70 uppercase tracking-wider">Contraseña</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-utem-gray border-2 border-transparent focus:border-utem-innova rounded-xl px-4 py-3 text-lg font-medium text-utem-dark outline-none transition-all"
              />
            </div>

            <button type="submit" className="w-full bg-utem-dark hover:bg-utem-innova text-white font-bold text-lg px-6 py-4 rounded-xl shadow-lg transition-all mt-4">
              Ingresar al Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
