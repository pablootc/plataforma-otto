import { assignKitToCurso } from "@/lib/backend/store";

const ERROR_MESSAGES: Record<string, string> = {
  KIT_ID_REQUIRED: "Debes ingresar un ID de kit.",
  INVALID_KIT_ID: "El ID debe tener entre 3 y 20 caracteres (letras, números o guiones).",
};

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json()) as { kitId?: string };
  if (!body.kitId?.trim()) {
    return Response.json({ error: ERROR_MESSAGES.KIT_ID_REQUIRED }, { status: 400 });
  }

  try {
    const created = await assignKitToCurso(id, body.kitId);
    if (!created) {
      return Response.json({ error: "Curso no encontrado" }, { status: 404 });
    }
    return Response.json({ data: created }, { status: 201 });
  } catch (err) {
    const code = err instanceof Error ? err.message : "UNKNOWN";
    const message = ERROR_MESSAGES[code] ?? "No se pudo asignar el kit.";
    return Response.json({ error: message }, { status: 400 });
  }
}
