import { listHubDotacion } from "@/lib/backend/store";

export async function GET() {
  const data = await listHubDotacion();
  return Response.json({ data });
}
