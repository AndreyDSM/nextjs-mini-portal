import { apiFetch } from "./apiFetch";

/**
 * ============================
 * CATEGORIAS
 * ============================
 */

export async function listCategoriasAdmin(params?: {
  page?: number;
  limit?: number;
  search?: string;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.search) query.append("search", params.search);

  const res = await apiFetch(
    `/api/almoxarifado/admin/categorias?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

export async function createCategoriaAdmin(data: {
  nome: string;
  descricao?: string;
}) {
  const res = await apiFetch(`/api/almoxarifado/admin/categorias`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function updateCategoriaAdmin(
  id: string,
  data: {
    nome: string;
    descricao?: string;
  }
) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/categorias/${id}`,
    {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );

  return res.json();
}

export async function deleteCategoriaAdmin(id: string) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/categorias/${id}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  return res.json();
}

/**
 * ============================
 * ITENS
 * ============================
 */


export async function listItensAdmin(params?: {
  page?: number;
  limit?: number;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));

  const res = await apiFetch(
    `/api/almoxarifado/admin/itens?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

export async function createItemAdmin(data: {
  nome: string;
  codigo: string;
  descricao?: string;
  unidadeMedida: string;
  estoqueMinimo: number;
  tipoMaterial: string;
  categoriaId: string;
}) {
  const res = await apiFetch(`/api/almoxarifado/admin/itens`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();

  if (!res.ok || json?.sucesso === false) {
    throw new Error(json?.erro || "ERRO_DESCONHECIDO");
  }

  return json;
}


export async function updateItemAdmin(
  id: string,
  data: {
    nome: string;
    codigo: string;
    unidadeMedida: string;
    tipoMaterial: string;
    categoriaId: string;
  }
) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/itens/${id}`,
    {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );

  return res.json();
}

export async function deleteItemAdmin(id: string) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/itens/${id}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  return res.json();
}


/**
 * ============================
 * ESTOQUE
 * ============================
 */
export async function listEstoqueAdmin(params?: {
  page?: number;
  limit?: number;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));

  const res = await apiFetch(
    `/api/almoxarifado/admin/estoque?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

/**
 * ============================
 * MOVIMENTOS
 * ============================
 */
export async function listMovimentosAdmin(params?: {
  page?: number;
  limit?: number;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));

  const res = await apiFetch(
    `/api/almoxarifado/admin/movimentos?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}


/**
 * ============================
 * 📦 REQUISIÇÕES — ADMIN
 * ============================
 */

/**
 * LISTAR REQUISIÇÕES (ADMIN)
 * - visão geral
 * - paginação
 */
export async function listRequisicoesAdmin(params?: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.status) query.append("status", params.status);

  const res = await apiFetch(
    `/api/almoxarifado/admin/requisicoes?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

/**
 * APROVAR REQUISIÇÃO (ADMIN / GESTOR)
 */
export async function aprovarRequisicao(id: string) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/requisicoes/${id}/aprovar`,
    {
      method: "PUT",
      credentials: "include",
    }
  );

  return res.json();
}

/**
 * CANCELAR REQUISIÇÃO (ADMIN / GESTOR)
 */
export async function cancelarRequisicao(
  id: string,
  motivo?: string
) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/requisicoes/${id}/cancelar`,
    {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ motivo }),
    }
  );

  return res.json();
}

/**
 * ATENDER REQUISIÇÃO (ALMOXARIFE / GESTOR)
 * → gera SAÍDA de estoque
 */
export async function atenderRequisicao(
  id: string,
  payload: {
    itens: {
      itemId: string;
      localId: string;
      quantidade: number;
    }[];
    observacao?: string;
  }
) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/requisicoes/${id}/atender`,
    {
      method: "PUT",
      credentials: "include",
      body: JSON.stringify(payload),
    }
  );

  return res.json();
}


/**
 * ============================
 * 📦 REQUISIÇÕES — OPERACIONAL
 * ============================
 */

/**
 * LISTAR REQUISIÇÕES DO USUÁRIO LOGADO
 */
export async function listRequisicoes(params?: {
  page?: number;
  limit?: number;
  status?: string;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.status) query.append("status", params.status);

  const res = await apiFetch(
    `/api/almoxarifado/requisicoes?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

/**
 * CRIAR REQUISIÇÃO
 */
export type RequisicaoSubmitPayload = {
  solicitanteNome: string;
  observacao?: string;
  itens: {
    itemId: string;
    quantidade: number;
  }[];
};

export async function createRequisicao(
  data: RequisicaoSubmitPayload
) {
  const res = await apiFetch(`/api/almoxarifado/admin/requisicoes`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}


/**
 * DETALHAR REQUISIÇÃO
 */
export async function getRequisicao(id: string) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/requisicoes/${id}`,
    { credentials: "include" }
  );

  return res.json();
}


/**
 * ============================
 * LOCAIS
 * ============================
 */


export async function listLocaisAdmin(params?: {
  page?: number;
  limit?: number;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));

  const res = await apiFetch(
    `/api/almoxarifado/admin/locais?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

export async function getLocalAdmin(id: string) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/locais/${id}`,
    { credentials: "include" }
  );

  return res.json();
}


export async function createLocalAdmin(data: {
  nome: string;
  descricao?: string;
}) {
  const res = await apiFetch(`/api/almoxarifado/admin/locais`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();

  if (!json.sucesso) {
    throw new Error(json.erro || "ERRO_AO_CRIAR_LOCAL");
  }

  return json;
}


export async function updateLocalAdmin(
  id: string,
  data: {
    nome: string;
    descricao?: string;
  }
) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/locais/${id}`,
    {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );

  const json = await res.json();

  if (!json.sucesso) {
    throw new Error(json.erro || "ERRO_AO_ATUALIZAR_LOCAL");
  }

  return json;
}


export async function deleteLocalAdmin(id: string) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/locais/${id}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  return res.json();
}


/**
 * ============================
 * MOVIMENTAÇÕES
 * ============================
 */
export async function listMovimentos(params?: {
  page?: number;
  limit?: number;
  itemId?: string;
  localId?: string;
  tipo?: "ENTRADA" | "SAIDA" | "AJUSTE";
  dataInicio?: string;
  dataFim?: string;
}) {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.itemId) query.append("itemId", params.itemId);
  if (params?.localId) query.append("localId", params.localId);
  if (params?.tipo) query.append("tipo", params.tipo);
  if (params?.dataInicio) query.append("dataInicio", params.dataInicio);
  if (params?.dataFim) query.append("dataFim", params.dataFim);

  const res = await apiFetch(
    `/api/almoxarifado/admin/movimentos?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

/**
 * ENTRADA
 */
export async function movimentoEntrada(data: {
  itemId: string;
  localId: string;
  quantidade: number;
  observacao?: string;
}) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/movimentos/entrada`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );

  return res.json();
}

/**
 * SAÍDA
 */
export async function movimentoSaida(data: {
  itemId: string;
  localId: string;
  quantidade: number;
  observacao?: string;
}) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/movimentos/saida`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );

  return res.json();
}

/**
 * AJUSTE
 */
export async function movimentoAjuste(data: {
  itemId: string;
  localId: string;
  quantidade: number;
  observacao?: string;
}) {
  const res = await apiFetch(
    `/api/almoxarifado/admin/movimentos/ajuste`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );

  return res.json();
}
