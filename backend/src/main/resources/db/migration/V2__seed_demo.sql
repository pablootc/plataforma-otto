-- Datos demo Sprint 2 (solo si tablas vacías)
INSERT INTO colegios (id, nombre, comuna, activo)
SELECT gen_random_uuid(), 'Colegio Piloto Central', 'Renca', true
WHERE NOT EXISTS (SELECT 1 FROM colegios);

INSERT INTO actividades (titulo, tipo, nivel_etario, duracion_min, objetivo, eliminado)
SELECT 'Armado Básico de OTTO', 'ARMADO', 'BASICA_INICIAL', 45,
       'El estudiante identifica y ensambla las piezas fundamentales del robot OTTO.', false
WHERE NOT EXISTS (SELECT 1 FROM actividades);
