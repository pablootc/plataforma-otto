import { suggestHubKitId } from "@/lib/backend/store";

export async function GET() {
  const kitId = await suggestHubKitId();
  return Response.json({ data: { kitId } });
}
