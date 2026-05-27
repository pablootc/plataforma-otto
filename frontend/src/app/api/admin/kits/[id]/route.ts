import { deleteKit, updateKit, type KitStatus } from "@/lib/backend/store";

interface UpdateKitBody {
  type?: string;
  school?: string;
  teacher?: string;
  status?: KitStatus;
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json()) as UpdateKitBody;
  const updated = await updateKit(id, body);
  if (!updated) {
    return Response.json({ error: "Kit no encontrado" }, { status: 404 });
  }
  return Response.json({ data: updated });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const deleted = await deleteKit(id);
  if (!deleted) {
    return Response.json({ error: "Kit no encontrado" }, { status: 404 });
  }
  return Response.json({ data: { deleted: true } });
}
