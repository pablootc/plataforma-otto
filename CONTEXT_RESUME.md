# CONTEXTO PROYECTO OTTO ROBOT - VERSION RESUMIDA

Ultima actualizacion: 28 Mayo 2026
Version: 2.0 (Semestre 2 - Desarrollo Activo)

---

## VISION Y OBJETIVOS

Plataforma educativa web que continúa "Mi Primer Robot", colaboración InnovaUTEM + Municipalidad de Renca.

Objetivo: Centralizar experiencia de aprendizaje STEAM para estudiantes parvularia a básica media (4-12 años), con herramientas pedagógicas para profesores, métricas de impacto para agentes municipales, y paneles de administración para coordinadores.

Actores del sistema:
- Estudiante: acceso anónimo por ID de Kit, interfaz adaptada por edad
- Profesor: dashboard pedagógico, chatbot IA, recursos
- Agente Municipal: métricas de impacto, análisis por establecimiento
- Administrador: gestión usuarios, contenido, kits, auditoría

Rangos etarios:
- Parvularia (4-6): 100% icónico, audio guiado, sin texto, actividades 3-5 min
- Básica Inicial (6-9): texto simple + imagen, bloques visuales
- Básica Media (10-12): desafíos programación por bloques, gamificación avanzada

---

## STACK TECNOLOGICO

Frontend:
- Next.js 16.2.1 + React 19.2.4 + TailwindCSS 4
- TypeScript 5, pnpm 9.15.9, Node.js 20.9.0+
- Prisma 6.9.0 (ORM)
- ESLint 9

Backend:
- Java Spring Boot 3.4.2
- OpenJDK 21 LTS
- PostgreSQL 15+
- MongoDB 6.0+
- Firebase Admin SDK 9.4.2
- Bucket4j 8.10.1 (rate limiting)
- Flyway (migraciones)

Hosting:
- Frontend: Vercel (auto-deploy)
- Backend: Render (auto-deploy)
- Database: Railway (PostgreSQL integrado)
- CDN/DNS/SSL: Cloudflare

---

## ARQUITECTURA

Capas:
1. Presentación: 4 dashboards (Estudiante, Profesor, Municipal, Administrador)
2. API: Spring Boot REST controllers + services + repositories
3. Persistencia: PostgreSQL (datos estructurados) + MongoDB (telemetría, logs)

Flujo datos:
Cliente HTTP request (Firebase token) → Spring Security valida → Controller → Service → Repository → BD → Response JSON → Cliente renderiza UI

---

## ESTRUCTURA CARPETAS

Frontend (Next.js App Router):
```
frontend/src/
  app/
    estudiante/dashboard/     (actividades, progreso)
    profesor/dashboard/       (chatbot, recursos, telemetria)
    municipal/                (métricas)
    admin/dashboard/          (CRUD usuarios, kits, colegios, contenido, auditoría)
    hub/login/                (login trabajador Hub)
    api/                      (rutas API Next.js)
  components/               (React components reutilizables)
  lib/                      (utilidades, repositorios, tipos)
  lib/backend/repositories/ (acceso a datos)
prisma/
  schema.prisma             (modelos Prisma)
  migrations/               (versionadas)
```

Backend (Spring Boot):
```
backend/src/main/java/cl/utem/ottorobot/
  OttoRobotApplication.java  (main)
  config/                    (Security, CORS, Web)
  entity/                    (JPA entities)
  dto/                       (data transfer objects)
  controller/                (REST endpoints)
  service/                   (lógica negocio)
  repository/                (JPA repositories)
  security/                  (autenticación, autorización)
  exception/                 (excepciones personalizadas)
  aspect/                    (AOP auditoría)
  resources/
    application.yml          (configuración principal)
```

---

## DEPENDENCIAS

Frontend (package.json):
- @prisma/client 6.9.0
- next 16.2.1
- react 19.2.4
- react-dom 19.2.4
- tailwindcss 4
- typescript 5
- eslint 9

Backend (pom.xml):
- spring-boot-starter-web
- spring-boot-starter-security
- spring-boot-starter-validation
- spring-boot-starter-data-jpa
- postgresql
- flyway-core + flyway-database-postgresql
- spring-boot-starter-data-mongodb
- firebase-admin 9.4.2
- bucket4j-core 8.10.1
- spring-boot-starter-aop
- spring-boot-starter-test

---

