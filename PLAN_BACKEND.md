# Plan de Implementación Backend — OTTO Robot

> Stack: Java 21 + Spring Boot 3.4.2 · PostgreSQL · MongoDB · Firebase Auth  
> Metodología: sprints de 2 semanas · GitFlow strict  
> Prioridad: seguridad > corrección > rendimiento

---

## Distribución de tareas (3 devs)

| Dev | Área principal |
|-----|---------------|
| **Dev A** | Autenticación, seguridad, RBAC, auditoría |
| **Dev B** | Entidades relacionales: usuarios, kits, colegios, actividades (PostgreSQL) |
| **Dev C** | Progreso estudiante, telemetría, chatbot LLM (MongoDB + OpenAI) |

---

## Sprint 0 — Infraestructura base ✅ (Semana 1–2)

### Todos los devs

- [x] Definir variables de entorno (`.env.example`) con todos los secrets necesarios
- [x] Configurar Docker Compose local:
  - PostgreSQL 16
  - MongoDB 7
  - pgAdmin (opcional, perfil `tools`)
- [x] Establecer convenciones de código: Checkstyle, spotbugs, formato
- [ ] Crear rama `develop` y política de PRs (mínimo 1 reviewer) ← _GitHub UI_
- [x] Configurar GitHub Actions: build + test en cada PR (service containers PG + Mongo)

### Dev A
- [x] Configurar `SecurityFilterChain` base (Spring Security 6)
- [x] Integrar Firebase Admin SDK para verificar tokens JWT
- [x] Definir roles: `ROLE_ADMIN`, `ROLE_PROFESOR`, `ROLE_MUNICIPAL`, `ROLE_ESTUDIANTE`
- [x] Crear `SecurityConfig` con CORS restringido por origen

### Dev B
- [x] Diseñar y crear esquema PostgreSQL (`V1__init_schema.sql`, Flyway)
- [x] Configurar `application.yml` para datasource + Flyway (migraciones versionadas)
- [x] Crear entidades JPA base: `Usuario`, `Colegio`, `Kit`, `Actividad` (+ `Curso`, `ProgresoEstudiante`, `Auditoria`, `Recurso`)

### Dev C
- [x] Configurar conexión MongoDB (`MongoClient`, índices via `@CompoundIndex`)
- [x] Crear colecciones: `telemetria_eventos`, `chatbot_logs`
- [x] Definir documentos con `@Document` y validadores

---

## Sprint 1 — Autenticación y usuarios ✅ (Semana 3–4)

### Dev A — CRÍTICO: Autenticación segura

- [x] **Filtro JWT** (`JwtAuthFilter`): extrae y valida token Firebase en cada request; vincula Firebase UID al usuario de BD
- [x] **Endpoint de login** `POST /api/auth/login`:
  - Recibe `idToken` de Firebase desde el frontend
  - Verifica con Firebase Admin SDK (`FirebaseAuthService`)
  - Retorna rol + datos mínimos del usuario (sin datos sensibles)
- [x] **Middleware de roles**: `@PreAuthorize("hasRole('ADMIN')")` en `UsuarioAdminController`; reglas por path en `SecurityConfig`
- [x] **Rate limiting**: máx. 10 intentos de login por IP en 15 min (`RateLimitingService`, Bucket4j)
- [x] **Auditoría de accesos**: `AuditService` loguea `uid`, `accion`, `entidad`, `ip`, `timestamp` en login y CRUD
- [x] Validar que estudiantes no acceden a endpoints de profesores/admin (reglas en `SecurityConfig`)
- [x] **Headers HTTP seguros**: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `HSTS` en `SecurityConfig`
- [x] **BCrypt strength 12**: `PasswordEncoder` bean en `SecurityConfig`

### Dev B — CRUD Usuarios

- [x] `GET /api/admin/usuarios` — solo ADMIN, paginado (máx. 100 items/página)
- [x] `POST /api/admin/usuarios` — crear cuenta (email + rol), estado PENDIENTE
- [x] `PUT /api/admin/usuarios/{id}` — editar rol/estado
- [x] `DELETE /api/admin/usuarios/{id}` — desactivar (soft delete, nunca borrar)
- [x] Validar que no existan dos usuarios con el mismo email (constraint + error 409)
- [x] Hash de contraseñas: BCrypt strength 12 (fallback; Firebase es el auth principal)

