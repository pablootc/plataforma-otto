# TT1 — PLATAFORMA OTTO ROBOT: CONTEXTO OPERACIONAL

**Versión:** 2.0 (Semestre 2 — Desarrollo)
**Clasificación:** USO INTERNO / EQUIPO TT1
**Proyecto:** Desarrollo plataforma OTTO Robot en el HUB Innova
**Institución:** Universidad Tecnológica Metropolitana (UTEM)
**Facultad:** Ingeniería — Escuela de Informática y Computación
**Fecha:** Marzo 2026

---

## 1. DESCRIPCIÓN DEL PROYECTO

La plataforma OTTO Robot es un sistema web educativo desarrollado para dar continuidad
y seguimiento a la iniciativa **"Mi Primer Robot"**, programa colaborativo entre InnovaUTEM
y la Municipalidad de Renca. La plataforma centraliza actividades interactivas para estudiantes,
recursos pedagógicos para profesores, métricas de impacto para agentes municipales y un panel de
administración para InnovaUTEM.

**Rango etario objetivo:**
- **Parvularia (4–6 años):** navegación 100% icónica, audio guiado, actividades ultra-cortas (3–5 min), intermedio siempre adulto
- **Básica inicial (1°–4°, 6–9 años):** actividades guiadas con texto simple + imagen, desafíos por bloques visuales
- **Básica media (5°–6°, 10–12 años):** desafíos de programación por bloques, gamificación avanzada, progreso visible

**Stack:** Next.js + React (Frontend) / Java Spring Boot (Backend) / PostgreSQL + MongoDB + Firebase Auth / Vercel + Render + Cloudflare

---

## 2. DISEÑO Y SISTEMA VISUAL (Innova UTEM & Mi Primer Robot)

Según el logo de UTEM, Innova, y el banner de "Mi Primer Robot Renca", los colores principales a utilizar en el diseño son:

- **Azul Innova (Principal):** `#2A5A9B` (Color de fondo del logo de INNOVA UTEM)
- **Azul Oscuro UTEM:** `#003B5C` (Parte izquierda del escudo UTEM y texto "Renca")
- **Verde UTEM:** `#00A368` (Parte derecha superior del escudo UTEM)
- **Celeste / Azul Claro:** `#4E89D4` (Textos secundarios y botones, como "IR AL SITIO WEB...")
- **Blanco:** `#FFFFFF` (Fondos y textos contrastantes)
- **Gris Claro (Fondo):** `#F4F7F6` (Para secciones secundarias)

Estos colores garantizan una estética institucional, limpia y moderna, manteniendo la fidelidad visual con la Universidad Tecnológica Metropolitana (UTEM) y el programa Innova, de acuerdo a los mockups y requerimientos del Área de Diseño UX/UI.

---

## 3. EQUIPO — ESTRUCTURA COMPLETA

El equipo se organiza en **4 áreas**. Cada área tiene un responsable, pero el principio es
**colaboración sin bloqueos**: ninguna decisión de desarrollo espera más de 24 horas, ningún
área puede detener el avance de otra por falta de respuesta. Las decisiones críticas
(scope, arquitectura, lanzamiento) se toman en consenso del equipo completo con validación
del Profesor Guía e InnovaUTEM.
c d
---

### 3.1 Mapa del Equipo

| Área | Responsable | Colaboradores |
|---|---|---|
| **Desarrollo** | Matías Villarroel | Felipe Rojas, Pablo Tapia |
| **Diseño UX/UI** | [UX Lead — COMPLETAR] | [Visual Designer — COMPLETAR] |
| **Innovación Educativa** | [Especialista STEAM — COMPLETAR] | [Diseñador/a Instruccional — COMPLETAR] |
| **Contenidos y QA** | [Content Lead — COMPLETAR] | [QA / Tester — COMPLETAR] |

| Actor Externo | Rol | Frecuencia |
|---|---|---|
| **Víctor Heughes Escobar** | Profesor Guía / Revisor Técnico | Quincenal |
| **Equipo InnovaUTEM** | Product Owner | Quincenal |
| **Municipalidad de Renca** | Stakeholder / Agente Municipal | Pruebas piloto |
| **Profesores de Renca** | Usuario final | Pruebas piloto |
| **Estudiantes (distintos niveles)** | Usuario final | Pruebas piloto |

---

### 3.2 Tabla de Decisiones por Tipo

| Tipo de Decisión | Quién Decide | Quién Valida |
|---|---|---|
| Arquitectura de software | Matías Villarroel | Víctor Heughes |
| Stack y herramientas técnicas | Matías + Felipe | Víctor Heughes |
| Arquitectura de información y flujos UX | UX Lead | Equipo completo |
| Sistema visual, paleta, tipografía | Visual Designer | UX Lead |
| Metodología pedagógica y nivel etario | Especialista STEAM | InnovaUTEM |
| Diseño de actividades y desafíos | Diseñador/a Instruccional | Especialista STEAM |
| Textos, instrucciones y tono | Content Lead | UX Lead + Especialista STEAM |
| Criterios de aceptación QA | QA / Tester | Matías Villarroel |
| Cambios de scope | InnovaUTEM | Todo el equipo notificado |
| Lanzamiento a producción | Matías + UX Lead + QA | Víctor Heughes + InnovaUTEM |
| Decisiones de privacidad (Ley 21.719) | Matías Villarroel | Víctor Heughes |

