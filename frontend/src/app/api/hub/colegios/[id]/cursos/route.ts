import { createHubCurso, listHubColegios } from "@/lib/backend/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const colegios = await listHubColegios();
  const colegio = colegios.find((c) => c.id === id);
  if (!colegio) {
    return Response.json({ error: "Colegio no encontrado" }, { status: 404 });
  }
  return Response.json({ data: colegio.cursos });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json()) as { grado?: string; letra?: string };
  if (!body.grado) {
    return Response.json({ error: "grado es requerido" }, { status: 400 });
  }
  const created = await createHubCurso(id, body.grado, body.letra);
  return Response.json({ data: created }, { status: 201 });
}
