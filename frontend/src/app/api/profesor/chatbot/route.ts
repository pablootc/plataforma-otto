import { registerChat } from "@/lib/backend/store";
import {
  getQuestionById,
  listOrientationQuestionMeta,
  ORIENTATION_AREA_LABELS,
} from "@/lib/profesor/orientation-qa";
import {
  findOttoSupportArticle,
  formatSupportReply,
  getOttoSupportArticleById,
  getOttoSupportQuestionById,
  listOttoSupportQuestionMeta,
  OTTO_SUPPORT_AREA_LABELS,
} from "@/lib/profesor/otto-support";

interface ChatRequestBody {
  profesorId?: string;
  prompt?: string;
  questionId?: string;
}

export async function GET() {
  return Response.json({
    data: {
      areaLabels: { ...ORIENTATION_AREA_LABELS, ...OTTO_SUPPORT_AREA_LABELS },
      questions: [...listOrientationQuestionMeta(), ...listOttoSupportQuestionMeta()],
    },
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as ChatRequestBody;
  if (!body.profesorId) {
    return Response.json({ error: "profesorId es requerido" }, { status: 400 });
  }

  if (body.questionId) {
    const orientationQuestion = getQuestionById(body.questionId);
    if (orientationQuestion) {
      return Response.json({
        data: await registerChat(body.profesorId, `FAQ:${orientationQuestion.id}`, {
          fixedReply: orientationQuestion.answer,
          auditDetail: `Orientación FAQ: ${orientationQuestion.id}`,
        }),
      });
    }

    const supportQuestion = getOttoSupportQuestionById(body.questionId);
    if (supportQuestion) {
      const article = getOttoSupportArticleById(supportQuestion.articleId);
      if (!article) {
        return Response.json({ error: "questionId no válido" }, { status: 404 });
      }
      return Response.json({
        data: await registerChat(body.profesorId, `FAQ:${supportQuestion.id}`, {
          fixedReply: formatSupportReply(article),
          auditDetail: `Soporte OTTO FAQ: ${supportQuestion.id}`,
        }),
      });
    }

    return Response.json({ error: "questionId no válido" }, { status: 404 });
  }

  if (!body.prompt?.trim()) {
    return Response.json(
      { error: "Envía questionId o prompt" },
      { status: 400 },
    );
  }

  const supportArticle = findOttoSupportArticle(body.prompt);
  if (supportArticle) {
    return Response.json({
      data: await registerChat(body.profesorId, body.prompt.trim(), {
        fixedReply: formatSupportReply(supportArticle),
        auditDetail: `Soporte OTTO: ${supportArticle.id}`,
      }),
    });
  }

  return Response.json({
    data: await registerChat(body.profesorId, body.prompt.trim(), {
      auditDetail: "Consulta al asistente IA (texto libre)",
    }),
  });
}