---

## 4. ÁREA DE DESARROLLO

### 4.1 Matías Villarroel — Scrum Master + Backend Lead

**Como Scrum Master:**
- Organiza el sprint planning cada inicio de ciclo (cada 2 semanas): define el sprint goal, prioriza el backlog en Trello y asigna capacidad realista por persona y área
- Conduce la daily asíncrona (Discord): ¿Qué hice? ¿Qué haré? ¿Bloqueos? — desbloquea en menos de 24 horas
- Mapea dependencias entre áreas con 3 días de anticipación antes de que una dependencia crítica detenga el sprint
- Prepara la demo para el Profesor Guía e InnovaUTEM al cierre de cada sprint
- Documenta la retrospectiva: qué funcionó, qué no, una mejora de proceso por sprint — seguimiento en Trello

**Como Backend Lead:**
- Diseñar e implementar la API RESTful con **Java Spring Boot**
- Definir el esquema de PostgreSQL: entidades `usuarios`, `colegios`, `cursos`, `kits`, `actividades`, `progreso_estudiante`, `recursos_pedagogicos`
- Implementar autenticación y autorización por roles usando **Firebase Authentication** + Spring Security
- Implementar CRUD completo de usuarios, kits, colegios, cursos y actividades
- Definir y documentar los contratos de API (endpoints, request/response, códigos de error) en `/docs/api/` antes de que Felipe o Pablo los consuman
- Gestionar el despliegue y configuración del backend en **Render**
- Revisar PRs de backend de Felipe y Pablo con feedback específico en menos de 24 horas

**Regla de no-atao:** Si Matías no está disponible, Felipe o Pablo pueden abrir PRs de backend guiados por los contratos de API ya documentados. Matías revisa en la siguiente daily sin bloquear el avance.

---

### 4.2 Felipe Rojas — Frontend Lead + DevOps

**Como Frontend Lead:**
- Implementar las 4 vistas de la plataforma en **Next.js + React** a partir de los mockups entregados por el Área de Diseño:
  - Vista Estudiante (acceso anónimo por ID de Kit — interfaz adaptada por nivel etario)
  - Vista Profesor (dashboard pedagógico)
  - Vista Agente Municipal (dashboard de métricas)
  - Vista Administrador InnovaUTEM (panel de gestión completo)
- Implementar routing protegido según rol y lógica de acceso por nivel etario
- Implementar la lógica de **modo parvularia**: navegación solo icónica, audio guiado, elementos táctiles grandes (mínimo 48x48px), sin texto complejo
- Implementar **modo básica**: texto simple + imagen, programación por bloques, gamificación
- Garantizar responsividad completa (tablet + desktop — el uso en aula es principalmente en tablet)
- Cumplimiento de **Ley 21.719**: cero dato personal de menor en el frontend — solo ID de Kit

**Como DevOps:**
- Configurar y mantener el repositorio GitHub con estrategia **GitFlow**
- Configurar el pipeline CI/CD en **Vercel** (frontend) y **Render** (backend)
- Configurar **Cloudflare** para CDN, DNS y certificados SSL/TLS
- Gestionar variables de entorno en Vercel y Render — **jamás en el repositorio**
- Mantener Dependabot activo y resolver vulnerabilidades según SLA
- Configurar preview deployments con protección por contraseña para revisiones del PO y del Área de Diseño

**Regla de no-atao:** Pablo puede implementar componentes secundarios del frontend siguiendo la guía de componentes documentada por Felipe. Felipe revisa en el siguiente PR, no bloquea el sprint.

---

### 4.3 Pablo Tapia — Full Stack + Integración IA

**Como responsable del Chatbot y Telemetría:**
- Integrar el **Chatbot LLM** (API de OpenAI o compatible) en la Vista Profesor:
  - Diseñar el prompt de sistema para respuestas especializadas en OTTO DIY y pedagogía STEAM
  - Definir límites del chatbot: solo responde sobre el robot, programación y uso pedagógico — no deriva a temas fuera del scope
  - Implementar la interfaz de chat en el frontend (en coordinación con el Área de Diseño)
  - Persistir los logs de conversación en **MongoDB** (`chatbot_logs`) sin almacenar datos de menores
- Diseñar e implementar el esquema **MongoDB**:
  - `telemetria_eventos`: actividad por ID de Kit (tipo de evento, timestamp, actividad_id, tiempo)
  - `chatbot_logs`: historial de consultas de profesores (firebase_uid, prompt, respuesta, timestamp)
- Implementar el endpoint de ingesta de telemetría en backend (coordinado con Matías)

**Como Full Stack de soporte:**
- Implementar el módulo de Recursos Pedagógicos (Vista Profesor): CRUD, categorías, subida y descarga de archivos
- Implementar la Gestión de Kits en la Vista Admin: generación de IDs alfanuméricos, asignación a cursos, estado, impresión
- Implementar el Módulo de Auditoría en Vista Admin: registro de acciones críticas
- Configurar **Firebase Authentication**: roles Profesor, Agente Municipal y Administrador, MFA para admins
- Apoyar a Felipe en módulos de alta complejidad cuando haya capacidad disponible