## BASE DE DATOS - PRISMA SCHEMA

Enums principales:
- RolUsuario: ADMIN, PROFESOR, MUNICIPAL
- EstadoUsuario: PENDIENTE, ACTIVO, INACTIVO
- NivelEtarioDb: PARVULARIA, BASICA_INICIAL, BASICA_MEDIA
- TipoActividadDb: ARMADO, CODIGO, DESAFIO, MATEMATICAS, CIENCIAS
- EstadoKitDb: DISPONIBLE, ASIGNADO, PRESTADO, MANTENIMIENTO, INACTIVO
- EstadoProgresoDb: PENDIENTE, EN_PROGRESO, COMPLETADO

Modelos PostgreSQL:
- Usuario (id UUID, email, nombre, rol, estado, colegio_nombre, creado_en, eliminado)
- Colegio (id UUID, nombre, direccion, comuna, activo)
- Curso (id UUID, nombre, grado, letra, nivel_etario, colegio_id, profesor_id)
- Kit (id UUID, kit_id único, tipo, colegio_nombre, profesor_email, curso_id, estado, creado_en)
- Actividad (id UUID, titulo, tipo, nivel_etario, duracion_min, objetivo, activa)
- ProgresoEstudiante (kit_id + actividad_id, estado, puntaje, timestamp)
- Recurso (id UUID, titulo, categoria, nivel_etario, url, tipo_mime, tamano, downloads)
- Evento (id UUID, nombre, ubicacion, descripcion, fecha, activo)
- EventoColegio (evento_id + colegio_id - junction table)
- Monitor (id UUID, nombre, email, evento_id)
- EntregaKit (id UUID, evento_id, kit_id, monitor_id, curso_id, entregado_en)
- Auditoria (id UUID, usuario_uid, accion, entidad, entidad_id, ip, timestamp)
- KitInsignia (kit_id + badge_id, desbloqueado_en)

Relaciones:
- Usuario 1→N Curso (profesor)
- Colegio 1→N Curso
- Colegio N↔M Evento (EventoColegio)
- Curso 1→N Kit
- Kit 1→N ProgresoEstudiante
- Actividad 1→N ProgresoEstudiante
- Evento 1→N Monitor
- Kit 1→N KitInsignia

---

## API REST ENDPOINTS

Base URL: 
- Desarrollo: http://localhost:8080/api
- Producción: https://api.ottorobot.utem.cl/api

