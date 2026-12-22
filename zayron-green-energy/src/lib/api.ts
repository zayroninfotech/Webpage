let token = "";
export function authorize(value: string) {
  token = value;
}
export async function api<T = unknown>(
  path: string,
  method = "GET",
  data?: unknown,
): Promise<T> {
  const r = await fetch("/api/" + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw Error((await r.json()).error || "Please try again");
  return (path === "export" ? r.blob() : r.json()) as Promise<T>;
}
