"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const BuildIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a2 2 0 0 1-2.83-2.83l-3.94 3.94Z"/><path d="m21 11-8 8"/><path d="m21 15-8 8"/><path d="m18 11-8 8"/><path d="m18 15-8 8"/><path d="M17 2H2v20h20V7L17 2Z"/></svg>;
const CodeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;
const TargetIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;

const navItems = [
  { name: "Mi Área", short: "Inicio", href: "/estudiante/dashboard", icon: HomeIcon },
  { name: "Guía de Armado", short: "Armado", href: "/estudiante/dashboard/armado", icon: BuildIcon },
  { name: "Zona de Código", short: "Código", href: "/estudiante/dashboard/codigo", icon: CodeIcon },
  { name: "Desafíos", short: "Retos", href: "/estudiante/dashboard/desafios", icon: TargetIcon },
] as const;

export default function EstudianteDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const linkClass = (href: string, desktop: boolean) => {
    const active = pathname === href;
    const base = desktop
      ? "flex items-center gap-2.5 px-6 py-2.5 rounded-2xl text-sm font-black uppercase tracking-widest transition-all min-h-[44px]"
      : "flex flex-col items-center justify-center gap-1 flex-1 min-h-[48px] min-w-0 px-1 py-2 rounded-xl text-[10px] font-black uppercase tracking-tight transition-all";
    if (active) {
      return `${base} bg-utem-dark text-white shadow-lg ${desktop ? "scale-105" : ""}`;
    }
    return `${base} text-gray-500 hover:bg-gray-100 ${desktop ? "text-gray-400" : ""}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 font-[var(--font-inter)] text-utem-dark flex flex-col">
      <nav
        className="bg-white shadow-xl px-3 sm:px-6 py-3 sm:py-4 flex justify-between items-center gap-2 sticky top-0 z-50 border-b-2 border-gray-100 pt-[max(0.75rem,env(safe-area-inset-top))]"
        aria-label="Navegación principal"
      >
        <div className="flex items-center gap-3 md:gap-10 min-w-0 flex-1 md:flex-initial">
          <Link
            href="/"
            className="font-[var(--font-outfit)] text-lg sm:text-xl md:text-2xl font-black text-utem-dark tracking-tighter flex items-center gap-1 sm:gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-utem-green focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-lg transition-opacity hover:opacity-90"
          >
            <span className="truncate max-w-[9rem] sm:max-w-none">INNOVA</span>
            <span className="text-utem-green bg-gray-50 px-1.5 sm:px-2 py-0.5 rounded-lg shadow-inner shrink-0">UTEM</span>
          </Link>

          <div className="hidden md:flex gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className={linkClass(item.href, true)}>
                  <span className="shrink-0" aria-hidden><Icon /></span>
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] font-black text-utem-innova uppercase tracking-widest">Estudiante</span>
            <span className="text-xs font-bold text-gray-400">Kit: 0000</span>
          </div>
          <Link
            href="/estudiante"
            className="bg-red-50 text-red-500 font-black px-3 py-2.5 sm:px-5 sm:py-2.5 rounded-xl text-[10px] sm:text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all shadow-sm min-h-[44px] min-w-[44px] sm:min-w-0 inline-flex items-center justify-center"
          >
            Salir
          </Link>
        </div>
      </nav>

      <main className="flex-1 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pb-6">
        {children}
      </main>

      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-gray-100 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] pb-safe flex justify-around items-stretch px-1"
        aria-label="Navegación inferior"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={linkClass(item.href, false)}
            >
              <span className="shrink-0" aria-hidden><Icon /></span>
              <span className="truncate w-full text-center leading-tight">{item.short}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