**Regla de no-atao:** Los contratos de MongoDB y los endpoints de telemetría deben estar documentados en `/docs/api/` para que Matías o Felipe puedan integrar si es necesario.

---

## 5. ÁREA DE DISEÑO UX/UI

> Esta área es la puerta de entrada de toda funcionalidad: ningún componente entra
> a desarrollo sin wireframe aprobado. Sin embargo, el bloqueo máximo es de **48 horas** —
> si el Área de Diseño no entrega aprobación en ese plazo, Desarrollo puede avanzar con
> la última versión disponible y ajustar en el siguiente ciclo.

### 5.1 [UX Lead — COMPLETAR NOMBRE]

**Responsabilidades:**
- Definir la **arquitectura de información** completa de la plataforma — flujos por cada perfil de usuario (Estudiante parvularia, Estudiante básica, Profesor, Agente Municipal, Admin)
- Diseñar los **flujos de navegación diferenciados por nivel etario**:
  - **Parvularia (4–6 años):** navegación 100% icónica, sin texto funcional, elementos grandes, flujo siempre supervisado por adulto, máximo 3 pasos por actividad
  - **Básica inicial (6–9 años):** texto corto + ícono, instrucciones en oraciones de máximo 7 palabras, retroalimentación inmediata y visual
  - **Básica media (10–12 años):** interfaz más compleja, programación por bloques, rankings, badges
- Diseñar los **wireframes de media fidelidad** de cada módulo antes de que el Visual Designer avance al mockup — documentados en Figma con notas de diseño para Desarrollo
- Diseñar el flujo completo del módulo de actividades y desafíos con estados: cargando, activo, correcto, incorrecto, completado
- Validar que todos los elementos interactivos cumplan **WCAG AA** mínimo (contraste, tamaño de toque, foco de teclado)
- Validar que los flujos de parvularia cumplan estándares de **UX infantil** (Fisher-Price principle: si un niño de 3 años no puede usarlo solo, rediseñar)
- Conducir sesiones de **user testing** con niños reales en coordinación con InnovaUTEM — al menos 1 ronda de prueba por módulo crítico antes de lanzamiento
- Documentar cada decisión de UX en Figma con justificación pedagógica y técnica
- Presentar propuestas de UX al cliente en conjunto con Matías (Scrum Master)

---

### 5.2 [Visual Designer — COMPLETAR NOMBRE]

**Responsabilidades:**
- Definir y mantener el **sistema de diseño** de la plataforma:
  - Paleta de colores diferenciada por modo etario (parvularia: colores primarios saturados y cálidos; básica: paleta más estructurada pero vibrante)
  - Tipografía: fuente redondeada y legible para parvularia (ej. Nunito, Fredoka); fuente clara para básica (ej. Poppins, Lexend)
  - Componentes: botones grandes, cards con ilustración dominante, badges de logros, barras de progreso visuales
  - Tokens en formato compatible con TailwindCSS — verificados en light mode (modo principal para niños)
- Diseñar el **sistema de personajes o mascota** de la plataforma:
  - Un personaje visual asociado al robot OTTO que guíe a los niños en parvularia y básica inicial
  - Estados del personaje: feliz, pensando, celebrando, error simpático — nunca intimidante
- Diseñar las **ilustraciones** de cada tipo de actividad y nivel — exportadas en SVG optimizado
- Diseñar el **sistema de badges y recompensas** visuales: insignias por actividad completada, nivel alcanzado, racha de uso
- Crear micro-animaciones de éxito y error en CSS (sin librerías adicionales) — celebración al completar desafío, sacudida suave al error
- Aprobar todos los assets visuales antes de que entren a desarrollo o al CMS
- Mantener el sistema de diseño actualizado en Figma con versioning claro

---

## 6. ÁREA DE INNOVACIÓN EDUCATIVA

> Esta área define QUÉ aprenden los niños y CÓMO. No es soporte — es el núcleo
> pedagógico del proyecto. Cada actividad y desafío que entra a la plataforma pasa
> por esta área antes de llegar a Contenidos y Desarrollo.

### 6.1 [Especialista en Innovación Educativa STEAM — COMPLETAR NOMBRE]

**Responsabilidades:**
- Definir el **marco pedagógico** de la plataforma:
  - Modelo de aprendizaje: constructivismo + aprendizaje basado en proyectos + gamificación
  - Progresión de dificultad: taxonomía adaptada al nivel etario (parvularia → básica inicial → básica media)
  - Criterios de éxito por nivel: ¿qué logra un niño de parvularia vs. uno de 6° básico al terminar la plataforma?
- Diseñar la **estructura curricular** por módulo:
  - Parvularia: actividades sensoriales y de ensamblaje guiado (armar, colorear, escuchar instrucciones del robot)
  - Básica inicial: tutoriales de armado paso a paso, primeros comandos en bloques visuales
  - Básica media: desafíos de programación, resolución de problemas, proyectos propios
