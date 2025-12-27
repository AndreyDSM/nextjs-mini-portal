import { apiFetch } from "./apiFetch";

/* =========================
   SERVIDORES
========================= */

export async function listServidoresAdmin(params?: {
  page?: number;
  limit?: number;
  nome?: string;
  orgaoId?: string;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.nome) query.append("nome", params.nome);
  if (params?.orgaoId) query.append("orgaoId", params.orgaoId);

  const res = await apiFetch(
    `/api/servidores_remuneracao/admin/servidores?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

export async function createServidorAdmin(data: any) {
  const res = await apiFetch(
    `/api/servidores_remuneracao/admin/servidores`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    }
  );
  return res.json();
}

/* =========================
   VÍNCULOS
========================= */

// src/services/servidoresRemuneracao.ts

export async function listVinculosServidorAdmin(
  servidorId: string,
  page = 1,
  limit = 10
) {
  const query = new URLSearchParams();

  query.append("servidorId", servidorId);
  query.append("page", String(page));
  query.append("limit", String(limit));
  query.append("ativo", "true");

  const res = await apiFetch(
    `/api/servidores_remuneracao/admin/vinculos?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}



export async function criarVinculoAdmin(
  servidorId: string,
  data: {
    cargoId: string;
    orgaoId: string;
    tipoVinculo: string;
    inicio: string;
    cargaHoraria?: number;
  }
) {
  const res = await apiFetch(
    `/api/servidores_remuneracao/admin/servidores/${servidorId}/vinculos`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    }
  );
  return res.json();
}

export async function encerrarVinculoAdmin(
  vinculoId: string,
  fim?: string
) {
  const res = await apiFetch(
    `/api/servidores_remuneracao/admin/vinculos/${vinculoId}/encerrar`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fim }),
      credentials: "include",
    }
  );
  return res.json();
}

/* =========================
   REMUNERAÇÃO
========================= */

/* =========================
   IMPORTAÇÃO CSV
========================= */

export async function importarRemuneracoesCsvAdmin(formData: FormData) {
  const res = await fetch(
    "/api/servidores_remuneracao/admin/remuneracoes/importar-csv",
    {
      method: "POST",
      body: formData,
      credentials: "include",
    }
  );

  if (!res.ok) {
    throw new Error("Erro na importação CSV");
  }

  return res.json();
}


export async function importarRemuneracoesAdmin(data: {
  ano: number;
  mes: number;
  registros: {
    vinculoId: string;
    itens: {
      tipo: "VENCIMENTO" | "DESCONTO" | "GRATIFICACAO";
      nome: string;
      valor: number;
    }[];
  }[];
}) {
  const res = await apiFetch(
    `/api/servidores_remuneracao/admin/remuneracoes/importar`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    }
  );

  return res.json();
}


export async function listarRemuneracoesAdmin(params?: {
  page?: number;
  limit?: number;
  servidorId?: string;
  mes?: number;
  ano?: number;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("pagina", String(params.page));
  if (params?.limit) query.append("limite", String(params.limit));
  if (params?.servidorId) query.append("servidorId", params.servidorId);
  if (params?.mes) query.append("mes", String(params.mes));
  if (params?.ano) query.append("ano", String(params.ano));

  const res = await apiFetch(
    `/api/servidores_remuneracao/admin/remuneracoes?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

export async function criarRemuneracaoAdmin(data: any) {
  const res = await apiFetch(
    `/api/servidores_remuneracao/admin/remuneracoes`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    }
  );
  return res.json();
}
