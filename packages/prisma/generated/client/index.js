
Object.defineProperty(exports, "__esModule", { value: true });

const {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  NotFoundError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime
} = require('./runtime/library.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = PrismaClientKnownRequestError;
Prisma.PrismaClientUnknownRequestError = PrismaClientUnknownRequestError
Prisma.PrismaClientRustPanicError = PrismaClientRustPanicError
Prisma.PrismaClientInitializationError = PrismaClientInitializationError
Prisma.PrismaClientValidationError = PrismaClientValidationError
Prisma.NotFoundError = NotFoundError
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = sqltag
Prisma.empty = empty
Prisma.join = join
Prisma.raw = raw
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = Extensions.getExtensionContext
Prisma.defineExtension = Extensions.defineExtension

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}




  const path = require('path')

/**
 * Enums
 */
exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.UsuarioScalarFieldEnum = {
  id: 'id',
  nome: 'nome',
  email: 'email',
  cpf: 'cpf',
  telefone: 'telefone',
  senhaHash: 'senhaHash',
  perfil: 'perfil',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm',
  clienteId: 'clienteId'
};

exports.Prisma.ClienteScalarFieldEnum = {
  id: 'id',
  nome: 'nome',
  cnpj: 'cnpj',
  dominio: 'dominio',
  dominioDev: 'dominioDev',
  logoUrl: 'logoUrl',
  ativo: 'ativo',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm'
};

exports.Prisma.ModuloScalarFieldEnum = {
  id: 'id',
  nome: 'nome'
};

exports.Prisma.ClienteModuloScalarFieldEnum = {
  id: 'id',
  clienteId: 'clienteId',
  moduloId: 'moduloId',
  ativo: 'ativo'
};

exports.Prisma.OrgaoScalarFieldEnum = {
  id: 'id',
  codigo: 'codigo',
  nome: 'nome',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm'
};

exports.Prisma.UnidadeOrcamentariaScalarFieldEnum = {
  id: 'id',
  codigo: 'codigo',
  nome: 'nome',
  orgaoId: 'orgaoId',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm'
};

exports.Prisma.CredorScalarFieldEnum = {
  id: 'id',
  nome: 'nome',
  cpfCnpj: 'cpfCnpj',
  tipoPessoa: 'tipoPessoa',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm'
};

exports.Prisma.DespesaScalarFieldEnum = {
  id: 'id',
  exercicio: 'exercicio',
  dataRegistro: 'dataRegistro',
  dataEmpenho: 'dataEmpenho',
  dataLiquidacao: 'dataLiquidacao',
  dataPagamento: 'dataPagamento',
  numeroEmpenho: 'numeroEmpenho',
  numeroLiquidacao: 'numeroLiquidacao',
  numeroPagamento: 'numeroPagamento',
  fase: 'fase',
  valorEmpenhado: 'valorEmpenhado',
  valorLiquidado: 'valorLiquidado',
  valorPago: 'valorPago',
  descricao: 'descricao',
  orgaoSuperiorId: 'orgaoSuperiorId',
  unidadeOrcId: 'unidadeOrcId',
  funcao: 'funcao',
  subfuncao: 'subfuncao',
  programa: 'programa',
  acao: 'acao',
  categoriaEconomica: 'categoriaEconomica',
  grupoDespesa: 'grupoDespesa',
  modalidadeAplicacao: 'modalidadeAplicacao',
  elementoDespesa: 'elementoDespesa',
  subelemento: 'subelemento',
  fonteRecurso: 'fonteRecurso',
  credorId: 'credorId',
  cpfCnpjFavorecido: 'cpfCnpjFavorecido',
  nomeFavorecido: 'nomeFavorecido',
  modalidadeLicitacao: 'modalidadeLicitacao',
  numeroLicitacao: 'numeroLicitacao',
  anoLicitacao: 'anoLicitacao',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm'
};

exports.Prisma.AtualizacaoDespesasScalarFieldEnum = {
  id: 'id',
  dataUltimaCarga: 'dataUltimaCarga',
  origemSistema: 'origemSistema',
  criadoEm: 'criadoEm'
};

exports.Prisma.PedidoScalarFieldEnum = {
  id: 'id',
  clienteId: 'clienteId',
  descricao: 'descricao',
  formaResposta: 'formaResposta',
  status: 'status',
  protocolo: 'protocolo',
  prazoFinal: 'prazoFinal',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm',
  usuarioId: 'usuarioId'
};

exports.Prisma.RespostaEsicScalarFieldEnum = {
  id: 'id',
  pedidoId: 'pedidoId',
  texto: 'texto',
  anexoUrl: 'anexoUrl',
  enviadoEm: 'enviadoEm',
  autorId: 'autorId',
  autorPerfil: 'autorPerfil',
  autorNome: 'autorNome'
};

exports.Prisma.RecursoScalarFieldEnum = {
  id: 'id',
  pedidoId: 'pedidoId',
  descricao: 'descricao',
  instancia: 'instancia',
  status: 'status',
  criadoEm: 'criadoEm'
};

exports.Prisma.ManifestacaoScalarFieldEnum = {
  id: 'id',
  clienteId: 'clienteId',
  tipo: 'tipo',
  descricao: 'descricao',
  status: 'status',
  protocolo: 'protocolo',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm',
  prazoResposta: 'prazoResposta',
  prorrogado: 'prorrogado',
  justificativaProrrogacao: 'justificativaProrrogacao',
  usuarioId: 'usuarioId'
};

exports.Prisma.RespostaOuvidoriaScalarFieldEnum = {
  id: 'id',
  manifestacaoId: 'manifestacaoId',
  texto: 'texto',
  anexoUrl: 'anexoUrl',
  enviadoEm: 'enviadoEm',
  autorId: 'autorId',
  autorPerfil: 'autorPerfil',
  autorNome: 'autorNome'
};

exports.Prisma.ProcessoScalarFieldEnum = {
  id: 'id',
  clienteId: 'clienteId',
  numeroProcesso: 'numeroProcesso',
  objeto: 'objeto',
  modalidade: 'modalidade',
  criterio: 'criterio',
  dataAbertura: 'dataAbertura',
  situacao: 'situacao',
  unidadeGestora: 'unidadeGestora',
  isSRP: 'isSRP',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm'
};

exports.Prisma.FaseProcessoScalarFieldEnum = {
  id: 'id',
  processoId: 'processoId',
  tipo: 'tipo',
  status: 'status',
  inicio: 'inicio',
  fim: 'fim',
  resumo: 'resumo'
};

exports.Prisma.LoteScalarFieldEnum = {
  id: 'id',
  processoId: 'processoId',
  numero: 'numero',
  descricao: 'descricao'
};

exports.Prisma.ItemScalarFieldEnum = {
  id: 'id',
  processoId: 'processoId',
  loteId: 'loteId',
  codigo: 'codigo',
  descricao: 'descricao',
  unidade: 'unidade',
  quantidade: 'quantidade',
  valorEstimado: 'valorEstimado',
  valorHomologado: 'valorHomologado'
};

exports.Prisma.ParticipanteScalarFieldEnum = {
  id: 'id',
  processoId: 'processoId',
  cnpjCpf: 'cnpjCpf',
  razaoNome: 'razaoNome',
  habilitado: 'habilitado'
};

