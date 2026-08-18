const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export function getSession() { try { return JSON.parse(localStorage.getItem("loggedInUser")) || null; } catch { return null; } }
export function setSession(data) { localStorage.setItem("loggedInUser", JSON.stringify({ ...data.user, token: data.token })); }
export function clearSession() { localStorage.removeItem("loggedInUser"); }
export async function api(path, options = {}) {
  const session = getSession();
  const response = await fetch(`${API_URL}${path}`, { ...options, headers: { "Content-Type": "application/json", ...(session?.token ? { Authorization: `Bearer ${session.token}` } : {}), ...options.headers } });
  const data = await response.json().catch(() => ({ success: false, message: "Invalid server response" }));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
