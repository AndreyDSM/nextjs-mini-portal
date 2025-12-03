
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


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

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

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
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
