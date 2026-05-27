import { deleteHubColegio } from "@/lib/backend/store";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const ok = await deleteHubColegio(id);
  if (!ok) {
    return Response.json({ error: "Colegio no encontrado" }, { status: 404 });
  }
  return Response.json({ data: { ok: true } });
}
