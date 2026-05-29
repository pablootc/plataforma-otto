import { randomBytes, scryptSync, timingSafeEqual } from "crypto";

const LOGIN_CHARS = "abcdefghijkmnpqrstuvwxyz23456789";
const PASS_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function hashWithScrypt(password: string, salt: string): string {
  return scryptSync(password, salt, 64).toString("hex");
}

export function generateMonitorLogin(): string {
  let suffix = "";
  const bytes = randomBytes(6);
  for (let i = 0; i < 6; i++) {
    suffix += LOGIN_CHARS[bytes[i]! % LOGIN_CHARS.length];
  }
  return `mon-${suffix}`;
}

export function generateMonitorPassword(length = 8): string {
  let pass = "";
  const bytes = randomBytes(length);
  for (let i = 0; i < length; i++) {
    pass += PASS_CHARS[bytes[i]! % PASS_CHARS.length];
  }
  return pass;
}

export async function hashMonitorPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${hashWithScrypt(password, salt)}`;
}

export async function verifyMonitorPassword(
  password: string,
  hash: string | null | undefined,
): Promise<boolean> {
  if (!hash) return false;
  const [salt, expected] = hash.split(":");
  if (!salt || !expected) return false;
  const computed = hashWithScrypt(password, salt);
  try {
    return timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(computed, "hex"));
  } catch {
    return false;
  }
}

export function resolveEventoExpiry(fecha: Date, fechaFin?: Date | null): Date {
  if (fechaFin) return fechaFin;
  const exp = new Date(fecha);
  exp.setDate(exp.getDate() + 1);
  return exp;
}

export function buildMonitorLoginUrl(login: string, origin?: string): string {
  const base = origin ?? process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  return `${base.replace(/\/$/, "")}/monitor/login?login=${encodeURIComponent(login)}`;
}
