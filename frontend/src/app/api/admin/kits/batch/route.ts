import { generateKitBatch } from "@/lib/backend/store";

interface BatchKitBody {
  prefix?: string;
  count?: number;
  school?: string;
  teacher?: string;
  type?: string;
}

export async function POST(request: Request) {
  const body = (await request.json()) as BatchKitBody;

  if (!body.prefix || !body.school || !body.teacher) {
    return Response.json({ error: "prefix, school y teacher son requeridos" }, { status: 400 });
  }

  const count = Number(body.count);
  if (!count || count <= 0 || count > 200) {
    return Response.json({ error: "count debe ser un número entre 1 y 200" }, { status: 400 });
  }

  const kits = await generateKitBatch(body.prefix, count, body.school, body.teacher, body.type);

  return Response.json({ data: { kits, count: kits.length } }, { status: 201 });
}
