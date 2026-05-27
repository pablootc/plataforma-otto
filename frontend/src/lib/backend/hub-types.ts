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
