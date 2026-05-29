"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType, ReactNode } from "react";

export type ShellNavItem = {
  name: string;
  short: string;
  href: string;
  icon?: ComponentType<{ className?: string }>;
};

type InnovaDashboardShellProps = {
  children: ReactNode;
  roleLabel: string;
  roleMeta?: string;
  logoutHref: string;
  navItems: ShellNavItem[];
  logoHref?: string;
  accentRing?: "green" | "innova";
  hideMobileNav?: boolean;
  hideDesktopNav?: boolean;
  mainClassName?: string;
  fillViewport?: boolean;
};

export function InnovaDashboardShell({
  children,
  roleLabel,
  roleMeta,
  logoutHref,
  navItems,
  logoHref = "/",
  accentRing = "green",
  hideMobileNav = false,
  hideDesktopNav = false,
  mainClassName,
  fillViewport = false,
}: InnovaDashboardShellProps) {
  const pathname = usePathname();
  const ringClass =
    accentRing === "innova"
      ? "focus-visible:ring-utem-innova"
      : "focus-visible:ring-utem-green";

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
    <div
      className={`bg-gray-100 font-[var(--font-inter)] text-utem-dark flex flex-col ${
        fillViewport
          ? "h-dvh max-h-dvh min-h-[calc(100vh-4rem)] overflow-hidden"
          : "min-h-screen"
      }`}
    >
      <nav
        className="bg-white shadow-xl px-3 sm:px-6 py-3 sm:py-4 flex justify-between items-center gap-2 sticky top-0 z-50 border-b-2 border-gray-100 pt-[max(0.75rem,env(safe-area-inset-top))]"
        aria-label="Navegación principal"
      >
        <div className="flex items-center gap-3 md:gap-10 min-w-0 flex-1 md:flex-initial">
          <Link
            href={logoHref}
            className={`font-[var(--font-outfit)] text-lg sm:text-xl md:text-2xl font-black text-utem-dark tracking-tighter flex items-center gap-1 sm:gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 ${ringClass} focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-lg transition-opacity hover:opacity-90`}
          >
            <span className="truncate max-w-[9rem] sm:max-w-none">INNOVA</span>
            <span className="text-utem-green bg-gray-50 px-1.5 sm:px-2 py-0.5 rounded-lg shadow-inner shrink-0">
              UTEM
            </span>
          </Link>

          {navItems.length > 0 && !hideDesktopNav && (
            <div className="hidden md:flex gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href} className={linkClass(item.href, true)}>
                    {Icon && (
                      <span className="shrink-0" aria-hidden>
                        <Icon />
                      </span>
                    )}
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] font-black text-utem-innova uppercase tracking-widest">
              {roleLabel}
            </span>
            {roleMeta && <span className="text-xs font-bold text-gray-400">{roleMeta}</span>}
          </div>
          <Link
            href={logoutHref}
            className="bg-red-50 text-red-500 font-black px-3 py-2.5 sm:px-5 sm:py-2.5 rounded-xl text-[10px] sm:text-xs uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all shadow-sm min-h-[44px] min-w-[44px] sm:min-w-0 inline-flex items-center justify-center"
          >
            Salir
          </Link>
        </div>
      </nav>

      <main
        className={
          mainClassName ??
          `flex-1 min-h-0 ${hideMobileNav || navItems.length === 0 ? "pb-6" : "pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pb-6"}`
        }
      >
        {children}
      </main>

      {!hideMobileNav && navItems.length > 0 && (
        <nav
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-gray-100 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] pb-safe flex justify-around items-stretch px-1"
          aria-label="Navegación inferior"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className={linkClass(item.href, false)}>
                {Icon && (
                  <span className="shrink-0" aria-hidden>
                    <Icon />
                  </span>
                )}
                <span className="truncate w-full text-center leading-tight">{item.short}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
