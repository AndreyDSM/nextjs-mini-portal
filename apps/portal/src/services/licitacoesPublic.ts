import { LicitacoesPublicResponse } from "../types/licitacao";
import { safeJson } from "./publicConfigs";

export async function getPublicLicitacao(id: string) {
  const res = await fetch(
    `/api/licitacoes/public/${id}`,
    { cache: "no-store" }
  );

  return safeJson(res);
}


export async function listPublicLicitacoes(params: {
  pagina?: number;
  limite?: number;
  ano?: string;
  modalidade?: string;
  orgao?: string;
  objeto?: string;
  status?: string;
}) {
  const query = new URLSearchParams();

  if (params.pagina) query.append("pagina", String(params.pagina));
  if (params.limite) query.append("limite", String(params.limite));
  if (params.ano) query.append("ano", params.ano);
  if (params.modalidade) query.append("modalidade", params.modalidade);
  if (params.orgao) query.append("orgao", params.orgao);
  if (params.objeto) query.append("objeto", params.objeto);
  if (params.status) query.append("status", params.status);

  const res = await fetch(
    `/api/licitacoes/public?${query.toString()}`,
    { cache: "no-store" }
  );

  return (await safeJson(res)) as LicitacoesPublicResponse;
}

export async function getPublicLicitacaoDocumentos(id: string) {
  const res = await fetch(
    `/api/licitacoes/public/${id}/documentos`,
    { cache: "no-store" }
  );

  return safeJson(res);
}
