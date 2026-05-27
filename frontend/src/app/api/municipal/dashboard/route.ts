import { getMunicipalDashboard, type MunicipalPeriod } from "@/lib/backend/store";

const VALID_PERIODS: MunicipalPeriod[] = ["day", "week", "month", "year"];

export async function GET(request: Request) {
  const url = new URL(request.url);
  const raw = url.searchParams.get("period") ?? "month";
  const period = VALID_PERIODS.includes(raw as MunicipalPeriod)
    ? (raw as MunicipalPeriod)
    : "month";
  return Response.json({ data: await getMunicipalDashboard(period) });
}
