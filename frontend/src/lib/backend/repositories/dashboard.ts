import { prisma } from "@/lib/db/prisma";
import { pushAudit } from "./audit";
import { countActiveKits } from "./kits";
import { countColegios } from "./colegios";
import { topKitsByBadges } from "./kit-insignias";
import { countTeachers } from "./users";
import type { StudentRow } from "../types";

export type MunicipalPeriod = "day" | "week" | "month" | "year";

function periodStart(period: MunicipalPeriod): Date {
  const now = Date.now();
  const ms =
    period === "day"
      ? 24 * 60 * 60 * 1000
      : period === "week"
        ? 7 * 24 * 60 * 60 * 1000
        : period === "month"
          ? 30 * 24 * 60 * 60 * 1000
          : 365 * 24 * 60 * 60 * 1000;
  return new Date(now - ms);
}

function formatNivel(nivel: string): string {
  const map: Record<string, string> = {
    PARVULARIA: "Parvularia",
    BASICA_INICIAL: "Básica Inicial",
    BASICA_MEDIA: "Básica Media",
  };
  return map[nivel] ?? nivel;
}

export async function getAdminMetrics(): Promise<{
  activeKits: number;
  teachers: number;
  schools: number;
  averageUsageMinutes: number;
}> {
  const [activeKits, teachers, schools] = await Promise.all([
    countActiveKits(),
    countTeachers(),
    countColegios(),
  ]);
  return {
    activeKits: activeKits || 1248,
    teachers: teachers || 2,
    schools: schools || 12,
    averageUsageMinutes: 145,
  };
}

function resolveNivel(puntaje: number): string {
  if (puntaje >= 1000) return "Experto";
  if (puntaje >= 500) return "Avanzado";
  if (puntaje >= 200) return "Intermedio";
  return "Explorador";
}

function resolveLevelProgress(puntaje: number): number {
  if (puntaje >= 1000) return 100;
  if (puntaje >= 500) return Math.round(((puntaje - 500) / 500) * 100);
  if (puntaje >= 200) return Math.round(((puntaje - 200) / 300) * 100);
  return Math.round((puntaje / 200) * 100);
}

export async function validateStudentKit(kitId: string): Promise<
  | { ok: true; kitId: string; colegio: string; curso: string; estado: string }
  | { ok: false; reason: "NOT_FOUND" | "NOT_ASSIGNED" | "UNAVAILABLE" }
> {
  const kit = await prisma.kit.findFirst({
    where: { kitId: kitId.trim().toUpperCase(), eliminado: false },
    include: { curso: { include: { colegio: true } } },
  });
  if (!kit) return { ok: false, reason: "NOT_FOUND" };
  if (kit.estado === "DISPONIBLE" || !kit.cursoId) {
    return { ok: false, reason: "NOT_ASSIGNED" };
  }
  if (!["ASIGNADO", "PRESTADO"].includes(kit.estado)) {
    return { ok: false, reason: "UNAVAILABLE" };
  }
  return {
    ok: true,
    kitId: kit.kitId,
    colegio: kit.curso?.colegio.nombre ?? kit.colegioNombre,
    curso: kit.curso?.nombre ?? "—",
    estado: kit.estado,
  };
}

export async function getStudentDashboard(kitId: string): Promise<{
  streakPoints: number;
  buildProgress: number;
  currentLevel: string;
  levelProgress: number;
}> {
  const normalized = kitId.trim().toUpperCase();
  const kit = await prisma.kit.findFirst({
    where: { kitId: normalized, eliminado: false },
    include: { progresos: true },
  });
  if (!kit) {
    return { streakPoints: 0, buildProgress: 0, currentLevel: "Explorador", levelProgress: 0 };
  }

  const progresos = kit.progresos;
  const completados = progresos.filter((p) => p.estado === "COMPLETADO").length;
  const totales = progresos.length;
  const puntaje = progresos.reduce((acc, p) => acc + p.puntaje, 0);
  const buildProgress = totales > 0 ? Math.round((completados / totales) * 100) : 0;
  const currentLevel = resolveNivel(puntaje);

  return {
    streakPoints: puntaje,
    buildProgress,
    currentLevel,
    levelProgress: resolveLevelProgress(puntaje),
  };
}

