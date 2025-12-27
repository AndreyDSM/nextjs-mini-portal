import { apiFetch } from "./apiFetch";

interface ListCargosAdminParams {
  page?: number;
  limit?: number;
  search?: string;
  tipo?: string; 
  ativo?: boolean;
}

export async function listCargosAdmin(params?: ListCargosAdminParams) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.search) query.append("search", params.search);
  if (params?.tipo) query.append("tipo", params.tipo);
  if (params?.ativo !== undefined)
    query.append("ativo", String(params.ativo));

  const res = await apiFetch(
    `/api/cargos/admin?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}
