"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HubWorkerLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Validación de ejemplo: m@1.cl / 1234
      if (email === "m@1.cl" && password === "1234") {
        // Usuario de ejemplo - redirige al dashboard hub
        router.push("/admin/dashboard");
        return;
      }

      // TODO: Integrar con backend para validar credenciales reales
      // const response = await fetch("/api/auth/login/hub", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password })
      // });
      
      setError("Credenciales inválidas. Usa m@1.cl / 1234 para ejemplo");
    } catch (err) {
      setError("Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-utem-gray text-utem-dark flex flex-col items-center justify-center px-4 py-6 sm:p-6 relative overflow-x-hidden overflow-y-auto pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      {/* Decorative circles */}
      <div className="absolute top-[-100px] right-[-100px] w-72 sm:w-96 h-72 sm:h-96 bg-orange-400/10 rounded-full blur-[80px] pointer-events-none" aria-hidden />
      <div className="absolute bottom-[-100px] left-[-100px] w-72 sm:w-96 h-72 sm:h-96 bg-red-500/10 rounded-full blur-[80px] pointer-events-none" aria-hidden />

      <div className="w-full max-w-2xl mx-auto relative z-10 flex flex-col gap-4 sm:gap-6">
        <Link
          href="/hub/select"
          className="self-start bg-white text-utem-dark font-bold px-4 py-3 sm:px-6 sm:py-3 rounded-full shadow-md hover:-translate-x-1 transition-transform inline-flex items-center gap-2 min-h-[48px] text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
        >
          <span className="text-xl leading-none" aria-hidden>←</span>
          Atrás
        </Link>

        <main className="bg-white rounded-2xl sm:rounded-[2.5rem] md:rounded-[3rem] shadow-2xl p-6 sm:p-10 md:p-16 w-full text-center border-4 border-orange-400/10">
          <div className="w-28 h-20 sm:w-32 sm:h-24 bg-orange-500 mx-auto rounded-2xl sm:rounded-3xl border-b-4 border-utem-dark flex justify-center items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex justify-center items-center shadow-inner">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-orange-500 rounded-full animate-pulse" />
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="sm:w-8 sm:h-8">
              <circle cx="12" cy="12" r="1" />
              <path d="M12 1v6m0 6v6" />
              <path d="M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24" />
              <path d="M1 12h6m6 0h6" />
              <path d="M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24" />
            </svg>
          </div>

          <h1 className="font-[var(--font-outfit)] text-3xl sm:text-4xl md:text-5xl font-black text-utem-dark mb-3 sm:mb-4 drop-shadow-sm leading-tight">
            Trabajador Hub
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-utem-dark/70 font-medium mb-8 sm:mb-10 max-w-md mx-auto leading-relaxed">
            Ingresa tus credenciales para acceder al <span className="font-bold text-orange-600">Hub de Innovación</span>
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-6 max-w-md mx-auto w-full">
            {/* Email Input */}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@hub.innovautem.cl"
              required
              className="w-full bg-utem-gray border-4 border-transparent focus:border-orange-600 rounded-2xl sm:rounded-[2rem] px-4 sm:px-8 py-4 sm:py-5 min-h-[52px] text-base sm:text-lg font-semibold text-utem-dark outline-none transition-colors"
            />

            {/* Password Input */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full bg-utem-gray border-4 border-transparent focus:border-orange-600 rounded-2xl sm:rounded-[2rem] px-4 sm:px-8 py-4 sm:py-5 min-h-[52px] text-base sm:text-lg font-semibold text-utem-dark outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 text-utem-dark/50 hover:text-utem-dark transition-colors"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                )}
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-100 border-4 border-red-300 rounded-2xl sm:rounded-[2rem] p-4 text-red-700 text-sm sm:text-base font-bold">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 text-white font-black text-lg sm:text-2xl px-6 sm:px-8 py-4 sm:py-5 min-h-[52px] rounded-2xl sm:rounded-[2rem] shadow-lg hover:bg-orange-600 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.99]"
            >
              {loading ? "Iniciando..." : "Iniciar Sesión"}
            </button>
          </form>

          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t-2 border-dashed border-utem-dark/10">
            <div className="flex flex-col gap-3 sm:gap-4 text-sm sm:text-base">
              <Link href="/hub/login/forgot-password" className="text-orange-600 hover:text-orange-700 font-bold transition-colors">
                ¿Olvidaste tu contraseña?
              </Link>
              <div className="text-utem-dark/60">
                ¿No tienes cuenta?{" "}
                <Link href="/hub/register/hub" className="text-orange-600 hover:text-orange-700 font-bold transition-colors">
                  Solicita acceso aquí
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
