import {
  regenerateMonitorCredentials,
  updateHubMonitor,
} from "@/lib/backend/store";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string; monitorId: string }> },
) {
  const { monitorId } = await params;
  const body = (await request.json()) as {
    metaArmadoIndividual?: number;
    nombre?: string;
    email?: string;
    regenerarCredenciales?: boolean;
  };

  const updated = await updateHubMonitor(monitorId, {
    metaArmadoIndividual: body.metaArmadoIndividual,
    nombre: body.nombre,
    email: body.email,
  });
  if (!updated) {
    return Response.json({ error: "Monitor no encontrado" }, { status: 404 });
  }

  if (body.regenerarCredenciales) {
    const origin = request.headers.get("origin") ?? undefined;
    const acceso = await regenerateMonitorCredentials(monitorId, origin);
    if (!acceso) {
      return Response.json({ error: "No se pudieron regenerar credenciales" }, { status: 500 });
    }
    return Response.json({ data: { monitor: updated, acceso } });
  }

  return Response.json({ data: { monitor: updated } });
}
