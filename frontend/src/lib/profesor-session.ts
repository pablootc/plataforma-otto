const PROFESOR_EMAIL_KEY = "otto_profesor_email";
const PROFESOR_NOMBRE_KEY = "otto_profesor_nombre";
const PROFESOR_COLEGIO_KEY = "otto_profesor_colegio";

export type ProfesorSessionProfile = {
  email: string;
  nombre: string;
  colegioNombre: string;
};

export function getSessionProfesorEmail(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return sessionStorage.getItem(PROFESOR_EMAIL_KEY);
  } catch {
    return null;
  }
}

export function getSessionProfesorProfile(): ProfesorSessionProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const email = sessionStorage.getItem(PROFESOR_EMAIL_KEY);
    if (!email) return null;
    return {
      email,
      nombre: sessionStorage.getItem(PROFESOR_NOMBRE_KEY) ?? email,
      colegioNombre: sessionStorage.getItem(PROFESOR_COLEGIO_KEY) ?? "—",
    };
  } catch {
    return null;
  }
}

export function setSessionProfesor(profile: ProfesorSessionProfile): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(PROFESOR_EMAIL_KEY, profile.email.trim().toLowerCase());
    sessionStorage.setItem(PROFESOR_NOMBRE_KEY, profile.nombre);
    sessionStorage.setItem(PROFESOR_COLEGIO_KEY, profile.colegioNombre);
  } catch {
    // ignore
  }
}

/** @deprecated Use setSessionProfesor */
export function setSessionProfesorEmail(email: string): void {
  setSessionProfesor({ email, nombre: email, colegioNombre: "—" });
}

export function clearSessionProfesorEmail(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(PROFESOR_EMAIL_KEY);
    sessionStorage.removeItem(PROFESOR_NOMBRE_KEY);
    sessionStorage.removeItem(PROFESOR_COLEGIO_KEY);
  } catch {
    // ignore
  }
}
