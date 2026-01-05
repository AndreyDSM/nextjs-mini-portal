// ==========================
// LISTAGEM PÚBLICA
// ==========================
export type LicitacaoPublic = {
  id: string;
  numeroProcesso: string;
  ano: number;
  objeto: string;
  modalidade: string;
  criterioJulgamento: string;
  valorEstimado: number | string;
  status: string;
  dataAbertura: string;
  orgaoNome: string;
};

// ==========================
// DETALHE PÚBLICO
// ==========================
export type LicitacaoPublicDetalhe = LicitacaoPublic & {
  fases?: {
    id: string;
    tipo: string;
    abertaEm?: string | null;
  }[];

  lotes?: {
    id: string;
    numero: number;
    descricao: string;
    itens?: {
      id: string;
      descricao: string;
      quantidade?: number | null;
      unidade?: string | null;
    }[];
  }[];

  participantes?: {
    razaoSocial: string;
    documento: string;
    habilitado: boolean;
  }[];
};

// ==========================
// RESPONSE
// ==========================
export type LicitacoesPublicResponse = {
  sucesso: boolean;
  pagina: number;
  limite: number;
  total: number;
  totalPages: number;
  data: LicitacaoPublic[];
};
