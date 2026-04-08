import { registerChat } from "@/lib/backend/store";

interface ChatRequestBody {
  profesorId?: string;
  prompt?: string;
}

export async function POST(request: Request) {
  const body = (await request.json()) as ChatRequestBody;
  if (!body.prompt || !body.profesorId) {
    return Response.json({ error: "profesorId y prompt son requeridos" }, { status: 400 });
  }

  return Response.json({ data: registerChat(body.profesorId, body.prompt) });
}
