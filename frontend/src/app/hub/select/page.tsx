"use client";

import Link from "next/link";
import { useState } from "react";

export default function HubSelectPage() {
  const [hoveredOption, setHoveredOption] = useState<"municipal" | "hub" | null>(null);

  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-utem-gray text-utem-dark flex flex-col items-center justify-center px-4 py-6 sm:p-6 relative overflow-x-hidden overflow-y-auto pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      {/* Decorative circles */}
      <div className="absolute top-[-100px] right-[-100px] w-72 sm:w-96 h-72 sm:h-96 bg-utem-innova/10 rounded-full blur-[80px] pointer-events-none" aria-hidden />
      <div className="absolute bottom-[-100px] left-[-100px] w-72 sm:w-96 h-72 sm:h-96 bg-utem-green/10 rounded-full blur-[80px] pointer-events-none" aria-hidden />

      <div className="w-full max-w-2xl mx-auto relative z-10 flex flex-col gap-4 sm:gap-6">
        <Link
          href="/"
          className="self-start bg-white text-utem-dark font-bold px-4 py-3 sm:px-6 sm:py-3 rounded-full shadow-md hover:-translate-x-1 transition-transform inline-flex items-center gap-2 min-h-[48px] text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-utem-innova focus-visible:ring-offset-2"
        >
          <span className="text-xl leading-none" aria-hidden>←</span>
          Volver al inicio
        </Link>

        <main className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] shadow-2xl p-6 sm:p-10 md:p-16 w-full text-center border-4 border-utem-innova/10">
          <div className="w-28 h-20 sm:w-32 sm:h-24 bg-utem-innova mx-auto rounded-2xl sm:rounded-3xl border-b-4 border-utem-dark flex justify-center items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex justify-center items-center shadow-inner">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-utem-innova rounded-full animate-pulse" />
            </div>
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex justify-center items-center shadow-inner">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-utem-innova rounded-full animate-pulse" />
            </div>
          </div>

          <h1 className="font-[var(--font-outfit)] text-3xl sm:text-4xl md:text-5xl font-black text-utem-dark mb-3 sm:mb-4 drop-shadow-sm leading-tight">
            Selecciona tu rol
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-utem-dark/70 font-medium mb-8 sm:mb-10 max-w-md mx-auto leading-relaxed">
            ¿Eres <span className="font-bold text-utem-innova">trabajador municipal</span> o del <span className="font-bold text-utem-innova">Hub</span>?
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Trabajador Municipal */}
            <Link
              href="/hub/login/municipal"
              onMouseEnter={() => setHoveredOption("municipal")}
              onMouseLeave={() => setHoveredOption(null)}
              className={`group relative rounded-2xl sm:rounded-[2rem] overflow-hidden transition-all duration-300 border-4 border-transparent ${
                hoveredOption === "municipal"
                  ? "scale-105 shadow-2xl border-blue-600"
                  : hoveredOption
                  ? "scale-95 opacity-50"
                  : "hover:scale-105 hover:shadow-xl hover:border-blue-600"
              } min-h-[200px] sm:min-h-[240px]`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-6 sm:p-8 text-center min-h-full flex flex-col items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  className="mb-4 sm:mb-6"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <h2 className="font-[var(--font-outfit)] text-2xl sm:text-3xl font-black text-white mb-2 sm:mb-3 tracking-tight">
                  Trabajador Municipal
                </h2>
                <p className="text-white/90 text-xs sm:text-sm leading-relaxed font-medium">
                  Gestores y coordinadores de proyectos educativos
                </p>
              </div>
            </Link>

            {/* Trabajador Hub */}
            <Link
              href="/hub/login/hub"
              onMouseEnter={() => setHoveredOption("hub")}
              onMouseLeave={() => setHoveredOption(null)}
              className={`group relative rounded-2xl sm:rounded-[2rem] overflow-hidden transition-all duration-300 border-4 border-transparent ${
                hoveredOption === "hub"
                  ? "scale-105 shadow-2xl border-orange-600"
                  : hoveredOption
                  ? "scale-95 opacity-50"
                  : "hover:scale-105 hover:shadow-xl hover:border-orange-600"
              } min-h-[200px] sm:min-h-[240px]`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-600 opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-6 sm:p-8 text-center min-h-full flex flex-col items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  className="mb-4 sm:mb-6"
                >
                  <circle cx="12" cy="12" r="1" />
                  <path d="M12 1v6m0 6v6" />
                  <path d="M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24" />
                  <path d="M1 12h6m6 0h6" />
                  <path d="M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24" />
                </svg>
                <h2 className="font-[var(--font-outfit)] text-2xl sm:text-3xl font-black text-white mb-2 sm:mb-3 tracking-tight">
                  Trabajador Hub
                </h2>
                <p className="text-white/90 text-xs sm:text-sm leading-relaxed font-medium">
                  Administradores y técnicos del Hub de Innovación
                </p>
              </div>
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
