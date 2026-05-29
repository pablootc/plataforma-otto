"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { InnovaDashboardShell, type ShellNavItem } from "@/components/layout/InnovaDashboardShell";
import { getSessionKitId, hydrateBadgesFromServer } from "@/lib/badges";

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);
const BuildIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a2 2 0 0 1-2.83-2.83l-3.94 3.94Z" />
    <path d="m21 11-8 8" />
    <path d="m21 15-8 8" />
    <path d="m18 11-8 8" />
    <path d="m18 15-8 8" />
    <path d="M17 2H2v20h20V7L17 2Z" />
  </svg>
);
const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const navItems: ShellNavItem[] = [
  { name: "Mi Área", short: "Inicio", href: "/estudiante/dashboard", icon: HomeIcon },
  { name: "Guía de Armado", short: "Armado", href: "/estudiante/dashboard/armado", icon: BuildIcon },
  { name: "Zona de Código", short: "Código", href: "/estudiante/dashboard/codigo", icon: CodeIcon },
];

export default function EstudianteDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [kitLabel, setKitLabel] = useState<string | null>(null);
  const isCodigo = pathname.startsWith("/estudiante/dashboard/codigo");

  useEffect(() => {
    const kitId = getSessionKitId();
    if (!kitId) {
      router.replace("/estudiante");
      return;
    }
    setKitLabel(kitId);
    void hydrateBadgesFromServer(kitId);
  }, [router]);

  if (!kitLabel) {
    return null;
  }

  return (
    <InnovaDashboardShell
      roleLabel="Estudiante"
      roleMeta={`Kit: ${kitLabel}`}
      logoutHref="/estudiante"
      navItems={navItems}
      hideMobileNav={isCodigo}
      hideDesktopNav={isCodigo}
      fillViewport={isCodigo}
      mainClassName={
        isCodigo
          ? "flex-1 flex flex-col min-h-0 overflow-hidden pb-0"
          : undefined
      }
    >
      {children}
    </InnovaDashboardShell>
  );
}
