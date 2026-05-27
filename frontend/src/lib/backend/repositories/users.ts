import { prisma } from "@/lib/db/prisma";
import { mapUser, mapUserRole, mapUserStatus } from "../mappers";
import { pushAudit } from "./audit";
import type { User, UserRole, UserStatus } from "../types";

export async function listUsers(): Promise<User[]> {
  const rows = await prisma.usuario.findMany({
    where: { eliminado: false },
    orderBy: { legacyId: "asc" },
  });
  return rows.map(mapUser);
}

export async function addUser(
  input: Omit<User, "id" | "status"> & { status?: UserStatus },
): Promise<User> {
  const created = await prisma.usuario.create({
    data: {
      nombre: input.name,
      email: input.email,
      rol: mapUserRole(input.role),
      colegioNombre: input.school,
      estado: input.status ? mapUserStatus(input.status) : "PENDIENTE",
    },
  });
  await pushAudit("admin", `Invitacion de usuario ${created.email}`);
  return mapUser(created);
}

export async function updateUser(
  id: number,
  data: Partial<Omit<User, "id">>,
): Promise<User | null> {
  const existing = await prisma.usuario.findFirst({
    where: { legacyId: id, eliminado: false },
  });
  if (!existing) return null;

  const updated = await prisma.usuario.update({
    where: { id: existing.id },
    data: {
      ...(data.name !== undefined && { nombre: data.name }),
      ...(data.email !== undefined && { email: data.email }),
      ...(data.role !== undefined && { rol: mapUserRole(data.role) }),
      ...(data.school !== undefined && { colegioNombre: data.school }),
      ...(data.status !== undefined && { estado: mapUserStatus(data.status) }),
    },
  });
  await pushAudit("admin", `Actualización de usuario ${updated.email}`);
  return mapUser(updated);
}

export async function deleteUser(id: number): Promise<boolean> {
  const existing = await prisma.usuario.findFirst({
    where: { legacyId: id, eliminado: false },
  });
  if (!existing) return false;

  await prisma.usuario.update({
    where: { id: existing.id },
    data: { eliminado: true },
  });
  await pushAudit("admin", `Eliminación de usuario ${existing.email}`);
  return true;
}

export async function countTeachers(): Promise<number> {
  return prisma.usuario.count({
    where: { rol: "PROFESOR", eliminado: false, estado: "ACTIVO" },
  });
}
