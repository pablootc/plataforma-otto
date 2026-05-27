-- CreateEnum
CREATE TYPE "RolUsuario" AS ENUM ('ADMIN', 'PROFESOR', 'MUNICIPAL');
CREATE TYPE "EstadoUsuario" AS ENUM ('PENDIENTE', 'ACTIVO', 'INACTIVO');
CREATE TYPE "NivelEtarioDb" AS ENUM ('PARVULARIA', 'BASICA_INICIAL', 'BASICA_MEDIA');
CREATE TYPE "TipoActividadDb" AS ENUM ('ARMADO', 'CODIGO', 'DESAFIO', 'MATEMATICAS', 'CIENCIAS');
CREATE TYPE "EstadoKitDb" AS ENUM ('DISPONIBLE', 'ASIGNADO', 'PRESTADO', 'MANTENIMIENTO', 'INACTIVO');
CREATE TYPE "EstadoProgresoDb" AS ENUM ('PENDIENTE', 'EN_PROGRESO', 'COMPLETADO');

-- CreateTable
CREATE TABLE "usuarios" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "legacy_id" SERIAL NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "nombre" VARCHAR(255) NOT NULL DEFAULT '',
    "firebase_uid" VARCHAR(128),
    "rol" "RolUsuario" NOT NULL,
    "estado" "EstadoUsuario" NOT NULL DEFAULT 'PENDIENTE',
    "colegio_nombre" VARCHAR(255) NOT NULL DEFAULT '',
    "creado_en" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "eliminado" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "colegios" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "legacy_id" SERIAL NOT NULL,
    "nombre" VARCHAR(255) NOT NULL,
    "direccion" VARCHAR(255) NOT NULL DEFAULT '',
    "comuna" VARCHAR(100) NOT NULL DEFAULT 'Renca',
    "activo" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "colegios_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "cursos" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "nombre" VARCHAR(255) NOT NULL,
    "nivel_etario" "NivelEtarioDb" NOT NULL,
    "colegio_id" UUID NOT NULL,
    "profesor_id" UUID,

    CONSTRAINT "cursos_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "kits" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "kit_id" VARCHAR(20) NOT NULL,
    "tipo" VARCHAR(50) NOT NULL DEFAULT 'OTTO DIY',
    "colegio_nombre" VARCHAR(255) NOT NULL DEFAULT '',
    "profesor_email" VARCHAR(255) NOT NULL DEFAULT '',
    "curso_id" UUID,
    "estado" "EstadoKitDb" NOT NULL DEFAULT 'DISPONIBLE',
    "creado_en" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "eliminado" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "kits_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "actividades" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "legacy_id" SERIAL NOT NULL,
    "titulo" VARCHAR(255) NOT NULL,
    "tipo" "TipoActividadDb" NOT NULL,
    "nivel_etario" "NivelEtarioDb" NOT NULL,
    "duracion_min" INTEGER,
    "objetivo" TEXT,
    "activa" BOOLEAN NOT NULL DEFAULT true,
    "eliminado" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "actividades_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "progreso_estudiante" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "kit_id" UUID NOT NULL,
    "actividad_id" UUID NOT NULL,
    "estado" "EstadoProgresoDb" NOT NULL DEFAULT 'PENDIENTE',
    "puntaje" INTEGER NOT NULL DEFAULT 0,
    "timestamp" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "progreso_estudiante_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "auditoria" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "legacy_id" SERIAL NOT NULL,
    "usuario_uid" VARCHAR(128) NOT NULL,
    "accion" VARCHAR(100) NOT NULL,
    "entidad" VARCHAR(100),
    "entidad_id" VARCHAR(100),
    "ip" VARCHAR(45),
    "timestamp" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "auditoria_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "recursos" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "legacy_id" SERIAL NOT NULL,
    "titulo" VARCHAR(255) NOT NULL,
    "categoria" VARCHAR(50),
    "nivel_etario" VARCHAR(30),
    "url" TEXT NOT NULL,
    "tipo_mime" VARCHAR(100),
    "tamano" VARCHAR(32) NOT NULL DEFAULT '—',
    "downloads" INTEGER NOT NULL DEFAULT 0,
    "eliminado" BOOLEAN NOT NULL DEFAULT false,
    "creado_en" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "recursos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "usuarios_legacy_id_key" ON "usuarios"("legacy_id");
CREATE UNIQUE INDEX "usuarios_email_key" ON "usuarios"("email");
CREATE UNIQUE INDEX "usuarios_firebase_uid_key" ON "usuarios"("firebase_uid");
CREATE INDEX "idx_usuarios_email" ON "usuarios"("email");

CREATE UNIQUE INDEX "colegios_legacy_id_key" ON "colegios"("legacy_id");

CREATE INDEX "idx_cursos_colegio_id" ON "cursos"("colegio_id");

CREATE UNIQUE INDEX "kits_kit_id_key" ON "kits"("kit_id");
CREATE INDEX "idx_kits_kit_id" ON "kits"("kit_id");
CREATE INDEX "idx_kits_curso_id" ON "kits"("curso_id");

CREATE UNIQUE INDEX "actividades_legacy_id_key" ON "actividades"("legacy_id");
CREATE INDEX "idx_actividades_nivel_etario" ON "actividades"("nivel_etario");

CREATE INDEX "idx_progreso_kit_id" ON "progreso_estudiante"("kit_id");
CREATE UNIQUE INDEX "progreso_estudiante_kit_id_actividad_id_key" ON "progreso_estudiante"("kit_id", "actividad_id");

CREATE UNIQUE INDEX "auditoria_legacy_id_key" ON "auditoria"("legacy_id");
CREATE INDEX "idx_auditoria_usuario_uid" ON "auditoria"("usuario_uid");
CREATE INDEX "idx_auditoria_timestamp" ON "auditoria"("timestamp");

CREATE UNIQUE INDEX "recursos_legacy_id_key" ON "recursos"("legacy_id");
CREATE INDEX "idx_recursos_nivel_etario" ON "recursos"("nivel_etario", "categoria");

-- AddForeignKey
ALTER TABLE "cursos" ADD CONSTRAINT "cursos_colegio_id_fkey" FOREIGN KEY ("colegio_id") REFERENCES "colegios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "cursos" ADD CONSTRAINT "cursos_profesor_id_fkey" FOREIGN KEY ("profesor_id") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "kits" ADD CONSTRAINT "kits_curso_id_fkey" FOREIGN KEY ("curso_id") REFERENCES "cursos"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "progreso_estudiante" ADD CONSTRAINT "progreso_estudiante_kit_id_fkey" FOREIGN KEY ("kit_id") REFERENCES "kits"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "progreso_estudiante" ADD CONSTRAINT "progreso_estudiante_actividad_id_fkey" FOREIGN KEY ("actividad_id") REFERENCES "actividades"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
