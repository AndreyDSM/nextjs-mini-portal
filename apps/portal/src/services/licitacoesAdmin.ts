import { apiFetch } from "./apiFetch";

export async function listProcessosAdmin(params?: {
  page?: number;
  limit?: number;
  status?: string;
  ano?: number;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.status) query.append("status", params.status);
  if (params?.ano) query.append("ano", String(params.ano));

  const res = await apiFetch(
    `/api/licitacoes/admin/processos?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

export async function getProcessoAdmin(id: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${id}`,
    { credentials: "include" }
  );

  return res.json();
}

export async function createProcessoAdmin(data: any) {
  const res = await apiFetch(`/api/licitacoes/admin/processos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    credentials: "include",
  });

  return res.json();
}

export async function publicarProcessoAdmin(id: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${id}/publicar`,
    { method: "POST", credentials: "include" }
  );

  return res.json();
}

export async function deleteProcessoAdmin(id: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${id}`,
    { method: "DELETE", credentials: "include" }
  );

  return res.json();
}
