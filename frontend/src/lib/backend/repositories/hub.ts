import { prisma } from "@/lib/db/prisma";
import {
  formatCursoNombre,
  type HubColegioDto,
  type HubCursoDto,
  type HubEventoDto,
  type HubKitDto,
  type HubMonitorDto,
  type HubProfesorDto,
  type HubRecursoDto,
  type HubUsuarioDto,
} from "../hub-types";
import type { HubMonitorCreateResult } from "../monitor-types";
import {
  buildMonitorLoginUrl,
  generateMonitorLogin,
  generateMonitorPassword,
  hashMonitorPassword,
  resolveEventoExpiry,
} from "../monitor-credentials";
import { listResources } from "./resources";
import { pushAudit } from "./audit";

async function nextKitSeq(): Promise<number> {
  const count = await prisma.kit.count();
  return 1405 + count;
}

const KIT_ID_PATTERN = /^[A-Za-z0-9-]{3,20}$/;

export function normalizeKitId(raw: string): string {
  return raw.trim().toUpperCase();
}

export function isValidKitIdFormat(kitId: string): boolean {
  return KIT_ID_PATTERN.test(kitId);
}

export async function suggestHubKitId(): Promise<string> {
  return `RC-${await nextKitSeq()}`;
}

function mapKitRow(k: { id: string; kitId: string; estado: string }): HubKitDto {
  return { id: k.id, kitId: k.kitId, estado: k.estado };
}

export async function listHubColegios(): Promise<HubColegioDto[]> {
  const rows = await prisma.colegio.findMany({
    where: { activo: true },
    orderBy: { legacyId: "asc" },
    include: {
      eventos: { select: { eventoId: true } },
      cursos: {
        orderBy: { nombre: "asc" },
        include: {
          profesor: true,
          kits: {
            where: { eliminado: false },
            orderBy: { kitId: "asc" },
          },
        },
      },
    },
  });

  return rows.map((c) => ({
    id: c.id,
    nombre: c.nombre,
    direccion: c.direccion,
    comuna: c.comuna,
    eventosAsignados: c.eventos.map((e) => e.eventoId),
    cursos: c.cursos.map(
      (cu): HubCursoDto => ({
        id: cu.id,
        grado: cu.grado ?? cu.nombre,
        letra: cu.letra ?? undefined,
        nombre: cu.nombre,
        kits: cu.kits.map(mapKitRow),
        profesorId: cu.profesorId,
        profesorNombre: cu.profesor?.nombre,
        profesorEmail: cu.profesor?.email,
      }),
    ),
  }));
}

export async function createHubColegio(input: {
  nombre: string;
  direccion: string;
  comuna?: string;
}): Promise<HubColegioDto> {
  const created = await prisma.colegio.create({
    data: {
      nombre: input.nombre,
      direccion: input.direccion,
      comuna: input.comuna ?? "Renca",
    },
  });
  await pushAudit("hub", `Creación de colegio ${created.nombre}`);
  return {
    id: created.id,
    nombre: created.nombre,
    direccion: created.direccion,
    comuna: created.comuna,
    eventosAsignados: [],
    cursos: [],
  };
}

export async function deleteHubColegio(id: string): Promise<boolean> {
  const existing = await prisma.colegio.findUnique({ where: { id } });
  if (!existing) return false;

  await prisma.colegio.update({
    where: { id },
    data: { activo: false },
  });
  await pushAudit("hub", `Eliminación de colegio ${existing.nombre}`);
  return true;
}

export async function createHubCurso(
  colegioId: string,
  grado: string,
  letra?: string,
): Promise<HubCursoDto> {
  const nombre = formatCursoNombre(grado, letra);
  const created = await prisma.curso.create({
    data: {
      colegioId,
      grado,
      letra: letra || null,
      nombre,
    },
  });
  await pushAudit("hub", `Creación de curso ${nombre}`);
  return {
    id: created.id,
    grado,
    letra,
    nombre,
    kits: [],
  };
}

