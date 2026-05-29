import { requireMonitorToken } from "@/lib/backend/monitor-auth";
import { updateMonitorSetup } from "@/lib/backend/store";

export async function PATCH(request: Request) {
  const token = requireMonitorToken(request);
  if (!token) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = (await request.json()) as { mesaNumero?: number; cursoId?: string };
  if (body.mesaNumero == null || !body.cursoId) {
    return Response.json({ error: "mesaNumero y cursoId son requeridos" }, { status: 400 });
  }

  const result = await updateMonitorSetup(token.monitorId, {
    mesaNumero: body.mesaNumero,
    cursoId: body.cursoId,
  });

  if ("error" in result) {
    return Response.json({ error: result.error }, { status: result.status });
  }

  return Response.json({ data: result });
}
