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


// FASES
/**
 * Lista fases do processo
 */
export async function listFasesProcessoAdmin(processoId: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/fases`,
    { credentials: "include" }
  );

  return res.json();
}

/**
 * Abre nova fase
 */
export async function abrirFaseAdmin(
  processoId: string,
  tipo: string
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/fases`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tipo }),
    }
  );

  return res.json();
}

/**
 * Reabre fase encerrada
 */
export async function reabrirFaseAdmin(
  processoId: string,
  tipo: string
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/fases/${tipo}/reabrir`,
    {
      method: "PATCH",
      credentials: "include",
    }
  );

  return res.json();
}



/**
 * LISTAR LOTES DO PROCESSO
 */
export async function listLotesAdmin(processoId: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/lotes`,
    { credentials: "include" }
  );

  return res.json();
}

/**
 * CRIAR LOTE
 */
export async function createLoteAdmin(
  processoId: string,
  data: { numero: number; descricao: string }
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/lotes`,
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
 * EXCLUIR LOTE
 */
export async function deleteLoteAdmin(
  processoId: string,
  loteId: string
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/lotes/${loteId}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  return res.json();
}



/**
 * LISTAR ITENS
 */
export async function listItensAdmin(processoId: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/itens`,
    { credentials: "include" }
  );

  return res.json();
}

/**
 * CRIAR ITEM (com ou sem lote)
 */
export async function createItemAdmin(
  processoId: string,
  data: {
    descricao: string;
    quantidade: number;
    unidade: string;
    valorEstimado: number;
    loteId?: string | null;
  }
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/itens`,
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
 * ATUALIZAR ITEM
 */
export async function updateItemAdmin(
  processoId: string,
  itemId: string,
  data: any
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/itens/${itemId}`,
    {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );

  return res.json();
}

/**
 * EXCLUIR ITEM
 */
export async function deleteItemAdmin(
  processoId: string,
  itemId: string
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/itens/${itemId}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  return res.json();
}

// 📄 LISTAR DOCUMENTOS
export async function listDocumentosAdmin(processoId: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/documentos`,
    { credentials: "include" }
  );
  return res.json();
}

// 📎 CRIAR DOCUMENTO (UPLOAD)
export async function createDocumentoAdmin(
  processoId: string,
  data: FormData
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/documentos`,
    {
      method: "POST",
      body: data,
      credentials: "include",
    }
  );

  return res.json();
}

// 🗑️ EXCLUIR DOCUMENTO
export async function deleteDocumentoAdmin(
  processoId: string,
  documentoId: string
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/processos/${processoId}/documentos/${documentoId}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  return res.json();
}


export async function listParticipantesAdmin(processoId: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/participantes?processoId=${processoId}`,
    { credentials: "include" }
  );

  return res.json();
}



export async function createParticipanteAdmin(
  processoId: string,
  data: {
    razaoSocial: string;
    documento: string;
    email?: string | null;
    telefone?: string | null;
  }
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/participantes`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        processoId,
        ...data,
      }),
    }
  );

  return res.json();
}



export async function habilitarParticipanteAdmin(
  processoId: string,
  participanteId: string,
  habilitado: boolean
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/participantes/${participanteId}/habilitar`,
    {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ habilitado }),
    }
  );
  return res.json();
}

export async function inabilitarParticipanteAdmin(
  id: string,
  motivo: string
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/participantes/${id}/inabilitar`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ motivo }),
      credentials: "include",
    }
  );
  return res.json();
}



//Propostas
// LISTAR
export async function listPropostasAdmin(params: {
  processoId: string;
  page?: number;
  limit?: number;
}) {
  const query = new URLSearchParams();

  query.append("processoId", params.processoId);

  if (params.page) query.append("page", String(params.page));
  if (params.limit) query.append("limit", String(params.limit));

  const res = await apiFetch(
    `/api/licitacoes/admin/propostas?${query.toString()}`,
    { credentials: "include" }
  );

  return res.json();
}

// CRIAR (ITEM OU LOTE)
export type CreatePropostaPayload =
  | {
      participanteId: string;
      itemId: string;
      valor: number;
    }
  | {
      participanteId: string;
      loteId: string;
      valor: number;
    };

export async function createPropostaAdmin(
  processoId: string,
  data: CreatePropostaPayload
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/propostas`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        processoId,
        ...data,
      }),
    }
  );

  return res.json();
}


// 🏆 PROPOSTA VENCEDORA
export async function marcarPropostaVencedoraAdmin(
  propostaId: string
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/propostas/${propostaId}/vencedora`,
    {
      method: "PATCH",
      credentials: "include",
    }
  );

  return res.json();
}



// LISTAR CONTRATOS DO PROCESSO
export async function listContratosAdmin(processoId: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/contratos?processoId=${processoId}`,
    { credentials: "include" }
  );
  return res.json();
}

// DETALHAR CONTRATO
export async function getContratoAdmin(id: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/contratos/${id}`,
    { credentials: "include" }
  );
  return res.json();
}

// CRIAR CONTRATO
export async function createContratoAdmin(data: {
  processoId: string;
  fornecedorId?: string;
  fornecedorNome: string;
  fornecedorDocumento: string;
  numeroContrato: string;
  valor: number;
  dataAssinatura: string;
  inicioVigencia: string;
  fimVigencia?: string;
}) {
  const res = await apiFetch(
    `/api/licitacoes/admin/contratos`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );
  return res.json();
}

// INATIVAR CONTRATO
export async function inativarContratoAdmin(id: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/contratos/${id}/status`,
    {
      method: "PATCH",
      credentials: "include",
    }
  );
  return res.json();
}


export async function getPropostaVencedoraAdmin(processoId: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/propostas/vencedora?processoId=${processoId}`,
    { credentials: "include" }
  );

  return res.json();
}


// 🔹 LISTAR ADITIVOS
export async function listAditivosContratoAdmin(contratoId: string) {
  const res = await apiFetch(
    `/api/licitacoes/admin/contratos/${contratoId}/aditivos`,
    { credentials: "include" }
  );
  return res.json();
}

// 🔹 CRIAR ADITIVO
export async function createAditivoContratoAdmin(
  contratoId: string,
  data: {
    tipo: string;
    valorAjuste?: number;
    novaDataFim?: string;
  }
) {
  const res = await apiFetch(
    `/api/licitacoes/admin/contratos/${contratoId}/aditivos`,
    {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }
  );
  return res.json();
}
