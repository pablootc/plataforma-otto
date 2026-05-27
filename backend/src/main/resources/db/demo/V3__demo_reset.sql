-- ============================================================
-- DEMO — Reset + seed para entorno local de prueba
--
-- Se ejecuta SOLO si activas el perfil Spring "demo":
--   SPRING_PROFILES_ACTIVE=demo
--
-- ADVERTENCIA: Borra datos (TRUNCATE ... CASCADE).
-- ============================================================

-- 1) Limpiar todo (orden/relaciones resuelto con CASCADE)
TRUNCATE TABLE
  progreso_estudiante,
  auditoria,
  kits,
  cursos,
  colegios,
  actividades,
  recursos,
  usuarios
RESTART IDENTITY
CASCADE;

-- 2) Usuarios demo (para login DEV: idToken = email o "dev:<email>")
INSERT INTO usuarios (id, email, firebase_uid, rol, estado, eliminado)
VALUES
  (gen_random_uuid(), 'admin@otto.local',     'admin@otto.local',     'ADMIN',     'ACTIVO', false),
  (gen_random_uuid(), 'profesor@otto.local',  'profesor@otto.local',  'PROFESOR',  'ACTIVO', false),
  (gen_random_uuid(), 'municipal@otto.local', 'municipal@otto.local', 'MUNICIPAL', 'ACTIVO', false);

-- 3) Colegio + curso asignado a profesor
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

-- 4) Kits demo (asignados al curso)
WITH curso AS (
  SELECT id FROM cursos LIMIT 1
)
INSERT INTO kits (id, kit_id, curso_id, estado, eliminado)
SELECT gen_random_uuid(), x.kit_code, curso.id, 'ASIGNADO', false
FROM curso
CROSS JOIN (VALUES
  ('OTTO-0001'),
  ('OTTO-0002'),
  ('OTTO-0003')
) AS x(kit_code);

-- 5) Actividades demo
INSERT INTO actividades (id, titulo, tipo, nivel_etario, duracion_min, objetivo, eliminado)
VALUES
  (gen_random_uuid(), 'Armado Básico de OTTO', 'ARMADO',  'BASICA_INICIAL', 45,
   'El estudiante identifica y ensambla las piezas fundamentales del robot OTTO.', false),
  (gen_random_uuid(), 'Primer Programa: Caminar', 'CODIGO', 'BASICA_INICIAL', 40,
   'El estudiante crea un programa simple para mover OTTO hacia adelante.', false),
  (gen_random_uuid(), 'Desafío: Esquivar Obstáculos', 'DESAFIO', 'BASICA_INICIAL', 50,
   'El estudiante combina sensores y lógica para resolver un desafío guiado.', false);

-- 6) Recursos demo
INSERT INTO recursos (id, titulo, categoria, nivel_etario, url, tipo_mime, eliminado)
VALUES
  (gen_random_uuid(), 'Folleto: Mi Primer Robot', 'GUIA', 'BASICA_INICIAL',
   '/recursos/MPR_triptico_progr_ver2.pdf', 'application/pdf', false),
  (gen_random_uuid(), 'Guía: OTTO en Matemáticas', 'GUIA', 'BASICA_INICIAL',
   '/docs/contenidos/guias_pedagogicas/guia_01_otto_en_matematicas.md', 'text/markdown', false);

-- 7) Progreso demo (un kit con actividad en progreso)
WITH kit AS (
  SELECT id FROM kits WHERE kit_id = 'OTTO-0001'
),
act AS (
  SELECT id FROM actividades WHERE titulo = 'Primer Programa: Caminar'
)
INSERT INTO progreso_estudiante (id, kit_id, actividad_id, estado, puntaje)
SELECT gen_random_uuid(), kit.id, act.id, 'EN_PROGRESO', 10
FROM kit, act;
