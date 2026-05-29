"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { clearSessionKitId, setSessionKitId } from "@/lib/badges";

export default function EstudiantePage() {
  const router = useRouter();
  const [kitId, setKitId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    clearSessionKitId();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = kitId.trim();
    if (!trimmed) return;

    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/estudiante/kit?kitId=${encodeURIComponent(trimmed)}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        const payload = (await res.json()) as { error?: string };
        setError(payload.error ?? "ID de kit no válido.");
        return;
      }
      const payload = (await res.json()) as { data: { kitId: string } };
      setSessionKitId(payload.data.kitId);
      router.push("/estudiante/dashboard");
    } catch {
      setError("No se pudo validar el kit. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-[var(--font-inter)] min-h-screen bg-utem-gray text-utem-dark flex flex-col items-center justify-center px-4 py-6 sm:p-6 relative overflow-x-hidden overflow-y-auto pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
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
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-utem-dark rounded-full animate-pulse" />
            </div>
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex justify-center items-center shadow-inner">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-utem-dark rounded-full animate-pulse" />
            </div>
          </div>

          <h1 className="font-[var(--font-outfit)] text-3xl sm:text-4xl md:text-5xl font-black text-utem-dark mb-3 sm:mb-4 drop-shadow-sm leading-tight">
            ¡Hola Creador!
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-utem-dark/70 font-medium mb-8 sm:mb-10 max-w-md mx-auto leading-relaxed">
            Ingresa el ID secreto de tu <span className="font-bold text-utem-innova">Kit OTTO Robot</span> para entrar a tu perfil.
          </p>

          <form onSubmit={(e) => void handleLogin(e)} className="flex flex-col gap-4 sm:gap-6 max-w-md mx-auto w-full">
            <input
              type="text"
              value={kitId}
              onChange={(e) => {
                setKitId(e.target.value);
                setError("");
              }}
              placeholder="Ej: OTTO-0001"
              className="w-full bg-utem-gray border-4 border-transparent focus:border-utem-innova rounded-2xl sm:rounded-[2rem] px-4 sm:px-8 py-4 sm:py-5 min-h-[52px] text-lg sm:text-2xl font-black text-center text-utem-dark outline-none transition-colors tracking-widest"
              autoComplete="off"
              inputMode="text"
              required
            />

            {error && (
              <div className="bg-red-100 border-4 border-red-300 rounded-2xl p-4 text-red-700 text-sm font-bold leading-relaxed text-left">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !kitId.trim()}
              className="w-full bg-utem-green text-white font-black text-lg sm:text-2xl px-6 sm:px-8 py-4 sm:py-5 min-h-[52px] rounded-2xl sm:rounded-[2rem] shadow-lg hover:bg-[#008f5a] hover:-translate-y-0.5 transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Validando..." : "¡Entrar a Jugar!"}
            </button>
          </form>

          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t-2 border-dashed border-utem-dark/10">
            <h3 className="text-sm sm:text-lg font-bold text-utem-dark/50 mb-3 sm:mb-4 uppercase tracking-widest px-1">
              Nivel de misión
            </h3>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
              <div className="bg-utem-innova/15 text-utem-innova px-4 py-2.5 sm:px-6 sm:py-3 rounded-full font-bold text-sm sm:text-lg shadow-sm border-2 border-utem-innova/30 min-h-[44px] flex items-center">
                Sexto año
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