export async function deleteHubCurso(id: string): Promise<boolean> {
  const existing = await prisma.curso.findUnique({ where: { id } });
  if (!existing) return false;

  await prisma.kit.updateMany({
    where: { cursoId: id },
    data: { cursoId: null, estado: "DISPONIBLE" },
  });
  await prisma.curso.delete({ where: { id } });
  await pushAudit("hub", `Eliminación de curso ${existing.nombre}`);
  return true;
}

const ROL_LABEL: Record<string, string> = {
  ADMIN: "Administrador",
  PROFESOR: "Profesor",
  MUNICIPAL: "Agente Municipal",
};

export async function listHubProfesores(): Promise<HubProfesorDto[]> {
  const rows = await prisma.usuario.findMany({
    where: { rol: "PROFESOR", eliminado: false, estado: "ACTIVO" },
    orderBy: { nombre: "asc" },
  });
  return rows.map((u) => ({
    id: u.id,
    nombre: u.nombre,
    email: u.email,
    colegioNombre: u.colegioNombre,
  }));
}

export async function listHubDotacion(): Promise<HubUsuarioDto[]> {
  const rows = await prisma.usuario.findMany({
    where: { eliminado: false },
    orderBy: [{ rol: "asc" }, { nombre: "asc" }],
  });
  return rows.map((u) => ({
    id: u.id,
    nombre: u.nombre,
    email: u.email,
    rol: ROL_LABEL[u.rol] ?? u.rol,
    estado: u.estado === "ACTIVO" ? "Activo" : u.estado === "PENDIENTE" ? "Pendiente" : "Inactivo",
    colegioNombre: u.colegioNombre || "—",
  }));
}

export async function listHubRecursos(query?: string): Promise<HubRecursoDto[]> {
  const rows = await listResources(query);
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    type: r.type,
    size: r.size,
    category: r.category,
    level: r.level,
    downloads: r.downloads,
  }));
}

export async function assignProfesorToCurso(
  cursoId: string,
  profesorId: string | null,
): Promise<HubCursoDto | null> {
  const curso = await prisma.curso.findUnique({
    where: { id: cursoId },
    include: { colegio: true, profesor: true, kits: { where: { eliminado: false } } },
  });
  if (!curso) return null;

  if (profesorId) {
    const profesor = await prisma.usuario.findFirst({
      where: { id: profesorId, rol: "PROFESOR", eliminado: false },
    });
    if (!profesor) return null;
  }

  const updated = await prisma.curso.update({
    where: { id: cursoId },
    data: { profesorId },
    include: { profesor: true, kits: { where: { eliminado: false }, orderBy: { kitId: "asc" } } },
  });

  if (profesorId && updated.profesor) {
    await prisma.kit.updateMany({
      where: { cursoId, eliminado: false },
      data: { profesorEmail: updated.profesor.email },
    });
  }

  await pushAudit("hub", `Asignación de profesor a curso ${updated.nombre}`);
  return {
    id: updated.id,
    grado: updated.grado ?? updated.nombre,
    letra: updated.letra ?? undefined,
    nombre: updated.nombre,
    kits: updated.kits.map(mapKitRow),
    profesorId: updated.profesorId,
    profesorNombre: updated.profesor?.nombre,
    profesorEmail: updated.profesor?.email,
  };
}

export async function createHubProfesor(input: {
  nombre: string;
  email: string;
  colegioNombre: string;
}): Promise<{ id: string; nombre: string; email: string }> {
  const existing = await prisma.usuario.findUnique({ where: { email: input.email } });
  if (existing) {
    throw new Error("El correo ya está registrado");
  }

  const created = await prisma.usuario.create({
    data: {
      nombre: input.nombre,
      email: input.email,
      rol: "PROFESOR",
      estado: "ACTIVO",
      colegioNombre: input.colegioNombre,
    },
  });
  await pushAudit("hub", `Creación de profesor ${created.email}`);
  return { id: created.id, nombre: created.nombre, email: created.email };
}

