const MONITOR_TOKEN_KEY = "otto_monitor_token";

export function getSessionMonitorToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return sessionStorage.getItem(MONITOR_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setSessionMonitorToken(token: string): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(MONITOR_TOKEN_KEY, token);
  } catch {
    // ignore
  }
}

export function clearSessionMonitorToken(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(MONITOR_TOKEN_KEY);
  } catch {
    // ignore
  }
}

export async function monitorApi<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const token = getSessionMonitorToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init?.headers as Record<string, string> | undefined),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(path, { ...init, headers });
  const json = (await res.json()) as { data?: T; error?: string };
  if (!res.ok) {
    throw new Error(json.error ?? `Error ${res.status}`);
  }
  return json.data as T;
}
