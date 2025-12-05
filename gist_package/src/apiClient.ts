import type { ApiResponse } from "./types/user";

// Cliente API minimal y testeable. Aquí usamos fetch y abstraemos la respuesta para
// facilitar el mocking en tests y mantener el código limpio.
export async function post<T, R = ApiResponse<T>>(
  url: string,
  body: unknown
): Promise<R> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Request failed ${res.status}: ${text}`);
  }

  return (await res.json()) as R;
}
