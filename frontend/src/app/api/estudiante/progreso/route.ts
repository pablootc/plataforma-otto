import { upsertStudentProgress } from "@/lib/backend/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      kitId?: string;
      tipoActividad?: string;
      estado?: string;
      puntaje?: number;
    };

    if (!body.kitId || !body.tipoActividad || !body.estado || body.puntaje === undefined) {
      return Response.json(
        { error: "kitId, tipoActividad, estado y puntaje son requeridos" },
        { status: 400 }
      );
    }

    if (body.tipoActividad !== "ARMADO" && body.tipoActividad !== "CODIGO") {
      return Response.json(
        { error: "tipoActividad debe ser ARMADO o CODIGO" },
        { status: 400 }
      );
    }

    if (body.estado !== "PENDIENTE" && body.estado !== "EN_PROGRESO" && body.estado !== "COMPLETADO") {
      return Response.json(
        { error: "estado debe ser PENDIENTE, EN_PROGRESO o COMPLETADO" },
        { status: 400 }
      );
    }

    const result = await upsertStudentProgress(
      body.kitId,
      body.tipoActividad,
      body.estado,
      body.puntaje
    );

    if (!result.ok) {
      return Response.json({ error: "No se pudo actualizar el progreso" }, { status: 404 });
    }

    return Response.json({ data: result });
  } catch {
    return Response.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
