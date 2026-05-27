import { listEntregasByEvento, registerEntregaKit } from "@/lib/backend/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  return Response.json({ data: await listEntregasByEvento(id) });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const body = (await request.json()) as {
    kitId?: string;
    monitorId?: string;
    cursoId?: string;
  };
  if (!body.kitId || !body.monitorId) {
    return Response.json(
      { error: "kitId y monitorId son requeridos" },
      { status: 400 },
    );
  }
  const created = await registerEntregaKit({
    eventoId: id,
    kitId: body.kitId,
    monitorId: body.monitorId,
    cursoId: body.cursoId,
  });
  if (!created) {
    return Response.json({ error: "Kit no encontrado" }, { status: 404 });
  }
  return Response.json({ data: created }, { status: 201 });
}
