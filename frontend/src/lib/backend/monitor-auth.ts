import { createHmac, timingSafeEqual } from "crypto";

export type MonitorTokenPayload = {
  monitorId: string;
  eventoId: string;
  exp: number;
};

function getSecret(): string {
  return process.env.MONITOR_SESSION_SECRET ?? "otto-monitor-dev-secret-change-me";
}

function encodeBase64Url(data: string): string {
  return Buffer.from(data, "utf8").toString("base64url");
}

function decodeBase64Url(data: string): string {
  return Buffer.from(data, "base64url").toString("utf8");
}

export function signMonitorToken(payload: MonitorTokenPayload): string {
  const data = encodeBase64Url(JSON.stringify(payload));
  const sig = createHmac("sha256", getSecret()).update(data).digest("base64url");
  return `${data}.${sig}`;
}

export function verifyMonitorToken(token: string): MonitorTokenPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  if (!data || !sig) return null;

  const expected = createHmac("sha256", getSecret()).update(data).digest("base64url");
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  } catch {
    return null;
  }

  try {
    const payload = JSON.parse(decodeBase64Url(data)) as MonitorTokenPayload;
    if (!payload.monitorId || !payload.eventoId || !payload.exp) return null;
    if (Date.now() / 1000 > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getBearerToken(request: Request): string | null {
  const auth = request.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return null;
  return auth.slice(7).trim() || null;
}

export function requireMonitorToken(request: Request): MonitorTokenPayload | null {
  const token = getBearerToken(request);
  if (!token) return null;
  return verifyMonitorToken(token);
}

const loginAttempts = new Map<string, { count: number; resetAt: number }>();

export function checkLoginRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count += 1;
  return true;
}

export function resetLoginRateLimit(ip: string): void {
  loginAttempts.delete(ip);
}