exports.Prisma.PropostaScalarFieldEnum = {
  id: 'id',
  processoId: 'processoId',
  participanteId: 'participanteId',
  itemId: 'itemId',
  loteId: 'loteId',
  valor: 'valor',
  vencedora: 'vencedora'
};

exports.Prisma.DocumentoScalarFieldEnum = {
  id: 'id',
  processoId: 'processoId',
  contratoId: 'contratoId',
  aditivoId: 'aditivoId',
  titulo: 'titulo',
  tipo: 'tipo',
  url: 'url'
};

exports.Prisma.AtaRegistroPrecoScalarFieldEnum = {
  id: 'id',
  processoId: 'processoId',
  numero: 'numero',
  vigenciaInicio: 'vigenciaInicio',
  vigenciaFim: 'vigenciaFim'
};

exports.Prisma.ARPItemScalarFieldEnum = {
  id: 'id',
  ataId: 'ataId',
  itemId: 'itemId',
  fornecedor: 'fornecedor',
  cnpjCpf: 'cnpjCpf',
  valor: 'valor',
  saldo: 'saldo'
};

exports.Prisma.ContratoScalarFieldEnum = {
  id: 'id',
  clienteId: 'clienteId',
  processoId: 'processoId',
  numero: 'numero',
  fornecedor: 'fornecedor',
  cnpjCpf: 'cnpjCpf',
  objeto: 'objeto',
  valorInicial: 'valorInicial',
  vigenciaInicio: 'vigenciaInicio',
  vigenciaFim: 'vigenciaFim',
  status: 'status',
  publicadoEm: 'publicadoEm'
};

exports.Prisma.AditivoScalarFieldEnum = {
  id: 'id',
  contratoId: 'contratoId',
  tipo: 'tipo',
  valor: 'valor',
  percentual: 'percentual',
  dataAssinatura: 'dataAssinatura',
  novaVigenciaFim: 'novaVigenciaFim',
  justificativa: 'justificativa'
};

exports.Prisma.FaqScalarFieldEnum = {
  id: 'id',
  pergunta: 'pergunta',
  resposta: 'resposta',
  ativa: 'ativa',
  criadoPor: 'criadoPor',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm',
  excluidoEm: 'excluidoEm'
};

exports.Prisma.FaleConoscoConfigScalarFieldEnum = {
  id: 'id',
  emailDestino: 'emailDestino',
  endereco: 'endereco',
  mensagemAutomatica: 'mensagemAutomatica',
  horarioAtendimento: 'horarioAtendimento',
  excluidoEm: 'excluidoEm',
  ativo: 'ativo',
  criadoEm: 'criadoEm',
  atualizadoEm: 'atualizadoEm'
};

exports.Prisma.TelefoneScalarFieldEnum = {
  id: 'id',
  numero: 'numero',
  tipo: 'tipo',
  ativo: 'ativo',
  excluidoEm: 'excluidoEm',
  faleConoscoConfigId: 'faleConoscoConfigId'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};
exports.PerfilUsuario = exports.$Enums.PerfilUsuario = {
  SUPERADMIN: 'SUPERADMIN',
  ADMIN: 'ADMIN',
  USUARIO: 'USUARIO'
};

exports.FaseDespesa = exports.$Enums.FaseDespesa = {
  EMPENHO: 'EMPENHO',
  LIQUIDACAO: 'LIQUIDACAO',
  PAGAMENTO: 'PAGAMENTO'
};

exports.FormaResposta = exports.$Enums.FormaResposta = {
  EMAIL: 'EMAIL',
  PORTAL: 'PORTAL',
  CORREIO: 'CORREIO',
  PRESENCIAL: 'PRESENCIAL'
};

exports.StatusPedido = exports.$Enums.StatusPedido = {
  ABERTO: 'ABERTO',
  EM_ANALISE: 'EM_ANALISE',
  RESPONDIDO: 'RESPONDIDO',
  DEFERIDO: 'DEFERIDO',
  INDEFERIDO: 'INDEFERIDO',
  ARQUIVADO: 'ARQUIVADO'
};

exports.PerfilSnapshot = exports.$Enums.PerfilSnapshot = {
  SUPERADMIN: 'SUPERADMIN',
  ADMIN: 'ADMIN',
  USUARIO: 'USUARIO'
};

exports.TipoManifestacao = exports.$Enums.TipoManifestacao = {
  DENUNCIA: 'DENUNCIA',
  RECLAMACAO: 'RECLAMACAO',
  ELOGIO: 'ELOGIO',
  SUGESTAO: 'SUGESTAO',
  OUTRO: 'OUTRO'
};

exports.StatusManifestacao = exports.$Enums.StatusManifestacao = {
  ABERTO: 'ABERTO',
  EM_ANALISE: 'EM_ANALISE',
  RESPONDIDO: 'RESPONDIDO',
  ARQUIVADO: 'ARQUIVADO'
};

exports.Modalidade = exports.$Enums.Modalidade = {
  CONCORRENCIA: 'CONCORRENCIA',
  PREGAO: 'PREGAO',
  LEILAO: 'LEILAO',
  CONCURSO: 'CONCURSO',
  DIALOGO_COMPETITIVO: 'DIALOGO_COMPETITIVO'
};

exports.CriterioJulgamento = exports.$Enums.CriterioJulgamento = {
  MENOR_PRECO: 'MENOR_PRECO',
  MAIOR_DESCONTO: 'MAIOR_DESCONTO',
  TECNICA_E_PRECO: 'TECNICA_E_PRECO',
  MAIOR_LANCE_OFERTA: 'MAIOR_LANCE_OFERTA'
};

exports.SituacaoProcesso = exports.$Enums.SituacaoProcesso = {
  RASCUNHO: 'RASCUNHO',
  EDITAL: 'EDITAL',
  PUBLICADO: 'PUBLICADO',
  JULGAMENTO: 'JULGAMENTO',
  HABILITACAO: 'HABILITACAO',
  HOMOLOGADO: 'HOMOLOGADO',
  FRACASSADO: 'FRACASSADO',
  REVOGADO: 'REVOGADO',
  ANULADO: 'ANULADO'
};

exports.FaseTipo = exports.$Enums.FaseTipo = {
  EDITAL: 'EDITAL',
  JULGAMENTO: 'JULGAMENTO',
  HABILITACAO: 'HABILITACAO',
  HOMOLOGACAO: 'HOMOLOGACAO'
};

exports.StatusFase = exports.$Enums.StatusFase = {
  ABERTA: 'ABERTA',
  ENCERRADA: 'ENCERRADA'
};

exports.StatusContrato = exports.$Enums.StatusContrato = {
  VIGENTE: 'VIGENTE',
  ENCERRADO: 'ENCERRADO',
  RESCINDIDO: 'RESCINDIDO',
  SUSPENSO: 'SUSPENSO'
};

exports.TipoAditivo = exports.$Enums.TipoAditivo = {
  REAJUSTE: 'REAJUSTE',
  ACRESCIMO: 'ACRESCIMO',
  SUPRESSAO: 'SUPRESSAO',
  PRORROGACAO: 'PRORROGACAO',
  OUTROS: 'OUTROS'
};

exports.TipoTelefone = exports.$Enums.TipoTelefone = {
  CELULAR: 'CELULAR',
  FIXO: 'FIXO'
};

