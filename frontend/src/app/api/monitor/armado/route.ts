import { requireMonitorToken } from "@/lib/backend/monitor-auth";
import { updateMonitorArmado } from "@/lib/backend/store";

export async function PATCH(request: Request) {
  const token = requireMonitorToken(request);
  if (!token) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = (await request.json()) as { kitsArmados?: number };
  if (body.kitsArmados == null || !Number.isFinite(body.kitsArmados)) {
    return Response.json({ error: "kitsArmados es requerido" }, { status: 400 });
  }

  const result = await updateMonitorArmado(token.monitorId, Math.floor(body.kitsArmados));

  if ("error" in result) {
    return Response.json({ error: result.error }, { status: result.status });
  }

  return Response.json({ data: result });
}
