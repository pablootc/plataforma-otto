"use client";

import { useState } from "react";

// Professional SVG Icons
const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const BotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>;

export default function ChatbotPage() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "¡Hola Prof. Juan! Soy tu asistente de Innova UTEM. ¿Necesitas ayuda con la calibración de servos o con alguna planificación de clase?" },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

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
        body: JSON.stringify({ profesorId: "profesor_demo", prompt }),
      });
      if (!response.ok) {
        throw new Error("chatbot error");
      }
      const payload = (await response.json()) as { data: { reply: string } };
      setMessages((prev) => [...prev, { role: "bot", text: payload.data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "bot", text: "No pude responder en este momento. Intenta nuevamente en unos segundos." }]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="p-8 md:p-12 h-screen max-h-screen flex flex-col bg-gray-50">
      <header className="mb-8 flex-shrink-0 flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-4xl font-black font-[var(--font-outfit)] text-utem-dark tracking-tighter uppercase">Asistente IA</h1>
            <span className="text-[10px] bg-utem-innova px-2.5 py-1 rounded-full text-white font-black uppercase tracking-widest shadow-lg shadow-utem-innova/20">Beta</span>
          </div>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[11px]">Soporte pedagógico en tiempo real</p>
        </div>
      </header>

      <div className="flex-1 bg-white rounded-[3rem] shadow-2xl border-4 border-white ring-1 ring-gray-100 flex flex-col overflow-hidden mb-12">
        {/* Chat Messages */}
        <div className="flex-1 p-8 overflow-y-auto space-y-6 scrollbar-hide">
          {messages.map((msg, i) => (
            <div key={i} className={`flex items-end gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-utem-dark text-white' : 'bg-utem-innova text-white'}`}>
                 {msg.role === 'user' ? <UserIcon /> : <BotIcon />}
              </div>
              <div className={`max-w-[70%] px-6 py-4 rounded-[2rem] font-medium leading-relaxed shadow-sm ${
                msg.role === 'user' 
                ? 'bg-utem-innova text-white rounded-br-none' 
                : 'bg-gray-50 text-utem-dark border border-gray-100 rounded-bl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <form onSubmit={handleSend} className="p-6 border-t-[3px] border-gray-50 flex gap-4 bg-white">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Nombra un componente o haz una pregunta pedagógica..." 
            className="flex-1 bg-gray-50 border-2 border-transparent rounded-2xl px-8 py-4 text-[15px] font-bold text-utem-dark focus:outline-none focus:border-utem-innova transition-all placeholder:text-gray-300"
          />
          <button type="submit" disabled={isSending} className="bg-utem-dark text-white font-black px-10 py-4 rounded-2xl hover:bg-black transition-all shadow-xl hover:scale-105 active:scale-95 flex items-center gap-2 uppercase tracking-widest text-[11px] disabled:opacity-60 disabled:cursor-not-allowed">
            {isSending ? "Enviando..." : "Enviar"} <SendIcon />
          </button>
        </form>
      </div>
    </div>
  );
}
