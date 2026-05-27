import { listResources } from "@/lib/backend/store";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") ?? undefined;
  return Response.json({ data: await listResources(query) });
}
