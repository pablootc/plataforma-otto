import {
  createHubMonitor,
  deleteHubMonitor,
  listHubMonitores,
} from "@/lib/backend/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  return Response.json({ data: await listHubMonitores(id) });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json()) as {
    nombre?: string;
    email?: string;
    metaArmadoIndividual?: number;
  };
  if (!body.nombre) {
    return Response.json({ error: "nombre es requerido" }, { status: 400 });
  }
  try {
    const origin = request.headers.get("origin") ?? undefined;
    const created = await createHubMonitor({
      eventoId: id,
      nombre: body.nombre,
      email: body.email,
      metaArmadoIndividual: body.metaArmadoIndividual,
      origin,
    });
    return Response.json({ data: created }, { status: 201 });
  } catch {
    return Response.json({ error: "Evento no encontrado" }, { status: 404 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: _eventoId } = await params;
  const url = new URL(request.url);
  const monitorId = url.searchParams.get("monitorId");
  if (!monitorId) {
    return Response.json({ error: "monitorId es requerido" }, { status: 400 });
  }
  const ok = await deleteHubMonitor(monitorId);
  if (!ok) {
    return Response.json({ error: "Monitor no encontrado" }, { status: 404 });
  }
  return Response.json({ data: { ok: true } });
}
