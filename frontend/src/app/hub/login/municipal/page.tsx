"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  InnovaLoginCard,
  innovaInputClass,
  innovaSubmitClass,
} from "@/components/layout/InnovaLoginCard";

export default function MunicipalLoginPage() {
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
      if (email === "m@1.cl" && password === "1234") {
        router.push("/municipal");
        return;
      }
      setError("Credenciales inválidas. Usa m@1.cl / 1234 para ejemplo");
    } catch {
      setError("Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <InnovaLoginCard
      backHref="/hub/select"
      title="Trabajador Municipal"
      description={
        <>
          Ingresa tus credenciales para acceder al{" "}
          <span className="font-bold text-utem-innova">panel de métricas municipales</span>
        </>
      }
      footer={
        <div className="flex flex-col gap-3 sm:gap-4 text-sm sm:text-base">
          <Link href="/hub/login/forgot-password" className="text-utem-innova hover:underline font-bold transition-colors">
            ¿Olvidaste tu contraseña?
          </Link>
          <div className="text-utem-dark/60">
            ¿No tienes cuenta?{" "}
            <Link href="/hub/register/municipal" className="text-utem-innova hover:underline font-bold transition-colors">
              Regístrate aquí
            </Link>
          </div>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-6 max-w-md mx-auto w-full">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="correo@municipio.cl"
          required
          className={innovaInputClass}
        />
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            required
            className={innovaInputClass}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 text-utem-dark/50 hover:text-utem-dark transition-colors"
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {showPassword ? "🙈" : "👁"}
          </button>
        </div>
        {error && (
          <div className="bg-red-100 border-4 border-red-300 rounded-2xl sm:rounded-[2rem] p-4 text-red-700 text-sm sm:text-base font-bold">
            {error}
          </div>
        )}
        <button type="submit" disabled={loading} className={innovaSubmitClass}>
          {loading ? "Iniciando..." : "Iniciar Sesión"}
        </button>
      </form>
    </InnovaLoginCard>
  );
}
