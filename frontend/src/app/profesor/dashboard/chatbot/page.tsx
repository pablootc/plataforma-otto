"use client";

import { useMemo, useState } from "react";
import {
  ORIENTATION_AREA_LABELS,
  ORIENTATION_QUESTIONS,
  type OrientationArea,
} from "@/lib/profesor/orientation-qa";
import {
  OTTO_SUPPORT_AREA_LABELS,
  OTTO_SUPPORT_QUESTIONS,
  type OttoSupportArea,
} from "@/lib/profesor/otto-support";

const SendIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);
const UserIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const BotIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M12 8V4H8" />
    <rect width="16" height="12" x="4" y="8" rx="2" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </svg>
);

type ChatbotArea = OrientationArea | OttoSupportArea;

const AREAS: ChatbotArea[] = [
  "plataforma",
  "matematicas",
  "tecnologia",
  "general",
  "soporte",
];

const AREA_LABELS: Record<ChatbotArea, string> = {
  ...ORIENTATION_AREA_LABELS,
  ...OTTO_SUPPORT_AREA_LABELS,
};

const PROFESOR_ID = "profesor_demo";

type Msg = { role: "user" | "bot"; text: string };

type ChatQuestion =
  | (typeof ORIENTATION_QUESTIONS)[number]
  | (typeof OTTO_SUPPORT_QUESTIONS)[number];

function groupByTopic(area: ChatbotArea) {
  const map = new Map<string, ChatQuestion[]>();
  for (const q of ORIENTATION_QUESTIONS) {
    if (q.area !== area) continue;
    const list = map.get(q.topic) ?? [];
    list.push(q);
    map.set(q.topic, list);
  }
  for (const q of OTTO_SUPPORT_QUESTIONS) {
    if (q.area !== area) continue;
    const list = map.get(q.topic) ?? [];
    list.push(q);
    map.set(q.topic, list);
  }
  return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b, "es"));
}

