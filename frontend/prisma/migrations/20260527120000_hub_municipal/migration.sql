-- AlterTable cursos
ALTER TABLE "cursos" ADD COLUMN IF NOT EXISTS "grado" VARCHAR(20);
ALTER TABLE "cursos" ADD COLUMN IF NOT EXISTS "letra" VARCHAR(5);
ALTER TABLE "cursos" ALTER COLUMN "nivel_etario" SET DEFAULT 'BASICA_INICIAL';

-- CreateTable eventos
CREATE TABLE "eventos" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "legacy_id" SERIAL NOT NULL,
    "nombre" VARCHAR(255) NOT NULL,
    "ubicacion" VARCHAR(255) NOT NULL,
    "descripcion" TEXT NOT NULL,
    "fecha" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT "eventos_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "eventos_legacy_id_key" ON "eventos"("legacy_id");

-- CreateTable evento_colegio
CREATE TABLE "evento_colegio" (
    "evento_id" UUID NOT NULL,
    "colegio_id" UUID NOT NULL,
    CONSTRAINT "evento_colegio_pkey" PRIMARY KEY ("evento_id","colegio_id")
);

-- CreateTable monitores
CREATE TABLE "monitores" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "legacy_id" SERIAL NOT NULL,
    "nombre" VARCHAR(255) NOT NULL,
    "email" VARCHAR(255),
    "evento_id" UUID NOT NULL,
    CONSTRAINT "monitores_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "monitores_legacy_id_key" ON "monitores"("legacy_id");
CREATE INDEX "idx_monitores_evento_id" ON "monitores"("evento_id");

-- CreateTable entrega_kit
CREATE TABLE "entrega_kit" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "evento_id" UUID NOT NULL,
    "kit_id" UUID NOT NULL,
    "monitor_id" UUID NOT NULL,
    "curso_id" UUID,
    "entregado_en" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "entrega_kit_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "idx_entrega_evento_id" ON "entrega_kit"("evento_id");
CREATE INDEX "idx_entrega_entregado_en" ON "entrega_kit"("entregado_en");

-- CreateTable kit_insignias
CREATE TABLE "kit_insignias" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "kit_id" UUID NOT NULL,
    "badge_id" VARCHAR(50) NOT NULL,
    "desbloqueado_en" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "kit_insignias_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "kit_insignias_kit_id_badge_id_key" ON "kit_insignias"("kit_id", "badge_id");
CREATE INDEX "idx_kit_insignias_kit_id" ON "kit_insignias"("kit_id");

-- AddForeignKey
ALTER TABLE "evento_colegio" ADD CONSTRAINT "evento_colegio_evento_id_fkey" FOREIGN KEY ("evento_id") REFERENCES "eventos"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "evento_colegio" ADD CONSTRAINT "evento_colegio_colegio_id_fkey" FOREIGN KEY ("colegio_id") REFERENCES "colegios"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "monitores" ADD CONSTRAINT "monitores_evento_id_fkey" FOREIGN KEY ("evento_id") REFERENCES "eventos"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "entrega_kit" ADD CONSTRAINT "entrega_kit_evento_id_fkey" FOREIGN KEY ("evento_id") REFERENCES "eventos"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "entrega_kit" ADD CONSTRAINT "entrega_kit_kit_id_fkey" FOREIGN KEY ("kit_id") REFERENCES "kits"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "entrega_kit" ADD CONSTRAINT "entrega_kit_monitor_id_fkey" FOREIGN KEY ("monitor_id") REFERENCES "monitores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "entrega_kit" ADD CONSTRAINT "entrega_kit_curso_id_fkey" FOREIGN KEY ("curso_id") REFERENCES "cursos"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "kit_insignias" ADD CONSTRAINT "kit_insignias_kit_id_fkey" FOREIGN KEY ("kit_id") REFERENCES "kits"("id") ON DELETE CASCADE ON UPDATE CASCADE;
