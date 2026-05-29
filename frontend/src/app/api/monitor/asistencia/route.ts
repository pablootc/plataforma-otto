import { requireMonitorToken } from "@/lib/backend/monitor-auth";
import { registerMonitorAsistencia } from "@/lib/backend/store";

export async function POST(request: Request) {
  const token = requireMonitorToken(request);
  if (!token) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = (await request.json()) as { kitId?: string };
  if (!body.kitId?.trim()) {
    return Response.json({ error: "kitId es requerido" }, { status: 400 });
  }

  const result = await registerMonitorAsistencia(token.monitorId, body.kitId);

  if ("error" in result) {
    return Response.json({ error: result.error }, { status: result.status });
  }

  return Response.json({ data: result }, { status: 201 });
}
