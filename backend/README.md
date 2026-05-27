# OTTO Robot Backend

Spring Boot backend scaffold for the OTTO Robot platform.

## Run

```bash
./mvnw spring-boot:run
```

## Sprint 2 — Endpoints principales

- `GET/POST /api/admin/kits` — inventario (filtros: `estado`, `colegioId`, `nivelEtario`)
- `POST /api/admin/kits/batch` — lote `RC-XXXX`
- `POST /api/admin/kits/import` — CSV async
- `GET/POST /api/admin/colegios`, `GET/POST /api/admin/cursos?colegioId=`
- `GET /api/admin/actividades`, `POST/PUT/DELETE /api/admin/actividades/{id}`
- `GET /api/actividades?nivel=` — público autenticado
- `GET /api/admin/auditoria` (paginado) y `GET /api/admin/audit` (formato legacy UI)

## Available endpoints

- `/api/health`
- `/api/auth/login`
- `/api/admin/*` (métricas/usuarios/recursos mock + Sprint 2 arriba)
- `/api/profesor/*`
- `/api/estudiante/*`
- `/api/municipal/*`

## Variables de entorno

Ver `.env.example` en la raíz del monorepo. Frontend: `NEXT_PUBLIC_API_BASE_URL=http://localhost:8080`

