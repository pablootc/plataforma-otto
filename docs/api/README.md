# API Contracts

This folder documents the mock and planned contracts for the OTTO Robot platform.

## Implemented in the frontend mock

- `GET /api/admin/metrics`
- `GET /api/admin/users`
- `POST /api/admin/users`
- `PUT /api/admin/users/:id`
- `DELETE /api/admin/users/:id`
- `GET /api/admin/colegios`
- `GET /api/admin/kits`
- `POST /api/admin/kits`
- `POST /api/admin/kits/batch`
- `PUT /api/admin/kits/:id`
- `DELETE /api/admin/kits/:id`
- `GET /api/admin/resources`
- `POST /api/admin/resources`
- `PUT /api/admin/resources/:id`
- `DELETE /api/admin/resources/:id`
- `GET /api/admin/actividades`
- `POST /api/admin/actividades`
- `PUT /api/admin/actividades/:id`
- `DELETE /api/admin/actividades/:id`
- `GET /api/admin/audit`
- `GET /api/profesor/dashboard`
- `GET /api/profesor/resources`
- `GET /api/profesor/telemetria`
- `POST /api/profesor/chatbot`
- `GET /api/estudiante/dashboard`
- `GET /api/municipal/dashboard`

## Design notes

- All responses use the `{ data: ... }` envelope in the Next mock layer.
- The planned Java backend must preserve these shapes so the UI can swap transports without rewriting components.
- No personal data for minors should be introduced into any response.