exports.Prisma.ModelName = {
  Usuario: 'Usuario',
  Cliente: 'Cliente',
  Modulo: 'Modulo',
  ClienteModulo: 'ClienteModulo',
  Orgao: 'Orgao',
  UnidadeOrcamentaria: 'UnidadeOrcamentaria',
  Credor: 'Credor',
  Despesa: 'Despesa',
  AtualizacaoDespesas: 'AtualizacaoDespesas',
  Pedido: 'Pedido',
  RespostaEsic: 'RespostaEsic',
  Recurso: 'Recurso',
  Manifestacao: 'Manifestacao',
  RespostaOuvidoria: 'RespostaOuvidoria',
  Processo: 'Processo',
  FaseProcesso: 'FaseProcesso',
  Lote: 'Lote',
  Item: 'Item',
  Participante: 'Participante',
  Proposta: 'Proposta',
  Documento: 'Documento',
  AtaRegistroPreco: 'AtaRegistroPreco',
  ARPItem: 'ARPItem',
  Contrato: 'Contrato',
  Aditivo: 'Aditivo',
  Faq: 'Faq',
  FaleConoscoConfig: 'FaleConoscoConfig',
  Telefone: 'Telefone'
};
/**
 * Create the Client
 */
const config = {
  "generator": {
    "name": "client",
    "provider": {
      "fromEnvVar": null,
      "value": "prisma-client-js"
    },
    "output": {
      "value": "/Users/edrianbiagi/Documents/projects/brportais/packages/prisma/generated/client",
      "fromEnvVar": null
    },
    "config": {
      "engineType": "library"
    },
    "binaryTargets": [
      {
        "fromEnvVar": null,
        "value": "darwin-arm64",
        "native": true
      },
      {
        "fromEnvVar": null,
        "value": "darwin-arm64"
      },
      {
        "fromEnvVar": null,
        "value": "windows"
      },
      {
        "fromEnvVar": null,
        "value": "rhel-openssl-1.0.x"
      }
    ],
    "previewFeatures": [],
    "sourceFilePath": "/Users/edrianbiagi/Documents/projects/brportais/packages/prisma/schema.prisma",
    "isCustomOutput": true
  },
  "relativeEnvPaths": {
    "rootEnvPath": null,
    "schemaEnvPath": "../../../../.env"
  },
  "relativePath": "../..",
  "clientVersion": "5.22.0",
  "engineVersion": "605197351a3c8bdd595af2d2a9bc3025bca48ea2",
  "datasourceNames": [
    "db"
  ],
  "activeProvider": "mysql",
  "postinstall": false,
  "inlineDatasources": {
    "db": {
      "url": {
        "fromEnvVar": "DATABASE_URL",
        "value": null
      }
    }
  },
  "inlineSchema": "generator client {\n  provider      = \"prisma-client-js\"\n  output        = \"./generated/client\"\n  binaryTargets = [\"native\", \"darwin-arm64\", \"windows\", \"rhel-openssl-1.0.x\"]\n}\n\ndatasource db {\n  provider = \"mysql\"\n  url      = env(\"DATABASE_URL\")\n}\n\n//\n// ===========================================================\n// ENUMS COMPARTILHADOS\n// ===========================================================\n//\n\nenum PerfilUsuario {\n  SUPERADMIN\n  ADMIN\n  USUARIO\n}\n\nenum PerfilSnapshot {\n  SUPERADMIN\n  ADMIN\n  USUARIO\n}\n\nenum TipoTelefone {\n  CELULAR\n  FIXO\n}\n\n//\n// ===========================================================\n// AUTH\n// ===========================================================\n//\n\nmodel Usuario {\n  id           String        @id @default(uuid())\n  nome         String?\n  email        String?\n  cpf          String?\n  telefone     String?\n  senhaHash    String\n  perfil       PerfilUsuario @default(USUARIO)\n  faq          Faq[]\n  criadoEm     DateTime      @default(now())\n  atualizadoEm DateTime      @updatedAt\n\n  clienteId String\n  cliente   Cliente @relation(fields: [clienteId], references: [id])\n\n  @@unique([clienteId, email])\n  @@unique([clienteId, cpf])\n  @@index([clienteId])\n  @@map(\"usuarios\")\n}\n\nmodel Cliente {\n  id           String   @id @default(uuid())\n  nome         String\n  cnpj         String?  @unique\n  dominio      String?  @unique\n  dominioDev   String?\n  logoUrl      String?\n  ativo        Boolean  @default(true)\n  criadoEm     DateTime @default(now())\n  atualizadoEm DateTime @updatedAt\n\n  usuarios Usuario[]\n  modulos  ClienteModulo[]\n\n  @@map(\"clientes\")\n}\n\nmodel Modulo {\n  id       String          @id @default(uuid())\n  nome     String          @unique\n  clientes ClienteModulo[]\n\n  @@map(\"modulos\")\n}\n\nmodel ClienteModulo {\n  id        String  @id @default(uuid())\n  clienteId String\n  moduloId  String\n  ativo     Boolean @default(true)\n\n  cliente Cliente @relation(fields: [clienteId], references: [id])\n  modulo  Modulo  @relation(fields: [moduloId], references: [id])\n\n  @@unique([clienteId, moduloId])\n  @@index([clienteId])\n  @@index([moduloId])\n  @@map(\"cliente_modulos\")\n}\n\n//\n// ===========================================================\n// DESPESAS\n// ===========================================================\n//\n\nenum FaseDespesa {\n  EMPENHO\n  LIQUIDACAO\n  PAGAMENTO\n}\n\nmodel Orgao {\n  id     String @id @default(uuid())\n  codigo String @unique\n  nome   String\n\n  despesas              Despesa[]\n  unidadesOrcamentarias UnidadeOrcamentaria[]\n\n  criadoEm     DateTime @default(now()) @map(\"criado_em\")\n  atualizadoEm DateTime @updatedAt @map(\"atualizado_em\")\n\n  @@map(\"orgao\")\n}\n\nmodel UnidadeOrcamentaria {\n  id     String @id @default(uuid())\n  codigo String @unique\n  nome   String\n\n  orgaoId String? @map(\"orgao_id\")\n  orgao   Orgao?  @relation(fields: [orgaoId], references: [id])\n\n  despesas Despesa[]\n\n  criadoEm     DateTime @default(now()) @map(\"criado_em\")\n  atualizadoEm DateTime @updatedAt @map(\"atualizado_em\")\n\n  @@map(\"unidade_orcamentaria\")\n}\n\nmodel Credor {\n  id         String @id @default(uuid())\n  nome       String\n  cpfCnpj    String @unique @map(\"cpf_cnpj\")\n  tipoPessoa String @map(\"tipo_pessoa\")\n\n  despesas Despesa[]\n\n  criadoEm     DateTime @default(now()) @map(\"criado_em\")\n  atualizadoEm DateTime @updatedAt @map(\"atualizado_em\")\n\n  @@map(\"credor\")\n}\n\nmodel Despesa {\n  id             String    @id @default(uuid())\n  exercicio      Int\n  dataRegistro   DateTime  @map(\"data_registro\")\n  dataEmpenho    DateTime? @map(\"data_empenho\")\n  dataLiquidacao DateTime? @map(\"data_liquidacao\")\n  dataPagamento  DateTime? @map(\"data_pagamento\")\n\n  numeroEmpenho    String? @map(\"numero_empenho\")\n  numeroLiquidacao String? @map(\"numero_liquidacao\")\n  numeroPagamento  String? @map(\"numero_pagamento\")\n\n  fase FaseDespesa\n\n  valorEmpenhado Decimal @default(0) @map(\"valor_empenhado\")\n  valorLiquidado Decimal @default(0) @map(\"valor_liquidado\")\n  valorPago      Decimal @default(0) @map(\"valor_pago\")\n\n  descricao String\n\n  orgaoSuperiorId String? @map(\"orgao_superior_id\")\n  orgaoSuperior   Orgao?  @relation(fields: [orgaoSuperiorId], references: [id])\n\n  unidadeOrcId String?              @map(\"unidade_orc_id\")\n  unidadeOrc   UnidadeOrcamentaria? @relation(fields: [unidadeOrcId], references: [id])\n\n  funcao    String?\n  subfuncao String?\n  programa  String?\n  acao      String?\n\n  categoriaEconomica  String? @map(\"categoria_economica\")\n  grupoDespesa        String? @map(\"grupo_despesa\")\n  modalidadeAplicacao String? @map(\"modalidade_aplicacao\")\n  elementoDespesa     String? @map(\"elemento_despesa\")\n  subelemento         String?\n  fonteRecurso        String? @map(\"fonte_recurso\")\n\n  credorId String? @map(\"credor_id\")\n  credor   Credor? @relation(fields: [credorId], references: [id])\n\n  cpfCnpjFavorecido String? @map(\"cpf_cnpj_favorecido\")\n  nomeFavorecido    String? @map(\"nome_favorecido\")\n\n  modalidadeLicitacao String? @map(\"modalidade_licitacao\")\n  numeroLicitacao     String? @map(\"numero_licitacao\")\n  anoLicitacao        Int?    @map(\"ano_licitacao\")\n\n  criadoEm     DateTime @default(now()) @map(\"criado_em\")\n  atualizadoEm DateTime @updatedAt @map(\"atualizado_em\")\n\n  @@index([exercicio, fase, dataRegistro])\n  @@index([cpfCnpjFavorecido])\n  @@index([orgaoSuperiorId])\n  @@map(\"despesa\")\n}\n\nmodel AtualizacaoDespesas {\n  id              String   @id @default(uuid())\n  dataUltimaCarga DateTime @map(\"data_ultima_carga\")\n  origemSistema   String   @map(\"origem_sistema\")\n  criadoEm        DateTime @default(now()) @map(\"criado_em\")\n\n  @@map(\"atualizacao_despesas\")\n}\n\n//\n// ===========================================================\n// E-SIC\n// ===========================================================\n//\n\nenum StatusPedido {\n  ABERTO\n  EM_ANALISE\n  RESPONDIDO\n  DEFERIDO\n  INDEFERIDO\n  ARQUIVADO\n}\n\nenum FormaResposta {\n  EMAIL\n  PORTAL\n  CORREIO\n  PRESENCIAL\n}\n\nmodel Pedido {\n  id            String        @id @default(uuid())\n  clienteId     String\n  descricao     String\n  formaResposta FormaResposta\n  status        StatusPedido\n  protocolo     String\n  prazoFinal    DateTime\n  criadoEm      DateTime      @default(now())\n  atualizadoEm  DateTime      @updatedAt\n  usuarioId     String?\n\n  respostas RespostaEsic[]\n  recursos  Recurso[]\n\n  @@unique([clienteId, protocolo])\n  @@index([clienteId, status])\n  @@index([clienteId, criadoEm])\n  @@map(\"pedidos\")\n}\n\nmodel RespostaEsic {\n  id          String          @id @default(uuid())\n  pedidoId    String\n  texto       String\n  anexoUrl    String?\n  enviadoEm   DateTime        @default(now())\n  autorId     String?\n  autorPerfil PerfilSnapshot?\n  autorNome   String?\n\n  pedido Pedido @relation(fields: [pedidoId], references: [id])\n\n  @@index([pedidoId])\n  @@map(\"respostas_esic\")\n}\n\nmodel Recurso {\n  id        String   @id @default(uuid())\n  pedidoId  String\n  descricao String\n  instancia Int\n  status    String\n  criadoEm  DateTime @default(now())\n\n  pedido Pedido @relation(fields: [pedidoId], references: [id])\n\n  @@index([pedidoId])\n  @@map(\"recursos\")\n}\n\n//\n// ===========================================================\n// OUVIDORIA\n// ===========================================================\n//\n\nenum StatusManifestacao {\n  ABERTO\n  EM_ANALISE\n  RESPONDIDO\n  ARQUIVADO\n}\n\nenum TipoManifestacao {\n  DENUNCIA\n  RECLAMACAO\n  ELOGIO\n  SUGESTAO\n  OUTRO\n}\n\nmodel Manifestacao {\n  id                       String             @id @default(uuid())\n  clienteId                String\n  tipo                     TipoManifestacao\n  descricao                String\n  status                   StatusManifestacao\n  protocolo                String\n  criadoEm                 DateTime           @default(now())\n  atualizadoEm             DateTime           @updatedAt\n  prazoResposta            DateTime\n  prorrogado               Boolean            @default(false)\n  justificativaProrrogacao String?\n  usuarioId                String?\n\n  respostas RespostaOuvidoria[]\n\n  @@unique([clienteId, protocolo])\n  @@index([clienteId, status])\n  @@index([clienteId, criadoEm])\n  @@map(\"manifestacoes\")\n}\n\nmodel RespostaOuvidoria {\n  id             String          @id @default(uuid())\n  manifestacaoId String\n  texto          String\n  anexoUrl       String?\n  enviadoEm      DateTime        @default(now())\n  autorId        String?\n  autorPerfil    PerfilSnapshot?\n  autorNome      String?\n\n  manifestacao Manifestacao @relation(fields: [manifestacaoId], references: [id])\n\n  @@index([manifestacaoId])\n  @@map(\"respostas_ouvidoria\")\n}\n\n//\n// ===========================================================\n// LICITAÇÕES\n// ===========================================================\n//\n\nenum Modalidade {\n  CONCORRENCIA\n  PREGAO\n  LEILAO\n  CONCURSO\n  DIALOGO_COMPETITIVO\n}\n\nenum CriterioJulgamento {\n  MENOR_PRECO\n  MAIOR_DESCONTO\n  TECNICA_E_PRECO\n  MAIOR_LANCE_OFERTA\n}\n\nenum SituacaoProcesso {\n  RASCUNHO\n  EDITAL\n  PUBLICADO\n  JULGAMENTO\n  HABILITACAO\n  HOMOLOGADO\n  FRACASSADO\n  REVOGADO\n  ANULADO\n}\n\nenum FaseTipo {\n  EDITAL\n  JULGAMENTO\n  HABILITACAO\n  HOMOLOGACAO\n}\n\nenum StatusFase {\n  ABERTA\n  ENCERRADA\n}\n\nenum StatusContrato {\n  VIGENTE\n  ENCERRADO\n  RESCINDIDO\n  SUSPENSO\n}\n\nenum TipoAditivo {\n  REAJUSTE\n  ACRESCIMO\n  SUPRESSAO\n  PRORROGACAO\n  OUTROS\n}\n\nmodel Processo {\n  id             String             @id @default(uuid())\n  clienteId      String\n  numeroProcesso String\n  objeto         String\n  modalidade     Modalidade\n  criterio       CriterioJulgamento\n  dataAbertura   DateTime\n  situacao       SituacaoProcesso   @default(RASCUNHO)\n  unidadeGestora String\n  isSRP          Boolean            @default(false)\n  criadoEm       DateTime           @default(now())\n  atualizadoEm   DateTime           @updatedAt\n\n  fases            FaseProcesso[]\n  lotes            Lote[]\n  itens            Item[]\n  participantes    Participante[]\n  propostas        Proposta[]\n  documentos       Documento[]\n  ataRegistroPreco AtaRegistroPreco?\n  contratos        Contrato[]\n\n  @@unique([clienteId, numeroProcesso])\n  @@index([clienteId, situacao])\n  @@map(\"processos\")\n}\n\nmodel FaseProcesso {\n  id         String     @id @default(uuid())\n  processoId String\n  tipo       FaseTipo\n  status     StatusFase @default(ABERTA)\n  inicio     DateTime   @default(now())\n  fim        DateTime?\n\n  resumo   String?\n  processo Processo @relation(fields: [processoId], references: [id])\n\n  @@index([processoId, tipo])\n  @@map(\"fases\")\n}\n\nmodel Lote {\n  id         String @id @default(uuid())\n  processoId String\n  numero     Int\n  descricao  String\n\n  processo Processo   @relation(fields: [processoId], references: [id])\n  itens    Item[]\n  Proposta Proposta[]\n\n  @@unique([processoId, numero])\n  @@map(\"lotes\")\n}\n\nmodel Item {\n  id              String   @id @default(uuid())\n  processoId      String\n  loteId          String?\n  codigo          String?\n  descricao       String\n  unidade         String\n  quantidade      Decimal\n  valorEstimado   Decimal?\n  valorHomologado Decimal?\n\n  processo  Processo   @relation(fields: [processoId], references: [id])\n  lote      Lote?      @relation(fields: [loteId], references: [id])\n  propostas Proposta[]\n  ARPItem   ARPItem[]\n\n  @@index([processoId])\n  @@map(\"itens\")\n}\n\nmodel Participante {\n  id         String @id @default(uuid())\n  processoId String\n  cnpjCpf    String\n  razaoNome  String\n\n  processo  Processo   @relation(fields: [processoId], references: [id])\n  propostas Proposta[]\n\n  habilitado Boolean?\n\n  @@index([processoId, cnpjCpf])\n  @@map(\"participantes\")\n}\n\nmodel Proposta {\n  id             String  @id @default(uuid())\n  processoId     String\n  participanteId String\n  itemId         String?\n  loteId         String?\n  valor          Decimal\n\n  vencedora Boolean? @default(false)\n\n  processo     Processo     @relation(fields: [processoId], references: [id])\n  participante Participante @relation(fields: [participanteId], references: [id])\n  item         Item?        @relation(fields: [itemId], references: [id])\n  lote         Lote?        @relation(fields: [loteId], references: [id])\n\n  @@index([processoId])\n  @@map(\"propostas\")\n}\n\nmodel Documento {\n  id         String  @id @default(uuid())\n  processoId String?\n  contratoId String?\n  aditivoId  String?\n  titulo     String\n  tipo       String\n  url        String\n\n  processo Processo? @relation(fields: [processoId], references: [id])\n  contrato Contrato? @relation(fields: [contratoId], references: [id])\n  aditivo  Aditivo?  @relation(fields: [aditivoId], references: [id])\n\n  @@index([processoId, tipo])\n  @@map(\"documentos\")\n}\n\nmodel AtaRegistroPreco {\n  id             String   @id @default(uuid())\n  processoId     String   @unique\n  numero         String\n  vigenciaInicio DateTime\n  vigenciaFim    DateTime\n\n  processo Processo  @relation(fields: [processoId], references: [id])\n  itens    ARPItem[]\n\n  @@index([numero])\n  @@map(\"atas\")\n}\n\nmodel ARPItem {\n  id         String   @id @default(uuid())\n  ataId      String\n  itemId     String?\n  fornecedor String\n  cnpjCpf    String\n  valor      Decimal\n  saldo      Decimal?\n\n  ata  AtaRegistroPreco @relation(fields: [ataId], references: [id])\n  item Item?            @relation(fields: [itemId], references: [id])\n\n  @@index([ataId])\n  @@map(\"ata_itens\")\n}\n\nmodel Contrato {\n  id             String         @id @default(uuid())\n  clienteId      String\n  processoId     String?\n  numero         String\n  fornecedor     String\n  cnpjCpf        String\n  objeto         String\n  valorInicial   Decimal\n  vigenciaInicio DateTime\n  vigenciaFim    DateTime\n  status         StatusContrato @default(VIGENTE)\n  publicadoEm    DateTime?\n\n  processo   Processo?   @relation(fields: [processoId], references: [id])\n  aditivos   Aditivo[]\n  documentos Documento[]\n\n  @@unique([clienteId, numero])\n  @@index([clienteId, status])\n  @@map(\"contratos\")\n}\n\nmodel Aditivo {\n  id              String      @id @default(uuid())\n  contratoId      String\n  tipo            TipoAditivo\n  valor           Decimal?\n  percentual      Decimal?\n  dataAssinatura  DateTime\n  novaVigenciaFim DateTime?\n  justificativa   String?\n\n  contrato   Contrato    @relation(fields: [contratoId], references: [id])\n  documentos Documento[]\n\n  @@index([contratoId, tipo])\n  @@map(\"aditivos\")\n}\n\nmodel Faq {\n  id           String    @id @default(uuid())\n  pergunta     String\n  resposta     String\n  ativa        Boolean   @default(true)\n  Usuario      Usuario   @relation(fields: [criadoPor], references: [id])\n  criadoPor    String\n  criadoEm     DateTime  @default(now())\n  atualizadoEm DateTime  @updatedAt\n  excluidoEm   DateTime?\n\n  @@map(\"faqs\")\n}\n\nmodel FaleConoscoConfig {\n  id                 String     @id @default(uuid())\n  emailDestino       String\n  telefones          Telefone[]\n  endereco           String?\n  mensagemAutomatica String?\n  horarioAtendimento String?\n  excluidoEm         DateTime?\n  ativo              Boolean    @default(true)\n  criadoEm           DateTime   @default(now())\n  atualizadoEm       DateTime   @updatedAt\n\n  @@map(\"fale_conosco_config\")\n}\n\nmodel Telefone {\n  id                  String            @id @default(uuid())\n  numero              String\n  tipo                TipoTelefone\n  ativo               Boolean           @default(true)\n  excluidoEm          DateTime?\n  faleConoscoConfigId String\n  faleConoscoConfig   FaleConoscoConfig @relation(fields: [faleConoscoConfigId], references: [id])\n\n  @@map(\"telefones_fc\")\n}\n",
  "inlineSchemaHash": "2f1f4fc2e6870e05f6afd63233dd0c2a2763a804750b0b04c801a0485c358bd7",
  "copyEngine": true
}

