const PROFESOR_EMAIL_KEY = "otto_profesor_email";

export function getSessionProfesorEmail(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return sessionStorage.getItem(PROFESOR_EMAIL_KEY);
  } catch {
    return null;
  }
}

export function setSessionProfesorEmail(email: string): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(PROFESOR_EMAIL_KEY, email.trim().toLowerCase());
  } catch {
    // ignore
  }
}

export function clearSessionProfesorEmail(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(PROFESOR_EMAIL_KEY);
  } catch {
    // ignore
  }
}
