import { prisma } from "@/lib/db/prisma";
import { mapRecurso, mimeFromResourceType } from "../mappers";
import { pushAudit } from "./audit";
import type { Resource } from "../types";

export async function listResources(query?: string): Promise<Resource[]> {
  const rows = await prisma.recurso.findMany({
    where: { eliminado: false },
    orderBy: { legacyId: "asc" },
  });
  let mapped = rows.map(mapRecurso);
  if (query) {
    const q = query.trim().toLowerCase();
    mapped = mapped.filter(
      (r) => r.title.toLowerCase().includes(q) || r.category.toLowerCase().includes(q),
    );
  }
  return mapped;
}

export async function addResource(input: Omit<Resource, "id" | "downloads">): Promise<Resource> {
  const created = await prisma.recurso.create({
    data: {
      titulo: input.title,
      categoria: input.category,
      nivelEtario: input.level,
      url: `/recursos/${input.title.replace(/\s+/g, "-").toLowerCase()}`,
      tipoMime: mimeFromResourceType(input.type),
      tamano: input.size ?? "—",
      downloads: 0,
    },
  });
  await pushAudit("admin", `Creación de recurso "${created.titulo}"`);
  return mapRecurso(created);
}

export async function updateResource(
  id: number,
  data: Partial<Omit<Resource, "id" | "downloads">>,
): Promise<Resource | null> {
  const existing = await prisma.recurso.findFirst({
    where: { legacyId: id, eliminado: false },
  });
  if (!existing) return null;

  const updated = await prisma.recurso.update({
    where: { id: existing.id },
    data: {
      ...(data.title !== undefined && { titulo: data.title }),
      ...(data.category !== undefined && { categoria: data.category }),
      ...(data.level !== undefined && { nivelEtario: data.level }),
      ...(data.size !== undefined && { tamano: data.size }),
      ...(data.type !== undefined && { tipoMime: mimeFromResourceType(data.type) }),
    },
  });
  await pushAudit("admin", `Actualización de recurso "${updated.titulo}"`);
  return mapRecurso(updated);
}

export async function deleteResource(id: number): Promise<boolean> {
  const existing = await prisma.recurso.findFirst({
    where: { legacyId: id, eliminado: false },
  });
  if (!existing) return false;

  await prisma.recurso.update({
    where: { id: existing.id },
    data: { eliminado: true },
  });
  await pushAudit("admin", `Eliminación de recurso "${existing.titulo}"`);
  return true;
}
