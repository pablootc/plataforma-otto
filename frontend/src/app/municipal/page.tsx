"use client";

import { useEffect, useMemo, useState } from "react";
import { getApiData } from "@/lib/api-client";

type Tone = "dark" | "green" | "innova";
type Period = "day" | "week" | "month" | "year";
type Tab = "resumen" | "colegios" | "cursos" | "kits" | "metricas";

type MunicipalDashboard = {
  headline: Array<{ label: string; value: string; tone: Tone }>;
  filters: string[];
  schools: Array<{
    school: string;
    level: string;
    activeKits: number;
    completionRate: number;
    avgMinutes: number;
  }>;
  courses: Array<{
    course: string;
    school: string;
    kitCount: number;
    avgProgress: number;
  }>;
  studentsWithKit: Array<{ kitId: string; colegio: string; curso: string }>;
  topBadges: Array<{ kitId: string; badgeCount: number }>;
  kitsByEvent: Array<{ evento: string; count: number }>;
  activeKitsInPeriod: number;
  notes: string[];
};

const toneClass: Record<Tone, string> = {
  dark: "bg-utem-dark text-white",
  green: "bg-utem-green text-white",
  innova: "bg-utem-innova text-white",
};

const PERIODS: { id: Period; label: string }[] = [
  { id: "day", label: "Día" },
  { id: "week", label: "Semana" },
  { id: "month", label: "Mes" },
  { id: "year", label: "Año" },
];

const TABS: { id: Tab; label: string }[] = [
  { id: "resumen", label: "Resumen" },
  { id: "colegios", label: "Colegios" },
  { id: "cursos", label: "Cursos" },
  { id: "kits", label: "Kits asignados" },
  { id: "metricas", label: "Métricas" },
];

export default function MunicipalPage() {
  const [data, setData] = useState<MunicipalDashboard | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState("Todos");
  const [period, setPeriod] = useState<Period>("month");
  const [tab, setTab] = useState<Tab>("resumen");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      setLoading(true);
      try {
        const response = await getApiData<MunicipalDashboard>(
          `/api/municipal/dashboard?period=${period}`,
        );
        if (!mounted) return;
        setData(response);
        setError(null);
      } catch {
        if (!mounted) return;
        setError("No se pudo cargar el dashboard municipal.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, [period]);

  const filteredSchools = useMemo(() => {
    if (!data) return [];
    if (selectedFilter === "Todos") return data.schools;
    return data.schools.filter(
      (row) => row.school.includes(selectedFilter) || row.level.includes(selectedFilter),
    );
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
            Vista agregada y anónima: solo kit ID, colegio y curso. Sin datos personales de estudiantes.
          </p>
        </div>
      </section>

      <div className="flex flex-wrap gap-2">
        {PERIODS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPeriod(p.id)}
            className={`min-h-[44px] rounded-full px-5 py-2 text-xs font-black uppercase tracking-widest ${
              period === p.id ? "bg-utem-dark text-white" : "bg-white text-gray-500 shadow"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        {(data?.headline ?? []).map((item) => (
          <article key={item.label} className={`rounded-[2rem] p-6 shadow-xl ${toneClass[item.tone]}`}>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/70">{item.label}</p>
            <p className="mt-4 font-[var(--font-outfit)] text-4xl font-black tracking-tighter">{item.value}</p>
          </article>
        ))}
        {data && (
          <article className="rounded-[2rem] bg-white p-6 shadow-xl sm:col-span-3 lg:col-span-1">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-400">Kits activos en periodo</p>
            <p className="mt-4 font-[var(--font-outfit)] text-4xl font-black text-utem-innova">{data.activeKitsInPeriod}</p>
          </article>
        )}
      </section>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`min-h-[44px] rounded-full px-5 py-2 text-xs font-black uppercase tracking-widest ${
              tab === t.id ? "bg-utem-innova text-white" : "bg-white text-gray-500 shadow"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading && <p className="text-center text-gray-400">Cargando...</p>}
      {error && <p className="text-center font-bold text-red-500">{error}</p>}

      {tab === "resumen" && data && (
        <section className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <aside className="rounded-[2rem] bg-white p-6 shadow-xl">
            <h2 className="text-sm font-black uppercase tracking-[0.25em] text-gray-400">Filtros rápidos</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(data.filters ?? []).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-black uppercase tracking-widest ${
                    selectedFilter === filter ? "bg-utem-dark text-white" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
            <div className="mt-6 space-y-3 text-sm text-gray-600">
              {data.notes.map((note) => (
                <p key={note} className="rounded-2xl bg-gray-50 p-4 leading-relaxed">{note}</p>
              ))}
            </div>
          </aside>
          <SchoolsTable rows={filteredSchools} />
        </section>
      )}

      {tab === "colegios" && data && <SchoolsTable rows={data.schools} />}
      {tab === "cursos" && data && (
        <DataTable
          headers={["Curso", "Colegio", "Kits", "Progreso medio"]}
          rows={data.courses.map((c) => [c.course, c.school, String(c.kitCount), `${c.avgProgress}%`])}
        />
      )}
      {tab === "kits" && data && (
        <DataTable
          headers={["Kit ID", "Colegio", "Curso"]}
          rows={data.studentsWithKit.map((k) => [k.kitId, k.colegio, k.curso])}
          monoFirst
        />
      )}
      {tab === "metricas" && data && (
        <div className="grid gap-6 lg:grid-cols-2">
          <DataTable
            title="Top insignias por kit"
            headers={["Kit ID", "Insignias"]}
            rows={data.topBadges.map((b) => [b.kitId, String(b.badgeCount)])}
            monoFirst
          />
          <DataTable
            title="Kits entregados por evento"
            headers={["Evento", "Entregas"]}
            rows={data.kitsByEvent.map((e) => [e.evento, String(e.count)])}
          />
        </div>
      )}
    </div>
  );
}

function SchoolsTable({ rows }: { rows: MunicipalDashboard["schools"] }) {
  return (
    <section className="overflow-hidden rounded-[2rem] bg-white shadow-xl">
      <div className="border-b border-gray-100 p-6">
        <h2 className="text-2xl font-black tracking-tighter text-utem-dark">Establecimientos monitoreados</h2>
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
            {rows.map((row) => (
              <tr key={row.school}>
                <td className="px-6 py-5 font-black text-utem-dark">{row.school}</td>
                <td className="px-6 py-5 text-sm font-semibold text-gray-500">{row.level}</td>
                <td className="px-6 py-5 text-sm font-black text-utem-innova">{row.activeKits}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-28 overflow-hidden rounded-full bg-gray-100">
                      <div className="h-full rounded-full bg-utem-green" style={{ width: `${row.completionRate}%` }} />
                    </div>
                    <span className="text-sm font-black">{row.completionRate}%</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-sm font-black text-gray-600">{row.avgMinutes} min</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function DataTable({
  title,
  headers,
  rows,
  monoFirst = false,
}: {
  title?: string;
  headers: string[];
  rows: string[][];
  monoFirst?: boolean;
}) {
  return (
    <section className="overflow-hidden rounded-[2rem] bg-white shadow-xl">
      {title && (
        <div className="border-b border-gray-100 p-6">
          <h2 className="text-xl font-black text-utem-dark">{title}</h2>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              {headers.map((h) => (
                <th key={h} className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={headers.length} className="px-6 py-8 text-center text-gray-400">Sin datos</td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.join("-")}>
                  {row.map((cell, i) => (
                    <td
                      key={`${i}-${cell}`}
                      className={`px-6 py-4 ${monoFirst && i === 0 ? "font-mono font-bold" : "font-semibold text-gray-600"}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