export async function getTeacherDashboard(profesorEmail: string): Promise<{
  totalStudents: number;
  averageProgress: number;
  completedChallenges: number;
  activeToday: number;
  students: StudentRow[];
}> {
  const email = profesorEmail.trim().toLowerCase();
  const profesor = await prisma.usuario.findFirst({
    where: { email, rol: "PROFESOR", eliminado: false },
  });

  if (!profesor) {
    return {
      totalStudents: 0,
      averageProgress: 0,
      completedChallenges: 0,
      activeToday: 0,
      students: [],
    };
  }

  const kits = await prisma.kit.findMany({
    where: {
      eliminado: false,
      curso: { profesorId: profesor.id },
      estado: { in: ["ASIGNADO", "PRESTADO"] },
    },
    include: {
      curso: true,
      progresos: true,
    },
    orderBy: { kitId: "asc" },
  });

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  let progressSum = 0;
  let completedChallenges = 0;
  let activeToday = 0;

  const students: StudentRow[] = kits.map((kit) => {
    const progresos = kit.progresos;
    const totales = progresos.length;
    const completados = progresos.filter((p) => p.estado === "COMPLETADO").length;
    const puntaje = progresos.reduce((acc, p) => acc + p.puntaje, 0);
    const pct = totales > 0 ? Math.round((completados / totales) * 100) : 0;
    progressSum += pct;
    completedChallenges += completados;

    const lastTs = progresos.reduce<Date | null>((max, p) => {
      if (!max || p.timestamp > max) return p.timestamp;
      return max;
    }, null);
    const activeTodayKit = progresos.some((p) => p.timestamp >= todayStart);
    if (activeTodayKit) activeToday += 1;

    let status: StudentRow["status"] = "Inactivo";
    if (pct >= 100 && totales > 0) status = "Completado";
    else if (activeTodayKit || (lastTs && lastTs >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))) {
      status = "Activo";
    }

    return {
      kitId: kit.kitId,
      course: kit.curso?.nombre ?? "—",
      level: resolveNivel(puntaje),
      points: puntaje,
      challenges: completados,
      lastActivity: lastTs ? lastTs.toISOString().slice(0, 10) : "—",
      status,
    };
  });

  return {
    totalStudents: kits.length,
    averageProgress: kits.length ? Math.round(progressSum / kits.length) : 0,
    completedChallenges,
    activeToday,
    students,
  };
}

export async function getMunicipalTelemetry(): Promise<{
  stats: Array<{ label: string; value: string; tone: "dark" | "green" | "innova" }>;
}> {
  const schools = await countColegios();
  return {
    stats: [
      { label: "Kits en red", value: "1,248", tone: "dark" },
      { label: "Promedio Progreso", value: "72%", tone: "green" },
      { label: "Colegios Activos", value: String(schools || 12), tone: "innova" },
    ],
  };
}

export async function getMunicipalDashboard(period: MunicipalPeriod = "month"): Promise<{
  headline: Array<{ label: string; value: string; tone: "dark" | "green" | "innova" }>;
  filters: string[];
  schools: Array<{
    school: string;
    level: string;
    activeKits: number;
    completionRate: number;
    avgMinutes: number;
  }>;
  courses: Array<{
    course: string;
    school: string;
    kitCount: number;
    avgProgress: number;
  }>;
  studentsWithKit: Array<{ kitId: string; colegio: string; curso: string }>;
  topBadges: Array<{ kitId: string; badgeCount: number }>;
  kitsByEvent: Array<{ evento: string; count: number }>;
  activeKitsInPeriod: number;
  notes: string[];
}> {
  const since = periodStart(period);

  const [colegios, kitsAssigned, topBadges, entregasByEvent, activeKitsInPeriod, activeKitsTotal] =
    await Promise.all([
      prisma.colegio.findMany({
        where: { activo: true },
        include: {
          cursos: {
            include: {
              kits: {
                where: { eliminado: false, estado: { in: ["ASIGNADO", "PRESTADO"] } },
                include: { progresos: true },
              },
            },
          },
        },
        orderBy: { nombre: "asc" },
      }),
      prisma.kit.findMany({
        where: {
          eliminado: false,
          cursoId: { not: null },
          estado: { in: ["ASIGNADO", "PRESTADO"] },
        },
        include: { curso: { include: { colegio: true } } },
        orderBy: { kitId: "asc" },
      }),
      topKitsByBadges(10),
      prisma.entregaKit.groupBy({
        by: ["eventoId"],
        _count: { id: true },
      }),
      prisma.kit.count({
        where: {
          eliminado: false,
          OR: [
            { progresos: { some: { timestamp: { gte: since } } } },
            { entregas: { some: { entregadoEn: { gte: since } } } },
          ],
        },
      }),
      countActiveKits(),
    ]);

  const eventoIds = entregasByEvent.map((e) => e.eventoId);
  const eventos = eventoIds.length
    ? await prisma.evento.findMany({ where: { id: { in: eventoIds } } })
    : [];
  const eventoMap = new Map(eventos.map((e) => [e.id, e.nombre]));

  const schools = colegios.map((c) => {
    const kits = c.cursos.flatMap((cu) => cu.kits);
    const activeKits = kits.length;
    let completionSum = 0;
    let minutesSum = 0;
    let kitWithProgress = 0;

    for (const kit of kits) {
      const total = kit.progresos.length;
      if (total === 0) continue;
      kitWithProgress += 1;
      const completed = kit.progresos.filter((p) => p.estado === "COMPLETADO").length;
      completionSum += (completed / total) * 100;
      minutesSum += kit.progresos.reduce((acc, p) => acc + p.puntaje, 0);
    }

    const nivel = c.cursos[0]?.nivelEtario ?? "BASICA_INICIAL";
    return {
      school: c.nombre,
      level: formatNivel(nivel),
      activeKits,
      completionRate: kitWithProgress ? Math.round(completionSum / kitWithProgress) : 0,
      avgMinutes: kitWithProgress ? Math.round(minutesSum / kitWithProgress) : 0,
    };
  });

  const courses = colegios.flatMap((c) =>
    c.cursos.map((cu) => {
      const kits = cu.kits;
      let progressSum = 0;
      let kitCount = 0;
      for (const kit of kits) {
        if (kit.progresos.length === 0) continue;
        kitCount += 1;
        const completed = kit.progresos.filter((p) => p.estado === "COMPLETADO").length;
        progressSum += (completed / kit.progresos.length) * 100;
      }
      return {
        course: cu.nombre,
        school: c.nombre,
        kitCount: kits.length,
        avgProgress: kitCount ? Math.round(progressSum / kitCount) : 0,
      };
    }),
  );

  const studentsWithKit = kitsAssigned.map((k) => ({
    kitId: k.kitId,
    colegio: k.curso?.colegio.nombre ?? k.colegioNombre,
    curso: k.curso?.nombre ?? "—",
  }));

  const avgCompletion =
    schools.length > 0
      ? Math.round(schools.reduce((acc, s) => acc + s.completionRate, 0) / schools.length)
      : 0;

  return {
    headline: [
      { label: "Kits en red", value: String(activeKitsTotal), tone: "dark" },
      { label: "Promedio de progreso", value: `${avgCompletion}%`, tone: "green" },
      { label: "Colegios activos", value: String(colegios.length), tone: "innova" },
    ],
    filters: ["Todos", "Básica", "Media", "Renca", "Piloto"],
    schools,
    courses,
    studentsWithKit,
    topBadges,
    kitsByEvent: entregasByEvent.map((e) => ({
      evento: eventoMap.get(e.eventoId) ?? e.eventoId,
      count: e._count.id,
    })),
    activeKitsInPeriod,
    notes: [
      "La vista municipal es agregada y no muestra datos personales de estudiantes.",
      "Los kits se identifican solo por su ID asignado en el Hub.",
      "Use el selector de periodo para filtrar actividad reciente.",
    ],
  };
}

