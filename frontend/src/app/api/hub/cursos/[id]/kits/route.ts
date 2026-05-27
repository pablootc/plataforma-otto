import { assignKitToCurso } from "@/lib/backend/store";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json()) as { kitId?: string };
  const created = await assignKitToCurso(id, body.kitId);
  if (!created) {
    return Response.json({ error: "Curso no encontrado" }, { status: 404 });
  }
  return Response.json({ data: created }, { status: 201 });
}
