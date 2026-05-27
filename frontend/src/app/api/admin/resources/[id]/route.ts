import { deleteResource, updateResource } from "@/lib/backend/store";

interface UpdateResourceBody {
  title?: string;
  type?: "PDF" | "DOCX" | "MP4";
  level?: string;
  category?: string;
  size?: string;
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numId = Number(id);
  if (isNaN(numId)) {
    return Response.json({ error: "ID inválido" }, { status: 400 });
  }

  const body = (await request.json()) as UpdateResourceBody;
  const updated = await updateResource(numId, body);
  if (!updated) {
    return Response.json({ error: "Recurso no encontrado" }, { status: 404 });
  }
  return Response.json({ data: updated });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numId = Number(id);
  if (isNaN(numId)) {
    return Response.json({ error: "ID inválido" }, { status: 400 });
  }

  const deleted = await deleteResource(numId);
  if (!deleted) {
    return Response.json({ error: "Recurso no encontrado" }, { status: 404 });
  }
  return Response.json({ data: { deleted: true } });
}
