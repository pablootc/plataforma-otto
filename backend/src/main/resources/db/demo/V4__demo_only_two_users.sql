-- Reemplaza cualquier usuario registrado por exactamente 2 cuentas demo.
DELETE FROM progreso_estudiante;
DELETE FROM auditoria;
DELETE FROM kits;
DELETE FROM cursos;
DELETE FROM colegios;
DELETE FROM usuarios;

INSERT INTO usuarios (id, email, firebase_uid, rol, estado, eliminado)
VALUES
  (gen_random_uuid(), 'admin@otto.local',    'admin@otto.local',    'ADMIN',    'ACTIVO', false),
  (gen_random_uuid(), 'profesor@otto.local', 'profesor@otto.local', 'PROFESOR', 'ACTIVO', false);

WITH prof AS (
  SELECT id FROM usuarios WHERE email = 'profesor@otto.local'
),
colegio AS (
  INSERT INTO colegios (id, nombre, comuna, activo)
  VALUES (gen_random_uuid(), 'Colegio Piloto Central', 'Renca', true)
  RETURNING id
)
INSERT INTO cursos (id, nombre, nivel_etario, colegio_id, profesor_id)
SELECT gen_random_uuid(), '4° Básico A', 'BASICA_INICIAL', colegio.id, prof.id
FROM colegio, prof;

WITH curso AS (
  SELECT id FROM cursos LIMIT 1
)
INSERT INTO kits (id, kit_id, curso_id, estado, eliminado)
SELECT gen_random_uuid(), x.kit_code, curso.id, 'ASIGNADO', false
FROM curso
CROSS JOIN (VALUES ('OTTO-0001'), ('OTTO-0002')) AS x(kit_code);
