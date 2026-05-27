import type {
  Actividad,
  ActividadTipo,
  AuditLog,
  Colegio,
  Kit,
  KitStatus,
  NivelEtario,
  Resource,
  User,
  UserRole,
  UserStatus,
} from "./types";
import type {
  Actividad as ActividadDb,
  Auditoria,
  Colegio as ColegioDb,
  Kit as KitDb,
  Recurso,
  RolUsuario,
  EstadoKitDb,
  EstadoUsuario,
  NivelEtarioDb,
  TipoActividadDb,
  Usuario,
} from "@prisma/client";

const ROL_TO_DTO: Record<RolUsuario, UserRole> = {
  ADMIN: "Admin",
  PROFESOR: "Profesor",
  MUNICIPAL: "Agente Municipal",
};

const ROL_FROM_DTO: Record<UserRole, RolUsuario> = {
  Admin: "ADMIN",
  Profesor: "PROFESOR",
  "Agente Municipal": "MUNICIPAL",
};

const ESTADO_TO_DTO: Record<EstadoUsuario, UserStatus> = {
  ACTIVO: "Activo",
  PENDIENTE: "Pendiente",
  INACTIVO: "Inactivo",
};

const ESTADO_FROM_DTO: Record<UserStatus, EstadoUsuario> = {
  Activo: "ACTIVO",
  Pendiente: "PENDIENTE",
  Inactivo: "INACTIVO",
};

const KIT_TO_DTO: Record<EstadoKitDb, KitStatus> = {
  DISPONIBLE: "En Bodega",
  ASIGNADO: "Activo",
  PRESTADO: "Activo",
  MANTENIMIENTO: "Mantenimiento",
  INACTIVO: "Mantenimiento",
};

const KIT_FROM_DTO: Record<KitStatus, EstadoKitDb> = {
  Activo: "ASIGNADO",
  "En Bodega": "DISPONIBLE",
  Mantenimiento: "MANTENIMIENTO",
};

const NIVEL_TO_DTO: Record<NivelEtarioDb, NivelEtario> = {
  PARVULARIA: "parvularia",
  BASICA_INICIAL: "basica_inicial",
  BASICA_MEDIA: "basica_media",
};

const NIVEL_FROM_DTO: Record<NivelEtario, NivelEtarioDb> = {
  parvularia: "PARVULARIA",
  basica_inicial: "BASICA_INICIAL",
  basica_media: "BASICA_MEDIA",
};

const TIPO_TO_DTO: Record<TipoActividadDb, ActividadTipo> = {
  ARMADO: "Armado",
  CODIGO: "Programación",
  DESAFIO: "Desafío",
  MATEMATICAS: "Matemáticas",
  CIENCIAS: "Ciencias",
};

const TIPO_FROM_DTO: Record<ActividadTipo, TipoActividadDb> = {
  Armado: "ARMADO",
  Programación: "CODIGO",
  Desafío: "DESAFIO",
  Matemáticas: "MATEMATICAS",
  Ciencias: "CIENCIAS",
};

export function mapUser(u: Usuario): User {
  return {
    id: u.legacyId,
    name: u.nombre,
    email: u.email,
    role: ROL_TO_DTO[u.rol],
    school: u.colegioNombre,
    status: ESTADO_TO_DTO[u.estado],
  };
}

export function mapUserRole(role: UserRole): RolUsuario {
  return ROL_FROM_DTO[role];
}

export function mapUserStatus(status: UserStatus): EstadoUsuario {
  return ESTADO_FROM_DTO[status];
}

export function mapKit(k: KitDb): Kit {
  return {
    id: k.kitId,
    type: k.tipo,
    school: k.colegioNombre,
    teacher: k.profesorEmail,
    status: KIT_TO_DTO[k.estado],
  };
}

export function mapKitStatus(status: KitStatus): EstadoKitDb {
  return KIT_FROM_DTO[status];
}

export function mapColegio(c: ColegioDb): Colegio {
  return {
    id: c.legacyId,
    nombre: c.nombre,
    direccion: c.direccion,
    comuna: c.comuna,
  };
}

export function mapActividad(a: ActividadDb): Actividad {
  return {
    id: a.legacyId,
    titulo: a.titulo,
    tipo: TIPO_TO_DTO[a.tipo],
    nivel_etario: NIVEL_TO_DTO[a.nivelEtario],
    duracion_min: a.duracionMin ?? 0,
    objetivo_aprendizaje: a.objetivo ?? "",
    activa: a.activa,
  };
}

export function mapActividadTipo(tipo: ActividadTipo): TipoActividadDb {
  return TIPO_FROM_DTO[tipo];
}

export function mapNivelEtario(nivel: NivelEtario): NivelEtarioDb {
  return NIVEL_FROM_DTO[nivel];
}

export function mapRecurso(r: Recurso): Resource {
  const mime = r.tipoMime ?? "application/pdf";
  let type: Resource["type"] = "PDF";
  if (mime.includes("word") || mime.includes("docx")) type = "DOCX";
  else if (mime.includes("video") || mime.includes("mp4")) type = "MP4";

  return {
    id: r.legacyId,
    title: r.titulo,
    type,
    size: r.tamano,
    date: r.creadoEn.toISOString().slice(0, 10),
    level: r.nivelEtario ?? "",
    category: r.categoria ?? "",
    downloads: r.downloads,
  };
}

export function mapAudit(a: Auditoria): AuditLog {
  return {
    id: a.legacyId,
    user: a.usuarioUid,
    action: a.accion,
    date: a.timestamp.toISOString().slice(0, 16).replace("T", " "),
    ip: a.ip ?? "127.0.0.1",
  };
}

export function mimeFromResourceType(type: Resource["type"]): string {
  if (type === "DOCX") return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  if (type === "MP4") return "video/mp4";
  return "application/pdf";
}