export async function assignKitToCurso(
  cursoId: string,
  kitId: string,
): Promise<HubKitDto | null> {
  const externalKitId = normalizeKitId(kitId);
  if (!externalKitId) {
    throw new Error("KIT_ID_REQUIRED");
  }
  if (!isValidKitIdFormat(externalKitId)) {
    throw new Error("INVALID_KIT_ID");
  }

  const curso = await prisma.curso.findUnique({
    where: { id: cursoId },
    include: { colegio: true, profesor: true },
  });
  if (!curso) return null;

  const existing = await prisma.kit.findFirst({
    where: { kitId: externalKitId, eliminado: false },
  });

  const kit = existing
    ? await prisma.kit.update({
        where: { id: existing.id },
        data: {
          cursoId,
          estado: "ASIGNADO",
          colegioNombre: curso.colegio.nombre,
          profesorEmail: curso.profesor?.email ?? "",
        },
      })
    : await prisma.kit.create({
        data: {
          kitId: externalKitId,
          cursoId,
          estado: "ASIGNADO",
          colegioNombre: curso.colegio.nombre,
          profesorEmail: curso.profesor?.email ?? "",
        },
      });

  await pushAudit("hub", `Asignación de kit ${kit.kitId} a curso ${curso.nombre}`);
  return mapKitRow(kit);
}

export async function unassignHubKit(kitId: string): Promise<boolean> {
  const kit = await prisma.kit.findFirst({
    where: { kitId, eliminado: false },
  });
  if (!kit) return false;

  await prisma.kit.update({
    where: { id: kit.id },
    data: { cursoId: null, estado: "DISPONIBLE" },
  });
  await pushAudit("hub", `Desasignación de kit ${kitId}`);
  return true;
}

export async function listHubEventos(): Promise<HubEventoDto[]> {
  const rows = await prisma.evento.findMany({
    where: { activo: true },
    orderBy: { fecha: "desc" },
    include: {
      colegios: { select: { colegioId: true } },
    },
  });

  return rows.map((e) => ({
    id: e.id,
    nombre: e.nombre,
    ubicacion: e.ubicacion,
    descripcion: e.descripcion,
    fecha: e.fecha.toISOString(),
    fechaFin: e.fechaFin?.toISOString(),
    metaArmadoTotal: e.metaArmadoTotal,
    colegios: e.colegios.map((c) => c.colegioId),
  }));
}

export async function createHubEvento(input: {
  nombre: string;
  ubicacion: string;
  descripcion: string;
  fecha?: string;
  fechaFin?: string;
  metaArmadoTotal?: number;
}): Promise<HubEventoDto> {
  const fecha = input.fecha ? new Date(input.fecha) : new Date();
  const fechaFin = input.fechaFin ? new Date(input.fechaFin) : resolveEventoExpiry(fecha);
  const created = await prisma.evento.create({
    data: {
      nombre: input.nombre,
      ubicacion: input.ubicacion,
      descripcion: input.descripcion,
      fecha,
      fechaFin,
      metaArmadoTotal: input.metaArmadoTotal ?? 0,
    },
  });
  await pushAudit("hub", `Creación de evento ${created.nombre}`);
  return {
    id: created.id,
    nombre: created.nombre,
    ubicacion: created.ubicacion,
    descripcion: created.descripcion,
    fecha: created.fecha.toISOString(),
    fechaFin: created.fechaFin?.toISOString(),
    metaArmadoTotal: created.metaArmadoTotal,
    colegios: [],
  };
}

export async function updateHubEvento(
  id: string,
  input: { fechaFin?: string; metaArmadoTotal?: number },
): Promise<HubEventoDto | null> {
  const existing = await prisma.evento.findUnique({ where: { id } });
  if (!existing) return null;
  const updated = await prisma.evento.update({
    where: { id },
    data: {
      fechaFin: input.fechaFin ? new Date(input.fechaFin) : undefined,
      metaArmadoTotal: input.metaArmadoTotal,
    },
    include: { colegios: { select: { colegioId: true } } },
  });
  return {
    id: updated.id,
    nombre: updated.nombre,
    ubicacion: updated.ubicacion,
    descripcion: updated.descripcion,
    fecha: updated.fecha.toISOString(),
    fechaFin: updated.fechaFin?.toISOString(),
    metaArmadoTotal: updated.metaArmadoTotal,
    colegios: updated.colegios.map((c) => c.colegioId),
  };
}

