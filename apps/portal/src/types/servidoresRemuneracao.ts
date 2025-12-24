export interface ServidorDTO {
    [x: string]: any;
    criadoEm: string | number | Date;
    id: string;
    nome: string;
    matricula: string;
    cpf: string;
    ativo: boolean;
  }

  interface Orgao {
    id: string;
    nome: string;
    sigla: string;
  }
  
  interface Cargo {
    id: string;
    nome: string;
  }
  
  
  export interface VinculoDTO {
    id: string;
    tipoVinculo: string;
    inicio: string;
    fim: string | null;
    ativo: boolean;
  
    orgao: {
      nome: string;
    };
  
    cargo: {
      nome: string;
    };
  }
  
  
  export interface RemuneracaoDTO {
    [x: string]: any;
    id: string;
    mes: number;
    ano: number;
    remuneracaoBruta: number;
    remuneracaoLiquida: number;
    descontos: number;
  }
  