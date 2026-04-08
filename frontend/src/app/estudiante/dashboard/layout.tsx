"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Professional SVG Icons
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const BuildIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a2 2 0 0 1-2.83-2.83l-3.94 3.94Z"/><path d="m21 11-8 8"/><path d="m21 15-8 8"/><path d="m18 11-8 8"/><path d="m18 15-8 8"/><path d="M17 2H2v20h20V7L17 2Z"/></svg>;
const CodeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;

export default function EstudianteDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: "Mi Área", href: "/estudiante/dashboard", icon: <HomeIcon /> },
    { name: "Guía de Armado", href: "/estudiante/dashboard/armado", icon: <BuildIcon /> },
    { name: "Zona de Código", href: "/estudiante/dashboard/codigo", icon: <CodeIcon /> },
  ];

  return (
    <div className="min-h-screen bg-gray-100 font-[var(--font-inter)] text-utem-dark flex flex-col">
      {/* Top Navigation for Students */}
      <nav className="bg-white shadow-xl px-6 py-4 flex justify-between items-center sticky top-0 z-50 border-b-2 border-gray-100">
        <div className="flex items-center gap-10">
          <Link
            href="/"
            className="font-[var(--font-outfit)] text-2xl font-black text-utem-dark tracking-tighter flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-utem-green focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-lg transition-opacity hover:opacity-90"
          >
            INNOVA<span className="text-utem-green bg-gray-50 px-2 py-0.5 rounded-lg shadow-inner">UTEM</span>
          </Link>
          
          <div className="hidden md:flex gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-6 py-2.5 rounded-2xl text-sm font-black uppercase tracking-widest transition-all ${
                  pathname === item.href 
                  ? "bg-utem-dark text-white shadow-lg scale-105" 
                  : "text-gray-400 hover:bg-gray-100"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end hidden sm:flex">
             <span className="text-[10px] font-black text-utem-innova uppercase tracking-widest">Estudiante</span>
             <span className="text-xs font-bold text-gray-400">Kit: 0000</span>
          </div>
          <Link href="/estudiante" className="bg-red-50 text-red-500 font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all shadow-sm">
            Salir
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 pb-20">
        {children}
      </main>
    </div>
  );
}
