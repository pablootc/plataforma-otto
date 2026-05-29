import { prisma } from "@/lib/db/prisma";
import { signMonitorToken } from "../monitor-auth";
import {
  buildMonitorLoginUrl,
  generateMonitorLogin,
  generateMonitorPassword,
  hashMonitorPassword,
  resolveEventoExpiry,
  verifyMonitorPassword,
} from "../monitor-credentials";
import { formatCursoNombre } from "../hub-types";
import type {
  MonitorAsistenciaDto,
  MonitorLoginResult,
  MonitorProfileDto,
} from "../monitor-types";
import { registerEntregaKit } from "./hub";

async function mapMonitorProfile(monitorId: string): Promise<MonitorProfileDto | null> {
  const monitor = await prisma.monitor.findUnique({
    where: { id: monitorId },
    include: {
      evento: {
        include: {
          monitores: { select: { kitsArmados: true } },
          colegios: {
            include: {
              colegio: {
                include: {
                  cursos: {
                    orderBy: { nombre: "asc" },
                    include: { colegio: true },
                  },
                },
              },
            },
          },
        },
      },
      curso: { include: { colegio: true } },
    },
  });
  if (!monitor) return null;

  const cursosDisponibles = monitor.evento.colegios.flatMap((ec) =>
    ec.colegio.cursos.map((c) => ({
      id: c.id,
      nombre: formatCursoNombre(c.grado ?? c.nombre, c.letra),
      colegioNombre: c.colegio.nombre,
    })),
  );

  const kitsArmadosEvento = monitor.evento.monitores.reduce((sum, m) => sum + m.kitsArmados, 0);

  return {
    id: monitor.id,
    nombre: monitor.nombre,
    eventoId: monitor.eventoId,
    eventoNombre: monitor.evento.nombre,
    eventoUbicacion: monitor.evento.ubicacion,
    mesaNumero: monitor.mesaNumero ?? undefined,
    cursoId: monitor.cursoId ?? undefined,
    cursoNombre: monitor.curso
      ? `${formatCursoNombre(monitor.curso.grado ?? monitor.curso.nombre, monitor.curso.letra)} — ${monitor.curso.colegio.nombre}`
      : undefined,
    metaArmadoIndividual: monitor.metaArmadoIndividual,
    kitsArmados: monitor.kitsArmados,
    metaArmadoTotal: monitor.evento.metaArmadoTotal,
    kitsArmadosEvento,
    setupCompleto: monitor.mesaNumero != null && monitor.cursoId != null,
    accesoExpiraEn: monitor.accesoExpiraEn.toISOString(),
    cursosDisponibles,
  };
}

export async function expireMonitorsForPastEvents(): Promise<void> {
  const now = new Date();
  await prisma.monitor.updateMany({
    where: {
      accesoPasswordHash: { not: null },
      evento: {
        OR: [{ fechaFin: { lt: now } }, { fechaFin: null, fecha: { lt: new Date(now.getTime() - 86_400_000) } }],
      },
    },
    data: { accesoPasswordHash: null },
  });
}

export async function monitorLogin(
  login: string,
  password: string,
  origin?: string,
): Promise<MonitorLoginResult | { error: string; status: number }> {
  await expireMonitorsForPastEvents();

  const monitor = await prisma.monitor.findUnique({
    where: { accesoLogin: login.trim().toLowerCase() },
    include: { evento: true },
  });

  if (!monitor || !monitor.accesoPasswordHash) {
    return { error: "Usuario o contraseña incorrectos", status: 401 };
  }

  const now = new Date();
  const eventExpiry = resolveEventoExpiry(monitor.evento.fecha, monitor.evento.fechaFin);
  if (now > eventExpiry || now > monitor.accesoExpiraEn) {
    await prisma.monitor.update({
      where: { id: monitor.id },
      data: { accesoPasswordHash: null },
    });
    return { error: "El acceso de este evento ya expiró", status: 403 };
  }

  const valid = await verifyMonitorPassword(password, monitor.accesoPasswordHash);
  if (!valid) {
    return { error: "Usuario o contraseña incorrectos", status: 401 };
  }

  const expMs = Math.min(eventExpiry.getTime(), monitor.accesoExpiraEn.getTime());
  const exp = Math.floor(expMs / 1000);
  const token = signMonitorToken({
    monitorId: monitor.id,
    eventoId: monitor.eventoId,
    exp,
  });

  const profile = await mapMonitorProfile(monitor.id);
  if (!profile) {
    return { error: "Monitor no encontrado", status: 404 };
  }

  return {
    token,
    expiraEn: new Date(expMs).toISOString(),
    monitor: profile,
  };
}

export async function getMonitorProfile(
  monitorId: string,
): Promise<MonitorProfileDto | null> {
  await expireMonitorsForPastEvents();
  return mapMonitorProfile(monitorId);
}

