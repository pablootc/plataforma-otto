"use client";

import Link from "next/link";
import { InnovaLoginCard } from "@/components/layout/InnovaLoginCard";

export default function ProfesorForgotPasswordPage() {
  return (
    <InnovaLoginCard
      backHref="/profesor"
      title="Recuperar acceso docente"
      description={
        <>
          Si olvidaste tu contraseña del portal de{" "}
          <span className="font-bold text-utem-innova">profesores</span>, contacta al administrador
          del Hub o a soporte.
        </>
      }
      footer={
        <div className="flex flex-col gap-3 text-sm sm:text-base text-utem-dark/60">
          <a
            href="mailto:soporte@innovautem.cl?subject=Recuperar%20acceso%20profesor%20OTTO"
            className="text-utem-innova hover:underline font-bold transition-colors"
          >
            soporte@innovautem.cl
          </a>
          <Link href="/profesor" className="text-utem-innova hover:underline font-bold transition-colors">
            Volver al inicio de sesión
          </Link>
        </div>
      }
    >
      <p className="text-base sm:text-lg text-utem-dark/70 font-medium leading-relaxed max-w-md mx-auto">
        Las cuentas docentes las crea el trabajador Hub. Indica tu correo institucional para
        restablecer la contraseña piloto del programa.
      </p>
    </InnovaLoginCard>
  );
}
