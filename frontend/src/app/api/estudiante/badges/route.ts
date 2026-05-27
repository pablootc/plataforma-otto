import { unlockKitBadge } from "@/lib/backend/store";

export async function POST(request: Request) {
  const body = (await request.json()) as { kitId?: string; badgeId?: string };
  if (!body.kitId || !body.badgeId) {
    return Response.json({ error: "kitId y badgeId son requeridos" }, { status: 400 });
  }
  const result = await unlockKitBadge(body.kitId, body.badgeId);
  return Response.json({ data: result });
}
