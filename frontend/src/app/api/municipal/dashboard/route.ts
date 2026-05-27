import { getMunicipalDashboard } from "@/lib/backend/store";

export async function GET() {
  return Response.json({ data: await getMunicipalDashboard() });
}
