export async function getApiData<T>(url: string): Promise<T> {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Error al cargar ${url}: ${response.status}`);
  }
  const payload = (await response.json()) as { data: T };
  return payload.data;
}