export async function deleteHubEvento(id: string): Promise<boolean> {
  const existing = await prisma.evento.findUnique({ where: { id } });
  if (!existing) return false;

  await prisma.evento.update({
    where: { id },
    data: { activo: false },
  });
  await pushAudit("hub", `Eliminación de evento ${existing.nombre}`);
  return true;
}

export async function assignColegioToEvento(
  eventoId: string,
  colegioId: string,
): Promise<boolean> {
  try {
    await prisma.eventoColegio.create({
      data: { eventoId, colegioId },
    });
    await pushAudit("hub", `Asignación de colegio a evento ${eventoId}`);
    return true;
  } catch {
    return false;
  }
}

export async function removeColegioFromEvento(
  eventoId: string,
  colegioId: string,
): Promise<boolean> {
  try {
    await prisma.eventoColegio.delete({
      where: { eventoId_colegioId: { eventoId, colegioId } },
    });
    return true;
  } catch {
    return false;
  }
}

export async function listHubMonitores(eventoId: string): Promise<HubMonitorDto[]> {
  const rows = await prisma.monitor.findMany({
    where: { eventoId },
    orderBy: { nombre: "asc" },
    include: {
      curso: true,
      _count: { select: { asistencias: true } },
    },
  });
  const now = new Date();
  return rows.map((m) => ({
    id: m.id,
    nombre: m.nombre,
    email: m.email ?? undefined,
    eventoId: m.eventoId,
    accesoLogin: m.accesoLogin,
    accesoExpiraEn: m.accesoExpiraEn.toISOString(),
    accesoActivo: m.accesoPasswordHash != null && m.accesoExpiraEn > now,
    mesaNumero: m.mesaNumero ?? undefined,
    cursoId: m.cursoId ?? undefined,
    cursoNombre: m.curso
      ? formatCursoNombre(m.curso.grado ?? m.curso.nombre, m.curso.letra)
      : undefined,
    metaArmadoIndividual: m.metaArmadoIndividual,
    kitsArmados: m.kitsArmados,
    presentesCount: m._count.asistencias,
  }));
}

async function uniqueMonitorLogin(): Promise<string> {
  for (let i = 0; i < 10; i++) {
    const login = generateMonitorLogin();
    const exists = await prisma.monitor.findUnique({ where: { accesoLogin: login } });
    if (!exists) return login;
  }
  throw new Error("No se pudo generar login único");
}

function mapMonitorRow(
  m: {
    id: string;
    nombre: string;
    email: string | null;
    eventoId: string;
    accesoLogin: string;
    accesoPasswordHash: string | null;
    accesoExpiraEn: Date;
    mesaNumero: number | null;
    cursoId: string | null;
    metaArmadoIndividual: number;
    kitsArmados: number;
    curso?: { grado: string | null; letra: string | null; nombre: string } | null;
    _count?: { asistencias: number };
  },
): HubMonitorDto {
  const now = new Date();
  return {
    id: m.id,
    nombre: m.nombre,
    email: m.email ?? undefined,
    eventoId: m.eventoId,
    accesoLogin: m.accesoLogin,
    accesoExpiraEn: m.accesoExpiraEn.toISOString(),
    accesoActivo: m.accesoPasswordHash != null && m.accesoExpiraEn > now,
    mesaNumero: m.mesaNumero ?? undefined,
    cursoId: m.cursoId ?? undefined,
    cursoNombre: m.curso
      ? formatCursoNombre(m.curso.grado ?? m.curso.nombre, m.curso.letra)
      : undefined,
    metaArmadoIndividual: m.metaArmadoIndividual,
    kitsArmados: m.kitsArmados,
    presentesCount: m._count?.asistencias ?? 0,
  };
}

