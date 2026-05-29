# 📚 CONTEXTO COMPLETO - PLATAFORMA OTTO ROBOT (UTEM Innova)

**Última actualización:** 28 de Mayo, 2026
**Versión:** 2.0 (Semestre 2 - Desarrollo Activo)
**Clasificación:** Documentación Técnica - Acceso Equipo Desarrollo

---

## 📋 TABLA DE CONTENIDOS

1. [Visión General del Proyecto](#visión-general-del-proyecto)
2. [Stack Tecnológico](#stack-tecnológico)
3. [Arquitectura del Sistema](#arquitectura-del-sistema)
4. [Estructura de Carpetas](#estructura-de-carpetas)
5. [Dependencias (Frontend & Backend)](#dependencias-frontend--backend)
6. [Base de Datos & Prisma ORM](#base-de-datos--prisma-orm)
7. [API REST & Endpoints](#api-rest--endpoints)
8. [Autenticación & Autorización](#autenticación--autorización)
9. [Componentes & UI](#componentes--ui)
10. [Flujos de Negocio Principales](#flujos-de-negocio-principales)
11. [Configuración & Ambiente](#configuración--ambiente)
12. [Equipo & Responsabilidades](#equipo--responsabilidades)
13. [Seguridad & Cumplimiento Legal](#seguridad--cumplimiento-legal)

---

## 🎯 VISIÓN GENERAL DEL PROYECTO

### Descripción Ejecutiva

**OTTO Robot** es una plataforma educativa web que continúa la iniciativa **"Mi Primer Robot"**, colaboración entre **InnovaUTEM** y la **Municipalidad de Renca**.

**Objetivo Principal:**
Centralizar y gamificar la experiencia de aprendizaje STEAM para estudiantes de parvularia a básica media, proporcionando herramientas pedagógicas para profesores, métricas de impacto para agentes municipales, y paneles de administración para coordinadores.

### Rangos Etarios & Adaptaciones

| Rango | Edad | Nivel | Características |
|-------|------|-------|-----------------|
| **Parvularia** | 4-6 años | Extremo Inicial | 100% icónico, audio guiado, sin texto, actividades 3-5 min, intermedio adulto |
| **Básica Inicial** | 6-9 años | 1°-4° | Texto simple + imagen, bloques visuales, gamificación básica |
| **Básica Media** | 10-12 años | 5°-6° | Desafíos de programación por bloques, gamificación avanzada, progreso visible |

### Actores del Sistema

- **👤 Estudiante:** Acceso anónimo por ID de Kit, interfaz adaptada por edad
- **👨‍🏫 Profesor:** Dashboard pedagógico, chatbot IA de asistencia, recursos
- **🏛️ Agente Municipal:** Métricas de impacto, análisis por establecimiento
- **⚙️ Administrador (InnovaUTEM):** Gestión de usuarios, contenido, kits, auditoría

---

## 🛠️ STACK TECNOLÓGICO

### Resumen Ejecutivo

| Componente | Tecnología | Versión |
|-----------|------------|---------|
| **Frontend** | Next.js + React + TailwindCSS | 16.2.1 / 19.2.4 / 4.x |
| **Backend** | Java Spring Boot | 3.4.2 |
| **Base de Datos (SQL)** | PostgreSQL | 15+ |
| **Base de Datos (NoSQL)** | MongoDB | 6.0+ |
| **ORM Frontend** | Prisma | 6.9.0 |
| **Autenticación** | Firebase Authentication | v9+ |
| **Chatbot/IA** | OpenAI API (o compatible) | GPT-4 compatible |
| **Package Manager** | pnpm | 9.15.9 |
| **Runtime** | Node.js | 20.9.0+ |
| **Java Version** | OpenJDK | 21 LTS |
| **Frontend Hosting** | Vercel | — |
| **Backend Hosting** | Render | — |
| **CDN / DNS / SSL** | Cloudflare | — |
| **Versionado** | Git + GitHub | — |

### Stack en Detalle

#### Frontend (Next.js 16 + React 19 + TailwindCSS 4)

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname, "./"),
  output: process.env.NODE_ENV === "production" ? "standalone" : undefined,
};

// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2017",
    "strict": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "paths": { "@/*": ["./src/*"] }
  }
}
```

**Características:**
- Standalone output para Railway/Docker
- Path aliases para imports limpios
- Strict TypeScript
- App Router (no Pages Router)

#### Backend (Java Spring Boot 3.4.2)

**Stack Web & Framework:**
- `spring-boot-starter-web`: API REST
- `spring-boot-starter-security`: Autenticación/Autorización
- `spring-boot-starter-validation`: Validación de entradas

**Persistencia:**
- `spring-boot-starter-data-jpa`: ORM
- `postgresql`: Driver PostgreSQL
- `spring-boot-starter-data-mongodb`: MongoTemplate
- `org.flywaydb:flyway-core`: Migraciones versionadas

**Integraciones:**
- `firebase-admin 9.4.2`: Firebase Authentication
- `bucket4j 8.10.1`: Rate limiting
- `spring-boot-starter-aop`: Auditoría (Sprint 2+)

---

## 🏗️ ARQUITECTURA DEL SISTEMA

### Diagrama Conceptual

```
┌─────────────────────────────────────────────────────────────┐
│                    CAPAS DE LA PLATAFORMA                   │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ CAPA DE PRESENTACIÓN (Frontend)                              │
│ ┌────────────┬───────────────┬──────────────┬───────────────┐
│ │ Estudiante │  Profesor     │ Municipal    │ Administrador │
│ │ Dashboard  │  Dashboard    │ Dashboard    │ Dashboard     │
│ └────────────┴───────────────┴──────────────┴───────────────┘
└──────────────────────────────────────────────────────────────┘
                           ↓ (Llamadas HTTP/REST)
┌──────────────────────────────────────────────────────────────┐
│ CAPA DE API (Backend - Spring Boot)                          │
│ ┌────────────────────────────────────────────────────────────┐
│ │ Controllers: /api/admin, /api/profesor, /api/municipal    │
│ │ Services: UserService, KitService, EventoService, etc     │
│ │ Repositories: JPA para PostgreSQL, MongoTemplate para BD  │
│ └────────────────────────────────────────────────────────────┘
└──────────────────────────────────────────────────────────────┘
                           ↓
┌──────────────────────────────────────────────────────────────┐
│ CAPA DE PERSISTENCIA (Bases de Datos)                        │
│ ┌──────────────────────────┬────────────────────────────────┐
│ │ PostgreSQL (SQL)         │ MongoDB (NoSQL)                │
│ │ - Usuarios               │ - Telemetría                   │
│ │ - Colegios               │ - Chatbot Logs                 │
│ │ - Cursos                 │ - Events Analytics             │
│ │ - Kits                   │                                │
│ │ - Actividades            │                                │
│ │ - Progreso Estudiante    │                                │
│ │ - Auditoría              │                                │
│ └──────────────────────────┴────────────────────────────────┘
└──────────────────────────────────────────────────────────────┘
```

### Flujo de Datos

```
1. USUARIO ACCEDE PLATAFORMA
   ↓
2. CLIENTE REALIZA PETICIÓN HTTP (con Token Firebase)
   ↓
3. SPRING SECURITY VALIDA TOKEN
   ↓
4. CONTROLLER RECIBE PETICIÓN, VALIDA ENTRADA
   ↓
5. SERVICE IMPLEMENTA LÓGICA DE NEGOCIO
   ↓
6. REPOSITORY CONSULTA/MODIFICA BD
   ↓
7. BD RESPONDE (PostgreSQL o MongoDB)
   ↓
8. SERVICE TRANSFORMA RESPUESTA
   ↓
9. CONTROLLER RETORNA JSON/RESPONSE
   ↓
10. CLIENTE RENDERIZA RESPUESTA EN UI
```

---

## 📁 ESTRUCTURA DE CARPETAS

### Frontend (Next.js)

```
frontend/
├── src/
│   ├── app/                              # App Router (Next.js)
│   │   ├── page.tsx                     # Página raíz (home)
│   │   ├── layout.tsx                   # Layout global
│   │   ├── globals.css                  # Estilos globales
│   │   │
│   │   ├── estudiante/                  # Ruta protegida: /estudiante
│   │   │   ├── page.tsx                # Login/acceso anónimo
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx          # Layout estudiante
│   │   │       ├── page.tsx            # Dashboard estudiante
│   │   │       ├── armado/             # Actividades armado
│   │   │       └── codigo/             # Actividades código
│   │   │
│   │   ├── profesor/                   # Ruta protegida: /profesor
│   │   │   ├── page.tsx                # Login profesor
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx          # Layout profesor
│   │   │       ├── page.tsx            # Dashboard profesor
│   │   │       ├── chatbot/            # Chatbot IA
│   │   │       ├── recursos/           # Repositorio recursos
│   │   │       └── telemetria/         # Métricas personales
│   │   │
│   │   ├── municipal/                  # Ruta protegida: /municipal
│   │   │   ├── page.tsx                # Login municipal
│   │   │   └── page.tsx                # Dashboard municipal (con layout.tsx)
│   │   │
│   │   ├── administrador/              # Ruta protegida: /administrador
│   │   │   ├── page.tsx                # Login admin
│   │   │   └── dashboard/
│   │   │       ├── layout.tsx          # Layout admin
│   │   │       ├── page.tsx            # Dashboard principal
│   │   │       ├── auditoria/          # Logs de auditoría
│   │   │       ├── contenido/          # Gestión contenido
│   │   │       ├── inventario/         # Gestión kits
│   │   │       └── usuarios/           # Gestión usuarios
│   │   │
│   │   ├── hub/                        # Hub de trabajo (NEW)
│   │   │   └── login/
│   │   │       ├── hub/                # Login trabajador Hub
│   │   │       └── municipal/          # Login agente municipal
│   │   │
│   │   └── api/                        # Rutas de API Next.js
│   │       ├── admin/                  # APIs admin
│   │       │   ├── actividades/
│   │       │   ├── audit/
│   │       │   ├── colegios/
│   │       │   ├── kits/
│   │       │   ├── metrics/
│   │       │   ├── resources/
│   │       │   └── users/
│   │       ├── estudiante/
│   │       │   ├── badges/
│   │       │   ├── dashboard/
│   │       ├── profesor/
│   │       │   ├── chatbot/
│   │       │   ├── dashboard/
│   │       │   ├── resources/
│   │       │   └── telemetria/
│   │       ├── municipal/
│   │       │   └── dashboard/
│   │       └── hub/                    # APIs Hub (NEW)
│   │           ├── colegios/
│   │           ├── cursos/
│   │           ├── dotacion/
│   │           ├── eventos/
│   │           ├── kits/
│   │           ├── profesores/
│   │           └── recursos/
│   │
│   ├── components/                    # Componentes React reutilizables
│   │   ├── layout/
│   │   │   ├── FilterPills.tsx        # Filtros
│   │   │   ├── InnovaDashboardShell.tsx
│   │   │   ├── InnovaLoginCard.tsx
│   │   │   ├── MissionHeader.tsx
│   │   │   └── StatCard.tsx
│   │   ├── admin/
│   │   │   └── Modal.tsx              # Modal genérico
│   │   ├── otto/
│   │   │   └── HeadInterior.tsx       # Componente personalizado
│   │   └── estudiante/
│   │       ├── basica_inicial/
│   │       ├── basica_media/
│   │       └── parvularia/
│   │
│   └── lib/                           # Librerías y utilidades
│       ├── api-client.ts              # Cliente HTTP
│       ├── badges.ts                  # Lógica de insignias
│       ├── backend/
│       │   ├── hub-types.ts           # Tipos para Hub
│       │   ├── mappers.ts             # Transformadores DTO
│       │   ├── types.ts               # Tipos generales
│       │   ├── store.ts               # Estado global (zustand?)
│       │   └── repositories/          # Acceso a datos
│       │       ├── actividades.ts
│       │       ├── audit.ts
│       │       ├── colegios.ts
│       │       ├── dashboard.ts
│       │       ├── hub.ts
│       │       ├── kits.ts
│       │       ├── kit-insignias.ts
│       │       ├── resources.ts
│       │       └── users.ts
│       └── profesor/
│           └── orientation-qa.ts      # Datos de orientación
│
├── prisma/                            # Prisma ORM
│   ├── schema.prisma                 # Definición de modelos
│   ├── seed.ts                       # Datos de prueba
│   └── migrations/
│       ├── 20260527000000_init/
│       └── 20260527120000_hub_municipal/
│
├── public/                            # Activos estáticos
│   ├── assets/
│   │   ├── actividades/
│   │   ├── badges/
│   │   └── personaje/
│   └── recursos/
│
├── scripts/
│   ├── dev-health-check.mjs           # Verificación salud dev
│   └── railway-start.sh               # Script arranque Railway
│
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── .env.example
└── README.md
```

### Backend (Spring Boot)

```
backend/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── cl/utem/ottorobot/
│   │   │       ├── OttoRobotApplication.java    # Main
│   │   │       │
│   │   │       ├── config/
│   │   │       │   ├── SecurityConfig.java     # Spring Security
│   │   │       │   ├── CorsConfig.java         # CORS
│   │   │       │   ├── RailwayEnvironmentPostProcessor.java
│   │   │       │   └── WebConfig.java          # Beans generales
│   │   │       │
│   │   │       ├── entity/                     # JPA Entities (PostgreSQL)
│   │   │       │   ├── Usuario.java
│   │   │       │   ├── Colegio.java
│   │   │       │   ├── Curso.java
│   │   │       │   ├── Kit.java
│   │   │       │   ├── Actividad.java
│   │   │       │   ├── ProgresoEstudiante.java
│   │   │       │   ├── Recurso.java
│   │   │       │   ├── Auditoria.java
│   │   │       │   ├── Evento.java
│   │   │       │   ├── Monitor.java
│   │   │       │   └── EntregaKit.java
│   │   │       │
│   │   │       ├── dto/                        # Data Transfer Objects
│   │   │       │   ├── UsuarioDTO.java
│   │   │       │   ├── KitDTO.java
│   │   │       │   ├── EventoDTO.java
│   │   │       │   └── ...
│   │   │       │
│   │   │       ├── controller/                 # REST Controllers
│   │   │       │   ├── AdminController.java
│   │   │       │   ├── ProfesorController.java
│   │   │       │   ├── EstudianteController.java
│   │   │       │   ├── MunicipalController.java
│   │   │       │   └── HealthController.java   # Health check
│   │   │       │
│   │   │       ├── service/                    # Lógica de negocio
│   │   │       │   ├── UsuarioService.java
│   │   │       │   ├── KitService.java
│   │   │       │   ├── EventoService.java
│   │   │       │   ├── ProgresoService.java
│   │   │       │   ├── ChatbotService.java     # Integración IA
│   │   │       │   └── TelemetriaService.java
│   │   │       │
│   │   │       ├── repository/                 # JPA Repositories
│   │   │       │   ├── UsuarioRepository.java
│   │   │       │   ├── KitRepository.java
│   │   │       │   ├── EventoRepository.java
│   │   │       │   └── ...
│   │   │       │
│   │   │       ├── security/                   # Autenticación
│   │   │       │   ├── FirebaseAuthenticator.java
│   │   │       │   ├── JwtProvider.java
│   │   │       │   ├── SecurityFilter.java
│   │   │       │   └── RoleEnum.java (ADMIN, PROFESOR, MUNICIPAL)
│   │   │       │
│   │   │       ├── exception/                  # Excepciones personalizadas
│   │   │       │   ├── RecursoNoEncontradoException.java
│   │   │       │   ├── UsuarioNoAutorizadoException.java
│   │   │       │   └── GlobalExceptionHandler.java
│   │   │       │
│   │   │       └── aspect/                     # AOP (auditoría)
│   │   │           └── AuditoriaAspect.java
│   │   │
│   │   └── resources/
│   │       ├── application.yml                 # Configuración principal
│   │       ├── application-dev.yml
│   │       ├── application-prod.yml
│   │       └── META-INF/
│   │           └── spring/
│   │               └── org.springframework.boot.env.EnvironmentPostProcessor
│   │
│   └── test/
│       └── java/cl/utem/ottorobot/
│           └── OttoRobotApplicationTests.java
│
├── pom.xml                            # Maven configuration
├── README.md
└── .gitignore
```

---

## 📦 DEPENDENCIAS (Frontend & Backend)

### Frontend Dependencies (`package.json`)

**Producción:**
```json
{
  "dependencies": {
    "@prisma/client": "^6.9.0",      // ORM para PostgreSQL (frontend)
    "next": "16.2.1",                 // Framework React/SSR
    "react": "19.2.4",                // Librería UI
    "react-dom": "19.2.4"             // Render DOM
  }
}
```

**Desarrollo:**
```json
{
  "devDependencies": {
    "@tailwindcss/postcss": "^4",     // CSS utilities
    "@types/node": "^20",             // Tipos TS para Node
    "@types/react": "^19",            // Tipos TS para React
    "@types/react-dom": "^19",        // Tipos TS para ReactDOM
    "eslint": "^9",                   // Linter
    "eslint-config-next": "16.2.1",   // Config ESLint para Next
    "prisma": "^6.9.0",               // CLI de Prisma
    "tailwindcss": "^4",              // Framework CSS
    "tsx": "^4.19.4",                 // TypeScript runner
    "typescript": "^5"                // TypeScript compiler
  }
}
```

### Backend Dependencies (`pom.xml`)

**Web & Framework:**
```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
</dependency>

<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security</artifactId>
</dependency>

<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

**Persistencia:**
```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>

<dependency>
  <groupId>org.postgresql</groupId>
  <artifactId>postgresql</artifactId>
  <scope>runtime</scope>
</dependency>

<dependency>
  <groupId>org.flywaydb</groupId>
  <artifactId>flyway-core</artifactId>
</dependency>

<dependency>
  <groupId>org.flywaydb</groupId>
  <artifactId>flyway-database-postgresql</artifactId>
</dependency>

<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-data-mongodb</artifactId>
</dependency>
```

**Integraciones:**
```xml
<dependency>
  <groupId>com.google.firebase</groupId>
  <artifactId>firebase-admin</artifactId>
  <version>9.4.2</version>
</dependency>

<dependency>
  <groupId>com.bucket4j</groupId>
  <artifactId>bucket4j-core</artifactId>
  <version>8.10.1</version>
</dependency>

<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-aop</artifactId>
</dependency>
```

---

## 🗄️ BASE DE DATOS & PRISMA ORM

### Arquitectura de Datos

**Dos bases de datos:**

1. **PostgreSQL (SQL)** - Datos estructurados
   - Usuarios, Colegios, Cursos, Kits
   - Actividades, Progreso, Auditoría
   - Recursos, Eventos, Entregas

2. **MongoDB (NoSQL)** - Datos no estructurados
   - Telemetría de eventos
   - Logs de chatbot
   - Analytics

### Prisma Schema (Completo)

```prisma
// generator & datasource
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ========== ENUMS ==========

enum RolUsuario {
  ADMIN
  PROFESOR
  MUNICIPAL
}

enum EstadoUsuario {
  PENDIENTE
  ACTIVO
  INACTIVO
}

enum NivelEtarioDb {
  PARVULARIA
  BASICA_INICIAL
  BASICA_MEDIA
}

enum TipoActividadDb {
  ARMADO
  CODIGO
  DESAFIO
  MATEMATICAS
  CIENCIAS
}

enum EstadoKitDb {
  DISPONIBLE
  ASIGNADO
  PRESTADO
  MANTENIMIENTO
  INACTIVO
}

enum EstadoProgresoDb {
  PENDIENTE
  EN_PROGRESO
  COMPLETADO
}

// ========== MODELS ==========

model Usuario {
  id           String        @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  legacyId     Int           @unique @default(autoincrement()) @map("legacy_id")
  email        String        @unique @db.VarChar(255)
  nombre       String        @default("") @db.VarChar(255)
  firebaseUid  String?       @unique @map("firebase_uid") @db.VarChar(128)
  rol          RolUsuario
  estado       EstadoUsuario @default(PENDIENTE)
  colegioNombre String       @default("") @map("colegio_nombre") @db.VarChar(255)
  creadoEn     DateTime      @default(now()) @map("creado_en") @db.Timestamptz(6)
  eliminado    Boolean       @default(false)
  cursos       Curso[]

  @@index([email], map: "idx_usuarios_email")
  @@map("usuarios")
}

model Colegio {
  id        String  @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  legacyId  Int     @unique @default(autoincrement()) @map("legacy_id")
  nombre    String  @db.VarChar(255)
  direccion String  @default("") @db.VarChar(255)
  comuna    String  @default("Renca") @db.VarChar(100)
  activo    Boolean @default(true)
  cursos    Curso[]
  eventos   EventoColegio[]

  @@map("colegios")
}

model Curso {
  id          String        @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  nombre      String        @db.VarChar(255)
  grado       String?       @db.VarChar(20)
  letra       String?       @db.VarChar(5)
  nivelEtario NivelEtarioDb @default(BASICA_INICIAL) @map("nivel_etario")
  colegioId   String        @map("colegio_id") @db.Uuid
  profesorId  String?       @map("profesor_id") @db.Uuid
  colegio     Colegio       @relation(fields: [colegioId], references: [id])
  profesor    Usuario?      @relation(fields: [profesorId], references: [id])
  kits        Kit[]
  entregas    EntregaKit[]

  @@index([colegioId], map: "idx_cursos_colegio_id")
  @@map("cursos")
}

model Kit {
  id            String      @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  kitId         String      @unique @map("kit_id") @db.VarChar(20)
  tipo          String      @default("OTTO DIY") @db.VarChar(50)
  colegioNombre String      @default("") @map("colegio_nombre") @db.VarChar(255)
  profesorEmail String      @default("") @map("profesor_email") @db.VarChar(255)
  cursoId       String?     @map("curso_id") @db.Uuid
  estado        EstadoKitDb @default(DISPONIBLE)
  creadoEn      DateTime    @default(now()) @map("creado_en") @db.Timestamptz(6)
  eliminado     Boolean     @default(false)
  curso         Curso?      @relation(fields: [cursoId], references: [id])
  progresos     ProgresoEstudiante[]
  insignias     KitInsignia[]
  entregas      EntregaKit[]

  @@index([kitId], map: "idx_kits_kit_id")
  @@index([cursoId], map: "idx_kits_curso_id")
  @@map("kits")
}

model Actividad {
  id           String          @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  legacyId     Int             @unique @default(autoincrement()) @map("legacy_id")
  titulo       String          @db.VarChar(255)
  tipo         TipoActividadDb
  nivelEtario  NivelEtarioDb   @map("nivel_etario")
  duracionMin  Int?            @map("duracion_min")
  objetivo     String?         @db.Text
  activa       Boolean         @default(true)
  eliminado    Boolean         @default(false)
  progresos    ProgresoEstudiante[]

  @@index([nivelEtario], map: "idx_actividades_nivel_etario")
  @@map("actividades")
}

model ProgresoEstudiante {
  id          String           @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  kitUuid     String           @map("kit_id") @db.Uuid
  actividadId String           @map("actividad_id") @db.Uuid
  estado      EstadoProgresoDb @default(PENDIENTE)
  puntaje     Int              @default(0)
  timestamp   DateTime         @default(now()) @db.Timestamptz(6)
  kit         Kit              @relation(fields: [kitUuid], references: [id])
  actividad   Actividad        @relation(fields: [actividadId], references: [id])

  @@unique([kitUuid, actividadId])
  @@index([kitUuid], map: "idx_progreso_kit_id")
  @@map("progreso_estudiante")
}

model Recurso {
  id           String        @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  legacyId     Int           @unique @default(autoincrement()) @map("legacy_id")
  titulo       String        @db.VarChar(255)
  categoria    String?       @db.VarChar(50)
  nivelEtario  String?       @map("nivel_etario") @db.VarChar(30)
  url          String        @db.Text
  tipoMime     String?       @map("tipo_mime") @db.VarChar(100)
  tamano       String        @default("—") @db.VarChar(32)
  downloads    Int           @default(0)
  eliminado    Boolean       @default(false)
  creadoEn     DateTime      @default(now()) @map("creado_en") @db.Timestamptz(6)

  @@index([nivelEtario, categoria], map: "idx_recursos_nivel_etario")
  @@map("recursos")
}

model Evento {
  id          String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  legacyId    Int      @unique @default(autoincrement()) @map("legacy_id")
  nombre      String   @db.VarChar(255)
  ubicacion   String   @db.VarChar(255)
  descripcion String   @db.Text
  fecha       DateTime @default(now()) @db.Timestamptz(6)
  activo      Boolean  @default(true)
  colegios    EventoColegio[]
  monitores   Monitor[]
  entregas    EntregaKit[]

  @@map("eventos")
}

model EventoColegio {
  eventoId  String  @map("evento_id") @db.Uuid
  colegioId String  @map("colegio_id") @db.Uuid
  evento    Evento  @relation(fields: [eventoId], references: [id], onDelete: Cascade)
  colegio   Colegio @relation(fields: [colegioId], references: [id], onDelete: Cascade)

  @@id([eventoId, colegioId])
  @@map("evento_colegio")
}

model Monitor {
  id       String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  legacyId Int      @unique @default(autoincrement()) @map("legacy_id")
  nombre   String   @db.VarChar(255)
  email    String?  @db.VarChar(255)
  eventoId String   @map("evento_id") @db.Uuid
  evento   Evento   @relation(fields: [eventoId], references: [id], onDelete: Cascade)
  entregas EntregaKit[]

  @@index([eventoId], map: "idx_monitores_evento_id")
  @@map("monitores")
}

model EntregaKit {
  id          String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  eventoId    String   @map("evento_id") @db.Uuid
  kitUuid     String   @map("kit_id") @db.Uuid
  monitorId   String   @map("monitor_id") @db.Uuid
  cursoId     String?  @map("curso_id") @db.Uuid
  entregadoEn DateTime @default(now()) @map("entregado_en") @db.Timestamptz(6)
  evento      Evento   @relation(fields: [eventoId], references: [id], onDelete: Cascade)
  kit         Kit      @relation(fields: [kitUuid], references: [id])
  monitor     Monitor  @relation(fields: [monitorId], references: [id])
  curso       Curso?   @relation(fields: [cursoId], references: [id])

  @@index([eventoId], map: "idx_entrega_evento_id")
  @@index([entregadoEn], map: "idx_entrega_entregado_en")
  @@map("entrega_kit")
}

model Auditoria {
  id         String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  legacyId   Int      @unique @default(autoincrement()) @map("legacy_id")
  usuarioUid String   @map("usuario_uid") @db.VarChar(128)
  accion     String   @db.VarChar(100)
  entidad    String?  @db.VarChar(100)
  entidadId  String?  @map("entidad_id") @db.VarChar(100)
  ip         String?  @db.VarChar(45)
  timestamp  DateTime @default(now()) @db.Timestamptz(6)

  @@index([usuarioUid], map: "idx_auditoria_usuario_uid")
  @@index([timestamp], map: "idx_auditoria_timestamp")
  @@map("auditoria")
}

model KitInsignia {
  id             String   @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid
  kitUuid        String   @map("kit_id") @db.Uuid
  badgeId        String   @map("badge_id") @db.VarChar(50)
  desbloqueadoEn DateTime @default(now()) @map("desbloqueado_en") @db.Timestamptz(6)
  kit            Kit      @relation(fields: [kitUuid], references: [id], onDelete: Cascade)

  @@unique([kitUuid, badgeId])
  @@index([kitUuid], map: "idx_kit_insignias_kit_id")
  @@map("kit_insignias")
}
```

### Relaciones Principales

```
Usuario 1 ──→ N Curso (profesor)
Colegio 1 ──→ N Curso
Colegio N ──→ M Evento (EventoColegio junction table)
Curso 1 ──→ N Kit
Kit 1 ──→ N ProgresoEstudiante
Actividad 1 ──→ N ProgresoEstudiante
Evento 1 ──→ N Monitor
Evento 1 ──→ N EntregaKit
Monitor 1 ──→ N EntregaKit
Kit 1 ──→ N KitInsignia
```

---

## 🔌 API REST & ENDPOINTS

### Base URL

```
Desarrollo: http://localhost:8080/api
Producción: https://api.ottorobot.utem.cl/api
```

### Rutas Administrativas (`/api/admin/*`)

**Usuarios:**
```
GET    /api/admin/users               # Listar usuarios
POST   /api/admin/users               # Crear usuario
GET    /api/admin/users/:id           # Obtener usuario
PUT    /api/admin/users/:id           # Actualizar usuario
DELETE /api/admin/users/:id           # Eliminar usuario
```

**Kits:**
```
GET    /api/admin/kits                # Listar kits
POST   /api/admin/kits                # Crear kit
GET    /api/admin/kits/:id            # Obtener kit
PUT    /api/admin/kits/:id            # Actualizar kit
DELETE /api/admin/kits/:id            # Eliminar kit
POST   /api/admin/kits/batch          # Importar lote de kits
```

**Colegios:**
```
GET    /api/admin/colegios            # Listar colegios
POST   /api/admin/colegios            # Crear colegio
GET    /api/admin/colegios/:id        # Obtener colegio
PUT    /api/admin/colegios/:id        # Actualizar colegio
DELETE /api/admin/colegios/:id        # Eliminar colegio
```

**Actividades:**
```
GET    /api/admin/actividades         # Listar actividades
POST   /api/admin/actividades         # Crear actividad
GET    /api/admin/actividades/:id     # Obtener actividad
PUT    /api/admin/actividades/:id     # Actualizar actividad
DELETE /api/admin/actividades/:id     # Eliminar actividad
```

**Recursos:**
```
GET    /api/admin/resources           # Listar recursos
POST   /api/admin/resources           # Subir recurso
GET    /api/admin/resources/:id       # Obtener recurso
DELETE /api/admin/resources/:id       # Eliminar recurso
```

**Auditoría:**
```
GET    /api/admin/audit               # Listar logs auditoría
GET    /api/admin/audit/:id           # Obtener log específico
```

**Métricas:**
```
GET    /api/admin/metrics             # Métricas generales del sistema
GET    /api/admin/metrics/colegios    # Métricas por colegio
GET    /api/admin/metrics/actividades # Métricas por actividad
```

### Rutas Hub (Trabajador) (`/api/hub/*`)

**Colegios:**
```
GET    /api/hub/colegios              # Listar colegios
POST   /api/hub/colegios              # Crear colegio
GET    /api/hub/colegios/:id          # Obtener colegio
PUT    /api/hub/colegios/:id          # Actualizar colegio
DELETE /api/hub/colegios/:id          # Eliminar colegio
```

**Cursos:**
```
GET    /api/hub/colegios/:id/cursos   # Listar cursos de colegio
POST   /api/hub/colegios/:id/cursos   # Crear curso
GET    /api/hub/cursos/:id            # Obtener curso
PUT    /api/hub/cursos/:id            # Actualizar curso
DELETE /api/hub/cursos/:id            # Eliminar curso
```

**Profesores:**
```
GET    /api/hub/profesores            # Listar profesores
POST   /api/hub/profesores            # Crear profesor
GET    /api/hub/cursos/:id/profesor   # Asignar profesor a curso
```

**Eventos:**
```
GET    /api/hub/eventos               # Listar eventos
POST   /api/hub/eventos               # Crear evento
GET    /api/hub/eventos/:id           # Obtener evento
PUT    /api/hub/eventos/:id           # Actualizar evento
DELETE /api/hub/eventos/:id           # Eliminar evento
POST   /api/hub/eventos/:id/colegios  # Asignar colegio a evento
GET    /api/hub/eventos/:id/monitores # Listar monitores del evento
POST   /api/hub/eventos/:id/monitores # Crear monitor en evento
```

**Recursos Hub:**
```
GET    /api/hub/recursos              # Listar recursos disponibles
POST   /api/hub/recursos              # Crear recurso
```

**Dotación:**
```
GET    /api/hub/dotacion              # Obtener dotación de kits
```

### Rutas Profesor (`/api/profesor/*`)

**Dashboard:**
```
GET    /api/profesor/dashboard        # Datos dashboard profesor
```

**Chatbot:**
```
POST   /api/profesor/chatbot          # Enviar mensaje al chatbot
GET    /api/profesor/chatbot/history  # Obtener historial chatbot
```

**Recursos:**
```
GET    /api/profesor/resources        # Listar recursos pedagógicos
```

**Telemetría:**
```
GET    /api/profesor/telemetria       # Datos telemetría de cursos
```

### Rutas Estudiante (`/api/estudiante/*`)

**Dashboard:**
```
GET    /api/estudiante/dashboard      # Datos dashboard estudiante
```

**Insignias/Badges:**
```
GET    /api/estudiante/badges         # Obtener insignias desbloqueadas
```

### Rutas Municipal (`/api/municipal/*`)

**Dashboard:**
```
GET    /api/municipal/dashboard       # Métricas municipales
```

---

## 🔐 AUTENTICACIÓN & AUTORIZACIÓN

### Flujo de Autenticación

```
1. Usuario ingresa credenciales
   ↓
2. Cliente envía datos a Firebase Authentication
   ↓
3. Firebase valida y retorna ID Token
   ↓
4. Cliente almacena token en sessionStorage / cookie segura
   ↓
5. Cliente incluye token en header Authorization: "Bearer <token>"
   ↓
6. Backend valida token con Firebase Admin SDK
   ↓
7. Backend extrae rol del token
   ↓
8. Spring Security verifica autorización según rol
   ↓
9. Request llega al controller (si autorizado)
```

### Roles del Sistema

```typescript
enum RolUsuario {
  ADMIN      // Administrador InnovaUTEM
  PROFESOR   // Docente de establecimiento
  MUNICIPAL  // Agente municipal
}
```

### Matriz de Acceso

| Endpoint | ADMIN | PROFESOR | MUNICIPAL | ESTUDIANTE |
|----------|-------|----------|-----------|-----------|
| `/api/admin/*` | ✅ | ❌ | ❌ | ❌ |
| `/api/hub/*` | ✅ | ❌ | ❌ | ❌ |
| `/api/profesor/*` | ❌ | ✅ | ❌ | ❌ |
| `/api/municipal/*` | ✅ | ❌ | ✅ | ❌ |
| `/api/estudiante/*` | ❌ | ❌ | ❌ | ✅ |

### Firebase Integration

**Configuración:**
```
FIREBASE_PROJECT_ID=<id>
FIREBASE_CLIENT_EMAIL=<email>
FIREBASE_PRIVATE_KEY=<key>
```

**Token Validation (Backend):**
```java
FirebaseToken decodedToken = FirebaseAuth.getInstance()
    .verifyIdToken(token);
String uid = decodedToken.getUid();
String email = decodedToken.getEmail();
Map<String, Object> claims = decodedToken.getClaims();
```

---

## 🎨 COMPONENTES & UI

### Paleta de Colores (Tailwind)

```css
/* Colores institucionales */
--color-utem-dark: #003B5C;      /* Azul UTEM oscuro */
--color-utem-innova: #2A5A9B;    /* Azul Innova */
--color-utem-green: #00A368;     /* Verde UTEM */
--color-utem-light: #4E89D4;     /* Celeste/Azul claro */
--color-utem-gray: #F4F7F6;      /* Gris fondo */

/* En Tailwind:
   text-utem-dark, bg-utem-innova, etc.
*/
```

### Componentes Principales

**Layout Components:**
- `InnovaDashboardShell.tsx` - Shell base para dashboards
- `InnovaLoginCard.tsx` - Card para login
- `MissionHeader.tsx` - Encabezado con misión/objetivo
- `FilterPills.tsx` - Filtros con pills

**Componentes Específicos:**
- `Modal.tsx` - Modal genérico (admin)
- `HomeNavDrawer.tsx` - Drawer navegación
- `HeadInterior.tsx` - Personalización Otto

**Componentes por Nivel Etario:**
```
estudiante/
├── parvularia/     # 100% icónico, sin texto, audio guiado
├── basica_inicial/ # Texto simple + imagen
└── basica_media/   # Programación por bloques, gamificación
```

### Sistema de Diseño

**Botones:**
- `bg-orange-500` - Botón principal (acción)
- `bg-gray-300` - Botón secundario (cancelar)
- `bg-red-500` - Botón peligroso (eliminar)
- `bg-blue-500` - Botón info (asignar)

**Tarjetas:**
- `rounded-[2.5rem]` o `rounded-2xl` - Esquinas redondeadas
- `border-4` - Bordes gruesos (estilo UTEM)
- `shadow-lg` - Sombra sutil

**Transiciones:**
- `hover:-translate-y-0.5` - Efecto de levantamiento
- `transition-all` - Transición suave
- `active:scale-[0.99]` - Efecto presión

---

## 🔄 FLUJOS DE NEGOCIO PRINCIPALES

### 1. Flujo: Estudiante accede plataforma

```
1. Estudiante escanea QR con ID de Kit
2. Sistema detecta nivel etario (parvularia/básica inicial/media)
3. Frontend carga interfaz adaptada
4. GET /api/estudiante/dashboard con Kit ID
5. Backend retorna: actividades disponibles, progreso, insignias
6. Estudiante interactúa con actividades
7. POST /api/estudiante/progreso (actualiza estado)
8. BD actualiza ProgresoEstudiante, puede desbloquear insignias
```

### 2. Flujo: Profesor crea recurso y pregunta al chatbot

```
1. Profesor accede a /profesor/dashboard
2. GET /api/profesor/resources → lista recursos disponibles
3. Profesor haz pregunta sobre "¿Cómo enseñar programación con OTTO?"
4. POST /api/profesor/chatbot con mensaje
5. Backend envía a OpenAI API
6. OpenAI responde con sugerencias pedagógicas
7. Respuesta se muestra en UI y se guarda en MongoDB
```

### 3. Flujo: Hub Worker crea evento y asigna colegios

```
1. Trabajador Hub accede /admin/dashboard
2. Click "Crear Evento" → Modal
3. Completa: nombre, ubicación, descripción
4. POST /api/hub/eventos
5. Evento creado en BD
6. Click "Asignar Colegio"
7. Selecciona colegios del dropdown
8. POST /api/hub/eventos/:id/colegios
9. Tabla EventoColegio actualizada (bidireccional)
```

### 4. Flujo: Auditoría de cambios

```
1. Admin realiza acción (ej: crear usuario)
2. @Audit(action = "CREATE", entity = "Usuario")
3. AOP intercepta y registra:
   - usuarioUid (quién)
   - acción (qué)
   - entidad + entidadId (sobre qué)
   - timestamp + IP (cuándo + dónde)
4. Registra en tabla Auditoria
5. GET /api/admin/audit retorna historial
```

---

## ⚙️ CONFIGURACIÓN & AMBIENTE

### Variables de Entorno

**Frontend (.env.local):**
```bash
# Base de datos
DATABASE_URL=postgresql://user:pass@localhost:5432/ottodb

# API Backend
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_API_HUB=http://localhost:8080/api/hub

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=<key>
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=<domain>
NEXT_PUBLIC_FIREBASE_PROJECT_ID=<id>
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=<bucket>
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=<id>
NEXT_PUBLIC_FIREBASE_APP_ID=<id>
```

**Backend (application.yml):**
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/ottodb
    username: ${DB_USER:postgres}
    password: ${DB_PASSWORD:password}
  
  data:
    mongodb:
      uri: ${MONGO_URI:mongodb://localhost:27017/ottodb}
  
  jpa:
    hibernate:
      ddl-auto: validate  # No destruir en prod
    show-sql: false

  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: ${FIREBASE_ISSUER_URI}

firebase:
  project-id: ${FIREBASE_PROJECT_ID}
  private-key: ${FIREBASE_PRIVATE_KEY}
  client-email: ${FIREBASE_CLIENT_EMAIL}

openai:
  api-key: ${OPENAI_API_KEY}
  model: gpt-4-turbo

logging:
  level:
    root: INFO
    cl.utem.ottorobot: DEBUG
```

### Scripts de Arranque

**Desarrollo Frontend:**
```bash
cd frontend
pnpm install
pnpm db:setup        # Migraciones + seed
pnpm run dev         # Inicia Next dev server :3000
```

**Desarrollo Backend:**
```bash
cd backend
mvn clean spring-boot:run   # Inicia Spring Boot :8080
```

**Railway Deployment (Frontend):**
```bash
# En railway.json
pnpm run db:migrate && pnpm run start
```

---

## 👥 EQUIPO & RESPONSABILIDADES

### Estructura Organizacional

```
┌─────────────────────────────────────────────────────┐
│           EQUIPO TT2 - Semestre 2, 2026            │
└─────────────────────────────────────────────────────┘

DESARROLLO (Matías Villarroel Lead)
├── Matías Villarroel
│   ├── Rol: Scrum Master + Backend Lead
│   ├── Responsabilidades:
│   │   ├── Arquitectura general
│   │   ├── API REST + Spring Boot
│   │   ├── PostgreSQL Schema
│   │   ├── CI/CD + DevOps
│   │   ├── Despliegue producción
│   │   └── Revisión PRs
│   │
├── Felipe Rojas
│   ├── Rol: Frontend Lead + DevOps
│   ├── Responsabilidades:
│   │   ├── Vistas React (4 roles)
│   │   ├── Responsividad + tablet
│   │   ├── Modo parvularia (icónico)
│   │   ├── Routing protegido
│   │   ├── Vercel + pipeline CI/CD
│   │   ├── Cloudflare setup
│   │   └── Dependabot SLA
│   │
└── Pablo Tapia
    ├── Rol: Full Stack + IA/Telemetría
    ├── Responsabilidades:
    │   ├── Chatbot LLM (OpenAI)
    │   ├── Integración MongoDB
    │   ├── Telemetría eventos
    │   ├── Componentes frontend secundarios
    │   └── Tests unitarios

DISEÑO UX/UI ([POR COMPLETAR])
├── UX Lead
│   └── Responsabilidades: Flujos, wireframes, prototipos
└── Visual Designer
    └── Responsabilidades: Componentes visuales, paleta, iconografía

INNOVACIÓN EDUCATIVA ([POR COMPLETAR])
├── Especialista STEAM
│   └── Responsabilidades: Metodología pedagógica, validación nivel etario
└── Diseñador/a Instruccional
    └── Responsabilidades: Diseño actividades, desafíos, contenido educativo

CONTENIDOS Y QA ([POR COMPLETAR])
├── Content Lead
│   └── Responsabilidades: Redacción, tono de voz, guiones
└── QA / Tester
    └── Responsabilidades: Pruebas funcionales, reporte bugs, criterios aceptación

ACTORES EXTERNOS
├── Víctor Heughes Escobar (Profesor Guía)
│   └── Revisión técnica quincenal, validación arquitectura
├── InnovaUTEM (Product Owner)
│   └── Dirección de producto, validación scope, aprobación lanzamientos
└── Municipalidad de Renca (Stakeholder)
    └── Piloto con profesores/estudiantes reales
```

### Matriz de Decisiones

| Decisión | Autoridad | Validación |
|----------|-----------|-----------|
| Arquitectura de software | Matías | Víctor Heughes |
| Stack & herramientas técnicas | Matías + Felipe | Víctor |
| Flujos UX | UX Lead | Equipo |
| Sistema visual | Visual Designer | UX Lead |
| Metodología pedagógica | Especialista STEAM | InnovaUTEM |
| Diseño actividades | Diseñador/a Instruccional | Especialista STEAM |
| Textos e instrucciones | Content Lead | UX + Especialista |
| Criterios aceptación QA | QA Tester | Matías |
| Cambios de scope | InnovaUTEM | Equipo notificado |
| Lanzamiento a producción | Matías + UX Lead + QA | Víctor + InnovaUTEM |
| Privacidad (Ley 21.719) | Matías | Víctor |

---

## 🔒 SEGURIDAD & CUMPLIMIENTO LEGAL

### Ley 21.719 - Cero Menores en Base de Datos

**Cumplimiento:**
✅ No se almacenan RUTs de menores
✅ No se almacenan nombres completos de menores (solo ID de Kit)
✅ No se almacenan emails de menores
✅ Se anonimiza progreso con kitId (no usuario_id)
✅ Auditoría sin datos identificables de menores

**Implementación:**
```java
// Ley 21.719: Solo ID de Kit, no datos personales
@Entity
class ProgresoEstudiante {
    @ManyToOne
    Kit kit;          // ← Solo referencia a kit (anónimo)
    // NO: String nombreEstudiante
    // NO: String email
    // NO: String rut
}
```

### Ley 19.628 - Privacidad de Datos

**Consentimiento explícito:**
✅ Profesores: Consentimiento al registrarse
✅ Agentes municipales: Consentimiento al acceder
✅ Cookies: Notificación de tracking (Cloudflare)

### OWASP Top 10

| Riesgo | Mitigación |
|--------|-----------|
| Inyección SQL | Prepared statements + Prisma ORM + JPA |
| XSS | React escapes HTML, Content Security Policy headers |
| CSRF | Spring Security CSRF tokens |
| Autenticación débil | Firebase + 2FA opcional |
| Exposición de datos sensibles | TLS/SSL obligatorio (Cloudflare), no loguear credenciales |
| XXE | XML parser deshabilitado en Spring |
| Acceso no autorizado | Spring Security + rol-based access |
| Desserialización insegura | Evitar Object streams, usar JSON |
| Componentes vulnerables | Dependabot + SLA 48h en vulnerabilidades críticas |
| Logging insuficiente | Auditoria en BD + logs centralizados |

### Rate Limiting

```java
// Bucket4j en Spring
@Configuration
public class RateLimitConfig {
    @Bean
    public RateLimiter apiRateLimiter() {
        // 1000 requests / 1 hour por IP
        return new TokenBucketRateLimiter(1000, 3600);
    }
}
```

### Headers de Seguridad

```
Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'; script-src 'self' cdn.jsdelivr.net
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
```

---

## 📝 NOTAS IMPORTANTES

### Tecnologías Versiones Mínimas

- **Node.js:** 20.9.0+
- **Java:** 21 LTS
- **PostgreSQL:** 15+
- **MongoDB:** 6.0+
- **pnpm:** 9.15.9

### Comandos Útiles

**Frontend:**
```bash
pnpm install              # Instalar dependencias
pnpm run dev              # Desarrollo
pnpm build                # Build producción
pnpm run lint             # ESLint
pnpm db:setup             # Migraciones + seed
pnpm db:migrate           # Solo migraciones
pnpm db:seed              # Solo seed
```

**Backend:**
```bash
mvn clean install         # Instalar + compilar
mvn spring-boot:run       # Desarrollo
mvn clean package         # Build JAR
mvn test                  # Tests
```

### Próximas Fases (Roadmap)

**Sprint Actual (Sprint 2):**
- ✅ Eventos y asignación a colegios
- ✅ Hub dashboard operativo
- 🔄 Monitores (placeholde actual)
- 🔄 Telemetría completa

**Sprint 3+:**
- Monitor dashboard
- Analytics avanzadas
- Chatbot refinamiento
- Badges + gamificación

---

**Documento válido a partir de:** 28 de Mayo, 2026
**Próxima revisión:** 15 de Junio, 2026 (final Sprint 2)
**Mantenedor:** Matías Villarroel (@matiasvill)

