import { createHubProfesor, listHubProfesores } from "@/lib/backend/store";

export async function GET() {
  const data = await listHubProfesores();
  return Response.json({ data });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    nombre?: string;
    email?: string;
    colegioNombre?: string;
  };
  if (!body.nombre || !body.email || !body.colegioNombre) {
    return Response.json(
      { error: "nombre, email y colegioNombre son requeridos" },
      { status: 400 },
    );
  }
  try {
    const created = await createHubProfesor({
      nombre: body.nombre,
      email: body.email,
      colegioNombre: body.colegioNombre,
    });
    return Response.json({ data: created }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Error al crear profesor";
    return Response.json({ error: message }, { status: 409 });
  }
}
