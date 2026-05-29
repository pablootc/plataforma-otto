import { getProfesorProfile } from "@/lib/backend/store";

export async function GET(request: Request) {
  const email = new URL(request.url).searchParams.get("email");
  if (!email?.trim()) {
    return Response.json({ error: "email es requerido" }, { status: 400 });
  }

  const profile = await getProfesorProfile(email);
  if (!profile) {
    return Response.json({ error: "Profesor no encontrado" }, { status: 404 });
  }

  return Response.json({ data: profile });
}
