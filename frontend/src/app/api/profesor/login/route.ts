import { PROFESOR_PILOT_PASSWORD, validateProfesorLogin } from "@/lib/backend/store";

const LOGIN_ERRORS: Record<string, { status: number; message: string }> = {
  NOT_FOUND: {
    status: 404,
    message: "Correo no registrado. Pide al trabajador Hub que cree tu cuenta.",
  },
  NOT_PROFESOR: {
    status: 403,
    message: "Esta cuenta no tiene rol de profesor.",
  },
  INACTIVE: {
    status: 403,
    message: "Tu cuenta está inactiva. Contacta al administrador del Hub.",
  },
};

export async function POST(request: Request) {
  const body = (await request.json()) as { email?: string; password?: string };
  if (!body.email?.trim() || !body.password) {
    return Response.json({ error: "Email y contraseña son requeridos" }, { status: 400 });
  }

  if (body.password !== PROFESOR_PILOT_PASSWORD) {
    return Response.json({ error: "Contraseña incorrecta" }, { status: 401 });
  }

  const result = await validateProfesorLogin(body.email);
  if (!result.ok) {
    const err = LOGIN_ERRORS[result.reason];
    return Response.json({ error: err.message, reason: result.reason }, { status: err.status });
  }

  return Response.json({ data: result.profile });
}
