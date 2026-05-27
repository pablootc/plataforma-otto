"use client";

import { InnovaDashboardShell } from "@/components/layout/InnovaDashboardShell";

export default function HubDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <InnovaDashboardShell
      roleLabel="Hub Operativo"
      roleMeta="Gestión de red piloto"
      logoutHref="/hub/login/hub"
      navItems={[
        { name: "Operaciones", short: "Hub", href: "/admin/dashboard" },
      ]}
      hideMobileNav
      accentRing="innova"
    >
      {children}
    </InnovaDashboardShell>
  );
}
