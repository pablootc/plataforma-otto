"use client";

import { useEffect, useMemo, useState } from "react";
import { getApiData } from "@/lib/api-client";

// Professional SVG Icons
const FileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>;
const DownloadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>;
const SearchIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const BookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>;
const PlayIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>;

type ResourceItem = {
  id: number;
  title: string;
  type: string;
  size: string;
  date: string;
  category: string;
};

const CATEGORIES = ["Todos", "Manuales y Guías", "Tutoriales"] as const;

export default function RecursosPage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("Todos");
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query.trim()), 350);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let mounted = true;
    async function load(): Promise<void> {
      try {
        const suffix = debouncedQuery ? `?q=${encodeURIComponent(debouncedQuery)}` : "";
        const response = await getApiData<ResourceItem[]>(`/api/profesor/resources${suffix}`);
        if (!mounted) return;
        setResources(response);
        setError(null);
      } catch {
        if (!mounted) return;
        setError("No se pudieron cargar los recursos.");
      }
    }
    void load();
    return () => {
      mounted = false;
    };
  }, [debouncedQuery]);

  const filtered = useMemo(() => {
    if (activeCategory === "Todos") return resources;
    return resources.filter((r) => r.category === activeCategory);
  }, [resources, activeCategory]);

  const categoryIcon = (cat: string) => {
    if (cat === "Tutoriales") return <PlayIcon />;
    return <BookIcon />;
  };

  return (
    <div className="p-8 md:p-12 space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black font-[var(--font-outfit)] mb-2 tracking-tighter uppercase text-utem-dark">Recursos Pedagógicos</h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px]">Repositorio de guías, manuales y tutoriales para el aula</p>
        </div>
        <div className="flex bg-white rounded-2xl border border-gray-100 p-2 w-full md:w-80 shadow-sm focus-within:shadow-xl transition-all">
           <div className="p-2 text-gray-300"><SearchIcon /></div>
           <input type="text" placeholder="Buscar recurso..." value={query} onChange={(event) => setQuery(event.target.value)} className="flex-1 bg-transparent px-2 text-sm font-bold text-utem-dark focus:outline-none" />
        </div>
      </header>

      {/* Category Tabs — matching §2.7.1 categories */}
      <div className="flex flex-wrap gap-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`flex items-center gap-2 min-h-[44px] rounded-2xl px-6 py-3 text-sm font-black uppercase tracking-wide transition-all border-2 ${
              activeCategory === cat
                ? "bg-utem-dark text-white border-utem-dark shadow-xl scale-[1.02]"
                : "bg-white text-gray-500 border-gray-100 hover:bg-gray-50 hover:border-gray-200"
            }`}
          >
            {cat !== "Todos" && <span className={activeCategory === cat ? "text-utem-green" : "text-gray-300"}>{categoryIcon(cat)}</span>}
            {cat}
            {cat !== "Todos" && (
              <span className={`ml-1 text-[10px] px-2 py-0.5 rounded-full ${activeCategory === cat ? "bg-white/20 text-white" : "bg-gray-100 text-gray-400"}`}>
                {resources.filter((r) => r.category === cat).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((res) => (
          <div key={res.id} className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-50 flex flex-col justify-between hover:shadow-2xl transition-all group cursor-pointer border-b-[12px] border-transparent hover:border-utem-innova/20">
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className={`w-14 h-14 ${res.type === "PDF" ? "bg-utem-innova" : res.type === "DOCX" ? "bg-blue-600" : "bg-utem-green"} rounded-2xl flex items-center justify-center text-white font-black shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform`}>
                  <FileIcon />
                </div>
                <span className="text-[9px] font-black bg-gray-100 text-gray-400 px-3 py-1 rounded-full uppercase tracking-widest">{res.category}</span>
              </div>
              <h3 className="font-black text-2xl text-utem-dark leading-tight mb-3 tracking-tight">{res.title}</h3>
              <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">{res.date}</p>
            </div>
            <div className="mt-10 pt-6 border-t border-gray-100 flex justify-between items-center">
              <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">{res.type} :: {res.size}</span>
              <button className="bg-gray-50 hover:bg-utem-innova hover:text-white text-utem-innova p-3 rounded-2xl transition-all shadow-sm">
                <DownloadIcon />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && !error && (
        <div className="text-center py-16">
          <p className="text-gray-400 font-bold text-lg">No se encontraron recursos en esta categoría.</p>
        </div>
      )}

      {error && <p className="text-sm font-bold text-red-500">{error}</p>}
    </div>
  );
}
