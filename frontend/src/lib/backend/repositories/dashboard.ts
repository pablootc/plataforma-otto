import { pushAudit } from "./audit";
import { countActiveKits } from "./kits";
import { countColegios } from "./colegios";
import { countTeachers } from "./users";
import type { StudentRow } from "../types";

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

export async function getMunicipalDashboard(): Promise<{
  headline: Array<{ label: string; value: string; tone: "dark" | "green" | "innova" }>;
  filters: string[];
  schools: Array<{
    school: string;
    level: string;
    activeKits: number;
    completionRate: number;
    avgMinutes: number;
  }>;
  notes: string[];
}> {
  const schools = await countColegios();
  return {
    headline: [
      { label: "Kits en red", value: "1,248", tone: "dark" },
      { label: "Promedio de progreso", value: "72%", tone: "green" },
      { label: "Colegios activos", value: String(schools || 12), tone: "innova" },
    ],
    filters: ["Todos", "Básica", "Media", "Renca", "Piloto"],
    schools: [
      { school: "Colegio Piloto Central", level: "Básica Media", activeKits: 18, completionRate: 84, avgMinutes: 132 },
      { school: "Escuela Capitán Pastene", level: "Básica Inicial", activeKits: 11, completionRate: 63, avgMinutes: 94 },
      { school: "Liceo Innovación Renca", level: "Media", activeKits: 22, completionRate: 76, avgMinutes: 148 },
      { school: "Colegio Ciudad del Futuro", level: "Básica Media", activeKits: 14, completionRate: 71, avgMinutes: 117 },
    ],
    notes: [
      "La vista municipal es agregada y no muestra datos personales de estudiantes.",
      "Si un establecimiento baja su completitud, conviene revisar conexión, calibración y estado del kit.",
      "Los filtros permiten segmentar por nivel o por la red piloto para apoyo territorial.",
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
