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
      // TODO: Implementar autenticación con backend
      // const response = await fetch("/api/auth/login/hub", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password })
      // });
      
      // Por ahora solo mostramos un mensaje
      console.log("Login hub:", { email, password });
      setError("Integración con backend pendiente");
    } catch (err) {
      setError("Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 flex flex-col items-center justify-center p-4">
      {/* Header */}
      <Link
        href="/"
        className="font-[var(--font-outfit)] text-2xl font-black text-utem-dark tracking-tighter mb-8 hover:opacity-70 transition-opacity flex items-center gap-2"
      >
        INNOVA<span className="text-white bg-orange-600 px-3 py-1 rounded-lg">UTEM</span>
      </Link>

      {/* Login Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Title */}
        <div className="mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="1" />
              <path d="M12 1v6m0 6v6" />
              <path d="M4.22 4.22l4.24 4.24m5.08 5.08l4.24 4.24" />
              <path d="M1 12h6m6 0h6" />
              <path d="M4.22 19.78l4.24-4.24m5.08-5.08l4.24-4.24" />
            </svg>
          </div>
          <h1 className="font-[var(--font-outfit)] text-3xl font-black text-utem-dark text-center tracking-tight">
            Trabajador Hub
          </h1>
          <p className="text-center text-gray-600 text-sm mt-2 font-medium">
            Ingresa tus credenciales de acceso al Hub
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu.email@hub.innovautem.cl"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-all placeholder-gray-400"
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
              Contraseña
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 focus:border-transparent transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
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
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-600 text-sm font-medium">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black uppercase tracking-wide py-3 rounded-lg transition-all duration-300 hover:shadow-lg"
          >
            {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-gray-400 text-xs font-semibold">O</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Links */}
        <div className="space-y-3 text-center text-sm">
          <div>
            <Link
              href="/hub/login/forgot-password"
              className="text-orange-600 hover:text-orange-800 font-semibold transition-colors"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <div className="text-gray-600">
            ¿No tienes cuenta?{" "}
            <Link
              href="/hub/register/hub"
              className="text-orange-600 hover:text-orange-800 font-semibold transition-colors"
            >
              Solicita acceso aquí
            </Link>
          </div>
        </div>

        {/* Change Role */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <Link
            href="/hub/select"
            className="block text-center text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
          >
            ← Cambiar de rol
          </Link>
        </div>
      </div>

      {/* Decoration */}
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl -z-10" />
      <div className="fixed top-0 left-0 w-96 h-96 bg-red-200/20 rounded-full blur-3xl -z-10" />
    </div>
  );
}
