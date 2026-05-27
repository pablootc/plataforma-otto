"use client";

import { InnovaDashboardShell } from "@/components/layout/InnovaDashboardShell";

export default function MunicipalDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <InnovaDashboardShell
      roleLabel="Agente Municipal"
      roleMeta="Municipalidad de Renca"
      logoutHref="/hub/login/municipal"
      navItems={[{ name: "Métricas", short: "Inicio", href: "/municipal" }]}
      hideMobileNav
      accentRing="innova"
    >
      {children}
    </InnovaDashboardShell>
  );
}
