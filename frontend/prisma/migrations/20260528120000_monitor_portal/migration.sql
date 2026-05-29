-- AlterTable eventos
ALTER TABLE "eventos" ADD COLUMN "fecha_fin" TIMESTAMPTZ(6);
ALTER TABLE "eventos" ADD COLUMN "meta_armado_total" INTEGER NOT NULL DEFAULT 0;

-- AlterTable monitores: add columns with temp defaults for existing rows
ALTER TABLE "monitores" ADD COLUMN "acceso_login" VARCHAR(32);
ALTER TABLE "monitores" ADD COLUMN "acceso_password_hash" VARCHAR(255);
ALTER TABLE "monitores" ADD COLUMN "acceso_expira_en" TIMESTAMPTZ(6);
ALTER TABLE "monitores" ADD COLUMN "mesa_numero" INTEGER;
ALTER TABLE "monitores" ADD COLUMN "curso_id" UUID;
ALTER TABLE "monitores" ADD COLUMN "meta_armado_individual" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "monitores" ADD COLUMN "kits_armados" INTEGER NOT NULL DEFAULT 0;

UPDATE "monitores" m
SET
  "acceso_login" = 'mon-' || substr(replace(m.id::text, '-', ''), 1, 6),
  "acceso_expira_en" = COALESCE(
    (SELECT e."fecha" + interval '1 day' FROM "eventos" e WHERE e.id = m."evento_id"),
    NOW() + interval '1 day'
  )
WHERE "acceso_login" IS NULL;

ALTER TABLE "monitores" ALTER COLUMN "acceso_login" SET NOT NULL;
ALTER TABLE "monitores" ALTER COLUMN "acceso_expira_en" SET NOT NULL;

CREATE UNIQUE INDEX "monitores_acceso_login_key" ON "monitores"("acceso_login");

ALTER TABLE "monitores" ADD CONSTRAINT "monitores_curso_id_fkey"
  FOREIGN KEY ("curso_id") REFERENCES "cursos"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- CreateTable asistencia_evento
CREATE TABLE "asistencia_evento" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "evento_id" UUID NOT NULL,
    "kit_id" UUID NOT NULL,
    "monitor_id" UUID NOT NULL,
    "curso_id" UUID NOT NULL,
    "mesa_numero" INTEGER NOT NULL,
    "presente_en" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "asistencia_evento_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "asistencia_evento_evento_id_kit_id_key" ON "asistencia_evento"("evento_id", "kit_id");
CREATE INDEX "idx_asistencia_monitor_id" ON "asistencia_evento"("monitor_id");
CREATE INDEX "idx_asistencia_evento_id" ON "asistencia_evento"("evento_id");

ALTER TABLE "asistencia_evento" ADD CONSTRAINT "asistencia_evento_evento_id_fkey"
  FOREIGN KEY ("evento_id") REFERENCES "eventos"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "asistencia_evento" ADD CONSTRAINT "asistencia_evento_kit_id_fkey"
  FOREIGN KEY ("kit_id") REFERENCES "kits"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "asistencia_evento" ADD CONSTRAINT "asistencia_evento_monitor_id_fkey"
  FOREIGN KEY ("monitor_id") REFERENCES "monitores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "asistencia_evento" ADD CONSTRAINT "asistencia_evento_curso_id_fkey"
  FOREIGN KEY ("curso_id") REFERENCES "cursos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
