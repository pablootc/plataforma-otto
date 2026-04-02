"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Professional SVG Icons
const DashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const KitIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>;
const BookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>;
const LogIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    { name: "Dashboard General", href: "/administrador/dashboard", icon: <DashIcon /> },
    { name: "Gestión de Usuarios", href: "/administrador/dashboard/usuarios", icon: <UserIcon /> },
    { name: "Inventario de Kits", href: "/administrador/dashboard/inventario", icon: <KitIcon /> },
    { name: "Contenido Educativo", href: "/administrador/dashboard/contenido", icon: <BookIcon /> },
    { name: "Auditoría del Sistema", href: "/administrador/dashboard/auditoria", icon: <LogIcon /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-[var(--font-inter)] text-utem-dark">
      {/* Top Header */}
      <header className="bg-utem-dark text-white border-b-4 border-utem-innova">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="font-[var(--font-outfit)] text-xl font-black tracking-widest flex items-center gap-2">
            INNOVA<span className="text-utem-innova">ADMIN</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-[10px] font-black bg-white/10 px-3 py-1.5 rounded-md uppercase tracking-widest border border-white/5">Acceso Root</span>
            <Link href="/administrador" className="text-xs font-black text-gray-400 hover:text-white transition-all underline underline-offset-4 decoration-utem-innova">
              Cerrar Misión
            </Link>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row gap-10">
        {/* Nav Sidebar */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <nav className="space-y-1.5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-4 w-full text-left px-5 py-3.5 rounded-2xl transition-all border-2 ${
                  pathname === item.href
                    ? "bg-white text-utem-dark font-black shadow-xl border-gray-100 scale-[1.02]"
                    : "hover:bg-white text-gray-500 font-bold border-transparent opacity-80 hover:opacity-100"
                }`}
              >
                <span className={pathname === item.href ? "text-utem-innova" : ""}>{item.icon}</span>
                <span className="text-[14px]">{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Quick Help Box */}
          <div className="mt-10 bg-utem-innova/5 border-2 border-dashed border-utem-innova/20 rounded-[2.5rem] p-6">
             <h4 className="font-black text-utem-innova text-sm uppercase mb-2">Ayuda Administrador</h4>
             <p className="text-xs text-utem-dark/60 font-medium leading-relaxed">
                Recuerda que todas las acciones son registradas bajo cumplimiento de Ley 21.719 en el Hub Municipal.
             </p>
          </div>
        </aside>

        {/* Content View */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
