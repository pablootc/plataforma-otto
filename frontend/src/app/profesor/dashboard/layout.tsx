"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Professional SVG Icons
const CoursesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>;
const ResourceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>;
const BotIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>;
const MultiIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>;

export default function ProfesorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: "Panel de Cursos", href: "/profesor/dashboard", icon: <CoursesIcon /> },
    { name: "Recursos Pedagógicos", href: "/profesor/dashboard/recursos", icon: <ResourceIcon /> },
    { name: "Chatbot Assistant", href: "/profesor/dashboard/chatbot", icon: <BotIcon />, beta: true },
    { name: "Telemetría Municipal", href: "/profesor/dashboard/telemetria", icon: <MultiIcon /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-[var(--font-inter)] text-utem-dark flex flex-col lg:flex-row">
      {/* Sidebar Docente */}
      <aside className="w-full lg:w-72 bg-utem-dark text-white p-6 flex flex-col min-h-screen sticky top-0 z-50 shadow-2xl">
        <Link
          href="/"
          className="font-[var(--font-outfit)] text-2xl font-black text-white tracking-tighter mb-10 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-utem-green focus-visible:ring-offset-2 focus-visible:ring-offset-utem-dark rounded-lg transition-opacity hover:opacity-90"
        >
          INNOVA<span className="text-utem-green">UTEM</span>
        </Link>
        
        <div className="mb-6">
          <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-4">Módulo de Docencia</p>
          <ul className="space-y-1.5">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all border-2 border-transparent ${
                    pathname === item.href
                      ? "bg-white/10 font-black border-white/5 shadow-inner scale-[1.02]"
                      : "hover:bg-white/5 text-white/60 font-bold"
                  }`}
                >
                  <span className={pathname === item.href ? "text-utem-green" : ""}>{item.icon}</span>
                  <span className="text-[14px]">{item.name}</span>
                  {item.beta && (
                    <span className="ml-auto text-[7px] bg-utem-innova px-2 py-0.5 rounded-full text-white font-black tracking-widest uppercase">Beta</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto bg-white/5 p-5 rounded-[2rem] border border-white/5">
          <div className="text-sm mb-4">
            <span className="font-black block text-gray-200">Prof. Juan Pérez</span>
            <span className="text-white/40 text-xs font-medium">Liceo Bicentenario Renca</span>
          </div>
          <Link href="/profesor" className="block text-center bg-red-500/10 hover:bg-red-500/20 text-red-400 font-black py-2.5 rounded-xl text-xs uppercase tracking-widest transition-all">
            Cerrar Sesión
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen">
        {children}
      </main>
    </div>
  );
}