### Dev C — Dashboard estudiante

- [x] Acceso por Kit ID alfanumérico (sin credenciales personales — Ley 21.719)
- [x] `GET /api/estudiante/dashboard?kitId=RC-1201`
- [x] Validar que el kitId existe y está activo antes de responder
- [x] Nunca retornar nombre, RUT ni datos identificables del estudiante

---

## Sprint 2 — Kits, colegios y actividades (Semana 5–6)

### Dev B — Inventario de Kits

- [ ] `GET /api/admin/kits` — listar con filtros (estado, colegio, nivel)
- [ ] `POST /api/admin/kits/batch` — generar lote con IDs únicos (formato `RC-XXXX`)
- [ ] `PUT /api/admin/kits/{id}` — asignar a colegio/curso, cambiar estado
- [ ] `DELETE /api/admin/kits/{id}` — soft delete con registro en auditoría
- [ ] Generar IDs únicos: `UUID` truncado + prefijo `RC-` + verificación de colisión
- [ ] Endpoint para **importar kits desde CSV** (admin sube archivo, se procesa async)

### Dev B — Colegios y cursos

- [ ] `GET /api/admin/colegios` — listar colegios de Renca
- [ ] `POST /api/admin/colegios` — crear colegio
- [ ] `GET /api/admin/cursos` — listar cursos por colegio
- [ ] Relación: `Colegio` → muchos `Curso` → muchos `Kit`

### Dev A — Auditoría

- [ ] `GET /api/admin/auditoria` — solo ADMIN, paginado, con filtros por fecha/acción/usuario
- [ ] Interceptor AOP (`@Around`) que loguea automáticamente en cada endpoint admin:
  - `usuario_uid`, `accion`, `entidad`, `id_entidad`, `ip`, `timestamp`, `resultado`
- [ ] Los logs de auditoría son **inmutables**: solo INSERT, nunca UPDATE/DELETE
- [ ] Retención mínima: 1 año

### Dev C — Actividades y desafíos

- [ ] `GET /api/actividades` — filtradas por nivel etario (parvularia, básica inicial, básica media)
- [ ] `POST /api/admin/actividades` — crear con validación de campos obligatorios
- [ ] `PUT /api/admin/actividades/{id}` — editar
- [ ] `DELETE /api/admin/actividades/{id}` — soft delete

---

## Sprint 3 — Progreso, telemetría y recursos (Semana 7–8)

### Dev C — Progreso estudiante (PostgreSQL)

- [ ] `POST /api/estudiante/progreso` — registrar avance (kitId, actividadId, estado, puntaje)
- [ ] `GET /api/profesor/dashboard?cursoId=X` — progreso anonimizado de todos los kits del curso
- [ ] Lógica de insignias/badges: calcular automáticamente al guardar progreso
- [ ] **Nunca retornar datos que permitan identificar al estudiante** al profesor

### Dev C — Telemetría (MongoDB)

- [ ] `POST /api/telemetria` — recibir eventos del frontend (tipo, kitId, timestamp, metadata)
- [ ] Eventos a registrar: `inicio_sesion`, `actividad_completada`, `bloque_agregado`, `codigo_ejecutado`
- [ ] `GET /api/profesor/telemetria?cursoId=X` — resumen de actividad por kit (anonimizado)
- [ ] `GET /api/municipal/dashboard` — métricas agregadas por colegio/nivel/fecha
- [ ] Índices MongoDB: `(kitId, timestamp)` y `(colegioId, timestamp)`

### Dev B — Recursos pedagógicos

- [ ] `GET /api/recursos` — listar por categoría y nivel, con paginación
- [ ] `POST /api/admin/recursos` — subir archivo (PDF, DOCX, MP4)
  - Validar tipo MIME y tamaño (máx. 100 MB)
  - Almacenar en S3/Cloudflare R2 (no en el servidor)
  - Guardar solo la URL en PostgreSQL
- [ ] `DELETE /api/admin/recursos/{id}` — soft delete + eliminar de S3

---

## Sprint 4 — Chatbot LLM y optimización (Semana 9–10)

### Dev C — Chatbot pedagógico (solo profesores)

