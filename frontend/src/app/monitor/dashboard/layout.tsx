"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getSessionMonitorToken } from "@/lib/monitor-session";

export default function MonitorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = getSessionMonitorToken();
    if (!token) {
      router.replace("/monitor/login");
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="min-h-screen bg-utem-gray flex items-center justify-center">
        <p className="font-bold text-utem-dark/60">Cargando...</p>
      </div>
    );
  }

  return <>{children}</>;
}
