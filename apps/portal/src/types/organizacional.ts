
import type { OrganizacionalTipo } from "@brportais/prisma";

export interface OrgaoForm {
  nome: string;
  sigla?: string;
  tipo?: OrganizacionalTipo;
  descricao?: string;

  enderecos: {
    cep?: string;
    logradouro?: string;
    numero?: string;
    complemento?: string;
    bairro?: string;
    cidade?: string;
    estado?: string;
  }[];

  telefones: {
    telefone: string;
    tipo?: string;
  }[];
}

export interface OrgaoDTO extends OrgaoForm {
  id: string;
}

export interface GestorForm {
  id?: string;
  nome: string;
  cargo: string;
  email?: string;
  telefone?: string;
  fotoUrl?: string;
  inicioGestao?: string;
  fimGestao?: string;
}

export interface GestorFormState extends GestorForm {
  fotoFile: File | null;
}

