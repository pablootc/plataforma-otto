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

export interface Colegio {
  id: number;
  nombre: string;
  direccion: string;
  comuna: string;
}

export type ActividadTipo = "Armado" | "Programación" | "Desafío" | "Matemáticas" | "Ciencias";
export type NivelEtario = "parvularia" | "basica_inicial" | "basica_media";

export interface Actividad {
  id: number;
  titulo: string;
  tipo: ActividadTipo;
  nivel_etario: NivelEtario;
  duracion_min: number;
  objetivo_aprendizaje: string;
  activa: boolean;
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
    title: "Manual OTTO Introducción",
    type: "PDF",
    size: "4.2 MB",
    date: "2026-03-10",
    level: "Sexto año",
    category: "Manuales y Guías",
    downloads: 1250,
  },
  {
    id: 2,
    title: "Tutorial Primeros Pasos con OTTO",
    type: "PDF",
    size: "2.8 MB",
    date: "2026-03-15",
    level: "Sexto año",
    category: "Tutoriales",
    downloads: 980,
  },
  {
    id: 3,
    title: "Guía de Programación por Bloques",
    type: "PDF",
    size: "3.5 MB",
    date: "2026-03-20",
    level: "Sexto año",
    category: "Manuales y Guías",
    downloads: 640,
  },
  {
    id: 4,
    title: "Solución de Problemas Comunes",
    type: "PDF",
    size: "1.8 MB",
    date: "2026-03-25",
    level: "Docentes",
    category: "Manuales y Guías",
    downloads: 420,
  },
  {
    id: 5,
    title: "Actividades Extra Nivel Avanzado",
    type: "DOCX",
    size: "2.1 MB",
    date: "2026-03-28",
    level: "Sexto año",
    category: "Tutoriales",
    downloads: 356,
  },
  {
    id: 6,
    title: "Planificación Semanal (Mes 1)",
    type: "DOCX",
    size: "1.1 MB",
    date: "2026-03-30",
    level: "Docentes",
    category: "Manuales y Guías",
    downloads: 840,
  },
];

const auditLogs: AuditLog[] = [
  { id: 1, user: "admin", action: "Generacion de Batch RC-1400", date: "2026-03-29 12:45", ip: "192.168.1.45" },
  { id: 2, user: "p1@correo.cl", action: "Inicio de sesion", date: "2026-03-29 11:30", ip: "200.54.12.3" },
  { id: 3, user: "admin", action: "Modificacion de Guia de Armado", date: "2026-03-28 16:20", ip: "192.168.1.45" },
];

const colegios: Colegio[] = [
  { id: 1, nombre: "Colegio Piloto Central", direccion: "Av. Los Libertadores 1234", comuna: "Renca" },
  { id: 2, nombre: "Escuela Capitán Pastene", direccion: "Calle Pastene 456", comuna: "Renca" },
  { id: 3, nombre: "Instituto Cumbre de Cóndores", direccion: "Pasaje Cóndores 789", comuna: "Renca" },
];

const actividades: Actividad[] = [
  {
    id: 1,
    titulo: "Armado Básico de OTTO",
    tipo: "Armado",
    nivel_etario: "basica_inicial",
    duracion_min: 45,
    objetivo_aprendizaje: "El estudiante identifica y ensambla las piezas fundamentales del robot OTTO.",
    activa: true,
  },
  {
    id: 2,
    titulo: "Programación por Bloques: Movimiento",
    tipo: "Programación",
    nivel_etario: "basica_media",
    duracion_min: 60,
    objetivo_aprendizaje: "El estudiante programa secuencias de movimiento usando bloques lógicos.",
    activa: true,
  },
  {
    id: 3,
    titulo: "Desafío de Laberinto",
    tipo: "Desafío",
    nivel_etario: "basica_media",
    duracion_min: 90,
    objetivo_aprendizaje: "El estudiante diseña un algoritmo para resolver un laberinto físico.",
    activa: true,
  },
  {
    id: 4,
    titulo: "Fracciones con OTTO",
    tipo: "Matemáticas",
    nivel_etario: "basica_inicial",
    duracion_min: 50,
    objetivo_aprendizaje: "El estudiante usa el desplazamiento del robot para representar fracciones.",
    activa: false,
  },
  {
    id: 5,
    titulo: "Sensores y el Mundo Natural",
    tipo: "Ciencias",
    nivel_etario: "parvularia",
    duracion_min: 30,
    objetivo_aprendizaje: "El estudiante comprende cómo los sensores imitan órganos de los sentidos.",
    activa: true,
  },
];

let auditId = auditLogs.length + 1;
let userId = users.length + 1;
let resourceId = resources.length + 1;
let actividadId = actividades.length + 1;
let kitNextSeq = 1405;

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
    id: userId++,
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

export function updateUser(id: number, data: Partial<Omit<User, "id">>): User | null {
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  users[idx] = { ...users[idx], ...data };
  pushAudit("admin", `Actualización de usuario ${users[idx].email}`);
  return users[idx];
}

