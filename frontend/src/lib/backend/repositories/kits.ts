import { prisma } from "@/lib/db/prisma";
import { mapKit, mapKitStatus } from "../mappers";
import { pushAudit } from "./audit";
import type { Kit, KitStatus } from "../types";

export async function listKits(): Promise<Kit[]> {
  const rows = await prisma.kit.findMany({
    where: { eliminado: false },
    orderBy: { kitId: "asc" },
  });
  return rows.map(mapKit);
}

export async function getKitStats(): Promise<{ total: number; assigned: number; available: number }> {
  const rows = await prisma.kit.findMany({ where: { eliminado: false } });
  const total = rows.length;
  const assigned = rows.filter((k) => k.estado === "ASIGNADO" || k.estado === "PRESTADO").length;
  return { total, assigned, available: total - assigned };
}

async function nextKitSeq(): Promise<number> {
  const count = await prisma.kit.count();
  return 1405 + count;
}

export async function addKit(input: Omit<Kit, "id">): Promise<Kit> {
  const seq = await nextKitSeq();
  const kitId = `RC-${seq}`;
  const created = await prisma.kit.create({
    data: {
      kitId,
      tipo: input.type,
      colegioNombre: input.school,
      profesorEmail: input.teacher,
      estado: mapKitStatus(input.status),
    },
  });
  await pushAudit("admin", `Creación de kit ${created.kitId}`);
  return mapKit(created);
}

export async function generateKitBatch(
  prefix: string,
  count: number,
  school: string,
  teacher: string,
  type = "OTTO DIY",
): Promise<Kit[]> {
  const created: Kit[] = [];
  let seq = await nextKitSeq();
  for (let i = 0; i < count; i++) {
    const kitId = `${prefix}-${seq++}`;
    const row = await prisma.kit.create({
      data: {
        kitId,
        tipo: type,
        colegioNombre: school,
        profesorEmail: teacher,
        estado: "DISPONIBLE",
      },
    });
    created.push(mapKit(row));
  }
  await pushAudit("admin", `Generación de lote de ${count} kits (prefijo ${prefix})`);
  return created;
}

export async function updateKit(id: string, data: Partial<Omit<Kit, "id">>): Promise<Kit | null> {
  const existing = await prisma.kit.findFirst({
    where: { kitId: id, eliminado: false },
  });
  if (!existing) return null;

  const updated = await prisma.kit.update({
    where: { id: existing.id },
    data: {
      ...(data.type !== undefined && { tipo: data.type }),
      ...(data.school !== undefined && { colegioNombre: data.school }),
      ...(data.teacher !== undefined && { profesorEmail: data.teacher }),
      ...(data.status !== undefined && { estado: mapKitStatus(data.status) }),
    },
  });
  await pushAudit("admin", `Actualización de kit ${id}`);
  return mapKit(updated);
}

export async function deleteKit(id: string): Promise<boolean> {
  const existing = await prisma.kit.findFirst({
    where: { kitId: id, eliminado: false },
  });
  if (!existing) return false;

  await prisma.kit.update({
    where: { id: existing.id },
    data: { eliminado: true },
  });
  await pushAudit("admin", `Eliminación de kit ${id}`);
  return true;
}

export async function countActiveKits(): Promise<number> {
  return prisma.kit.count({
    where: {
      eliminado: false,
      estado: { in: ["ASIGNADO", "PRESTADO"] },
    },
  });
}
