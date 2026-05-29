"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import type { MonitorLoginResult } from "@/lib/backend/monitor-types";
import { setSessionMonitorToken } from "@/lib/monitor-session";

function MonitorLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [login, setLogin] = useState(searchParams.get("login") ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!login.trim() || !password) return;

    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/monitor/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login: login.trim(), password }),
      });
      const payload = (await res.json()) as { data?: MonitorLoginResult; error?: string };
      if (!res.ok) {
        setError(payload.error ?? "No se pudo iniciar sesión.");
        return;
      }
      if (!payload.data) return;
      setSessionMonitorToken(payload.data.token);
      router.push("/monitor/dashboard");
    } catch {
      setError("Error de conexión. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-utem-gray text-utem-dark flex flex-col items-center justify-center px-4 py-6 sm:p-6 relative overflow-x-hidden overflow-y-auto pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="w-full max-w-lg mx-auto relative z-10 flex flex-col gap-4">
        <Link
          href="/"
          className="self-start bg-white text-utem-dark font-bold px-4 py-3 rounded-full shadow-md hover:-translate-x-1 transition-transform inline-flex items-center gap-2 min-h-[48px]"
        >
          <span aria-hidden>←</span> Volver
        </Link>

        <main className="bg-white rounded-2xl sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-10 w-full border-4 border-utem-innova/10">
          <h1 className="font-[var(--font-outfit)] text-3xl sm:text-4xl font-black text-utem-dark mb-2 text-center">
            Portal Monitor
          </h1>
          <p className="text-utem-dark/70 font-medium mb-8 text-center text-sm sm:text-base">
            Acceso temporal para jornada Mi Primer Robot
          </p>

          <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                Usuario
              </label>
              <input
                type="text"
                value={login}
                onChange={(e) => {
                  setLogin(e.target.value);
                  setError("");
                }}
                placeholder="mon-xxxxxx"
                className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-5 py-4 font-mono font-bold text-lg outline-none"
                autoComplete="username"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                Contraseña temporal
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl px-5 py-4 font-bold text-lg outline-none"
                autoComplete="current-password"
                required
              />
            </div>

            {error && (
              <div className="bg-red-100 border-4 border-red-300 rounded-2xl p-4 text-red-700 text-sm font-bold">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-utem-innova text-white font-black text-lg py-4 rounded-2xl shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-60 min-h-[52px]"
            >
              {loading ? "Entrando..." : "Entrar al evento"}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}

export default function MonitorLoginPage() {
  return (
    <Suspense>
      <MonitorLoginForm />
    </Suspense>
  );
}
