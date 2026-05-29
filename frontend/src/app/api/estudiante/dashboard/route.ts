import { getStudentDashboard, validateStudentKit } from "@/lib/backend/store";

export async function GET(request: Request) {
  const kitId = new URL(request.url).searchParams.get("kitId");
  if (!kitId?.trim()) {
    return Response.json({ error: "kitId es requerido" }, { status: 400 });
  }

  const validation = await validateStudentKit(kitId);
  if (!validation.ok) {
    if (validation.reason === "NOT_FOUND") {
      return Response.json({ error: "Kit no encontrado" }, { status: 404 });
    }
    return Response.json({ error: "Kit no disponible" }, { status: 403 });
  }

  return Response.json({ data: await getStudentDashboard(validation.kitId) });
}
