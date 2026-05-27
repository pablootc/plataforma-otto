import { prisma } from "@/lib/db/prisma";

export async function pushAudit(
  user: string,
  action: string,
  ip = "127.0.0.1",
  entidad?: string,
  entidadId?: string,
): Promise<void> {
  await prisma.auditoria.create({
    data: {
      usuarioUid: user,
      accion: action,
      ip,
      entidad,
      entidadId,
    },
  });
}
