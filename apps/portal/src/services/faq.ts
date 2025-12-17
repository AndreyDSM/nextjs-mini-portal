import { apiFetch } from "./apiFetch";


export async function listFaqsAdmin(query = "") {
  const res = await apiFetch(`/api/faq/admin?ativa=sim${query}`, {
    credentials: "include",
  });
  return res.json();
}


export async function createFaq(data: any) {
  const res = await apiFetch(`/api/faq/admin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });
  return res.json();
}

export async function getFaq(id: string) {
  const res = await apiFetch(`/api/faq/admin/${id}`, {
    credentials: "include",
  });
  return res.json();
}

export async function updateFaq(id: string, data: any) {
  const res = await apiFetch(`/api/faq/admin/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });
  return res.json();
}

export async function deleteFaq(id: string) {
  const res = await apiFetch(`/api/faq/admin/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
  return res.json();
}

// ---------- PUBLIC ----------
export async function listFaqPublic(query = "") {
  const res = await fetch(`/api/faq/public${query}`);
  return res.json();
}
