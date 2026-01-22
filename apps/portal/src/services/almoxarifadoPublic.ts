/* ========================== */
/*    ALMOXARIFADO PUBLIC     */
/* ========================== */

import { getBaseUrl, safeJson } from "./publicConfigs";

/* ========================== */
/*           TIPOS            */
/* ========================== */

export type AlmoxarifadoItemPublic = {
  id: string;
  nome: string;
  codigo?: string;
  unidadeMedida: string;
  categoria?: {
    nome: string;
  };
  estoques: {
    quantidade: number;
    local: {
      nome: string;
    };
  }[];
};

export type AlmoxarifadoMovimentacaoPublic = {
  dataMovimento: string;
  tipo: "ENTRADA" | "SAIDA" | "AJUSTE";
  quantidade: number;
  saldoApos: number;
  item: {
    nome: string;
  };
  local: {
    nome: string;
  };
};

export type AlmoxarifadoRequisicaoPublic = {
  id: string;
  status: string;
  observacao?: string | null;
  motivoCancelamento?: string | null;
  criadoEm: string;
  orgao: {
    nome: string;
  };
  itens: {
    quantidadeSolicitada: number;
    quantidadeAtendida: number;
    item: {
      nome: string;
      unidadeMedida: string;
    };
  }[];
};


export type Pagination = {
  pagina: number;
  limite: number;
  total: number;
  totalPaginas: number;
};

/* ========================== */
/*            ITENS           */
/* ========================== */

export async function getPublicAlmoxarifadoItens(params: {
  pagina?: number;
  limite?: number;
  search?: string;
  categoriaId?: string;
  categoriaNome?: string;
  localId?: string;
  comEstoque?: boolean;
  semEstoque?: boolean;
  order?: string;
}) {
  const query = new URLSearchParams({
    pagina: String(params.pagina ?? 1),
    limite: String(params.limite ?? 20),
    search: params.search ?? "",
    categoriaId: params.categoriaId ?? "",
    categoriaNome: params.categoriaNome ?? "",
    localId: params.localId ?? "",
    comEstoque: params.comEstoque ? "true" : "",
    semEstoque: params.semEstoque ? "true" : "",
    order: params.order ?? "nome",
  });

  try {
    const res = await fetch(
      `/api/almoxarifado/public/almoxarifado/itens?${query.toString()}`,
      { cache: "no-store" }
    );

    return await res.json();
  } catch (err) {
    console.error("Erro ao buscar itens públicos:", err);
    return { sucesso: false, itens: [], pagination: { pagina: 1, totalPaginas: 1 } };
  }
}


/* ========================== */
/*       MOVIMENTAÇÕES        */
/* ========================== */

export async function getPublicMovimentacoes(params: {
  pagina?: number;
  limite?: number;
  itemId?: string;
  itemNome?: string;
  localId?: string;
  tipo?: string;
  dataInicio?: string;
  dataFim?: string;
}) {
  const query = new URLSearchParams({
    pagina: String(params.pagina ?? 1),
    limite: String(params.limite ?? 20),
    itemId: params.itemId ?? "",
    itemNome: params.itemNome ?? "",
    localId: params.localId ?? "",
    tipo: params.tipo ?? "",
    dataInicio: params.dataInicio ?? "",
    dataFim: params.dataFim ?? "",
  });

  try {
    const res = await fetch(
      `/api/almoxarifado/public/almoxarifado/movimentacoes?${query.toString()}`,
      { cache: "no-store" }
    );

    return (await res.json()) as {
      sucesso: boolean;
      movimentacoes: AlmoxarifadoMovimentacaoPublic[];
      pagination: Pagination;
    };
  } catch (err) {
    console.error("Erro ao buscar movimentações públicas:", err);
    return {
      sucesso: false,
      movimentacoes: [],
      pagination: { pagina: 1, limite: 20, total: 0, totalPaginas: 1 },
    };
  }
}

/* ========================== */
/*            CSV             */
/* ========================== */

export function downloadPublicMovimentacoesCSV(params: {
  itemId?: string;
  itemNome?: string;
  localId?: string;
  tipo?: string;
  dataInicio?: string;
  dataFim?: string;
}) {
  const query = new URLSearchParams({
    itemId: params.itemId ?? "",
    itemNome: params.itemNome ?? "",
    localId: params.localId ?? "",
    tipo: params.tipo ?? "",
    dataInicio: params.dataInicio ?? "",
    dataFim: params.dataFim ?? "",
  });

  window.open(
    `/api/almoxarifado/public/almoxarifado/movimentacoes/csv?${query.toString()}`,
    "_blank"
  );
}


/* ========================== */
/*        REQUISIÇÕES         */
/* ========================== */

export async function getPublicRequisicoes(params: {
  pagina?: number;
  limite?: number;
  orgaoId?: string;
  status?: string;
  itemNome?: string;
  dataInicio?: string;
  dataFim?: string;
}) {
  const query = new URLSearchParams({
    pagina: String(params.pagina ?? 1),
    limite: String(params.limite ?? 20),
    orgaoId: params.orgaoId ?? "",
    status: params.status ?? "",
    itemNome: params.itemNome ?? "",
    dataInicio: params.dataInicio ?? "",
    dataFim: params.dataFim ?? "",
  });

  try {
    const res = await fetch(
      `/api/almoxarifado/public/requisicoes?${query.toString()}`,
      { cache: "no-store" }
    );

    return (await res.json()) as {
      sucesso: boolean;
      requisicoes: AlmoxarifadoRequisicaoPublic[];
      pagination: {
        pagina: number;
        limite: number;
        total: number;
        totalPaginas: number;
      };
    };
  } catch (err) {
    console.error("Erro ao buscar requisições públicas:", err);
    return {
      sucesso: false,
      requisicoes: [],
      pagination: {
        pagina: 1,
        limite: 20,
        total: 0,
        totalPaginas: 1,
      },
    };
  }
}

