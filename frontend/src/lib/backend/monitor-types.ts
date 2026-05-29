export interface HubMonitorAccesoDto {
  login: string;
  password: string;
  url: string;
  expiraEn: string;
}

export interface HubMonitorCreateResult {
  monitor: import("./hub-types").HubMonitorDto;
  acceso: HubMonitorAccesoDto;
}

export interface MonitorCursoOptionDto {
  id: string;
  nombre: string;
  colegioNombre: string;
}

export interface MonitorAsistenciaDto {
  id: string;
  kitId: string;
  mesaNumero: number;
  cursoNombre: string;
  presenteEn: string;
}

export interface MonitorProfileDto {
  id: string;
  nombre: string;
  eventoId: string;
  eventoNombre: string;
  eventoUbicacion: string;
  mesaNumero?: number;
  cursoId?: string;
  cursoNombre?: string;
  metaArmadoIndividual: number;
  kitsArmados: number;
  metaArmadoTotal: number;
  kitsArmadosEvento: number;
  setupCompleto: boolean;
  accesoExpiraEn: string;
  cursosDisponibles: MonitorCursoOptionDto[];
}

export interface MonitorLoginResult {
  token: string;
  expiraEn: string;
  monitor: MonitorProfileDto;
}
