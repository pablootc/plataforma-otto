import { addActividad, listActividades, type ActividadTipo, type NivelEtario } from "@/lib/backend/store";

interface CreateActividadBody {
  titulo?: string;
  tipo?: ActividadTipo;
  nivel_etario?: NivelEtario;
  duracion_min?: number;
  objetivo_aprendizaje?: string;
  activa?: boolean;
}

export async function GET() {
  return Response.json({ data: await listActividades() });
}

export async function POST(request: Request) {
  const body = (await request.json()) as CreateActividadBody;
  if (!body.titulo || !body.tipo || !body.nivel_etario || !body.duracion_min || !body.objetivo_aprendizaje) {
    return Response.json(
      { error: "titulo, tipo, nivel_etario, duracion_min y objetivo_aprendizaje son requeridos" },
      { status: 400 },
    );
  }

  const actividad = await addActividad({
    titulo: body.titulo,
    tipo: body.tipo,
    nivel_etario: body.nivel_etario,
    duracion_min: body.duracion_min,
    objetivo_aprendizaje: body.objetivo_aprendizaje,
    activa: body.activa ?? true,
  });

  return Response.json({ data: actividad }, { status: 201 });
}
