-- ============================================================
-- V1 — Schema inicial OTTO Robot
-- ============================================================

-- Usuarios del sistema (profesores, admins, agentes municipales)
CREATE TABLE usuarios (
    id           UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    email        VARCHAR(255) UNIQUE NOT NULL,
    firebase_uid VARCHAR(128) UNIQUE,
    rol          VARCHAR(30)  NOT NULL CHECK (rol IN ('ADMIN', 'PROFESOR', 'MUNICIPAL')),
    estado       VARCHAR(20)  NOT NULL DEFAULT 'PENDIENTE'
                              CHECK (estado IN ('PENDIENTE', 'ACTIVO', 'INACTIVO')),
    creado_en    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    eliminado    BOOLEAN      NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_usuarios_email ON usuarios (email);
CREATE INDEX idx_usuarios_firebase_uid ON usuarios (firebase_uid);

-- Colegios participantes
CREATE TABLE colegios (
    id      UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre  VARCHAR(255) NOT NULL,
    comuna  VARCHAR(100) NOT NULL DEFAULT 'Renca',
    activo  BOOLEAN      NOT NULL DEFAULT TRUE
);

-- Cursos dentro de un colegio
CREATE TABLE cursos (
    id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre       VARCHAR(255) NOT NULL,
    nivel_etario VARCHAR(30)  NOT NULL
                              CHECK (nivel_etario IN ('PARVULARIA', 'BASICA_INICIAL', 'BASICA_MEDIA')),
    colegio_id   UUID        NOT NULL REFERENCES colegios (id),
    profesor_id  UUID        REFERENCES usuarios (id)
);

CREATE INDEX idx_cursos_colegio_id ON cursos (colegio_id);

-- Kits OTTO físicos (identificados con código alfanumérico)
CREATE TABLE kits (
    id        UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    kit_id    VARCHAR(20) UNIQUE NOT NULL,
    curso_id  UUID        REFERENCES cursos (id),
    estado    VARCHAR(20) NOT NULL DEFAULT 'DISPONIBLE'
                          CHECK (estado IN ('DISPONIBLE', 'ASIGNADO', 'PRESTADO', 'MANTENIMIENTO', 'INACTIVO')),
    creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    eliminado BOOLEAN     NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_kits_kit_id ON kits (kit_id);
CREATE INDEX idx_kits_curso_id ON kits (curso_id);

-- Actividades pedagógicas
CREATE TABLE actividades (
    id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    titulo       VARCHAR(255) NOT NULL,
    tipo         VARCHAR(30)  NOT NULL CHECK (tipo IN ('ARMADO', 'CODIGO', 'DESAFIO')),
    nivel_etario VARCHAR(30)  NOT NULL
                              CHECK (nivel_etario IN ('PARVULARIA', 'BASICA_INICIAL', 'BASICA_MEDIA')),
    duracion_min INTEGER,
    objetivo     TEXT,
    eliminado    BOOLEAN      NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_actividades_nivel_etario ON actividades (nivel_etario);

-- Progreso por estudiante (anonimizado por kit — sin datos personales)
CREATE TABLE progreso_estudiante (
    id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    kit_id       UUID        NOT NULL REFERENCES kits (id),
    actividad_id UUID        NOT NULL REFERENCES actividades (id),
    estado       VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE'
                             CHECK (estado IN ('PENDIENTE', 'EN_PROGRESO', 'COMPLETADO')),
    puntaje      INTEGER     NOT NULL DEFAULT 0,
    timestamp    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (kit_id, actividad_id)
);

CREATE INDEX idx_progreso_kit_id ON progreso_estudiante (kit_id);

-- Log de auditoría (inmutable — solo INSERT, nunca UPDATE/DELETE)
CREATE TABLE auditoria (
    id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_uid VARCHAR(128) NOT NULL,
    accion      VARCHAR(100) NOT NULL,
    entidad     VARCHAR(100),
    entidad_id  VARCHAR(100),
    ip          VARCHAR(45),
    timestamp   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_auditoria_usuario_uid ON auditoria (usuario_uid);
CREATE INDEX idx_auditoria_timestamp ON auditoria (timestamp);

-- Recursos pedagógicos
CREATE TABLE recursos (
    id           UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    titulo       VARCHAR(255) NOT NULL,
    categoria    VARCHAR(50),
    nivel_etario VARCHAR(30),
    url          TEXT         NOT NULL,
    tipo_mime    VARCHAR(100),
    eliminado    BOOLEAN      NOT NULL DEFAULT FALSE,
    creado_en    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_recursos_nivel_etario ON recursos (nivel_etario, categoria);
