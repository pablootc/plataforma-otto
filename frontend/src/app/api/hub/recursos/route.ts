import { listHubRecursos } from "@/lib/backend/store";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") ?? undefined;
  const data = await listHubRecursos(query);
  return Response.json({ data });
}
