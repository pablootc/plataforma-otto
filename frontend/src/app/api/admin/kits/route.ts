import { addKit, getKitStats, listKits, type KitStatus } from "@/lib/backend/store";

interface CreateKitBody {
  type?: string;
  school?: string;
  teacher?: string;
  status?: KitStatus;
}

export async function GET() {
  const [kits, stats] = await Promise.all([listKits(), getKitStats()]);
  return Response.json({
    data: { kits, stats },
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as CreateKitBody;
  if (!body.type || !body.school || !body.teacher) {
    return Response.json({ error: "type, school y teacher son requeridos" }, { status: 400 });
  }

  const kit = await addKit({
    type: body.type,
    school: body.school,
    teacher: body.teacher,
    status: body.status ?? "En Bodega",
  });

  return Response.json({ data: kit }, { status: 201 });
}