Rutas Admin (/api/admin/*):
- GET/POST/PUT/DELETE /users
- GET/POST/PUT/DELETE /kits
- POST /kits/batch (importar lote)
- GET/POST/PUT/DELETE /colegios
- GET/POST/PUT/DELETE /actividades
- GET/POST/DELETE /resources
- GET /audit (logs auditoría)
- GET /metrics (general, colegios, actividades)

Rutas Hub (/api/hub/*):
- GET/POST/PUT/DELETE /colegios
- GET/POST/PUT/DELETE /colegios/:id/cursos
- GET/POST/PUT/DELETE /cursos/:id
- GET/POST /profesores
- GET/POST/PUT/DELETE /eventos
- POST /eventos/:id/colegios (asignar colegio)
- GET/POST /eventos/:id/monitores
- GET /recursos
- GET /dotacion

Rutas Profesor (/api/profesor/*):
- GET /dashboard
- POST /chatbot (enviar mensaje)
- GET /resources
- GET /telemetria

Rutas Estudiante (/api/estudiante/*):
- GET /dashboard
- GET /badges
- GET /kit

Rutas Municipal (/api/municipal/*):
- GET /dashboard

---

## AUTENTICACION Y AUTORIZACION

Flujo autenticación:
1. Usuario ingresa credenciales
2. Cliente envía a Firebase Authentication
3. Firebase retorna ID Token
4. Cliente almacena en sessionStorage/cookie segura
5. Cliente incluye en Authorization header: "Bearer <token>"
6. Backend valida con Firebase Admin SDK
7. Spring Security verifica rol y autorización
8. Request llega a controller si está autorizado

Roles:
- ADMIN: acceso /api/admin/*, /api/hub/*
- PROFESOR: acceso /api/profesor/*
- MUNICIPAL: acceso /api/municipal/*, métricas en /api/admin/metrics
- ESTUDIANTE (anónimo): acceso /api/estudiante/*, identificado por Kit ID

Matriz acceso:
|Endpoint|ADMIN|PROFESOR|MUNICIPAL|ESTUDIANTE|
|--------|-----|--------|---------|----------|
|/api/admin/*|✓|✗|✗|✗|
|/api/hub/*|✓|✗|✗|✗|
|/api/profesor/*|✗|✓|✗|✗|
|/api/municipal/*|✓|✗|✓|✗|
|/api/estudiante/*|✗|✗|✗|✓|

---

## COMPONENTES Y UI

Paleta colores UTEM/Innova (Tailwind):
- utem-dark: #003B5C (azul UTEM oscuro)
- utem-innova: #2A5A9B (azul Innova principal)
- utem-green: #00A368 (verde UTEM)
- utem-light: #4E89D4 (celeste/azul claro)
- utem-gray: #F4F7F6 (gris fondo)

Componentes layout:
- InnovaDashboardShell: shell base dashboards
- InnovaLoginCard: card login
- MissionHeader: encabezado misión
- FilterPills: filtros
- Modal: modal genérico

Estilos:
- Botones principales: bg-orange-500
- Botones secundarios: bg-gray-300
- Botones peligro: bg-red-500
- Botones info: bg-blue-500
- Tarjetas: rounded-[2.5rem], border-4, shadow-lg
- Efectos hover: -translate-y-0.5, transition-all
- Efectos click: scale-[0.99]

Componentes por nivel etario:
- Parvularia: 100% icónico, elementos 48x48px mínimo, audio guiado
- Básica Inicial: texto simple + imagen, bloques visuales
- Básica Media: programación por bloques, gamificación, progreso visible

---

## FLUJOS DE NEGOCIO

Flujo 1 - Estudiante accede plataforma:
1. Escanea QR con ID Kit
2. Sistema detecta nivel etario
3. Carga interfaz adaptada
4. GET /api/estudiante/dashboard → actividades, progreso, insignias
5. Interactúa con actividades
6. POST /api/estudiante/progreso → actualiza estado
7. BD actualiza ProgresoEstudiante, puede desbloquear insignias

Flujo 2 - Profesor usa chatbot:
1. Accede /profesor/dashboard
2. GET /api/profesor/resources → lista recursos
3. Envía pregunta: "¿Cómo enseñar programación con OTTO?"
4. POST /api/profesor/chatbot → Backend envía a OpenAI
5. OpenAI responde con sugerencias pedagógicas
6. Respuesta en UI + guardada en MongoDB

Flujo 3 - Hub Worker crea evento:
1. Accede /admin/dashboard
2. Click "Crear Evento" → Modal
3. Completa: nombre, ubicación, descripción
4. POST /api/hub/eventos → crea en BD
5. Click "Asignar Colegio"
6. Selecciona colegios dropdown
7. POST /api/hub/eventos/:id/colegios → tabla EventoColegio actualizada (bidireccional)

Flujo 4 - Auditoría:
1. Admin realiza acción (ej: crear usuario)
2. @Audit(action="CREATE", entity="Usuario")
3. AOP intercepta y registra: usuario_uid, accion, entidad, entidad_id, ip, timestamp
4. Guarda en tabla Auditoria
5. GET /api/admin/audit retorna historial

---

## CONFIGURACION Y AMBIENTE

Variables entorno Frontend (.env.local):
```
DATABASE_URL=postgresql://user:pass@localhost:5432/ottodb
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_API_HUB=http://localhost:8080/api/hub
NEXT_PUBLIC_FIREBASE_API_KEY=<key>
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=<domain>
NEXT_PUBLIC_FIREBASE_PROJECT_ID=<id>
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=<bucket>
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=<id>
NEXT_PUBLIC_FIREBASE_APP_ID=<id>
```

Variables entorno Backend (application.yml):
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/ottodb
  data:
    mongodb:
      uri: mongodb://localhost:27017/ottodb
  jpa:
    hibernate:
      ddl-auto: validate
firebase:
  project-id: ${FIREBASE_PROJECT_ID}
  private-key: ${FIREBASE_PRIVATE_KEY}
  client-email: ${FIREBASE_CLIENT_EMAIL}
openai:
  api-key: ${OPENAI_API_KEY}
  model: gpt-4-turbo
```

Scripts arranque:

Frontend desarrollo:
```bash
cd frontend
pnpm install
pnpm db:setup        # migraciones + seed
pnpm run dev         # inicia :3000
```

Backend desarrollo:
```bash
cd backend
mvn clean spring-boot:run   # inicia :8080
```

Railway deployment:
```bash
pnpm run db:migrate && pnpm run start
```

Nota: Migraciones corren ON START (no en build) en Railway

---

## EQUIPO Y RESPONSABILIDADES

Estructura equipo:

Desarrollo:
- Matías Villarroel (Scrum Master + Backend Lead): arquitectura, API REST, Spring Boot, PostgreSQL schema, CI/CD, despliegue, revisión PRs
- Felipe Rojas (Frontend Lead + DevOps): vistas React (4 roles), responsividad tablet, modo parvularia, routing protegido, Vercel, Cloudflare, Dependabot
- Pablo Tapia (Full Stack + IA/Telemetría): chatbot LLM OpenAI, MongoDB, telemetría eventos, componentes frontend secundarios

Diseño UX/UI: [POR COMPLETAR]
Innovación Educativa: [POR COMPLETAR]
Contenidos y QA: [POR COMPLETAR]

Actores externos:
- Víctor Heughes Escobar (Profesor Guía): revisión técnica quincenal
- InnovaUTEM (Product Owner): dirección producto, validación scope
- Municipalidad de Renca (Stakeholder): piloto con usuarios reales

Matriz decisiones clave:
- Arquitectura software: Matías → valida Víctor
- Stack técnico: Matías + Felipe → valida Víctor
- Flujos UX: UX Lead → valida Equipo
- Metodología pedagógica: Especialista STEAM → valida InnovaUTEM
- Cambios scope: InnovaUTEM → notifica Equipo
- Lanzamiento producción: Matías + UX Lead + QA → valida Víctor + InnovaUTEM

---

## SEGURIDAD Y CUMPLIMIENTO LEGAL

Ley 21.719 - Cero menores en BD:
- No almacenar RUTs menores
- No almacenar nombres completos menores (solo Kit ID)
- No almacenar emails menores
- Anonimizar progreso con kitId (no usuario_id)
- Auditoría sin datos identificables menores

Ley 19.628 - Privacidad datos:
- Consentimiento explícito profesores al registrarse
- Consentimiento explícito agentes municipales al acceder
- Notificación cookies tracking

OWASP Top 10 mitigaciones:
- Inyección SQL: prepared statements + Prisma ORM + JPA
- XSS: React escapes HTML, CSP headers
- CSRF: Spring Security CSRF tokens
- Autenticación débil: Firebase + 2FA opcional
- Exposición datos sensibles: TLS/SSL obligatorio, no loguear credenciales
- Acceso no autorizado: Spring Security + rol-based
- Componentes vulnerables: Dependabot SLA 48h
- Logging insuficiente: Auditoría BD + logs centralizados

Rate limiting:
- Bucket4j en Spring: 1000 requests / 1 hora por IP

Headers seguridad:
```
Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
```

---

## VERSIONES MINIMAS REQUERIDAS

- Node.js 20.9.0+
- Java 21 LTS
- PostgreSQL 15+
- MongoDB 6.0+
- pnpm 9.15.9

---

## COMANDOS UTILES

Frontend:
```bash
pnpm install              # instalar dependencias
pnpm run dev              # desarrollo
pnpm build                # build producción
pnpm run lint             # ESLint
pnpm db:setup             # migraciones + seed
pnpm db:migrate           # solo migraciones
pnpm db:seed              # solo seed
```

Backend:
```bash
mvn clean install         # instalar + compilar
mvn spring-boot:run       # desarrollo
mvn clean package         # build JAR
mvn test                  # tests
```

Git:
```bash
git fetch origin           # obtener cambios remotos
git pull origin main       # traer cambios (sin editor)
git push origin main       # enviar cambios
git log --oneline -5      # últimos 5 commits
git status                # estado actual
```

---

## PROXIMAS FASES (ROADMAP)

Sprint actual (Sprint 2):
- Eventos y asignación a colegios - COMPLETADO
- Hub dashboard operativo - COMPLETADO
- Monitores - PLACEHOLDER (siguiente fase)
- Telemetría completa - EN PROGRESO

Sprint 3+:
- Monitor dashboard
- Analytics avanzadas
- Chatbot refinamiento
- Badges + gamificación completa

---

Documento válido: 28 Mayo 2026
Próxima revisión: 15 Junio 2026 (final Sprint 2)
Mantenedor: Matías Villarroel

