import { createHubEvento, listHubEventos } from "@/lib/backend/store";

export async function GET() {
  return Response.json({ data: await listHubEventos() });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    nombre?: string;
    ubicacion?: string;
    descripcion?: string;
    fecha?: string;
    fechaFin?: string;
    metaArmadoTotal?: number;
  };
  if (!body.nombre || !body.ubicacion || !body.descripcion) {
    return Response.json(
      { error: "nombre, ubicacion y descripcion son requeridos" },
      { status: 400 },
    );
  }
  const created = await createHubEvento({
    nombre: body.nombre,
    ubicacion: body.ubicacion,
    descripcion: body.descripcion,
    fecha: body.fecha,
    fechaFin: body.fechaFin,
    metaArmadoTotal: body.metaArmadoTotal,
  });
  return Response.json({ data: created }, { status: 201 });
}
