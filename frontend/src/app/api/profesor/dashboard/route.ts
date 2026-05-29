import { getTeacherDashboard } from "@/lib/backend/store";

export async function GET(request: Request) {
  const email = new URL(request.url).searchParams.get("email");
  if (!email?.trim()) {
    return Response.json({ error: "email es requerido" }, { status: 400 });
  }

  return Response.json({ data: await getTeacherDashboard(email) });
}
