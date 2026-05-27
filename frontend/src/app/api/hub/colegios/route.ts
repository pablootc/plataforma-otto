import {
  createHubColegio,
  listHubColegios,
} from "@/lib/backend/store";

export async function GET() {
  return Response.json({ data: await listHubColegios() });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    nombre?: string;
    direccion?: string;
    comuna?: string;
  };
  if (!body.nombre || !body.direccion) {
    return Response.json({ error: "nombre y direccion son requeridos" }, { status: 400 });
  }
  const created = await createHubColegio({
    nombre: body.nombre,
    direccion: body.direccion,
    comuna: body.comuna,
  });
  return Response.json({ data: created }, { status: 201 });
}