- Alinear los contenidos con el **curriculum MINEDUC** de Tecnología, Matemáticas y Ciencias — documentar qué OA (Objetivos de Aprendizaje) cubre cada actividad
- Definir los criterios pedagógicos de las **métricas de impacto** que verá el Agente Municipal: ¿qué mide realmente "progreso" en un niño de 6 años?
- Validar junto al Área de Contenidos que las instrucciones y actividades son **comprensibles para cada nivel etario** antes de que entren a la plataforma
- Coordinar con InnovaUTEM la validación pedagógica del contenido antes de cada sprint review
- Documentar el marco pedagógico en `/docs/innovacion/marco_pedagogico.md` como referencia viva del equipo

---

### 6.2 [Diseñador/a Instruccional — COMPLETAR NOMBRE]

**Responsabilidades:**
- Diseñar cada **actividad y desafío** de la plataforma siguiendo el marco del Especialista STEAM:
  - Ficha de actividad: objetivo de aprendizaje, nivel etario, duración estimada, materiales necesarios, pasos, criterio de logro
  - Para parvularia: máximo 3 pasos con imagen dominante, sin texto instruccional solo pictogramas
  - Para básica inicial: máximo 5 pasos, texto + imagen, retroalimentación inmediata en cada paso
  - Para básica media: desafíos abiertos con múltiples soluciones posibles, sistema de pistas progresivas
- Diseñar la **progresión de desafíos** del módulo de programación por bloques:
  - Nivel 1: 1 bloque de movimiento (ej. "Haz que OTTO camine")
  - Nivel 2: secuencias de 2–3 bloques
  - Nivel 3: bucles y condicionales simples
  - Nivel 4 (básica media): proyectos con múltiples condiciones
- Diseñar el **guion del personaje mascota** para cada actividad: qué dice, cómo reacciona, cómo celebra — siempre en lenguaje apropiado para la edad
- Entregar las fichas de actividad completas al Área de Contenidos para redacción final
- Revisar junto al Especialista STEAM cada actividad antes de que entre a desarrollo

---

## 7. ÁREA DE CONTENIDOS Y QA

### 7.1 [Content Lead — COMPLETAR NOMBRE]

**Responsabilidades:**
- Definir el **tono de marca** de la plataforma para cada audiencia:
  - Parvularia: tono cálido, corto, exclamativo, con onomatopeyas — "¡Muy bien! ¡OTTO está feliz!"
  - Básica inicial: amigable, alentador, directo — "¡Lo lograste! Ahora intenta el siguiente paso"
  - Básica media: desafiante y empático — "Casi lo tienes. ¿Qué cambiarías?"
  - Profesores: profesional, técnico-pedagógico, confiable
  - Agente Municipal: formal, orientado a datos e impacto
- Redactar **todos los textos de la interfaz** a partir de las fichas de actividad del Área de Innovación Educativa:
  - Instrucciones de actividades y desafíos (por nivel etario)
  - Mensajes del personaje mascota (éxito, error, pista, bienvenida)
  - Textos de onboarding por perfil de usuario
  - Labels, tooltips, mensajes de error y confirmación
  - Textos del repositorio pedagógico para profesores
  - Contenido del Dashboard del Agente Municipal (etiquetas, leyendas)
- Redactar el **prompt de sistema del chatbot LLM** en coordinación con Pablo Tapia — define el alcance, tono y restricciones del asistente de profesores
- Redactar mínimo **2 guías pedagógicas** de lanzamiento para profesores (ej. "Cómo usar OTTO en tu clase de Matemáticas")
- Revisar todos los textos cargados en la plataforma antes de que el sitio vaya a staging — ningún texto sin revisión de esta área
- Construir y mantener el **glosario de términos** del proyecto (términos de robótica adaptados por nivel etario)

---

### 7.2 [QA Lead / Tester — COMPLETAR NOMBRE]

**Responsabilidades:**
- Definir el **plan de pruebas** de la plataforma cubriendo:
  - Pruebas funcionales por módulo y por perfil de usuario
  - Pruebas de usabilidad por nivel etario (criterios diferentes para parvularia vs. básica media)
  - Pruebas de accesibilidad: WCAG AA, lectores de pantalla, navegación por teclado, contraste de color
  - Pruebas de responsividad: tablet (uso principal en aula), desktop
  - Pruebas de rendimiento: carga en redes lentas (aulas con WiFi limitado)
- Ejecutar **pruebas de usabilidad con usuarios reales** en coordinación con InnovaUTEM:
  - Al menos 1 ronda por módulo crítico antes del lanzamiento
  - Documentar hallazgos con evidencia (video/screen recording, notas de observación)
  - Clasificar hallazgos por severidad: Crítico / Alto / Medio / Bajo
  - El sitio no se lanza si hay hallazgos Críticos o Altos sin resolver
- Ejecutar pruebas de **regresión** al cierre de cada sprint antes de la demo al PO
- Mantener el **registro de bugs** en Trello (columna QA) con título, descripción, pasos para reproducir, severidad y responsable
- Definir y ejecutar los **criterios de aceptación de accesibilidad infantil**:
  - ¿Un niño de 5 años puede completar la actividad sin ayuda de texto? (parvularia)
  - ¿Un niño de 10 años entiende el error y sabe qué hacer a continuación? (básica)
- Documentar el proceso de **prueba piloto** con usuarios finales y entregar informe a InnovaUTEM

---

## 8. DATOS DEL CLIENTE / STAKEHOLDERS