- [ ] `POST /api/profesor/chatbot`
  - Validar que el usuario tiene rol `PROFESOR`
  - Sanitizar el prompt antes de enviarlo a OpenAI
  - Limitar a 20 requests por profesor por hora (rate limiting por UID)
  - Loguear prompt + respuesta en MongoDB (sin datos de alumnos)
  - Timeout de 30s, reintentar 1 vez ante fallo
- [ ] Nunca incluir datos de estudiantes en el contexto del chatbot

### Dev A — Hardening de seguridad

- [ ] **Input validation** global: `@Valid` + `BindingResult` en todos los endpoints con body
- [ ] **SQL injection**: usar solo JPA/Criteria API, nunca concatenar strings en queries
- [ ] **OWASP Top 10**: revisar checklist completo antes del deploy
- [ ] Configurar **MFA obligatorio** para cuentas ADMIN en Firebase ← _Firebase Console_

### Dev B — Performance

- [ ] Paginación en todos los listados (máx. 100 items por página)
- [ ] Índices PostgreSQL: `(email)`, `(kit_id)`, `(colegio_id, nivel_etario)`
- [ ] Cache con Redis para: listado de colegios, actividades por nivel (TTL 10 min)
- [ ] Pool de conexiones: HikariCP con máx. 20 conexiones

---

## Sprint 5 — Testing, QA y Deploy (Semana 11–12)

### Todos los devs

- [ ] **Tests unitarios**: mínimo 80% de cobertura en servicios (`@ExtendWith(MockitoExtension.class)`)
- [ ] **Tests de integración**: `@SpringBootTest` con base de datos real (Testcontainers)
- [ ] **Tests de seguridad**: verificar que cada endpoint rechaza roles incorrectos
- [ ] Revisar y actualizar dependencias (dependabot o `mvn versions:check`)
- [ ] Documentar todos los endpoints con OpenAPI/Swagger (`springdoc-openapi`)

### Dev A — Deploy

- [ ] Configurar **Render** (backend): variables de entorno, health check en `/api/health`
- [ ] Configurar **Vercel** (frontend): variables `NEXT_PUBLIC_API_BASE_URL`
- [ ] Configurar dominio + HTTPS (Cloudflare proxy)
- [ ] Configurar alertas de error (Sentry o equivalente)
- [ ] Reemplazar el mock layer del frontend por llamadas reales al backend (endpoint por endpoint)

---

## Base de datos — Esquema PostgreSQL

