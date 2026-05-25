import { addKit, getKitStats, listKits, type KitStatus } from "@/lib/backend/store";

interface CreateKitBody {
  type?: string;
  school?: string;
  teacher?: string;
  status?: KitStatus;
}

export async function GET() {
  return Response.json({
    data: {
      kits: listKits(),
      stats: getKitStats(),
    },
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as CreateKitBody;
  if (!body.type || !body.school || !body.teacher) {
    return Response.json({ error: "type, school y teacher son requeridos" }, { status: 400 });
  }

  const kit = addKit({
    type: body.type,
    school: body.school,
    teacher: body.teacher,
    status: body.status ?? "En Bodega",
  });

  return Response.json({ data: kit }, { status: 201 });
}
