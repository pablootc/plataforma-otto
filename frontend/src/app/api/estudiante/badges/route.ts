import { listKitBadgeIds, unlockKitBadge } from "@/lib/backend/store";

export async function GET(request: Request) {
  const kitId = new URL(request.url).searchParams.get("kitId");
  if (!kitId?.trim()) {
    return Response.json({ error: "kitId es requerido" }, { status: 400 });
  }

  const badgeIds = await listKitBadgeIds(kitId);
  return Response.json({ data: { badgeIds } });
}

export async function POST(request: Request) {
  const body = (await request.json()) as { kitId?: string; badgeId?: string };
  if (!body.kitId || !body.badgeId) {
    return Response.json({ error: "kitId y badgeId son requeridos" }, { status: 400 });
  }
  const result = await unlockKitBadge(body.kitId, body.badgeId);
  if (!result.created) {
    const exists = (await listKitBadgeIds(body.kitId)).includes(body.badgeId);
    if (exists) {
      return Response.json({ data: { created: false, synced: true } });
    }
    return Response.json({ error: "No se pudo guardar la insignia para este kit" }, { status: 404 });
  }
  return Response.json({ data: { created: true, synced: true } });
}
