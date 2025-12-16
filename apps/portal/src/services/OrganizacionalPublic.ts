/* ========================== */
/*    ORGANIZACIONAL PUBLIC   */
/* ========================== */
import { getBaseUrl, safeJson } from "./publicConfigs";

/* ========================== */
/*    ORGANIZACIONAL PUBLIC   */
/* ========================== */
export type GestorPublic = {
  id: string;
  nome: string;
  cargo: string;
  email?: string | null;
  telefone?: string | null;
  inicioGestao?: string | null;
  fimGestao?: string | null;
};

export type OrgaoPublic = {
  id: string;
  nome: string;
  sigla?: string;
  tipo: string;
  descricao?: string;
  gestorAtual?: GestorPublic | null;
};


/* ========================== */
/*         ORGÃOS             */
/* ========================== */

export async function getPublicOrgaosComGestores(
  page = 1,
  limit = 10,
  search = "",
  tipo = ""
) {
  const base = getBaseUrl();
  try {
    const res = await fetch(
      `/api/estrutura_organizacional/public/orgao-com-gestores?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}&tipo=${encodeURIComponent(tipo)}`,
      { cache: "no-store" }
    );
    return (await safeJson(res)) as {
      sucesso: boolean;
      orgaos: OrgaoPublic[];
      pagination?: { page: number; totalPages: number; total: number };
    };
  } catch (err) {
    console.error("Erro ao buscar órgãos com gestores:", err);
    return { sucesso: false, orgaos: [], pagination: { page: 1, totalPages: 1, total: 0 } };
  }
}

export async function getPublicOrgaos(
  page = 1,
  limit = 10,
  search = "",
  tipo = ""
) {
  const base = getBaseUrl();
  try {
    const res = await fetch(
      `/api/estrutura_organizacional/public/orgao?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}&tipo=${encodeURIComponent(tipo)}`,
      { cache: "no-store" }
    );
    return (await safeJson(res)) as {
      sucesso: boolean;
      orgaos: OrgaoPublic[];
      pagination?: { page: number; totalPages: number; total: number };
    };
  } catch (err) {
    console.error("Erro ao buscar orgaos publicos:", err);
    return { sucesso: false, orgaos: [], pagination: { page: 1, totalPages: 1, total: 0 } };
  }
}

/* ========================== */
/*         GESTORES           */
/* ========================== */
export async function getPublicGestores(
  page = 1,
  limit = 10,
  search = ""
) {
  const base = getBaseUrl();
  try {
    const res = await fetch(
      `/api/estrutura_organizacional/public/orgao-com-gestores?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
      { cache: "no-store" }
    );
    return (await safeJson(res)) as {
      sucesso: boolean;
      gestores: GestorPublic[];
      pagination?: { page: number; totalPages: number; total: number };
    };
  } catch (err) {
    console.error("Erro ao buscar gestores publicos:", err);
    return { sucesso: false, gestores: [], pagination: { page: 1, totalPages: 1, total: 0 } };
  }
}

/* ========================== */
/*      DETALHE DE ORGÃO      */
/* ========================== */
export async function getPublicOrgaoDetalhe(id: string) {
  const base = getBaseUrl();
  try {
    const res = await fetch(`/api/estrutura_organizacional/public/orgao/${id}`, { cache: "no-store" });
    return (await safeJson(res)) as {
      sucesso: boolean;
      orgao?: OrgaoPublic & { gestores?: GestorPublic[]; subOrgaos?: OrgaoPublic[] };
    };
  } catch (err) {
    console.error(`Erro ao buscar detalhes do orgao ${id}:`, err);
    return { sucesso: false };
  }
}
