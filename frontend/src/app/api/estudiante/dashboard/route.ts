import { getStudentDashboard, validateStudentKit } from "@/lib/backend/store";

export async function GET(request: Request) {
  const kitId = new URL(request.url).searchParams.get("kitId");
  if (!kitId?.trim()) {
    return Response.json({ error: "kitId es requerido" }, { status: 400 });
  }

  const validation = await validateStudentKit(kitId);
  if (!validation.ok) {
    const messages: Record<string, { status: number; message: string }> = {
      NOT_FOUND: { status: 404, message: "Kit no encontrado" },
      NOT_ASSIGNED: { status: 403, message: "Kit no asignado a un curso" },
      UNAVAILABLE: { status: 403, message: "Kit no disponible" },
    };
    const err = messages[validation.reason];
    return Response.json({ error: err.message }, { status: err.status });
  }

  return Response.json({ data: await getStudentDashboard(validation.kitId) });
}
