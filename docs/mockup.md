## Mockup (texto) — flujo demo

### Login

- **Campo**: email (o token en modo API)
- **Botón**: “Ingresar”

### Solo 2 usuarios demo (perfil `SPRING_PROFILES_ACTIVE=demo`)

| Rol | Email | Contraseña (pantalla web) | `idToken` (API `/api/auth/login`) |
|-----|-------|---------------------------|-----------------------------------|
| **Admin** | `admin@otto.local` | `admin` | `admin@otto.local` |
| **Profesor** | `profesor@otto.local` | `profesor` | `profesor@otto.local` |

En modo demo, el backend acepta el email como `idToken` (o `dev:<email>`).

Al arrancar con perfil `demo`, Flyway borra usuarios previos y deja únicamente estas 2 cuentas.
