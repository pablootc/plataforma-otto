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