export function getChatbotReply(prompt: string): string {
  const input = prompt.toLowerCase();
  if (input.includes("servo")) {
    return "Para calibrar servos SG90, conecta el kit, ejecuta el script Otto_Calibrate.ino y valida centro mecanico antes de atornillar.";
  }
  if (input.includes("fraccion") || input.includes("matematica")) {
    return "Puedes usar OTTO para representar fracciones: cada avance equivale a una parte del total y luego comparar recorridos entre equipos.";
  }
  if (input.includes("bloque") || input.includes("program")) {
    return "Comienza con secuencias de 2 bloques (avanzar/girar), despues agrega un bucle simple para reforzar patrones.";
  }
  return "Te recomiendo iniciar con una actividad corta de armado y cerrar con una pregunta guia: que cambio haria tu robot para mejorar?";
}

export async function registerChat(
  profesorId: string,
  prompt: string,
  options?: { fixedReply?: string; auditDetail?: string },
): Promise<{ reply: string }> {
  const reply = options?.fixedReply ?? getChatbotReply(prompt);
  const action = options?.auditDetail ?? "Consulta al asistente IA";
  await pushAudit(profesorId, action);
  return { reply };
}

export async function upsertStudentProgress(
  kitId: string,
  tipoActividad: "ARMADO" | "CODIGO",
  estado: "PENDIENTE" | "EN_PROGRESO" | "COMPLETADO",
  puntaje: number,
): Promise<{ ok: boolean }> {
  const normalizedKitId = kitId.trim().toUpperCase();
  const kit = await prisma.kit.findFirst({
    where: { kitId: normalizedKitId, eliminado: false },
  });
  if (!kit) return { ok: false };

  const actividad = await prisma.actividad.findFirst({
    where: { tipo: tipoActividad, activa: true, eliminado: false },
  });
  if (!actividad) return { ok: false };

  await prisma.progresoEstudiante.upsert({
    where: {
      kitUuid_actividadId: {
        kitUuid: kit.id,
        actividadId: actividad.id,
      },
    },
    update: {
      estado,
      puntaje,
      timestamp: new Date(),
    },
    create: {
      kitUuid: kit.id,
      actividadId: actividad.id,
      estado,
      puntaje,
    },
  });

  return { ok: true };
}
