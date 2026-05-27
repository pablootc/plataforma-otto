import { prisma } from "@/lib/db/prisma";
import { mapActividad, mapActividadTipo, mapNivelEtario } from "../mappers";
import { pushAudit } from "./audit";
import type { Actividad, ActividadTipo, NivelEtario } from "../types";

export async function listActividades(): Promise<Actividad[]> {
  const rows = await prisma.actividad.findMany({
    where: { eliminado: false },
    orderBy: { legacyId: "asc" },
  });
  return rows.map(mapActividad);
}

export async function addActividad(input: Omit<Actividad, "id">): Promise<Actividad> {
  const created = await prisma.actividad.create({
    data: {
      titulo: input.titulo,
      tipo: mapActividadTipo(input.tipo),
      nivelEtario: mapNivelEtario(input.nivel_etario),
      duracionMin: input.duracion_min,
      objetivo: input.objetivo_aprendizaje,
      activa: input.activa,
    },
  });
  await pushAudit("admin", `Creación de actividad "${created.titulo}"`);
  return mapActividad(created);
}

export async function updateActividad(
  id: number,
  data: Partial<Omit<Actividad, "id">>,
): Promise<Actividad | null> {
  const existing = await prisma.actividad.findFirst({
    where: { legacyId: id, eliminado: false },
  });
  if (!existing) return null;

  const updated = await prisma.actividad.update({
    where: { id: existing.id },
    data: {
      ...(data.titulo !== undefined && { titulo: data.titulo }),
      ...(data.tipo !== undefined && { tipo: mapActividadTipo(data.tipo) }),
      ...(data.nivel_etario !== undefined && { nivelEtario: mapNivelEtario(data.nivel_etario) }),
      ...(data.duracion_min !== undefined && { duracionMin: data.duracion_min }),
      ...(data.objetivo_aprendizaje !== undefined && { objetivo: data.objetivo_aprendizaje }),
      ...(data.activa !== undefined && { activa: data.activa }),
    },
  });
  await pushAudit("admin", `Actualización de actividad "${updated.titulo}"`);
  return mapActividad(updated);
}

export async function deleteActividad(id: number): Promise<boolean> {
  const existing = await prisma.actividad.findFirst({
    where: { legacyId: id, eliminado: false },
  });
  if (!existing) return false;

  await prisma.actividad.update({
    where: { id: existing.id },
    data: { eliminado: true },
  });
  await pushAudit("admin", `Eliminación de actividad "${existing.titulo}"`);
  return true;
}

export type { ActividadTipo, NivelEtario };
