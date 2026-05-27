import { addResource, listResources } from "@/lib/backend/store";

interface CreateResourceBody {
  title?: string;
  type?: "PDF" | "DOCX" | "MP4";
  level?: string;
  category?: string;
  size?: string;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") ?? undefined;
  return Response.json({ data: await listResources(query) });
}

export async function POST(request: Request) {
  const body = (await request.json()) as CreateResourceBody;
  if (!body.title || !body.type || !body.level || !body.category) {
    return Response.json({ error: "title, type, level y category son requeridos" }, { status: 400 });
  }

  const resource = await addResource({
    title: body.title,
    type: body.type,
    level: body.level,
    category: body.category,
    size: body.size ?? "—",
    date: new Date().toISOString().slice(0, 10),
  });

  return Response.json({ data: resource }, { status: 201 });
}
