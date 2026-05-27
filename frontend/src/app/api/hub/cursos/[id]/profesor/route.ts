import { assignProfesorToCurso } from "@/lib/backend/store";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json()) as { profesorId?: string | null };
  const profesorId =
    body.profesorId === null || body.profesorId === "" ? null : body.profesorId;

  if (profesorId !== null && profesorId !== undefined && typeof profesorId !== "string") {
    return Response.json({ error: "profesorId inválido" }, { status: 400 });
  }

  const updated = await assignProfesorToCurso(id, profesorId ?? null);
  if (!updated) {
    return Response.json({ error: "Curso o profesor no encontrado" }, { status: 404 });
  }
  return Response.json({ data: updated });
}
