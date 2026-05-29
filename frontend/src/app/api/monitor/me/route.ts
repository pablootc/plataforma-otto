import { requireMonitorToken } from "@/lib/backend/monitor-auth";
import { getMonitorProfile } from "@/lib/backend/store";

export async function GET(request: Request) {
  const token = requireMonitorToken(request);
  if (!token) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  const profile = await getMonitorProfile(token.monitorId);
  if (!profile) {
    return Response.json({ error: "Monitor no encontrado" }, { status: 404 });
  }

  return Response.json({ data: profile });
}