const fs = require('fs')

config.dirname = __dirname
if (!fs.existsSync(path.join(__dirname, 'schema.prisma'))) {
  const alternativePaths = [
    "packages/prisma/generated/client",
    "prisma/generated/client",
  ]
  
  const alternativePath = alternativePaths.find((altPath) => {
    return fs.existsSync(path.join(process.cwd(), altPath, 'schema.prisma'))
  }) ?? alternativePaths[0]

  config.dirname = path.join(process.cwd(), alternativePath)
  config.isBundled = true
}

config.runtimeDataModel = JSON.parse("{\"models\":{\"Usuario\":{\"dbName\":\"usuarios\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nome\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"email\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"cpf\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"telefone\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"senhaHash\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"perfil\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"PerfilUsuario\",\"default\":\"USUARIO\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"faq\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Faq\",\"relationName\":\"FaqToUsuario\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"clienteId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"cliente\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Cliente\",\"relationName\":\"ClienteToUsuario\",\"relationFromFields\":[\"clienteId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"clienteId\",\"email\"],[\"clienteId\",\"cpf\"]],\"uniqueIndexes\":[{\"name\":null,\"fields\":[\"clienteId\",\"email\"]},{\"name\":null,\"fields\":[\"clienteId\",\"cpf\"]}],\"isGenerated\":false},\"Cliente\":{\"dbName\":\"clientes\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nome\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"cnpj\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dominio\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dominioDev\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"logoUrl\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ativo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":true,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"usuarios\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Usuario\",\"relationName\":\"ClienteToUsuario\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"modulos\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"ClienteModulo\",\"relationName\":\"ClienteToClienteModulo\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Modulo\":{\"dbName\":\"modulos\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nome\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"clientes\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"ClienteModulo\",\"relationName\":\"ClienteModuloToModulo\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"ClienteModulo\":{\"dbName\":\"cliente_modulos\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"clienteId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"moduloId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ativo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":true,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"cliente\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Cliente\",\"relationName\":\"ClienteToClienteModulo\",\"relationFromFields\":[\"clienteId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"modulo\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Modulo\",\"relationName\":\"ClienteModuloToModulo\",\"relationFromFields\":[\"moduloId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"clienteId\",\"moduloId\"]],\"uniqueIndexes\":[{\"name\":null,\"fields\":[\"clienteId\",\"moduloId\"]}],\"isGenerated\":false},\"Orgao\":{\"dbName\":\"orgao\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"codigo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nome\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"despesas\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Despesa\",\"relationName\":\"DespesaToOrgao\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"unidadesOrcamentarias\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"UnidadeOrcamentaria\",\"relationName\":\"OrgaoToUnidadeOrcamentaria\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"dbName\":\"criado_em\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"dbName\":\"atualizado_em\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"UnidadeOrcamentaria\":{\"dbName\":\"unidade_orcamentaria\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"codigo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nome\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"orgaoId\",\"dbName\":\"orgao_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"orgao\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Orgao\",\"relationName\":\"OrgaoToUnidadeOrcamentaria\",\"relationFromFields\":[\"orgaoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"despesas\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Despesa\",\"relationName\":\"DespesaToUnidadeOrcamentaria\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"dbName\":\"criado_em\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"dbName\":\"atualizado_em\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Credor\":{\"dbName\":\"credor\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nome\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"cpfCnpj\",\"dbName\":\"cpf_cnpj\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tipoPessoa\",\"dbName\":\"tipo_pessoa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"despesas\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Despesa\",\"relationName\":\"CredorToDespesa\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"dbName\":\"criado_em\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"dbName\":\"atualizado_em\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Despesa\":{\"dbName\":\"despesa\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"exercicio\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Int\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataRegistro\",\"dbName\":\"data_registro\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataEmpenho\",\"dbName\":\"data_empenho\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataLiquidacao\",\"dbName\":\"data_liquidacao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataPagamento\",\"dbName\":\"data_pagamento\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numeroEmpenho\",\"dbName\":\"numero_empenho\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numeroLiquidacao\",\"dbName\":\"numero_liquidacao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numeroPagamento\",\"dbName\":\"numero_pagamento\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"fase\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"FaseDespesa\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"valorEmpenhado\",\"dbName\":\"valor_empenhado\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Decimal\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"valorLiquidado\",\"dbName\":\"valor_liquidado\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Decimal\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"valorPago\",\"dbName\":\"valor_pago\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Decimal\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"descricao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"orgaoSuperiorId\",\"dbName\":\"orgao_superior_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"orgaoSuperior\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Orgao\",\"relationName\":\"DespesaToOrgao\",\"relationFromFields\":[\"orgaoSuperiorId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"unidadeOrcId\",\"dbName\":\"unidade_orc_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"unidadeOrc\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"UnidadeOrcamentaria\",\"relationName\":\"DespesaToUnidadeOrcamentaria\",\"relationFromFields\":[\"unidadeOrcId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"funcao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"subfuncao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"programa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"acao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"categoriaEconomica\",\"dbName\":\"categoria_economica\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"grupoDespesa\",\"dbName\":\"grupo_despesa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"modalidadeAplicacao\",\"dbName\":\"modalidade_aplicacao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"elementoDespesa\",\"dbName\":\"elemento_despesa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"subelemento\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"fonteRecurso\",\"dbName\":\"fonte_recurso\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"credorId\",\"dbName\":\"credor_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"credor\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Credor\",\"relationName\":\"CredorToDespesa\",\"relationFromFields\":[\"credorId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"cpfCnpjFavorecido\",\"dbName\":\"cpf_cnpj_favorecido\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nomeFavorecido\",\"dbName\":\"nome_favorecido\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"modalidadeLicitacao\",\"dbName\":\"modalidade_licitacao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numeroLicitacao\",\"dbName\":\"numero_licitacao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"anoLicitacao\",\"dbName\":\"ano_licitacao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Int\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"dbName\":\"criado_em\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"dbName\":\"atualizado_em\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"AtualizacaoDespesas\":{\"dbName\":\"atualizacao_despesas\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataUltimaCarga\",\"dbName\":\"data_ultima_carga\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"origemSistema\",\"dbName\":\"origem_sistema\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"dbName\":\"criado_em\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Pedido\":{\"dbName\":\"pedidos\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"clienteId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"descricao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"formaResposta\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"FormaResposta\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"StatusPedido\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"protocolo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"prazoFinal\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"usuarioId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"respostas\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"RespostaEsic\",\"relationName\":\"PedidoToRespostaEsic\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"recursos\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Recurso\",\"relationName\":\"PedidoToRecurso\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"clienteId\",\"protocolo\"]],\"uniqueIndexes\":[{\"name\":null,\"fields\":[\"clienteId\",\"protocolo\"]}],\"isGenerated\":false},\"RespostaEsic\":{\"dbName\":\"respostas_esic\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pedidoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"texto\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"anexoUrl\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"enviadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"autorId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"autorPerfil\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PerfilSnapshot\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"autorNome\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pedido\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Pedido\",\"relationName\":\"PedidoToRespostaEsic\",\"relationFromFields\":[\"pedidoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Recurso\":{\"dbName\":\"recursos\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pedidoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"descricao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"instancia\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Int\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"status\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pedido\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Pedido\",\"relationName\":\"PedidoToRecurso\",\"relationFromFields\":[\"pedidoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Manifestacao\":{\"dbName\":\"manifestacoes\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"clienteId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tipo\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"TipoManifestacao\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"descricao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"StatusManifestacao\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"protocolo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"prazoResposta\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"prorrogado\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"justificativaProrrogacao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"usuarioId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"respostas\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"RespostaOuvidoria\",\"relationName\":\"ManifestacaoToRespostaOuvidoria\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"clienteId\",\"protocolo\"]],\"uniqueIndexes\":[{\"name\":null,\"fields\":[\"clienteId\",\"protocolo\"]}],\"isGenerated\":false},\"RespostaOuvidoria\":{\"dbName\":\"respostas_ouvidoria\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"manifestacaoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"texto\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"anexoUrl\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"enviadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"autorId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"autorPerfil\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PerfilSnapshot\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"autorNome\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"manifestacao\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Manifestacao\",\"relationName\":\"ManifestacaoToRespostaOuvidoria\",\"relationFromFields\":[\"manifestacaoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Processo\":{\"dbName\":\"processos\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"clienteId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numeroProcesso\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"objeto\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"modalidade\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Modalidade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criterio\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"CriterioJulgamento\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataAbertura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"situacao\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"SituacaoProcesso\",\"default\":\"RASCUNHO\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"unidadeGestora\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"isSRP\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"fases\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"FaseProcesso\",\"relationName\":\"FaseProcessoToProcesso\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"lotes\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Lote\",\"relationName\":\"LoteToProcesso\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"itens\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Item\",\"relationName\":\"ItemToProcesso\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"participantes\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Participante\",\"relationName\":\"ParticipanteToProcesso\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"propostas\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Proposta\",\"relationName\":\"ProcessoToProposta\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"documentos\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Documento\",\"relationName\":\"DocumentoToProcesso\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ataRegistroPreco\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"AtaRegistroPreco\",\"relationName\":\"AtaRegistroPrecoToProcesso\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"contratos\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Contrato\",\"relationName\":\"ContratoToProcesso\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"clienteId\",\"numeroProcesso\"]],\"uniqueIndexes\":[{\"name\":null,\"fields\":[\"clienteId\",\"numeroProcesso\"]}],\"isGenerated\":false},\"FaseProcesso\":{\"dbName\":\"fases\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tipo\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"FaseTipo\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"StatusFase\",\"default\":\"ABERTA\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"inicio\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"fim\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"resumo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processo\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Processo\",\"relationName\":\"FaseProcessoToProcesso\",\"relationFromFields\":[\"processoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Lote\":{\"dbName\":\"lotes\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numero\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Int\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"descricao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processo\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Processo\",\"relationName\":\"LoteToProcesso\",\"relationFromFields\":[\"processoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"itens\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Item\",\"relationName\":\"ItemToLote\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"Proposta\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Proposta\",\"relationName\":\"LoteToProposta\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"processoId\",\"numero\"]],\"uniqueIndexes\":[{\"name\":null,\"fields\":[\"processoId\",\"numero\"]}],\"isGenerated\":false},\"Item\":{\"dbName\":\"itens\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"loteId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"codigo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"descricao\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"unidade\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"quantidade\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"valorEstimado\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"valorHomologado\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processo\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Processo\",\"relationName\":\"ItemToProcesso\",\"relationFromFields\":[\"processoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"lote\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Lote\",\"relationName\":\"ItemToLote\",\"relationFromFields\":[\"loteId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"propostas\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Proposta\",\"relationName\":\"ItemToProposta\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ARPItem\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"ARPItem\",\"relationName\":\"ARPItemToItem\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Participante\":{\"dbName\":\"participantes\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"cnpjCpf\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"razaoNome\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processo\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Processo\",\"relationName\":\"ParticipanteToProcesso\",\"relationFromFields\":[\"processoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"propostas\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Proposta\",\"relationName\":\"ParticipanteToProposta\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"habilitado\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Boolean\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Proposta\":{\"dbName\":\"propostas\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"participanteId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"itemId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"loteId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"valor\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"vencedora\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processo\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Processo\",\"relationName\":\"ProcessoToProposta\",\"relationFromFields\":[\"processoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"participante\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Participante\",\"relationName\":\"ParticipanteToProposta\",\"relationFromFields\":[\"participanteId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"item\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Item\",\"relationName\":\"ItemToProposta\",\"relationFromFields\":[\"itemId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"lote\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Lote\",\"relationName\":\"LoteToProposta\",\"relationFromFields\":[\"loteId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Documento\":{\"dbName\":\"documentos\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"contratoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"aditivoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"titulo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tipo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"url\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processo\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Processo\",\"relationName\":\"DocumentoToProcesso\",\"relationFromFields\":[\"processoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"contrato\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Contrato\",\"relationName\":\"ContratoToDocumento\",\"relationFromFields\":[\"contratoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"aditivo\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Aditivo\",\"relationName\":\"AditivoToDocumento\",\"relationFromFields\":[\"aditivoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"AtaRegistroPreco\":{\"dbName\":\"atas\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numero\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"vigenciaInicio\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"vigenciaFim\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processo\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Processo\",\"relationName\":\"AtaRegistroPrecoToProcesso\",\"relationFromFields\":[\"processoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"itens\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"ARPItem\",\"relationName\":\"ARPItemToAtaRegistroPreco\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"ARPItem\":{\"dbName\":\"ata_itens\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ataId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"itemId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"fornecedor\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"cnpjCpf\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"valor\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"saldo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ata\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"AtaRegistroPreco\",\"relationName\":\"ARPItemToAtaRegistroPreco\",\"relationFromFields\":[\"ataId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"item\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Item\",\"relationName\":\"ARPItemToItem\",\"relationFromFields\":[\"itemId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Contrato\":{\"dbName\":\"contratos\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"clienteId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numero\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"fornecedor\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"cnpjCpf\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"objeto\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"valorInicial\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"vigenciaInicio\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"vigenciaFim\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"StatusContrato\",\"default\":\"VIGENTE\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"publicadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"processo\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Processo\",\"relationName\":\"ContratoToProcesso\",\"relationFromFields\":[\"processoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"aditivos\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Aditivo\",\"relationName\":\"AditivoToContrato\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"documentos\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Documento\",\"relationName\":\"ContratoToDocumento\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"clienteId\",\"numero\"]],\"uniqueIndexes\":[{\"name\":null,\"fields\":[\"clienteId\",\"numero\"]}],\"isGenerated\":false},\"Aditivo\":{\"dbName\":\"aditivos\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"contratoId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tipo\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"TipoAditivo\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"valor\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"percentual\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataAssinatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"novaVigenciaFim\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"justificativa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"contrato\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Contrato\",\"relationName\":\"AditivoToContrato\",\"relationFromFields\":[\"contratoId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"documentos\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Documento\",\"relationName\":\"AditivoToDocumento\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Faq\":{\"dbName\":\"faqs\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pergunta\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"resposta\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ativa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":true,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"Usuario\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Usuario\",\"relationName\":\"FaqToUsuario\",\"relationFromFields\":[\"criadoPor\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoPor\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"excluidoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"FaleConoscoConfig\":{\"dbName\":\"fale_conosco_config\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"emailDestino\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"telefones\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Telefone\",\"relationName\":\"FaleConoscoConfigToTelefone\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"endereco\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"mensagemAutomatica\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"horarioAtendimento\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"excluidoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ativo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":true,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"criadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"atualizadoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Telefone\":{\"dbName\":\"telefones_fc\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"uuid(4)\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numero\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tipo\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"TipoTelefone\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ativo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":true,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"excluidoEm\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"faleConoscoConfigId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"faleConoscoConfig\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"FaleConoscoConfig\",\"relationName\":\"FaleConoscoConfigToTelefone\",\"relationFromFields\":[\"faleConoscoConfigId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false}},\"enums\":{\"PerfilUsuario\":{\"values\":[{\"name\":\"SUPERADMIN\",\"dbName\":null},{\"name\":\"ADMIN\",\"dbName\":null},{\"name\":\"USUARIO\",\"dbName\":null}],\"dbName\":null},\"PerfilSnapshot\":{\"values\":[{\"name\":\"SUPERADMIN\",\"dbName\":null},{\"name\":\"ADMIN\",\"dbName\":null},{\"name\":\"USUARIO\",\"dbName\":null}],\"dbName\":null},\"TipoTelefone\":{\"values\":[{\"name\":\"CELULAR\",\"dbName\":null},{\"name\":\"FIXO\",\"dbName\":null}],\"dbName\":null},\"FaseDespesa\":{\"values\":[{\"name\":\"EMPENHO\",\"dbName\":null},{\"name\":\"LIQUIDACAO\",\"dbName\":null},{\"name\":\"PAGAMENTO\",\"dbName\":null}],\"dbName\":null},\"StatusPedido\":{\"values\":[{\"name\":\"ABERTO\",\"dbName\":null},{\"name\":\"EM_ANALISE\",\"dbName\":null},{\"name\":\"RESPONDIDO\",\"dbName\":null},{\"name\":\"DEFERIDO\",\"dbName\":null},{\"name\":\"INDEFERIDO\",\"dbName\":null},{\"name\":\"ARQUIVADO\",\"dbName\":null}],\"dbName\":null},\"FormaResposta\":{\"values\":[{\"name\":\"EMAIL\",\"dbName\":null},{\"name\":\"PORTAL\",\"dbName\":null},{\"name\":\"CORREIO\",\"dbName\":null},{\"name\":\"PRESENCIAL\",\"dbName\":null}],\"dbName\":null},\"StatusManifestacao\":{\"values\":[{\"name\":\"ABERTO\",\"dbName\":null},{\"name\":\"EM_ANALISE\",\"dbName\":null},{\"name\":\"RESPONDIDO\",\"dbName\":null},{\"name\":\"ARQUIVADO\",\"dbName\":null}],\"dbName\":null},\"TipoManifestacao\":{\"values\":[{\"name\":\"DENUNCIA\",\"dbName\":null},{\"name\":\"RECLAMACAO\",\"dbName\":null},{\"name\":\"ELOGIO\",\"dbName\":null},{\"name\":\"SUGESTAO\",\"dbName\":null},{\"name\":\"OUTRO\",\"dbName\":null}],\"dbName\":null},\"Modalidade\":{\"values\":[{\"name\":\"CONCORRENCIA\",\"dbName\":null},{\"name\":\"PREGAO\",\"dbName\":null},{\"name\":\"LEILAO\",\"dbName\":null},{\"name\":\"CONCURSO\",\"dbName\":null},{\"name\":\"DIALOGO_COMPETITIVO\",\"dbName\":null}],\"dbName\":null},\"CriterioJulgamento\":{\"values\":[{\"name\":\"MENOR_PRECO\",\"dbName\":null},{\"name\":\"MAIOR_DESCONTO\",\"dbName\":null},{\"name\":\"TECNICA_E_PRECO\",\"dbName\":null},{\"name\":\"MAIOR_LANCE_OFERTA\",\"dbName\":null}],\"dbName\":null},\"SituacaoProcesso\":{\"values\":[{\"name\":\"RASCUNHO\",\"dbName\":null},{\"name\":\"EDITAL\",\"dbName\":null},{\"name\":\"PUBLICADO\",\"dbName\":null},{\"name\":\"JULGAMENTO\",\"dbName\":null},{\"name\":\"HABILITACAO\",\"dbName\":null},{\"name\":\"HOMOLOGADO\",\"dbName\":null},{\"name\":\"FRACASSADO\",\"dbName\":null},{\"name\":\"REVOGADO\",\"dbName\":null},{\"name\":\"ANULADO\",\"dbName\":null}],\"dbName\":null},\"FaseTipo\":{\"values\":[{\"name\":\"EDITAL\",\"dbName\":null},{\"name\":\"JULGAMENTO\",\"dbName\":null},{\"name\":\"HABILITACAO\",\"dbName\":null},{\"name\":\"HOMOLOGACAO\",\"dbName\":null}],\"dbName\":null},\"StatusFase\":{\"values\":[{\"name\":\"ABERTA\",\"dbName\":null},{\"name\":\"ENCERRADA\",\"dbName\":null}],\"dbName\":null},\"StatusContrato\":{\"values\":[{\"name\":\"VIGENTE\",\"dbName\":null},{\"name\":\"ENCERRADO\",\"dbName\":null},{\"name\":\"RESCINDIDO\",\"dbName\":null},{\"name\":\"SUSPENSO\",\"dbName\":null}],\"dbName\":null},\"TipoAditivo\":{\"values\":[{\"name\":\"REAJUSTE\",\"dbName\":null},{\"name\":\"ACRESCIMO\",\"dbName\":null},{\"name\":\"SUPRESSAO\",\"dbName\":null},{\"name\":\"PRORROGACAO\",\"dbName\":null},{\"name\":\"OUTROS\",\"dbName\":null}],\"dbName\":null}},\"types\":{}}")
defineDmmfProperty(exports.Prisma, config.runtimeDataModel)
config.engineWasm = undefined


