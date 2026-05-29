import { validateStudentKit } from "@/lib/backend/store";

const KIT_ERRORS: Record<string, { status: number; message: string }> = {
  NOT_FOUND: {
    status: 404,
    message: "Kit no encontrado. Verifica el ID con tu profesor o el trabajador Hub.",
  },
  NOT_ASSIGNED: {
    status: 403,
    message:
      "Este kit existe pero aún no está asignado a un curso. El trabajador Hub debe asignarlo desde el panel de operaciones.",
  },
  UNAVAILABLE: {
    status: 403,
    message: "Este kit no está disponible para acceso estudiantil (inactivo o en mantenimiento).",
  },
};

export async function GET(request: Request) {
  const kitId = new URL(request.url).searchParams.get("kitId");
  if (!kitId?.trim()) {
    return Response.json({ error: "kitId es requerido" }, { status: 400 });
  }

  const result = await validateStudentKit(kitId);
  if (!result.ok) {
    const err = KIT_ERRORS[result.reason];
    return Response.json({ error: err.message, reason: result.reason }, { status: err.status });
  }

  return Response.json({ data: result });
}
