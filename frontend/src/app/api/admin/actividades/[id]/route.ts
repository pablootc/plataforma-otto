import { deleteActividad, updateActividad, type ActividadTipo, type NivelEtario } from "@/lib/backend/store";

interface UpdateActividadBody {
  titulo?: string;
  tipo?: ActividadTipo;
  nivel_etario?: NivelEtario;
  duracion_min?: number;
  objetivo_aprendizaje?: string;
  activa?: boolean;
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

  const body = (await request.json()) as UpdateActividadBody;
  const updated = await updateActividad(numId, body);
  if (!updated) {
    return Response.json({ error: "Actividad no encontrada" }, { status: 404 });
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

  const deleted = await deleteActividad(numId);
  if (!deleted) {
    return Response.json({ error: "Actividad no encontrada" }, { status: 404 });
  }
  return Response.json({ data: { deleted: true } });
}
