import { prisma } from "@/lib/db/prisma";
import { mapColegio } from "../mappers";
import type { Colegio } from "../types";

export async function listColegios(): Promise<Colegio[]> {
  const rows = await prisma.colegio.findMany({
    where: { activo: true },
    orderBy: { legacyId: "asc" },
  });
  return rows.map(mapColegio);
}

export async function countColegios(): Promise<number> {
  return prisma.colegio.count({ where: { activo: true } });
}