| Actor | Institución | Rol en el proyecto |
|---|---|---|
| **Equipo InnovaUTEM** | UTEM — Hub Innova | Product Owner. Valida entregables, define prioridades, aprueba lanzamiento |
| **Municipalidad de Renca** | I. Municipalidad de Renca | Stakeholder. Accede como Agente Municipal al dashboard de métricas |
| **Profesores participantes** | Establecimientos de Renca | Usuarios finales Vista Profesor — participan en pruebas piloto |
| **Estudiantes (múltiples niveles)** | Colegios de Renca | Usuarios finales Vista Estudiante — acceden por ID de Kit |
| **Víctor Heughes Escobar** | UTEM | Profesor Guía — revisa y valida entregables académicos |

**Contacto InnovaUTEM:** [COMPLETAR nombre y correo del coordinador]
**Reunión de sprint:** [DEFINIR día y hora — cada 2 semanas]
**Canal oficial con el PO:** [DEFINIR — Meet / correo / otro]

---

## 9. FUNCIONALIDADES DEL SISTEMA

### 9.1 Vista Estudiante — Adaptada por Nivel Etario

**Acceso:** sin credenciales personales, solo ID de Kit (cumplimiento Ley 21.719)

| Funcionalidad | Parvularia (4–6) | Básica Inicial (6–9) | Básica Media (10–12) |
|---|---|---|---|
| Navegación | Solo íconos + audio | Ícono + texto corto | Texto + ícono |
| Actividades | Guiadas por adulto, 3 pasos max, imagen dominante | Tutoriales 5 pasos, imagen + texto | Tutoriales completos |
| Desafíos | Sin desafíos autónomos | Desafíos por bloques nivel 1–2 | Bloques nivel 1–4, proyectos |
| Retroalimentación | Mascota anima / error simpático | Mensaje + mascota | Puntaje + badge + mensaje |
| Progreso | Estrellas por actividad | Puntos + nivel | Puntos + nivel + ranking |

### 9.2 Vista Profesor (Credenciales Firebase)
- **Módulo "Mis Cursos":** progreso agregado y anonimizado de estudiantes por ID de Kit
- **Módulo de Recursos Pedagógicos:** repositorio con guías, tutoriales y material curricular por asignatura
- **Chatbot de Asistencia LLM:** resolución de dudas sobre armado, programación y uso pedagógico del OTTO

### 9.3 Vista Agente Municipal (Credenciales Firebase)
- **Dashboard de Métricas:** conexiones totales, frecuencia de uso, tasa de completitud, constancia
- **Filtros:** por establecimiento, curso, nivel etario y rango de fechas

### 9.4 Vista Administrador InnovaUTEM (Credenciales Firebase — rol Admin)
- **Gestión de Usuarios:** CRUD de cuentas Profesor y Agente Municipal
- **Gestión de Contenido:** CRUD de actividades, desafíos y recursos pedagógicos (por nivel etario)
- **Gestión de Kits:** generación de IDs alfanuméricos, asignación a colegios/cursos, impresión en lote
- **Módulo de Auditoría:** registro de acciones críticas en la plataforma

---

## 10. ARQUITECTURA DE LA PLATAFORMA

### 10.1 Stack Tecnológico

| Capa | Tecnología | Responsable |
|---|---|---|
| Frontend | Next.js 14 + React + TailwindCSS | Felipe |
| Backend | Java + Spring Boot (API REST) | Matías |
| Base de datos relacional | PostgreSQL | Matías |
| Base de datos NoSQL | MongoDB (telemetría + chatbot) | Pablo |
| Autenticación | Firebase Authentication | Pablo |
| Chatbot LLM | API OpenAI (o compatible) | Pablo |
| Hosting frontend | Vercel | Felipe |
| Hosting backend | Render | Felipe + Matías |
| CDN / DNS / SSL | Cloudflare | Felipe |
| Control de versiones | GitHub (privado) | Felipe |
| Diseño UI | Figma | UX Lead + Visual Designer |
| Gestión de proyecto | Trello | Matías |

### 10.2 Modelo de Datos — PostgreSQL

| Entidad | Campos clave |
|---|---|
| `usuarios` | id, email, rol, hash_password, firebase_uid |
| `colegios` | id, nombre, dirección, comuna |
| `cursos` | id, nombre, colegio_id, profesor_id, nivel_etario |
| `kits` | id, id_kit_alfanumerico, curso_id, estado |
| `actividades` | id, titulo, tipo, nivel_etario, duracion_min, objetivo_aprendizaje |
| `desafios` | id, titulo, nivel (1–4), nivel_etario, descripcion, criterio_logro |
| `progreso_estudiante` | id, kit_id, actividad_id, estado, puntaje, timestamp |
| `recursos_pedagogicos` | id, titulo, categoria, url_archivo, nivel_etario, profesor_id |

### 10.3 Esquema MongoDB

**Colección `telemetria_eventos`:**
```json
{
  "timestamp": "2026-04-01T10:30:01Z",
  "kit_id": "ABC12345",
  "nivel_etario": "basica_media",
  "evento": "desafio_completado",
  "detalles": { "desafio_id": "D03", "nivel": 2, "tiempo_seg": 240, "intentos": 2 }
}
```