export function deleteUser(id: number): boolean {
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return false;
  const [removed] = users.splice(idx, 1);
  pushAudit("admin", `Eliminación de usuario ${removed.email}`);
  return true;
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

export function addKit(input: Omit<Kit, "id">): Kit {
  const kit: Kit = { id: `RC-${kitNextSeq++}`, ...input };
  kits.push(kit);
  pushAudit("admin", `Creación de kit ${kit.id}`);
  return kit;
}

export function generateKitBatch(
  prefix: string,
  count: number,
  school: string,
  teacher: string,
  type = "OTTO DIY",
): Kit[] {
  const created: Kit[] = [];
  for (let i = 0; i < count; i++) {
    const kit: Kit = {
      id: `${prefix}-${kitNextSeq++}`,
      type,
      school,
      teacher,
      status: "En Bodega",
    };
    kits.push(kit);
    created.push(kit);
  }
  pushAudit("admin", `Generación de lote de ${count} kits (prefijo ${prefix})`);
  return created;
}

export function updateKit(id: string, data: Partial<Omit<Kit, "id">>): Kit | null {
  const idx = kits.findIndex((k) => k.id === id);
  if (idx === -1) return null;
  kits[idx] = { ...kits[idx], ...data };
  pushAudit("admin", `Actualización de kit ${id}`);
  return kits[idx];
}

export function deleteKit(id: string): boolean {
  const idx = kits.findIndex((k) => k.id === id);
  if (idx === -1) return false;
  kits.splice(idx, 1);
  pushAudit("admin", `Eliminación de kit ${id}`);
  return true;
}

export function listResources(query?: string): Resource[] {
  if (!query) return resources;
  const q = query.trim().toLowerCase();
  return resources.filter((resource) => resource.title.toLowerCase().includes(q) || resource.category.toLowerCase().includes(q));
}

export function addResource(input: Omit<Resource, "id" | "downloads">): Resource {
  const resource: Resource = {
    id: resourceId++,
    downloads: 0,
    ...input,
    date: input.date ?? new Date().toISOString().slice(0, 10),
    size: input.size ?? "—",
  };
  resources.push(resource);
  pushAudit("admin", `Creación de recurso "${resource.title}"`);
  return resource;
}

export function updateResource(id: number, data: Partial<Omit<Resource, "id" | "downloads">>): Resource | null {
  const idx = resources.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  resources[idx] = { ...resources[idx], ...data };
  pushAudit("admin", `Actualización de recurso "${resources[idx].title}"`);
  return resources[idx];
}

export function deleteResource(id: number): boolean {
  const idx = resources.findIndex((r) => r.id === id);
  if (idx === -1) return false;
  const [removed] = resources.splice(idx, 1);
  pushAudit("admin", `Eliminación de recurso "${removed.title}"`);
  return true;
}

export function listAuditLogs(): AuditLog[] {
  return auditLogs.slice(0, 20);
}

export function listColegios(): Colegio[] {
  return colegios;
}

export function listActividades(): Actividad[] {
  return actividades;
}

export function addActividad(input: Omit<Actividad, "id">): Actividad {
  const act: Actividad = { id: actividadId++, ...input };
  actividades.push(act);
  pushAudit("admin", `Creación de actividad "${act.titulo}"`);
  return act;
}

export function updateActividad(id: number, data: Partial<Omit<Actividad, "id">>): Actividad | null {
  const idx = actividades.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  actividades[idx] = { ...actividades[idx], ...data };
  pushAudit("admin", `Actualización de actividad "${actividades[idx].titulo}"`);
  return actividades[idx];
}

export function deleteActividad(id: number): boolean {
  const idx = actividades.findIndex((a) => a.id === id);
  if (idx === -1) return false;
  const [removed] = actividades.splice(idx, 1);
  pushAudit("admin", `Eliminación de actividad "${removed.titulo}"`);
  return true;
}

export type StudentKitStatus = "Activo" | "Inactivo" | "Completado";

export interface StudentRow {
  kitId: string;
  course: string;
  level: string;
  points: number;
  challenges: number;
  lastActivity: string;
  status: StudentKitStatus;
}

export function getTeacherDashboard(): {
  totalStudents: number;
  averageProgress: number;
  completedChallenges: number;
  activeToday: number;
  students: StudentRow[];
} {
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

export interface MunicipalSchoolRow {
  school: string;
  level: string;
  activeKits: number;
  completionRate: number;
  avgMinutes: number;
}

export function getMunicipalDashboard(): {
  headline: { label: string; value: string; tone: "dark" | "green" | "innova" }[];
  filters: string[];
  schools: MunicipalSchoolRow[];
  notes: string[];
} {
  return {
    headline: [
      { label: "Kits en red", value: "1,248", tone: "dark" },
      { label: "Tasa de completitud", value: "72%", tone: "green" },
      { label: "Colegios activos", value: "12", tone: "innova" },
    ],
    filters: ["Renca", "6° básico", "Parvularia", "Últimos 30 días"],
    schools: [
      { school: "Colegio Piloto Central - Renca", level: "Básica media", activeKits: 24, completionRate: 81, avgMinutes: 148 },
      { school: "Escuela Capitán Pastene - Renca", level: "Básica inicial", activeKits: 18, completionRate: 67, avgMinutes: 112 },
      { school: "Liceo Cumbre de Cóndores - Renca", level: "Básica media", activeKits: 31, completionRate: 86, avgMinutes: 164 },
      { school: "Red territorial piloto - Renca", level: "Parvularia", activeKits: 9, completionRate: 54, avgMinutes: 68 },
    ],
    notes: [
      "Las métricas son agregadas y no exponen datos personales de estudiantes.",
      "La vista de agente municipal se alimenta de telemetría anónima por ID de kit.",
      "Los filtros permiten revisar tendencia por establecimiento y nivel etario.",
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