export async function updateMonitorSetup(
  monitorId: string,
  input: { mesaNumero: number; cursoId: string },
): Promise<MonitorProfileDto | { error: string; status: number }> {
  const monitor = await prisma.monitor.findUnique({
    where: { id: monitorId },
    include: { evento: { include: { colegios: true } } },
  });
  if (!monitor) return { error: "Monitor no encontrado", status: 404 };

  if (input.mesaNumero < 1 || input.mesaNumero > 999) {
    return { error: "Número de mesa inválido (1–999)", status: 400 };
  }

  const colegioIds = monitor.evento.colegios.map((c) => c.colegioId);
  const curso = await prisma.curso.findFirst({
    where: { id: input.cursoId, colegioId: { in: colegioIds } },
  });
  if (!curso) {
    return { error: "Curso no pertenece a los colegios del evento", status: 400 };
  }

  await prisma.monitor.update({
    where: { id: monitorId },
    data: {
      mesaNumero: input.mesaNumero,
      cursoId: input.cursoId,
    },
  });

  const profile = await mapMonitorProfile(monitorId);
  if (!profile) return { error: "Monitor no encontrado", status: 404 };
  return profile;
}

export async function registerMonitorAsistencia(
  monitorId: string,
  kitIdRaw: string,
): Promise<
  | { asistencia: MonitorAsistenciaDto; entregaId: string }
  | { error: string; status: number }
> {
  const monitor = await prisma.monitor.findUnique({
    where: { id: monitorId },
    include: { curso: true, evento: true },
  });
  if (!monitor) return { error: "Monitor no encontrado", status: 404 };
  if (monitor.mesaNumero == null || !monitor.cursoId || !monitor.curso) {
    return { error: "Configura mesa y curso antes de escanear", status: 400 };
  }

  const kitId = kitIdRaw.trim().toUpperCase();
  if (!kitId) return { error: "ID de kit inválido", status: 400 };

  const kit = await prisma.kit.findFirst({
    where: { kitId, eliminado: false },
  });
  if (!kit) {
    return { error: "Kit no encontrado. Avísale al Hub.", status: 404 };
  }

  const existing = await prisma.asistenciaEvento.findUnique({
    where: {
      eventoId_kitUuid: { eventoId: monitor.eventoId, kitUuid: kit.id },
    },
  });
  if (existing) {
    return { error: "Este kit ya fue registrado en el evento", status: 409 };
  }

  const asistencia = await prisma.asistenciaEvento.create({
    data: {
      eventoId: monitor.eventoId,
      kitUuid: kit.id,
      monitorId: monitor.id,
      cursoId: monitor.cursoId,
      mesaNumero: monitor.mesaNumero,
    },
    include: { kit: true, curso: true },
  });

  if (!kit.cursoId) {
    await prisma.kit.update({
      where: { id: kit.id },
      data: {
        cursoId: monitor.cursoId,
        estado: "ASIGNADO",
      },
    });
  }

  const existingEntrega = await prisma.entregaKit.findFirst({
    where: { eventoId: monitor.eventoId, kitUuid: kit.id },
  });
  if (!existingEntrega) {
    await registerEntregaKit({
      eventoId: monitor.eventoId,
      kitId: kit.kitId,
      monitorId: monitor.id,
      cursoId: monitor.cursoId,
    });
  }

  return {
    asistencia: {
      id: asistencia.id,
      kitId: asistencia.kit.kitId,
      mesaNumero: asistencia.mesaNumero,
      cursoNombre: formatCursoNombre(
        asistencia.curso.grado ?? asistencia.curso.nombre,
        asistencia.curso.letra,
      ),
      presenteEn: asistencia.presenteEn.toISOString(),
    },
    entregaId: asistencia.id,
  };
}

export async function listMonitorAsistencias(
  monitorId: string,
): Promise<MonitorAsistenciaDto[]> {
  const rows = await prisma.asistenciaEvento.findMany({
    where: { monitorId },
    orderBy: { presenteEn: "desc" },
    include: { kit: true, curso: true },
  });
  return rows.map((a) => ({
    id: a.id,
    kitId: a.kit.kitId,
    mesaNumero: a.mesaNumero,
    cursoNombre: formatCursoNombre(a.curso.grado ?? a.curso.nombre, a.curso.letra),
    presenteEn: a.presenteEn.toISOString(),
  }));
}

export async function updateMonitorArmado(
  monitorId: string,
  kitsArmados: number,
): Promise<MonitorProfileDto | { error: string; status: number }> {
  if (kitsArmados < 0 || kitsArmados > 9999) {
    return { error: "Cantidad inválida", status: 400 };
  }
  await prisma.monitor.update({
    where: { id: monitorId },
    data: { kitsArmados },
  });
  const profile = await mapMonitorProfile(monitorId);
  if (!profile) return { error: "Monitor no encontrado", status: 404 };
  return profile;
}

export async function regenerateMonitorCredentials(
  monitorId: string,
  origin?: string,
): Promise<{ login: string; password: string; url: string; expiraEn: string } | null> {
  const monitor = await prisma.monitor.findUnique({
    where: { id: monitorId },
    include: { evento: true },
  });
  if (!monitor) return null;

  const password = generateMonitorPassword();
  const hash = await hashMonitorPassword(password);
  const expiraEn = resolveEventoExpiry(monitor.evento.fecha, monitor.evento.fechaFin);

  await prisma.monitor.update({
    where: { id: monitorId },
    data: {
      accesoPasswordHash: hash,
      accesoExpiraEn: expiraEn,
    },
  });

  return {
    login: monitor.accesoLogin,
    password,
    url: buildMonitorLoginUrl(monitor.accesoLogin, origin),
    expiraEn: expiraEn.toISOString(),
  };
}

export { buildMonitorLoginUrl, generateMonitorLogin, generateMonitorPassword, hashMonitorPassword, resolveEventoExpiry };