**Colección `chatbot_logs`:**
```json
{
  "timestamp": "2026-04-01T11:15:00Z",
  "profesor_id": "firebase_uid_xyz",
  "prompt": "¿Cómo puedo usar OTTO para enseñar fracciones en 4° básico?",
  "respuesta_llm": "Para fracciones con OTTO, puedes..."
}
```

---

## 11. INFRAESTRUCTURA Y SEGURIDAD

### 11.1 Repositorio y CI/CD (Felipe)
- **GitFlow** estricto: `main` (producción) / `develop` (integración) / `feature/*` / `hotfix/*`
- Push directo a `main` y `develop` **prohibido** — todo vía PR con al menos 1 reviewer
- CI en GitHub Actions: lint + build + `npm audit` en cada PR al develop
- Variables de entorno **solo** en Vercel y Render — **jamás en el repositorio**

| Severidad Dependabot | Plazo |
|---|---|
| Crítica | 24 horas |
| Alta | 72 horas |
| Media | 2 semanas |

### 11.2 Seguridad y Privacidad

- HTTPS forzado en todos los entornos (Cloudflare SSL)
- Validación de tokens Firebase en cada request autenticado (Spring Security)
- **Cumplimiento Ley 21.719:** cero dato personal de menor almacenado — solo ID de Kit alfanumérico. Sin campos de nombre, RUT, fecha de nacimiento, foto ni dirección de estudiantes
- **Cumplimiento Ley 19.628:** profesores y agentes municipales dan consentimiento explícito al registrarse
- Rate limiting en endpoints de autenticación
- MFA obligatorio para cuentas Admin en Firebase
- Auditoría de acciones críticas (log en MongoDB)
- Preview deployments protegidos por contraseña

---

## 12. ESTADO DEL PROYECTO

| Estado | Hito | Responsable |
|---|---|---|
| ✅ Completado | Informe TT1 — Propuesta y análisis | Equipo Dev |
| ✅ Completado | Arquitectura técnica definida | Equipo Dev |
| ✅ Completado | Prototipos Figma (4 vistas) | Equipo Dev |
| ✅ Completado | Modelo de datos PostgreSQL y MongoDB | Matías + Pablo |
| ✅ Completado | Diagrama de Casos de Uso | Equipo Dev |
| 🔄 En proceso | Integración del Área de Diseño al equipo | UX Lead |
| 🔄 En proceso | Integración del Área de Innovación Educativa | Especialista STEAM |
| 🔄 En proceso | Definición del marco pedagógico por nivel etario | Especialista STEAM |
| ⏳ Pendiente | Revisión de prototipos con enfoque infantil (parvularia + básica) | UX Lead + Especialista STEAM |
| ⏳ Pendiente | Sistema de diseño y guía visual definitiva | Visual Designer |
| ⏳ Pendiente | Fichas de actividades por nivel etario | Diseñador/a Instruccional |
| ⏳ Pendiente | **Sprint 0:** Configuración del entorno | Felipe + Matías + Pablo |
| ⏳ Pendiente | **Sprint 1:** Backend CRUD + Vista Admin | Matías + Felipe |
| ⏳ Pendiente | **Sprint 2:** Vista Estudiante multi-nivel | Felipe + Pablo |
| ⏳ Pendiente | **Sprint 3:** Vista Profesor + chatbot | Pablo + Felipe |
| ⏳ Pendiente | **Sprint 4:** Dashboard municipal + métricas | Pablo + Matías |
| ⏳ Pendiente | Pruebas piloto con niños reales | QA + InnovaUTEM |
| ⏳ Pendiente | Entrega final TT2 | Equipo completo |

---

## 13. PLAN DE SPRINTS — SEMESTRE 2

### Pre-Sprint — Integración del equipo completo
**Objetivo:** Antes de Sprint 0, todas las áreas deben estar alineadas.

| Tarea | Responsable | Plazo |
|---|---|---|
| UX Lead revisa prototipos existentes e identifica gaps de UX infantil | UX Lead | Semana 1 |
| Especialista STEAM define marco pedagógico por nivel etario | Especialista STEAM | Semana 1 |
| Diseñador/a Instruccional entrega estructura de actividades nivel parvularia y básica | Diseñador/a Instruccional | Semana 2 |
| Visual Designer define sistema de diseño + personaje mascota | Visual Designer | Semana 2 |
| Content Lead define tono por nivel etario y audiencia | Content Lead | Semana 1 |
| QA define plan de pruebas y criterios de aceptación por nivel etario | QA | Semana 2 |

### Sprint 0 — Configuración del Entorno
| Tarea | Responsable |
|---|---|
| Crear repo GitHub, configurar GitFlow y ramas protegidas | Felipe |
| Configurar CI/CD en Vercel y Render | Felipe |
| Configurar PostgreSQL, MongoDB Atlas y Firebase | Matías + Pablo |
| Configurar Cloudflare y variables de entorno | Felipe |
| Crear backlog completo en Trello con todas las áreas | Matías |
| UX Lead entrega wireframes de Vista Estudiante (parvularia + básica) | UX Lead |

