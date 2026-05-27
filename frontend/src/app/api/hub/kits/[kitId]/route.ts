import { unassignHubKit } from "@/lib/backend/store";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ kitId: string }> },
) {
  const { kitId } = await params;
  const ok = await unassignHubKit(kitId);
  if (!ok) {
    return Response.json({ error: "Kit no encontrado" }, { status: 404 });
  }
  return Response.json({ data: { ok: true } });
}
