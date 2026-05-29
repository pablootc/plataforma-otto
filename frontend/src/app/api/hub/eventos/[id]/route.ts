import { deleteHubEvento, updateHubEvento } from "@/lib/backend/store";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json()) as {
    fechaFin?: string;
    metaArmadoTotal?: number;
  };
  const updated = await updateHubEvento(id, body);
  if (!updated) {
    return Response.json({ error: "Evento no encontrado" }, { status: 404 });
  }
  return Response.json({ data: updated });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const ok = await deleteHubEvento(id);
  if (!ok) {
    return Response.json({ error: "Evento no encontrado" }, { status: 404 });
  }
  return Response.json({ data: { ok: true } });
}
