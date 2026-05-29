import { prisma } from "@/lib/db/prisma";

export async function unlockKitBadge(
  kitId: string,
  badgeId: string,
): Promise<{ created: boolean }> {
  const normalized = kitId.trim().toUpperCase();
  const kit = await prisma.kit.findFirst({
    where: { kitId: normalized, eliminado: false },
  });
  if (!kit) {
    return { created: false };
  }

  try {
    await prisma.kitInsignia.create({
      data: { kitUuid: kit.id, badgeId },
    });
    return { created: true };
  } catch {
    return { created: false };
  }
}

export async function listKitBadgeIds(kitId: string): Promise<string[]> {
  const normalized = kitId.trim().toUpperCase();
  const kit = await prisma.kit.findFirst({
    where: { kitId: normalized, eliminado: false },
    select: { id: true },
  });
  if (!kit) return [];

  const rows = await prisma.kitInsignia.findMany({
    where: { kitUuid: kit.id },
    select: { badgeId: true },
    orderBy: { desbloqueadoEn: "asc" },
  });
  return rows.map((r) => r.badgeId);
}

export async function countBadgesByKit(kitId: string): Promise<number> {
  const kit = await prisma.kit.findFirst({
    where: { kitId, eliminado: false },
  });
  if (!kit) return 0;
  return prisma.kitInsignia.count({ where: { kitUuid: kit.id } });
}

export async function topKitsByBadges(limit = 10): Promise<Array<{ kitId: string; badgeCount: number }>> {
  const rows = await prisma.kitInsignia.groupBy({
    by: ["kitUuid"],
    _count: { badgeId: true },
    orderBy: { _count: { badgeId: "desc" } },
    take: limit,
  });

  const kitIds = rows.map((r) => r.kitUuid);
  const kits = await prisma.kit.findMany({
    where: { id: { in: kitIds } },
    select: { id: true, kitId: true },
  });
  const kitMap = new Map(kits.map((k) => [k.id, k.kitId]));

  return rows.map((r) => ({
    kitId: kitMap.get(r.kitUuid) ?? r.kitUuid,
    badgeCount: r._count.badgeId,
  }));
}