### Sprint 1 — Fundación y Administración
| Tarea | Responsable |
|---|---|
| CRUD de usuarios, kits, colegios y cursos en Spring Boot | Matías |
| Integración Firebase Auth con Spring Security | Matías + Pablo |
| Vista Admin: gestión de usuarios, kits y colegios | Felipe |
| Vista Admin: módulo de auditoría | Pablo |
| Visual Designer entrega tokens TailwindCSS y componentes base | Visual Designer |
| Diseñador/a Instruccional entrega 5 fichas de actividad (parvularia) | Diseñador/a Instruccional |

### Sprint 2 — Vista Estudiante Multi-nivel
| Tarea | Responsable |
|---|---|
| Endpoints de acceso por ID de Kit y progreso | Matías |
| CRUD de actividades y desafíos en backend (con campo nivel_etario) | Matías |
| Vista Estudiante: modo parvularia (solo íconos, audio, mascota) | Felipe |
| Vista Estudiante: modo básica (texto + imagen + bloques) | Felipe |
| Ingesta de telemetría en MongoDB al completar actividad | Pablo |
| Content Lead entrega todos los textos de la Vista Estudiante por nivel | Content Lead |
| UX Lead valida flujo de parvularia con criterios Fisher-Price | UX Lead |

### Sprint 3 — Vista Profesor + Chatbot
| Tarea | Responsable |
|---|---|
| Vista Profesor: módulo "Mis Cursos" con progreso anonimizado | Felipe |
| CRUD de recursos pedagógicos (backend + storage) | Matías + Pablo |
| Vista Profesor: repositorio pedagógico con categorías | Felipe |
| Prompt del chatbot + integración API OpenAI | Pablo |
| Vista Profesor: interfaz del chatbot | Pablo + Felipe |
| Content Lead entrega prompt de sistema y 2 guías pedagógicas | Content Lead |
| QA ejecuta pruebas funcionales completas de Vista Profesor | QA |

### Sprint 4 — Métricas + Pruebas Piloto
| Tarea | Responsable |
|---|---|
| Endpoints de métricas agregadas por nivel etario | Matías |
| Vista Agente Municipal: dashboard con gráficos y filtros | Felipe |
| Telemetría completa en MongoDB | Pablo |
| Pruebas de usabilidad con niños reales (parvularia + básica) | QA + UX Lead + InnovaUTEM |
| Ajustes post-piloto críticos | Equipo |
| Preparación de demo final para Profesor Guía e InnovaUTEM | Matías |

---

## 14. METODOLOGÍA DE TRABAJO

### 14.1 Ciclo Operativo

```
Fichas de actividad (Innovación) → Wireframe (UX) → Visual (Design) →
Textos (Contenidos) → Desarrollo (Dev) → QA → Demo interna → PO review
```

### 14.2 Ceremonias (facilitadas por Matías)

| Ceremonia | Frecuencia | Duración | Detalle |
|---|---|---|---|
| Sprint Planning | Inicio de sprint (cada 2 semanas) | 1h | Sprint goal, backlog priorizado, capacidad por área |
| Daily asíncrona | Diaria (Discord) | — | ¿Qué hice? ¿Qué haré? ¿Bloqueos? |
| Sprint Review | Cierre de sprint | 1h | Demo interna de todas las áreas + demo al Profesor Guía e InnovaUTEM |
| Retrospectiva | Cierre de sprint | 30 min | Qué funcionó, qué no, 1 mejora de proceso documentada |
| Reunión de alineamiento inter-área | Inicio de sprint | 30 min | Dev + Diseño + Innovación sincronizan dependencias del sprint |
| Reunión extraordinaria | Ante hito crítico | — | Convocada por cualquier integrante |

### 14.3 Herramientas

| Herramienta | Uso |
|---|---|
| **Trello** | Backlog y sprints (columnas: Backlog / En progreso / En revisión / Hecho / QA) |
| **GitHub** | Repositorio, PRs, code review, CI/CD |
| **Discord** | Comunicación diaria, dailys asíncronas, canales por área |
| **Google Meet** | Reuniones con Profesor Guía e InnovaUTEM |
| **Figma** | Diseño UI — wireframes, sistema de diseño, prototipos por nivel etario |
| **Overleaf** | Documentación académica (informe TT2) |
| **Google Drive** | Actas de reuniones, fichas de actividades, marco pedagógico |
| **Correo UTEM** | Comunicación formal con Profesor Guía e InnovaUTEM |

---

## 15. REGLAS DE OPERACIÓN

> **Estas reglas son inviolables. Todo el equipo las conoce y las respeta.**

1. **Ningún código va directo a `main` o `develop`** — todo vía PR con al menos 1 reviewer.
2. **Ningún componente entra a desarrollo sin wireframe aprobado por el UX Lead** — bloqueo máximo de 48 horas, luego Desarrollo avanza con la última versión disponible.
3. **Ningún texto se publica sin revisión del Content Lead** — aplica a toda la interfaz.
4. **Ningún asset visual entra a la plataforma sin aprobación del Visual Designer**.
5. **Ningún secreto o token va al repositorio** — solo en Vercel y Render.
6. **Ningún dato personal de menor se almacena** — solo ID de Kit (Ley 21.719). Sin excepciones.
7. **Toda actividad y desafío pasa por el Área de Innovación Educativa** antes de llegar a Contenidos o Desarrollo.
8. **El sprint no arranca sin sprint goal claro** acordado por los representantes de todas las áreas.
9. **Todo bloqueo se reporta en la daily del mismo día** — no se guarda para la próxima reunión.
10. **Las pruebas piloto con niños se coordinan con InnovaUTEM con mínimo 2 sprints de anticipación**.
11. **El sitio no se lanza si QA tiene hallazgos Críticos o Altos sin resolver**.
12. **Cambios de scope solo los aprueba InnovaUTEM** — el equipo no incorpora nuevas funcionalidades a mitad de sprint sin validación del PO.

