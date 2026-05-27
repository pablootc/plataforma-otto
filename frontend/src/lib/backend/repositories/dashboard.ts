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

export async function getStudentDashboard(): Promise<{
  streakPoints: number;
  buildProgress: number;
  currentLevel: string;
  levelProgress: number;
}> {
  return {
    streakPoints: 1250,
    buildProgress: 66,
    currentLevel: "Explorador",
    levelProgress: 33,
  };
}

export async function getTeacherDashboard(): Promise<{
  totalStudents: number;
  averageProgress: number;
  completedChallenges: number;
  activeToday: number;
  students: StudentRow[];
}> {
  return {
    totalStudents: 90,
    averageProgress: 65,
    completedChallenges: 234,
    activeToday: 79,
    students: [
      { kitId: "RC-BN-01", course: "6°A", level: "Intermedio", points: 450, challenges: 8, lastActivity: "2026-04-09", status: "Activo" },
      { kitId: "RC-BN-02", course: "6°A", level: "Avanzado", points: 720, challenges: 12, lastActivity: "2026-04-10", status: "Activo" },
      { kitId: "RC-BN-03", course: "6°B", level: "Básico", points: 180, challenges: 3, lastActivity: "2026-04-07", status: "Inactivo" },
      { kitId: "RC-CP-10", course: "6°A", level: "Intermedio", points: 390, challenges: 7, lastActivity: "2026-04-09", status: "Activo" },
      { kitId: "RC-CP-11", course: "6°B", level: "Avanzado", points: 650, challenges: 11, lastActivity: "2026-04-10", status: "Activo" },
      { kitId: "RC-CP-12", course: "Taller Extra", level: "Básico", points: 90, challenges: 2, lastActivity: "2026-04-05", status: "Inactivo" },
      { kitId: "RC-BN-04", course: "6°A", level: "Avanzado", points: 810, challenges: 14, lastActivity: "2026-04-10", status: "Completado" },
      { kitId: "RC-CP-13", course: "6°B", level: "Intermedio", points: 340, challenges: 6, lastActivity: "2026-04-08", status: "Activo" },
    ],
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