export default function ChatbotPage() {
  const [activeArea, setActiveArea] = useState<ChatbotArea>("plataforma");
  const [filter, setFilter] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      text:
        "Bienvenido/a. Use la pestaña Plataforma y clase para pasos concretos con esta web (acceso estudiantes, Manual de Armado, Blockly, duración de sesión). También hay un área de Soporte OTTO con dudas frecuentes de calibración, carga de código y solución de problemas.\n\nElija un área, filtre si lo desea y pulse una pregunta. Abajo puede usar “Otra consulta” para texto libre (respuestas breves automáticas).",
    },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  const topicGroups = useMemo(() => groupByTopic(activeArea), [activeArea]);

  const filteredGroups = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return topicGroups;
    return topicGroups
      .map(([topic, items]) => {
        const next = items.filter(
          (it) =>
            it.label.toLowerCase().includes(q) ||
            it.topic.toLowerCase().includes(q),
        );
        return [topic, next] as const;
      })
      .filter(([, items]) => items.length > 0);
  }, [topicGroups, filter]);

  const sendFaq = async (questionId: string, label: string) => {
    if (isSending) return;
    setIsSending(true);
    setMessages((prev) => [...prev, { role: "user", text: label }]);
    try {
      const response = await fetch("/api/profesor/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profesorId: PROFESOR_ID, questionId }),
      });
      if (!response.ok) throw new Error("faq error");
      const payload = (await response.json()) as { data: { reply: string } };
      setMessages((prev) => [...prev, { role: "bot", text: payload.data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "No se pudo cargar la respuesta. Revise la conexión e intente otra vez.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = input.trim();
    if (!prompt || isSending) return;

    setIsSending(true);
    setMessages((prev) => [...prev, { role: "user", text: prompt }]);
    setInput("");

    try {
      const response = await fetch("/api/profesor/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profesorId: PROFESOR_ID, prompt }),
      });
      if (!response.ok) throw new Error("chatbot error");
      const payload = (await response.json()) as { data: { reply: string } };
      setMessages((prev) => [...prev, { role: "bot", text: payload.data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "No pude responder en este momento. Intenta nuevamente en unos segundos.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-gray-50 p-4 sm:p-8 md:p-12">
      <header className="mb-6 shrink-0">
        <div className="mb-2 flex flex-wrap items-center gap-3">
          <h1 className="font-[var(--font-outfit)] text-2xl font-black uppercase tracking-tighter text-utem-dark sm:text-3xl md:text-4xl">
            Orientación para clases
          </h1>
          <span className="rounded-full bg-utem-innova px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-utem-innova/20">
            Beta
          </span>
        </div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
          Plataforma web · Mi Primer Robot · OTTO · sexto año
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-gray-600">
          Material de apoyo para planificar y para usar esta plataforma en el aula; no sustituye lineamientos curriculares ni normativa de su establecimiento. Pensado para sexto año, STEAM y OTTO.
        </p>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-row lg:gap-0 lg:rounded-[2rem] lg:border lg:border-gray-100 lg:bg-white lg:shadow-2xl lg:ring-1 lg:ring-gray-100">
        {/* Panel de preguntas */}
        <aside className="flex max-h-[42vh] shrink-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:max-h-none lg:w-[min(100%,24rem)] lg:rounded-none lg:border-0 lg:border-r lg:shadow-none">
          <div className="border-b border-gray-100 p-4">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              Área
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Área temática"
            >
              {AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  role="tab"
                  aria-selected={activeArea === area}
                  onClick={() => setActiveArea(area)}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-left text-xs font-black uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-utem-innova ${
                    activeArea === area
                      ? "bg-utem-dark text-white"
                      : "bg-gray-100 text-utem-dark hover:bg-gray-200"
                  }`}
                >
                  {AREA_LABELS[area]}
                </button>
              ))}
            </div>
            <label className="mt-4 block text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Filtrar preguntas
              <input
                type="search"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                placeholder="Palabra clave…"
                className="mt-1.5 w-full rounded-xl border-2 border-transparent bg-gray-50 px-4 py-3 text-sm font-semibold text-utem-dark placeholder:text-gray-300 focus:border-utem-innova focus:outline-none"
              />
            </label>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-3">
            {filteredGroups.length === 0 ? (
              <p className="px-2 py-4 text-center text-sm text-gray-500">
                No hay preguntas que coincidan con el filtro.
              </p>
            ) : (
              <div className="space-y-2">
                {filteredGroups.map(([topic, items]) => (
                  <details
                    key={topic}
                    className="group rounded-xl border border-gray-100 bg-gray-50/80 open:bg-white [&_summary::-webkit-details-marker]:hidden"
                    open
                  >
                    <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-black uppercase tracking-wide text-utem-innova hover:bg-gray-100">
                      {topic}
                      <span className="text-gray-400 transition-transform group-open:rotate-180" aria-hidden>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </span>
                    </summary>
                    <ul className="space-y-1 border-t border-gray-100 px-2 py-2">
                      {items.map((q) => (
                        <li key={q.id}>
                          <button
                            type="button"
                            disabled={isSending}
                            onClick={() => sendFaq(q.id, q.label)}
                            className="w-full rounded-lg px-3 py-3 text-left text-[13px] font-semibold leading-snug text-utem-dark transition-colors hover:bg-utem-innova/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-utem-innova disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {q.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            )}
          </div>

          <details className="shrink-0 border-t border-gray-100 bg-gray-50/90 [&_summary::-webkit-details-marker]:hidden">
            <summary className="min-h-[48px] cursor-pointer list-none px-4 py-3 text-xs font-black uppercase tracking-widest text-gray-500 hover:bg-gray-100">
              Otra consulta (texto libre, beta)
            </summary>
            <form onSubmit={handleSend} className="border-t border-gray-100 p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Servos, bloques, planificación…"
                className="mb-2 w-full rounded-xl border-2 border-transparent bg-white px-4 py-3 text-sm font-semibold text-utem-dark focus:border-utem-innova focus:outline-none"
              />
              <button
                type="submit"
                disabled={isSending || !input.trim()}
                className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-xl bg-utem-dark text-[11px] font-black uppercase tracking-widest text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSending ? "Enviando…" : "Enviar"} <SendIcon />
              </button>
            </form>
          </details>
        </aside>

        {/* Chat */}
        <div className="flex min-h-[40vh] flex-1 min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:min-h-0 lg:rounded-none lg:border-0 lg:shadow-none">
          <div className="flex-1 space-y-6 overflow-y-auto p-4 sm:p-8">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-end gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    msg.role === "user" ? "bg-utem-dark text-white" : "bg-utem-innova text-white"
                  }`}
                >
                  {msg.role === "user" ? <UserIcon /> : <BotIcon />}
                </div>
                <div
                  className={`max-w-[min(100%,42rem)] rounded-[1.5rem] px-5 py-4 text-[15px] font-medium leading-relaxed shadow-sm ${
                    msg.role === "user"
                      ? "rounded-br-none bg-utem-innova text-white"
                      : "rounded-bl-none border border-gray-100 bg-gray-50 text-utem-dark"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
