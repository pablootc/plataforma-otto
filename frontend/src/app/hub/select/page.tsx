"use client";

import Link from "next/link";
import { useState } from "react";

export default function HubSelectPage() {
  const [hoveredOption, setHoveredOption] = useState<"municipal" | "hub" | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-utem-dark to-utem-innova flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <Link
        href="/"
        className="font-[var(--font-outfit)] text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tighter drop-shadow-md mb-12 hover:opacity-80 transition-opacity flex items-center gap-2"
      >
        INNOVA<span className="text-utem-dark bg-white px-3 py-1 rounded-lg shadow-lg">UTEM</span>
      </Link>

      {/* Main Container */}
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <h1 className="font-[var(--font-outfit)] text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Selecciona tu rol
          </h1>
          <p className="text-white/80 text-lg font-medium">
            ¿Eres trabajador municipal o del Hub?
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Trabajador Municipal */}
          <Link
            href="/hub/login/municipal"
            onMouseEnter={() => setHoveredOption("municipal")}
            onMouseLeave={() => setHoveredOption(null)}
            className={`group relative rounded-2xl overflow-hidden transition-all duration-300 ${
              hoveredOption === "municipal"
                ? "scale-105 shadow-2xl"
                : hoveredOption
                ? "scale-95 opacity-50"
                : "hover:scale-105 hover:shadow-xl"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800 opacity-90 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-8 md:p-10 text-center min-h-[280px] flex flex-col items-center justify-center">
              <div className="mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-white"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h2 className="font-[var(--font-outfit)] text-3xl font-black text-white mb-3 tracking-tight">
                Trabajador Municipal
              </h2>
              <p className="text-white/90 text-sm leading-relaxed">
                Acceso para gestores y coordinadores municipales de proyectos educativos
              </p>
            </div>
          </Link>

          {/* Trabajador Hub */}
          <Link
            href="/hub/login/hub"
            onMouseEnter={() => setHoveredOption("hub")}
            onMouseLeave={() => setHoveredOption(null)}
            className={`group relative rounded-2xl overflow-hidden transition-all duration-300 ${
              hoveredOption === "hub"
                ? "scale-105 shadow-2xl"
                : hoveredOption
                ? "scale-95 opacity-50"
                : "hover:scale-105 hover:shadow-xl"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 opacity-90 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-8 md:p-10 text-center min-h-[280px] flex flex-col items-center justify-center">
              <div className="mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-white"
                >
                  <circle cx="12" cy="12" r="1" />
                  <path d="M12 1v6m0 6v6" />
                  <path d="M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24" />
                  <path d="M1 12h6m6 0h6" />
                  <path d="M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24" />
                </svg>
              </div>
              <h2 className="font-[var(--font-outfit)] text-3xl font-black text-white mb-3 tracking-tight">
                Trabajador Hub
              </h2>
              <p className="text-white/90 text-sm leading-relaxed">
                Acceso para administradores y técnicos del Hub de Innovación
              </p>
            </div>
          </Link>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <Link
            href="/"
            className="text-white/60 hover:text-white transition-colors text-sm font-semibold uppercase tracking-widest"
          >
            ← Volver al inicio
          </Link>
        </div>
      </div>

      {/* Decoration */}
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />
      <div className="fixed top-0 left-0 w-96 h-96 bg-utem-green/10 rounded-full blur-3xl -z-10" />
    </div>
  );
}
