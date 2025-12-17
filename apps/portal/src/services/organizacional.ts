import { apiFetch } from "./apiFetch";


export async function listOrgaosAdmin(params?: {
  page?: number;
  limit?: number;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));

  const res = await fetch(
    `/api/estrutura_organizacional/admin/orgao?${query.toString()}`,
    {
      credentials: "include",
    }
  );

  return res.json();
}
  
export async function getOrgaoAdmin(id: string) {
  const res = await apiFetch(
    `/api/estrutura_organizacional/admin/orgao/${id}`,
    {
      credentials: "include",
    }
  );

  return res.json();
}
  
  export async function createOrgaoAdmin(data: any) {
    const res = await apiFetch(`/api/estrutura_organizacional/admin/orgao`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
    return res.json();
  }
  
  export async function updateOrgaoAdmin(id: string, data: any) {
    const res = await apiFetch(`/api/estrutura_organizacional/admin/orgao/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });
    return res.json();
  }
  
  export async function deleteOrgaoAdmin(id: string) {
    const res = await apiFetch(`/api/estrutura_organizacional/admin/orgao/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    return res.json();
  }
  
  // ---------- Gestores ----------
  interface ListGestoresAdminParams {
    page?: number;
    limit?: number;
  }
  
  export async function listGestoresAdmin(params?: ListGestoresAdminParams) {
    const searchParams = new URLSearchParams();
  
    if (params?.page) {
      searchParams.append("page", String(params.page));
    }
  
    if (params?.limit) {
      searchParams.append("limit", String(params.limit));
    }
  
    const res = await apiFetch(
      `/api/estrutura_organizacional/admin/gestor?${searchParams.toString()}`,
      {
        credentials: "include",
      }
    );
  
    return res.json();
  }
  
  // ---------- Gestores ----------

export async function createGestorAdmin(formData: FormData) {
  const res = await apiFetch(`/api/estrutura_organizacional/admin/gestor`, {
    method: "POST",
    body: formData,
    credentials: "include",
  });
  return res.json();
}

export async function updateGestorAdmin(id: string, formData: FormData) {
  const res = await apiFetch(`/api/estrutura_organizacional/admin/gestor/${id}`, {
    method: "PUT",
    body: formData,
    credentials: "include",
  });
  return res.json();
}

  
  export async function deleteGestorAdmin(id: string) {
    const res = await apiFetch(`/api/estrutura_organizacional/admin/gestor/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    return res.json();
  }
  
  // ---------- VÍNCULO ÓRGÃO x GESTOR (gestor atual) ----------
export async function vincularGestorOrgaoAdmin(
  orgaoId: string,
  gestorId: string
) {
  const res = await apiFetch(
    `/api/estrutura_organizacional/admin/orgao/${orgaoId}/gestor`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ gestorId }),
      credentials: "include",
    }
  );

  return res.json();
}

export async function listGestoresPorOrgaoAdmin(orgaoId: string) {
  const res = await apiFetch(
    `/api/estrutura_organizacional/admin/orgao/${orgaoId}/gestor`,
    {
      credentials: "include",
    }
  );

  return res.json();
}

export async function desvincularGestorOrgaoAdmin(
  orgaoId: string,
  gestorId: string
) {
  const res = await apiFetch(
    `/api/estrutura_organizacional/admin/orgao/${orgaoId}/gestor/${gestorId}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  return res.json();
}

