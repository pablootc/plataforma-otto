import { getKitStats, listKits } from "@/lib/backend/store";

export async function GET() {
  return Response.json({
    data: {
      kits: listKits(),
      stats: getKitStats(),
    },
  });
}
