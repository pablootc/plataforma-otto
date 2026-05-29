import { requireMonitorToken } from "@/lib/backend/monitor-auth";
import { listMonitorAsistencias } from "@/lib/backend/store";

export async function GET(request: Request) {
  const token = requireMonitorToken(request);
  if (!token) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  const data = await listMonitorAsistencias(token.monitorId);
  return Response.json({ data });
}
