"use client";

import Link from "next/link";
import { InnovaLoginCard } from "@/components/layout/InnovaLoginCard";

export default function HubRegisterPage() {
  return (
    <InnovaLoginCard
      backHref="/hub/login/hub"
      title="Solicitar acceso Hub"
      description={
        <>
          Las cuentas de <span className="font-bold text-utem-innova">trabajador Hub</span> las crea el
          administrador del programa piloto OTTO Robot.
        </>
      }
      footer={
        <div className="flex flex-col gap-3 text-sm sm:text-base text-utem-dark/60">
          <a
            href="mailto:soporte@innovautem.cl?subject=Solicitud%20acceso%20Hub%20Innova"
            className="text-utem-innova hover:underline font-bold transition-colors"
          >
            Solicitar acceso por correo
          </a>
          <Link href="/hub/login/hub" className="text-utem-innova hover:underline font-bold transition-colors">
            Ya tengo cuenta — iniciar sesión
          </Link>
        </div>
      }
    >
      <div className="max-w-md mx-auto text-left space-y-4 text-sm sm:text-base text-utem-dark/70 font-medium leading-relaxed">
        <p>Para operar en el Hub necesitas:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Correo autorizado por la UTEM / municipalidad</li>
          <li>Rol de trabajador Hub asignado por un administrador</li>
          <li>Acceso al panel en <span className="font-mono text-utem-innova">/hub/login/hub</span></li>
        </ul>
      </div>
    </InnovaLoginCard>
  );
}