```sql
-- Usuarios del sistema (profesores, admins, agentes)
CREATE TABLE usuarios (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email       VARCHAR(255) UNIQUE NOT NULL,
  firebase_uid VARCHAR(128) UNIQUE,
  rol         VARCHAR(30) NOT NULL CHECK (rol IN ('ADMIN','PROFESOR','MUNICIPAL')),
  estado      VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE',
  creado_en   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  eliminado   BOOLEAN NOT NULL DEFAULT FALSE
);

-- Colegios participantes
CREATE TABLE colegios (
  id       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre   VARCHAR(255) NOT NULL,
  comuna   VARCHAR(100) NOT NULL DEFAULT 'Renca',
  activo   BOOLEAN NOT NULL DEFAULT TRUE
);

-- Cursos dentro de un colegio
CREATE TABLE cursos (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre      VARCHAR(255) NOT NULL,
  nivel_etario VARCHAR(30) NOT NULL CHECK (nivel_etario IN ('PARVULARIA','BASICA_INICIAL','BASICA_MEDIA')),
  colegio_id  UUID NOT NULL REFERENCES colegios(id),
  profesor_id UUID REFERENCES usuarios(id)
);

-- Kits OTTO físicos
CREATE TABLE kits (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kit_id    VARCHAR(20) UNIQUE NOT NULL,  -- ej: RC-1201
  curso_id  UUID REFERENCES cursos(id),
  estado    VARCHAR(20) NOT NULL DEFAULT 'DISPONIBLE',
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  eliminado BOOLEAN NOT NULL DEFAULT FALSE
);

-- Actividades pedagógicas
CREATE TABLE actividades (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo          VARCHAR(255) NOT NULL,
  tipo            VARCHAR(30) NOT NULL CHECK (tipo IN ('ARMADO','CODIGO','DESAFIO')),
  nivel_etario    VARCHAR(30) NOT NULL,
  duracion_min    INT,
  objetivo        TEXT,
  eliminado       BOOLEAN NOT NULL DEFAULT FALSE
);

-- Progreso por estudiante (anonimizado por kit)
CREATE TABLE progreso_estudiante (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kit_id       UUID NOT NULL REFERENCES kits(id),
  actividad_id UUID NOT NULL REFERENCES actividades(id),
  estado       VARCHAR(20) NOT NULL CHECK (estado IN ('PENDIENTE','EN_PROGRESO','COMPLETADO')),
  puntaje      INT DEFAULT 0,
  timestamp    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (kit_id, actividad_id)
);

-- Log de auditoría (inmutable)
CREATE TABLE auditoria (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_uid  VARCHAR(128) NOT NULL,
  accion       VARCHAR(100) NOT NULL,
  entidad      VARCHAR(100),
  entidad_id   VARCHAR(100),
  ip           VARCHAR(45),
  timestamp    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Recursos pedagógicos
CREATE TABLE recursos (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo       VARCHAR(255) NOT NULL,
  categoria    VARCHAR(50),
  nivel_etario VARCHAR(30),
  url          TEXT NOT NULL,
  tipo_mime    VARCHAR(100),
  eliminado    BOOLEAN NOT NULL DEFAULT FALSE,
  creado_en    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## Reglas de seguridad (no negociables)

1. **Ley 21.719**: ningún endpoint retorna nombre, RUT ni datos identificables de estudiantes menores. El `kit_id` es el único identificador.
2. **Passwords**: BCrypt strength 12. Firebase es el proveedor principal.
3. **JWT**: validar firma, expiración y audience en cada request.
4. **SQL**: solo JPA o queries tipadas. Prohibido `nativeQuery` con strings concatenados.
5. **CORS**: solo orígenes explícitos en `application.yml` (no `*`).
6. **Uploads**: validar MIME real (magic bytes), tamaño, y almacenar en S3 (nunca en disco local).
7. **Logs**: nunca loguear tokens, passwords, ni datos personales de menores.
8. **Soft delete**: nunca borrar registros críticos (kits, progreso, auditoría).
9. **Rate limiting**: todos los endpoints públicos o de auth.
10. **MFA**: obligatorio para cuentas ADMIN.

---

## Conexión frontend → backend

Al implementar cada endpoint, reemplazar en el frontend el mock correspondiente en `src/app/api/`:

| Mock frontend | Endpoint real backend | Sprint |
|---|---|---|
| `/api/admin/users` | `GET /api/admin/usuarios` | ✅ Sprint 1 |
| `/api/admin/kits` | `GET /api/admin/kits` | Sprint 2 |
| `/api/admin/colegios` | `GET /api/admin/colegios` | Sprint 2 |
| `/api/admin/actividades` | `GET /api/admin/actividades` | Sprint 2 |
| `/api/admin/resources` | `GET /api/admin/recursos` | Sprint 3 |
| `/api/admin/audit` | `GET /api/admin/auditoria` | Sprint 2 |
| `/api/profesor/dashboard` | `GET /api/profesor/dashboard` | Sprint 3 |
| `/api/profesor/chatbot` | `POST /api/profesor/chatbot` | Sprint 4 |
| `/api/profesor/telemetria` | `GET /api/profesor/telemetria` | Sprint 3 |
| `/api/estudiante/dashboard` | `GET /api/estudiante/dashboard` | ✅ Sprint 1 |
| `/api/municipal/dashboard` | `GET /api/municipal/dashboard` | Sprint 3 |

---

## Checklist antes de ir a producción

- [ ] Sin secrets en el código ni en el repositorio
- [ ] Todas las variables de entorno en Render/Vercel, no en archivos
- [ ] HTTPS forzado en todos los endpoints
- [ ] Health check respondiendo en `/api/health`
- [ ] Backup automático de PostgreSQL configurado
- [ ] Tests de integración pasando en CI
- [ ] OWASP Top 10 revisado
- [ ] Rate limiting activo en endpoints públicos
- [ ] Logs de auditoría funcionando
- [ ] Mock layer del frontend desactivado
