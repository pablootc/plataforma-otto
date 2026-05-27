import { deleteUser, updateUser, type UserRole, type UserStatus } from "@/lib/backend/store";

interface UpdateUserBody {
  name?: string;
  email?: string;
  role?: UserRole;
  school?: string;
  status?: UserStatus;
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numId = Number(id);
  if (isNaN(numId)) {
    return Response.json({ error: "ID inválido" }, { status: 400 });
  }

  const body = (await request.json()) as UpdateUserBody;
  const updated = await updateUser(numId, body);
  if (!updated) {
    return Response.json({ error: "Usuario no encontrado" }, { status: 404 });
  }

  return Response.json({ data: updated });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const numId = Number(id);
  if (isNaN(numId)) {
    return Response.json({ error: "ID inválido" }, { status: 400 });
  }

  const deleted = await deleteUser(numId);
  if (!deleted) {
    return Response.json({ error: "Usuario no encontrado" }, { status: 404 });
  }

  return Response.json({ data: { deleted: true } });
}
