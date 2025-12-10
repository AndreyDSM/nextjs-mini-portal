export interface EsicPedido {
    id: string;
    protocolo: string;
    assunto: string;
    descricao: string;
    nome?: string | null;
    email?: string | null;
    telefone?: string | null;
    anonimo: boolean;
    dataCriacao: string;
    status: string;
  }
  