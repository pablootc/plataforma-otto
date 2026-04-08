export type UserRole = "Admin" | "Profesor" | "Agente Municipal";
export type UserStatus = "Activo" | "Pendiente" | "Inactivo";
export type KitStatus = "Activo" | "En Bodega" | "Mantenimiento";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  school: string;
  status: UserStatus;
}

export interface Kit {
  id: string;
  type: string;
  school: string;
  teacher: string;
  status: KitStatus;
}

export interface Resource {
  id: number;
  title: string;
  type: "PDF" | "DOCX" | "MP4";
  size: string;
  date: string;
  level: string;
  category: string;
  downloads: number;
}

export interface AuditLog {
  id: number;
  user: string;
  action: string;
  date: string;
  ip: string;
}

const users: User[] = [
  { id: 1, name: "Juan Perez", email: "p1@correo.cl", role: "Profesor", school: "Colegio Piloto Central", status: "Activo" },
  { id: 2, name: "Maria Garcia", email: "m.garcia@utem.cl", role: "Admin", school: "UTEM - Innova", status: "Activo" },
  { id: 3, name: "Pedro Soto", email: "psoto@colegio.cl", role: "Profesor", school: "Escuela Capitan Pastene", status: "Pendiente" },
  { id: 4, name: "Fernanda Rojas", email: "frojas@redpiloto.org", role: "Agente Municipal", school: "Red territorial piloto", status: "Activo" },
];

const kits: Kit[] = [
  { id: "RC-1201", type: "OTTO DIY", school: "Colegio Piloto Central", teacher: "Juan Perez", status: "Activo" },
  { id: "RC-1202", type: "OTTO DIY", school: "Colegio Piloto Central", teacher: "Juan Perez", status: "Activo" },
  { id: "RC-1301", type: "OTTO Humanoid", school: "UTEM HUB", teacher: "Maria Garcia", status: "En Bodega" },
  { id: "RC-1404", type: "OTTO DIY", school: "Escuela Capitan Pastene", teacher: "Pedro Soto", status: "Mantenimiento" },
];

const resources: Resource[] = [
  {
    id: 1,
    title: "Manual de Armado - Nivel 1",
    type: "PDF",
    size: "4.2 MB",
    date: "2026-03-15",
    level: "Sexto año",
    category: "armado",
    downloads: 1250,
  },
  {
    id: 2,
    title: "Planificacion Semanal (Mes 1)",
    type: "DOCX",
    size: "1.1 MB",
    date: "2026-03-20",
    level: "Docentes",
    category: "planificacion",
    downloads: 840,
  },
  {
    id: 3,
    title: "Video Tutorial: Calibracion Servos",
    type: "MP4",
    size: "45 MB",
    date: "2026-03-25",
    level: "Sexto año",
    category: "tutorial",
    downloads: 356,
  },
  {
    id: 4,
    title: "Guia de Programacion por Bloques",
    type: "PDF",
    size: "3.5 MB",
    date: "2026-03-28",
    level: "Sexto año",
    category: "codigo",
    downloads: 640,
  },
];

const auditLogs: AuditLog[] = [
  { id: 1, user: "admin", action: "Generacion de Batch RC-1400", date: "2026-03-29 12:45", ip: "192.168.1.45" },
  { id: 2, user: "p1@correo.cl", action: "Inicio de sesion", date: "2026-03-29 11:30", ip: "200.54.12.3" },
  { id: 3, user: "admin", action: "Modificacion de Guia de Armado", date: "2026-03-28 16:20", ip: "192.168.1.45" },
];

let auditId = auditLogs.length + 1;

function pushAudit(user: string, action: string, ip = "127.0.0.1"): void {
  const now = new Date();
  const stamp = now.toISOString().slice(0, 16).replace("T", " ");
  auditLogs.unshift({ id: auditId++, user, action, date: stamp, ip });
}

export function listUsers(): User[] {
  return users;
}

export function addUser(input: Omit<User, "id" | "status"> & { status?: UserStatus }): User {
  const next: User = {
    id: users.length + 1,
    name: input.name,
    email: input.email,
    role: input.role,
    school: input.school,
    status: input.status ?? "Pendiente",
  };
  users.push(next);
  pushAudit("admin", `Invitacion de usuario ${next.email}`);
  return next;
}

export function listKits(): Kit[] {
  return kits;
}

export function getKitStats(): { total: number; assigned: number; available: number } {
  const total = kits.length;
  const assigned = kits.filter((kit) => kit.status === "Activo").length;
  const available = total - assigned;
  return { total, assigned, available };
}

export function listResources(query?: string): Resource[] {
  if (!query) return resources;
  const q = query.trim().toLowerCase();
  return resources.filter((resource) => resource.title.toLowerCase().includes(q) || resource.category.toLowerCase().includes(q));
}

export function listAuditLogs(): AuditLog[] {
  return auditLogs.slice(0, 20);
}

export function getTeacherDashboard(): {
  activeStudents: number;
  globalProgress: number;
  aiOnline: boolean;
  rows: Array<{ school: string; course: string; kitHash: string; progress: number }>;
} {
  return {
    activeStudents: 94,
    globalProgress: 65,
    aiOnline: true,
    rows: [
      { school: "Colegio Piloto Central", course: "Sexto A", kitHash: "RC-BN-01-30", progress: 80 },
      { school: "Escuela Capitan Pastene", course: "Taller Extra", kitHash: "RC-CP-10-24", progress: 35 },
    ],
  };
}

export function getMunicipalTelemetry(): {
  stats: Array<{ label: string; value: string; tone: "dark" | "green" | "innova" }>;
} {
  return {
    stats: [
      { label: "Kits en red", value: "1,248", tone: "dark" },
      { label: "Promedio Progreso", value: "72%", tone: "green" },
      { label: "Colegios Activos", value: "12", tone: "innova" },
    ],
  };
}

export function getAdminMetrics(): {
  activeKits: number;
  teachers: number;
  schools: number;
  averageUsageMinutes: number;
} {
  return {
    activeKits: 1248,
    teachers: users.filter((u) => u.role === "Profesor").length,
    schools: 12,
    averageUsageMinutes: 145,
  };
}

export function getStudentDashboard(): {
  streakPoints: number;
  buildProgress: number;
  currentLevel: string;
  levelProgress: number;
} {
  return {
    streakPoints: 1250,
    buildProgress: 66,
    currentLevel: "Explorador",
    levelProgress: 33,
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

export function registerChat(
  profesorId: string,
  prompt: string,
  options?: { fixedReply?: string; auditDetail?: string },
): { reply: string } {
  const reply = options?.fixedReply ?? getChatbotReply(prompt);
  const action = options?.auditDetail ?? "Consulta al asistente IA";
  pushAudit(profesorId, action);
  return { reply };
}