---

## 16. ESTRUCTURA DEL REPOSITORIO

```
tt1-otto-platform/
  README.md
  CONTEXT.md                          — Este archivo
  docs/
    propuesta/                        — Informe TT1
    arquitectura/                     — Diagramas: ER, casos de uso, arquitectura
    api/                              — Contratos de API (endpoints, request/response)
    ux/                               — Figma exports: wireframes, mockups por nivel etario
    innovacion/
      marco_pedagogico.md             — Marco STEAM y progresión por nivel etario
      fichas_actividades/             — Ficha por actividad (parvularia / básica inicial / media)
    contenidos/
      tono_por_audiencia.md
      textos_interfaz/                — Por vista y nivel etario
      guias_pedagogicas/
      prompt_chatbot.md
    qa/
      plan_de_pruebas.md
      hallazgos_piloto/
    reuniones/                        — MEET_YYYYMMDD.md
    normativa/                        — Ley 21.719, Ley 19.628
  frontend/
    src/
      app/
      components/
        estudiante/
          parvularia/
          basica_inicial/
          basica_media/
        profesor/
        municipal/
        admin/
        shared/
      lib/
    public/
      assets/
        personaje/                    — SVGs del personaje mascota
        badges/
        actividades/
  backend/
    src/main/java/
      controllers/
      services/
      repositories/
      models/
      security/
      config/
  .github/
    workflows/
    dependabot.yml
  .env.example
```

---

## 17. PENDIENTES Y DECISIONES ABIERTAS

| # | Pendiente | Responsable | Estado |
|---|---|---|---|
| 1 | Confirmar integrantes del Área de Diseño (UX Lead y Visual Designer) | Matías | ⏳ |
| 2 | Confirmar integrantes del Área de Innovación Educativa | Matías | ⏳ |
| 3 | Confirmar integrantes del Área de Contenidos y QA | Matías | ⏳ |
| 4 | Confirmar coordinador InnovaUTEM y día/hora de reunión quincenal | Matías | ⏳ |
| 5 | Confirmar proveedor LLM para el chatbot (OpenAI / open source) | Pablo | ⏳ |
| 6 | Confirmar servicio de PostgreSQL en la nube (Railway / Supabase / Render DB) | Matías | ⏳ |
| 7 | Confirmar si el programa incluye parvularia (4–6 años) en el alcance actual o solo básica | InnovaUTEM | ⏳ |
| 8 | Confirmar si InnovaUTEM provee fotografías y material gráfico del programa | Matías | ⏳ |
| 9 | Definir dominio/URL de producción de la plataforma | Felipe | ⏳ |
| 10 | Definir criterios de aceptación de las pruebas piloto (n° de niños, colegios, sesiones) | QA + InnovaUTEM | ⏳ |

---

## 18. ONBOARDING — SETUP INICIAL

**Para todos los integrantes del equipo:**
1. Leer este `CONTEXT.md` completo.
2. Unirse al servidor de Discord del equipo y presentarse en `#general`.
3. Solicitar acceso a Trello a **Matías Villarroel**.
4. Solicitar acceso al Google Drive del proyecto a **Matías Villarroel**.
5. Coordinar con el área correspondiente la reunión de alineamiento inicial.

**Adicionalmente para el Área de Desarrollo:**
6. Solicitar acceso al repo GitHub a **Felipe Rojas**.
7. Solicitar acceso al proyecto Firebase a **Pablo Tapia**.
8. Copiar `.env.example` → `.env.local` y completar variables (pedirlas por Discord privado — **nunca por canal grupal**).
9. Ejecutar `npm install` en `/frontend` y confirmar que el build corre sin errores.

**Adicionalmente para el Área de Diseño:**
6. Solicitar acceso al proyecto Figma al **UX Lead**.
7. Revisar los prototipos existentes del TT1 (carpeta `docs/ux/` en Drive).
8. Primera tarea: auditoría de los prototipos actuales con lente de UX infantil.

**Adicionalmente para el Área de Innovación Educativa:**
6. Leer el informe TT1 completo (carpeta `docs/propuesta/` en Drive).
7. Reunión de 30 min con InnovaUTEM para alineamiento pedagógico en la primera semana.
8. Primera tarea: entrega del `marco_pedagogico.md` en `/docs/innovacion/`.

**Adicionalmente para el Área de Contenidos y QA:**
6. Leer el `marco_pedagogico.md` cuando esté disponible.
7. Reunión con UX Lead e Innovación para entender los flujos antes de redactar textos.
8. QA: primera tarea es el `plan_de_pruebas.md` en `/docs/qa/`.

---

**FIN DEL DOCUMENTO**
**EQUIPO TT1 — PLATAFORMA OTTO ROBOT — UTEM — v2.0**