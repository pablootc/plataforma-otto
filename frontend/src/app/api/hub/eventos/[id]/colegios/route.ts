import {
  assignColegioToEvento,
  deleteHubEvento,
  removeColegioFromEvento,
} from "@/lib/backend/store";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const url = new URL(request.url);
  const colegioId = url.searchParams.get("colegioId");

  if (colegioId) {
    const ok = await removeColegioFromEvento(id, colegioId);
    if (!ok) {
      return Response.json({ error: "Asignación no encontrada" }, { status: 404 });
    }
    return Response.json({ data: { ok: true } });
  }

  const ok = await deleteHubEvento(id);
  if (!ok) {
    return Response.json({ error: "Evento no encontrado" }, { status: 404 });
  }
  return Response.json({ data: { ok: true } });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json()) as { colegioId?: string };
  if (!body.colegioId) {
    return Response.json({ error: "colegioId es requerido" }, { status: 400 });
  }
  const ok = await assignColegioToEvento(id, body.colegioId);
  if (!ok) {
    return Response.json({ error: "No se pudo asignar el colegio" }, { status: 409 });
  }
  return Response.json({ data: { ok: true } }, { status: 201 });
}