const { warnEnvConflicts } = require('./runtime/library.js')

warnEnvConflicts({
    rootEnvPath: config.relativeEnvPaths.rootEnvPath && path.resolve(config.dirname, config.relativeEnvPaths.rootEnvPath),
    schemaEnvPath: config.relativeEnvPaths.schemaEnvPath && path.resolve(config.dirname, config.relativeEnvPaths.schemaEnvPath)
})

const PrismaClient = getPrismaClient(config)
exports.PrismaClient = PrismaClient
Object.assign(exports, Prisma)

// file annotations for bundling tools to include these files
path.join(__dirname, "libquery_engine-darwin-arm64.dylib.node");
path.join(process.cwd(), "packages/prisma/generated/client/libquery_engine-darwin-arm64.dylib.node")

// file annotations for bundling tools to include these files
path.join(__dirname, "query_engine-windows.dll.node");
path.join(process.cwd(), "packages/prisma/generated/client/query_engine-windows.dll.node")

// file annotations for bundling tools to include these files
path.join(__dirname, "libquery_engine-rhel-openssl-1.0.x.so.node");
path.join(process.cwd(), "packages/prisma/generated/client/libquery_engine-rhel-openssl-1.0.x.so.node")
// file annotations for bundling tools to include these files
path.join(__dirname, "schema.prisma");
path.join(process.cwd(), "packages/prisma/generated/client/schema.prisma")