export async function createHubMonitor(input: {
  eventoId: string;
  nombre: string;
  email?: string;
  metaArmadoIndividual?: number;
  origin?: string;
}): Promise<HubMonitorCreateResult> {
  const evento = await prisma.evento.findUnique({
    where: { id: input.eventoId },
    include: { _count: { select: { monitores: true } } },
  });
  if (!evento) throw new Error("Evento no encontrado");

  const accesoLogin = await uniqueMonitorLogin();
  const password = generateMonitorPassword();
  const accesoPasswordHash = await hashMonitorPassword(password);
  const accesoExpiraEn = resolveEventoExpiry(evento.fecha, evento.fechaFin);

  let metaArmadoIndividual = input.metaArmadoIndividual;
  if (metaArmadoIndividual == null && evento.metaArmadoTotal > 0) {
    const n = evento._count.monitores + 1;
    metaArmadoIndividual = Math.max(1, Math.round(evento.metaArmadoTotal / n));
  }

  const created = await prisma.monitor.create({
    data: {
      eventoId: input.eventoId,
      nombre: input.nombre,
      email: input.email ?? null,
      accesoLogin,
      accesoPasswordHash,
      accesoExpiraEn,
      metaArmadoIndividual: metaArmadoIndividual ?? 0,
    },
    include: { curso: true, _count: { select: { asistencias: true } } },
  });
  await pushAudit("hub", `Creación de monitor ${created.nombre}`);

  return {
    monitor: mapMonitorRow(created),
    acceso: {
      login: accesoLogin,
      password,
      url: buildMonitorLoginUrl(accesoLogin, input.origin),
      expiraEn: accesoExpiraEn.toISOString(),
    },
  };
}

export async function updateHubMonitor(
  monitorId: string,
  input: { metaArmadoIndividual?: number; nombre?: string; email?: string },
): Promise<HubMonitorDto | null> {
  const existing = await prisma.monitor.findUnique({ where: { id: monitorId } });
  if (!existing) return null;
  const updated = await prisma.monitor.update({
    where: { id: monitorId },
    data: {
      metaArmadoIndividual: input.metaArmadoIndividual,
      nombre: input.nombre,
      email: input.email,
    },
    include: { curso: true, _count: { select: { asistencias: true } } },
  });
  return mapMonitorRow(updated);
}

export async function deleteHubMonitor(id: string): Promise<boolean> {
  try {
    await prisma.monitor.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}

export async function registerEntregaKit(input: {
  eventoId: string;
  kitId: string;
  monitorId: string;
  cursoId?: string;
}): Promise<{ id: string; kitId: string; entregadoEn: string } | null> {
  const kit = await prisma.kit.findFirst({
    where: { kitId: input.kitId, eliminado: false },
  });
  if (!kit) return null;

  const entrega = await prisma.entregaKit.create({
    data: {
      eventoId: input.eventoId,
      kitUuid: kit.id,
      monitorId: input.monitorId,
      cursoId: input.cursoId ?? kit.cursoId,
    },
  });

  await pushAudit("hub", `Entrega de kit ${input.kitId} en evento ${input.eventoId}`);
  return {
    id: entrega.id,
    kitId: input.kitId,
    entregadoEn: entrega.entregadoEn.toISOString(),
  };
}

export async function listEntregasByEvento(eventoId: string): Promise<
  Array<{ id: string; kitId: string; monitorNombre: string; entregadoEn: string }>
> {
  const rows = await prisma.entregaKit.findMany({
    where: { eventoId },
    orderBy: { entregadoEn: "desc" },
    include: { kit: true, monitor: true },
  });
  return rows.map((e) => ({
    id: e.id,
    kitId: e.kit.kitId,
    monitorNombre: e.monitor.nombre,
    entregadoEn: e.entregadoEn.toISOString(),
  }));
}
