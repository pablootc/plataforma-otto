import { addUser, listUsers, type UserRole } from "@/lib/backend/store";

interface CreateUserBody {
  name?: string;
  email?: string;
  role?: UserRole;
  school?: string;
}

export async function GET() {
  return Response.json({ data: await listUsers() });
}

export async function POST(request: Request) {
  const body = (await request.json()) as CreateUserBody;
  if (!body.name || !body.email || !body.role || !body.school) {
    return Response.json({ error: "name, email, role y school son requeridos" }, { status: 400 });
  }

  const created = await addUser({
    name: body.name,
    email: body.email,
    role: body.role,
    school: body.school,
  });

  return Response.json({ data: created }, { status: 201 });
}
