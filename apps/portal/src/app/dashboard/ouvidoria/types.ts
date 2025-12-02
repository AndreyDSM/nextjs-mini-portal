import { ReactNode } from "react";

export type ManifestacaoStatus =
  | "ABERTA"
  | "EM_ANALISE"
  | "RESPONDIDA"
  | "ARQUIVADA";

export interface Manifestacao {
  prazoResposta: string | number | Date;
  tipo: ReactNode;
  id: string;
  protocolo: string;
  titulo: string;
  descricao: string;
  dataCriacao: string;
  dataLimite: string;
  status: ManifestacaoStatus;
  respostas?: any[];
}

export type TipoModal =
  | "detalhes"
  | "responder"
  | "prorrogar"
  | "respostas";
