import { registerChat } from "@/lib/backend/store";
import {
  getQuestionById,
  listOrientationQuestionMeta,
  ORIENTATION_AREA_LABELS,
} from "@/lib/profesor/orientation-qa";

interface ChatRequestBody {
  profesorId?: string;
  prompt?: string;
  questionId?: string;
}

export async function GET() {
  return Response.json({
    data: {
      areaLabels: ORIENTATION_AREA_LABELS,
      questions: listOrientationQuestionMeta(),
    },
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as ChatRequestBody;
  if (!body.profesorId) {
    return Response.json({ error: "profesorId es requerido" }, { status: 400 });
  }

  if (body.questionId) {
    const q = getQuestionById(body.questionId);
    if (!q) {
      return Response.json({ error: "questionId no válido" }, { status: 404 });
    }
    return Response.json({
      data: registerChat(body.profesorId, `FAQ:${q.id}`, {
        fixedReply: q.answer,
        auditDetail: `Orientación FAQ: ${q.id}`,
      }),
    });
  }

  if (!body.prompt?.trim()) {
    return Response.json(
      { error: "Envía questionId o prompt" },
      { status: 400 },
    );
  }

  return Response.json({
    data: registerChat(body.profesorId, body.prompt.trim(), {
      auditDetail: "Consulta al asistente IA (texto libre)",
    }),
  });
}
