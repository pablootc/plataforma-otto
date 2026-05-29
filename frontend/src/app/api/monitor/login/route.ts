import {
  checkLoginRateLimit,
  resetLoginRateLimit,
} from "@/lib/backend/monitor-auth";
import { monitorLogin } from "@/lib/backend/store";

function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!checkLoginRateLimit(ip)) {
    return Response.json(
      { error: "Demasiados intentos. Espera un minuto." },
      { status: 429 },
    );
  }

  const body = (await request.json()) as { login?: string; password?: string };
  if (!body.login?.trim() || !body.password) {
    return Response.json({ error: "Usuario y contraseña son requeridos" }, { status: 400 });
  }

  const origin = request.headers.get("origin") ?? undefined;
  const result = await monitorLogin(body.login, body.password, origin);

  if ("error" in result) {
    return Response.json({ error: result.error }, { status: result.status });
  }

  resetLoginRateLimit(ip);
  return Response.json({ data: result });
}
