export interface HubKitDto {
  id: string;
  kitId: string;
  estado: string;
}

export interface HubCursoDto {
  id: string;
  grado: string;
  letra?: string;
  nombre: string;
  kits: HubKitDto[];
  profesorId?: string | null;
  profesorNombre?: string;
  profesorEmail?: string;
}

export interface HubProfesorDto {
  id: string;
  nombre: string;
  email: string;
  colegioNombre: string;
}

export interface HubUsuarioDto {
  id: string;
  nombre: string;
  email: string;
  rol: string;
  estado: string;
  colegioNombre: string;
}

export interface HubRecursoDto {
  id: number;
  title: string;
  type: string;
  size: string;
  category: string;
  level: string;
  downloads: number;
}

export interface HubColegioDto {
  id: string;
  nombre: string;
  direccion: string;
  comuna: string;
  eventosAsignados: string[];
  cursos: HubCursoDto[];
}

export interface HubEventoDto {
  id: string;
  nombre: string;
  ubicacion: string;
  descripcion: string;
  fecha: string;
  colegios: string[];
}

export interface HubMonitorDto {
  id: string;
  nombre: string;
  email?: string;
  eventoId: string;
}

export function formatCursoNombre(grado: string, letra?: string | null): string {
  return letra ? `${grado}${letra}` : grado;
}
