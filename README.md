# 🤖 Plataforma OTTO Robot - Innova UTEM

![UTEM](https://img.shields.io/badge/UTEM-Innova-2A5A9B?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-En%20Desarrollo-yellow?style=for-the-badge)

## 📋 Descripción del Proyecto

Plataforma web educativa desarrollada como continuidad del programa **"Mi Primer Robot"**, colaboración entre InnovaUTEM y la Municipalidad de Renca. El sistema centraliza actividades interactivas para estudiantes, recursos pedagógicos para profesores, métricas de impacto para agentes municipales y un panel de administración completo.

### 🎯 Rangos Etarios Objetivo

- **Parvularia (4-6 años):** Navegación 100% icónica, audio guiado, actividades ultra-cortas
- **Básica inicial (1°-4°, 6-9 años):** Actividades guiadas con texto simple + imagen
- **Básica media (5°-6°, 10-12 años):** Desafíos de programación por bloques, gamificación avanzada

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|------|------------|
| Frontend | Next.js 14 + React + TailwindCSS |
| Backend | Java + Spring Boot (API REST) |
| Base de datos relacional | PostgreSQL |
| Base de datos NoSQL | MongoDB (telemetría + chatbot) |
| Autenticación | Firebase Authentication |
| Chatbot LLM | API OpenAI (o compatible) |
| Hosting frontend | Vercel |
| Hosting backend | Render |
| CDN / DNS / SSL | Cloudflare |

## 🎨 Paleta de Colores Institucional

- **Azul Innova (Principal):** `#2A5A9B`
- **Azul Oscuro UTEM:** `#003B5C`
- **Verde UTEM:** `#00A368`
- **Celeste / Azul Claro:** `#4E89D4`
- **Blanco:** `#FFFFFF`
- **Gris Claro (Fondo):** `#F4F7F6`

## 👥 Equipo de Desarrollo

| Área | Responsable | Colaboradores |
|------|-------------|---------------|
| **Desarrollo** | Matías Villarroel | Felipe Rojas, Pablo Tapia |
| **Diseño UX/UI** | [Por confirmar] | [Por confirmar] |
| **Innovación Educativa** | [Por confirmar] | [Por confirmar] |
| **Contenidos y QA** | [Por confirmar] | [Por confirmar] |

### Actores Externos

- **Víctor Heughes Escobar** - Profesor Guía / Revisor Técnico
- **Equipo InnovaUTEM** - Product Owner
- **Municipalidad de Renca** - Stakeholder

## 📁 Estructura del Proyecto

```
TT2/
├── docs/                      # Documentación del proyecto
│   ├── propuesta/            # Informe TT1
│   ├── arquitectura/         # Diagramas y diseño técnico
│   ├── api/                  # Contratos de API
│   └── ...
├── frontend/                  # Aplicación Next.js
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   └── public/
├── backend/                   # API Spring Boot (próximamente)
├── Context.md                # Contexto operacional completo
└── MANUAL_TECNICO.md         # Manual técnico del robot OTTO
```

## 🚀 Funcionalidades Principales

### 🎓 Vista Estudiante
- Acceso sin credenciales personales (solo ID de Kit)
- Interfaz adaptada por nivel etario
- Actividades guiadas y desafíos de programación
- Sistema de progreso y recompensas

### 👨‍🏫 Vista Profesor
- Dashboard con progreso de estudiantes (anonimizado)
- Repositorio de recursos pedagógicos
- Chatbot LLM de asistencia pedagógica

### 🏛️ Vista Agente Municipal
- Dashboard de métricas de impacto
- Filtros por establecimiento, curso y nivel
- Análisis de frecuencia y completitud

### ⚙️ Vista Administrador
- Gestión de usuarios y contenido
- Gestión de kits OTTO
- Módulo de auditoría

## 🔒 Seguridad y Cumplimiento Legal

- ✅ **Cumplimiento Ley 21.719:** Cero datos personales de menores almacenados
- ✅ **Ley 19.628:** Consentimiento explícito para profesores y agentes municipales
- ✅ HTTPS forzado en todos los entornos
- ✅ MFA obligatorio para cuentas de administrador
- ✅ Rate limiting en endpoints críticos

## 🏃 Inicio Rápido (Frontend)

```bash
# Navegar al directorio frontend
cd frontend

# Instalar dependencias
npm install

# Copiar archivo de variables de entorno
cp .env.example .env.local

# Ejecutar en modo desarrollo
npm run dev
```

## 📝 Desarrollo

### GitFlow
- `main` - Producción
- `develop` - Integración
- `feature/*` - Nuevas funcionalidades
- `hotfix/*` - Correcciones urgentes

### Reglas de Operación
- ❌ Push directo a `main` o `develop` prohibido
- ✅ Todo vía Pull Request con al menos 1 reviewer
- ❌ Ningún secreto o token en el repositorio
- ✅ Variables de entorno solo en Vercel y Render

## 📚 Documentación Adicional

- [Context.md](./Context.md) - Contexto operacional completo del proyecto
- [MANUAL_TECNICO.md](./MANUAL_TECNICO.md) - Manual técnico del robot OTTO DIY
- [Entrega Final TT1](./docs/proupuesta/Entrega%20Final%20TT1.md) - Propuesta inicial del proyecto

## 📄 Licencia

Proyecto académico desarrollado en la **Universidad Tecnológica Metropolitana (UTEM)**  
**Facultad de Ingeniería - Escuela de Informática y Computación**

---

**Versión:** 2.0 (Semestre 2 — Desarrollo)  
**Fecha:** Marzo 2026  
**Clasificación:** USO INTERNO / EQUIPO TT1
