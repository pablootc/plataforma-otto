"use client";

import Link from "next/link";
import { InnovaLoginCard } from "@/components/layout/InnovaLoginCard";

export default function HubForgotPasswordPage() {
  return (
    <InnovaLoginCard
      backHref="/hub/select"
      title="Recuperar acceso"
      description={
        <>
          Si olvidaste tu contraseña del <span className="font-bold text-utem-innova">Hub Innova</span>,
          contacta al administrador del programa para restablecerla.
        </>
      }
      footer={
        <div className="flex flex-col gap-3 text-sm sm:text-base text-utem-dark/60">
          <a
            href="mailto:soporte@innovautem.cl?subject=Recuperar%20acceso%20Hub%20Innova"
            className="text-utem-innova hover:underline font-bold transition-colors"
          >
            soporte@innovautem.cl
          </a>
          <Link href="/hub/login/hub" className="text-utem-innova hover:underline font-bold transition-colors">
            Volver al inicio de sesión
          </Link>
        </div>
      }
    >
      <p className="text-base sm:text-lg text-utem-dark/70 font-medium leading-relaxed max-w-md mx-auto">
        Por seguridad, el restablecimiento de contraseñas lo realiza el equipo del Hub. Indica tu correo
        institucional y el rol (trabajador Hub o municipal).
      </p>
    </InnovaLoginCard>
  );
}
