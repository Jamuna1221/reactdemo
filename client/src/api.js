// Central place for all backend calls — change API_BASE if you deploy client/server separately.
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export async function fetchRecords() {
  const res = await fetch(`${API_BASE}/api/records`);
  if (!res.ok) throw new Error("Failed to load records");
  return res.json();
}

export async function fetchRecord(id) {
  const res = await fetch(`${API_BASE}/api/records/${id}`);
  if (!res.ok) throw new Error("Failed to load record");
  return res.json();
}

export async function fetchInsight(id) {
  const res = await fetch(`${API_BASE}/api/records/${id}/insight`);
  if (!res.ok) throw new Error("Failed to load insight");
  return res.json();
}

export async function takeAction(id, action, override = false) {
  const res = await fetch(`${API_BASE}/api/records/${id}/action`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, override }),
  });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.error || "Action failed");
    err.detail = data.error;
    throw err;
  }
  return data;
}
