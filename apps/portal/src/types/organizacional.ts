import type { OrganizacionalTipo } from "@brportais/prisma";

/* =====================================================
   ÓRGÃOS
===================================================== */

export interface OrgaoEnderecoForm {
  cep?: string;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
}

export interface OrgaoTelefoneForm {
  telefone: string;
  tipo?: string;
}

export interface OrgaoForm {
  nome: string;
  sigla?: string;
  tipo?: OrganizacionalTipo;
  descricao?: string;

  enderecos: OrgaoEnderecoForm[];
  telefones: OrgaoTelefoneForm[];
}

export interface OrgaoDTO extends OrgaoForm {
  id: string;
}

/* =====================================================
   GESTORES (LEITURA / DTO)
   → usado para listagens, exibição, vínculos
===================================================== */

export interface GestorForm {
  id?: string;
  nome: string;
  cargo: string; // nome do cargo (exibição)
  email?: string;
  telefone?: string;
  fotoUrl?: string;
  inicioGestao?: string;
  fimGestao?: string;
}

/* =====================================================
   GESTORES (FORMULÁRIO / ENVIO)
   → usado apenas em criação/edição
===================================================== */

export interface GestorFormState {
  id?: string;
  nome: string;
  cargoId: string; // relacionamento com tabela cargos
  email?: string;
  telefone?: string;
  inicioGestao?: string;
  fimGestao?: string;
  fotoFile: File | null;
}
