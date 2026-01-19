export type CategoriaDTO = {
    id: string;
    nome: string;
    descricao?: string;
    ativo: boolean;
  };
  
  export type ItemDTO = {
    estoqueMinimo: number;
    id: string;
    nome: string;
    codigo: string;
    unidadeMedida: string;
    categoria: CategoriaDTO;
  };
  
  export type LocalDTO = {
    id: string;
    nome: string;
  };
  
  export type EstoqueDTO = {
    id: string;
    quantidade: number;
    item: ItemDTO;
    local: LocalDTO;
  };
  
  export type MovimentoDTO = {
    id: string;
    tipo: "ENTRADA" | "SAIDA";
    quantidade: number;
    dataMovimento: string;
    item: ItemDTO;
    local: LocalDTO;
  };
  
  export type RequisicaoDTO = {
    orgao: any;
    id: string;
    status: string;
    criadoEm: string;
    itens: any[];
  };
  