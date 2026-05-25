"use client";

import { useEffect, useMemo, useState } from "react";
import { getApiData } from "@/lib/api-client";

type Tone = "dark" | "green" | "innova";

type MunicipalSchoolRow = {
  school: string;
  level: string;
  activeKits: number;
  completionRate: number;
  avgMinutes: number;
};

type MunicipalDashboard = {
  headline: Array<{ label: string; value: string; tone: Tone }>;
  filters: string[];
  schools: MunicipalSchoolRow[];
  notes: string[];
};

const toneClass: Record<Tone, string> = {
  dark: "bg-utem-dark text-white",
  green: "bg-utem-green text-white",
  innova: "bg-utem-innova text-white",
};

export default function MunicipalPage() {
  const [data, setData] = useState<MunicipalDashboard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState("Todos");

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        const response = await getApiData<MunicipalDashboard>("/api/municipal/dashboard");
        if (!mounted) return;
        setData(response);
      } catch {
        if (!mounted) return;
        setError("No se pudo cargar el dashboard municipal.");
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredSchools = useMemo(() => {
    if (!data) return [];
    if (selectedFilter === "Todos") return data.schools;
    return data.schools.filter((row) => row.school.includes(selectedFilter) || row.level.includes(selectedFilter));
  }, [data, selectedFilter]);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 md:px-10">
      <section className="overflow-hidden rounded-[2.5rem] bg-gradient-hero p-6 text-white shadow-2xl sm:p-10">
        <div className="max-w-3xl">
          <p className="mb-3 text-[10px] font-black uppercase tracking-[0.25em] text-white/70">
            Municipalidad de Renca
          </p>
          <h1 className="font-[var(--font-outfit)] text-3xl font-black leading-tight tracking-tighter sm:text-4xl md:text-5xl">
            Dashboard de métricas para el Agente Municipal
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Vista agregada y anónima para monitorear uso, progreso y actividad de la red piloto OTTO Robot.
          </p>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {(data?.headline ?? []).map((item) => (
          <article key={item.label} className={`rounded-[2rem] p-6 shadow-xl ${toneClass[item.tone]}`}>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/70">{item.label}</p>
            <p className="mt-4 font-[var(--font-outfit)] text-4xl font-black tracking-tighter">{item.value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside className="rounded-[2rem] bg-white p-6 shadow-xl">
          <h2 className="text-sm font-black uppercase tracking-[0.25em] text-gray-400">Filtros rápidos</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {(data?.filters ?? []).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors ${
                  selectedFilter === filter
                    ? "bg-utem-dark text-white"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {filter}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelectedFilter("Todos")}
              className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors ${
                selectedFilter === "Todos"
                  ? "bg-utem-innova text-white"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              Todos
            </button>
          </div>
          <div className="mt-6 space-y-3 text-sm text-gray-600">
            {(data?.notes ?? []).map((note) => (
              <p key={note} className="rounded-2xl bg-gray-50 p-4 leading-relaxed">
                {note}
              </p>
            ))}
          </div>
        </aside>

        <section className="overflow-hidden rounded-[2rem] bg-white shadow-xl">
          <div className="border-b border-gray-100 p-6">
            <h2 className="text-2xl font-black tracking-tighter text-utem-dark">Establecimientos monitoreados</h2>
            <p className="mt-1 text-sm font-medium text-gray-400">
              Métricas agregadas por establecimiento, nivel y uso promedio.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Establecimiento</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Nivel</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Kits activos</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Completitud</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">Minutos promedio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredSchools.map((row) => (
                  <tr key={row.school}>
                    <td className="px-6 py-5">
                      <p className="font-black text-utem-dark">{row.school}</p>
                    </td>
                    <td className="px-6 py-5 text-sm font-semibold text-gray-500">{row.level}</td>
                    <td className="px-6 py-5 text-sm font-black text-utem-innova">{row.activeKits}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-28 overflow-hidden rounded-full bg-gray-100">
                          <div className="h-full rounded-full bg-utem-green" style={{ width: `${row.completionRate}%` }} />
                        </div>
                        <span className="text-sm font-black text-utem-dark">{row.completionRate}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm font-black text-gray-600">{row.avgMinutes} min</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {error && <div className="border-t border-gray-100 px-6 py-4 text-sm font-bold text-red-500">{error}</div>}
        </section>
      </section>
    </div>
  );
}
