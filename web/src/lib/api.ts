const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export async function api<T = any>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });
  const json = await res.json();
  if (json.code !== 0 && json.code !== 200) {
    throw new Error(json.message || "请求失败");
  }
  return json.data;
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("clm_token");
}

export function setToken(token: string) {
  localStorage.setItem("clm_token", token);
}

export function clearToken() {
  localStorage.removeItem("clm_token");
}
