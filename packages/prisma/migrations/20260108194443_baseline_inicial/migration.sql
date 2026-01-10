-- CreateTable
CREATE TABLE `pessoas` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `tipo` ENUM('FISICA', 'JURIDICA') NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `nomeFantasia` VARCHAR(191) NULL,
    `documento` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NULL,
    `telefone` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `pessoas_documento_idx`(`documento`),
    UNIQUE INDEX `pessoas_clienteId_documento_key`(`clienteId`, `documento`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usuarios` (
    `id` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NULL,
    `email` VARCHAR(191) NULL,
    `cpf` VARCHAR(191) NULL,
    `telefone` VARCHAR(191) NULL,
    `senhaHash` VARCHAR(191) NOT NULL,
    `perfil` ENUM('SUPERADMIN', 'ADMIN', 'USUARIO') NOT NULL DEFAULT 'USUARIO',
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,

    INDEX `usuarios_clienteId_idx`(`clienteId`),
    UNIQUE INDEX `usuarios_clienteId_email_key`(`clienteId`, `email`),
    UNIQUE INDEX `usuarios_clienteId_cpf_key`(`clienteId`, `cpf`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `clientes` (
    `id` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `cnpj` VARCHAR(191) NULL,
    `dominio` VARCHAR(191) NULL,
    `dominioDev` VARCHAR(191) NULL,
    `logoUrl` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `clientes_cnpj_key`(`cnpj`),
    UNIQUE INDEX `clientes_dominio_key`(`dominio`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `enderecos_orgao` (
    `id` VARCHAR(191) NOT NULL,
    `logradouro` VARCHAR(191) NOT NULL,
    `numero` VARCHAR(191) NULL,
    `complemento` VARCHAR(191) NULL,
    `bairro` VARCHAR(191) NOT NULL,
    `cidade` VARCHAR(191) NOT NULL,
    `estado` VARCHAR(191) NOT NULL,
    `cep` VARCHAR(191) NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `enderecos_orgao_clienteId_key`(`clienteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `modulos` (
    `id` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `modulos_nome_key`(`nome`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cliente_modulos` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `moduloId` VARCHAR(191) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,

    INDEX `cliente_modulos_clienteId_idx`(`clienteId`),
    INDEX `cliente_modulos_moduloId_idx`(`moduloId`),
    UNIQUE INDEX `cliente_modulos_clienteId_moduloId_key`(`clienteId`, `moduloId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `orgao` (
    `id` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    UNIQUE INDEX `orgao_codigo_key`(`codigo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `unidade_orcamentaria` (
    `id` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `orgao_id` VARCHAR(191) NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    UNIQUE INDEX `unidade_orcamentaria_codigo_key`(`codigo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `credor` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `pessoaId` VARCHAR(191) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `credor_clienteId_idx`(`clienteId`),
    INDEX `credor_usuarioId_idx`(`usuarioId`),
    UNIQUE INDEX `credor_clienteId_pessoaId_key`(`clienteId`, `pessoaId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fornecedor` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `pessoaId` VARCHAR(191) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `fornecedor_clienteId_idx`(`clienteId`),
    UNIQUE INDEX `fornecedor_clienteId_pessoaId_key`(`clienteId`, `pessoaId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `despesas_despesas` (
    `id` VARCHAR(191) NOT NULL,
    `exercicio` INTEGER NOT NULL,
    `data_registro` DATETIME(3) NOT NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `contratoId` VARCHAR(191) NULL,
    `processoId` VARCHAR(191) NULL,
    `tipoDespesa` VARCHAR(191) NULL,
    `observacoes` VARCHAR(191) NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `orgao_superior_id` VARCHAR(191) NULL,
    `unidade_orc_id` VARCHAR(191) NULL,
    `funcao` VARCHAR(191) NULL,
    `subfuncao` VARCHAR(191) NULL,
    `programa` VARCHAR(191) NULL,
    `acao` VARCHAR(191) NULL,
    `categoria_economica` VARCHAR(191) NULL,
    `grupo_despesa` VARCHAR(191) NULL,
    `modalidade_aplicacao` VARCHAR(191) NULL,
    `elemento_despesa` VARCHAR(191) NULL,
    `subelemento` VARCHAR(191) NULL,
    `fonte_recurso` VARCHAR(191) NULL,
    `credor_id` VARCHAR(191) NOT NULL,
    `modalidade_licitacao` VARCHAR(191) NULL,
    `numero_licitacao` VARCHAR(191) NULL,
    `ano_licitacao` INTEGER NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    INDEX `despesas_despesas_orgao_superior_id_idx`(`orgao_superior_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `atualizacao_despesas` (
    `id` VARCHAR(191) NOT NULL,
    `data_ultima_carga` DATETIME(3) NOT NULL,
    `origem_sistema` VARCHAR(191) NOT NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `excluidoEm` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `esic_pedidos` (
    `id` VARCHAR(191) NOT NULL,
    `protocolo` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `assunto` VARCHAR(191) NOT NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `anexosSolicitante` JSON NULL,
    `nome` VARCHAR(191) NULL,
    `email` VARCHAR(191) NULL,
    `telefone` VARCHAR(191) NULL,
    `anonimo` BOOLEAN NOT NULL DEFAULT false,
    `ipSolicitante` VARCHAR(191) NULL,
    `canalEntrada` VARCHAR(191) NOT NULL DEFAULT 'internet',
    `dataCriacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `prazoResposta` DATETIME(3) NOT NULL,
    `dataResposta` DATETIME(3) NULL,
    `dataEncerramento` DATETIME(3) NULL,
    `prorrogado` BOOLEAN NOT NULL DEFAULT false,
    `justificativaProrrogacao` VARCHAR(191) NULL,
    `negado` BOOLEAN NOT NULL DEFAULT false,
    `justificativaNegativa` VARCHAR(191) NULL,
    `baseLegalNegativa` VARCHAR(191) NULL,
    `resposta` VARCHAR(191) NULL,
    `anexosResposta` JSON NULL,
    `status` ENUM('RECEBIDO', 'EM_ANALISE', 'RESPONDIDO', 'RECURSO_1', 'RECURSO_2', 'ENCERRADO') NOT NULL DEFAULT 'RECEBIDO',

    UNIQUE INDEX `esic_pedidos_protocolo_key`(`protocolo`),
    INDEX `esic_pedidos_clienteId_idx`(`clienteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `esic_respostas` (
    `id` VARCHAR(191) NOT NULL,
    `pedidoId` VARCHAR(191) NOT NULL,
    `texto` VARCHAR(191) NOT NULL,
    `anexos` JSON NULL,
    `enviadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `usuarioId` VARCHAR(191) NULL,

    INDEX `esic_respostas_pedidoId_idx`(`pedidoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `esic_recursos` (
    `id` VARCHAR(191) NOT NULL,
    `pedidoId` VARCHAR(191) NOT NULL,
    `nivel` INTEGER NOT NULL,
    `justificativa` VARCHAR(191) NOT NULL,
    `resposta` VARCHAR(191) NULL,
    `usuarioId` VARCHAR(191) NULL,
    `solicitanteNome` VARCHAR(191) NULL,
    `solicitanteEmail` VARCHAR(191) NULL,
    `dataCriacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `dataResposta` DATETIME(3) NULL,
    `status` ENUM('ENVIADO', 'EM_ANALISE', 'RESPONDIDO') NOT NULL DEFAULT 'ENVIADO',

    INDEX `esic_recursos_pedidoId_idx`(`pedidoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `esic_mensagens` (
    `id` VARCHAR(191) NOT NULL,
    `pedidoId` VARCHAR(191) NOT NULL,
    `texto` VARCHAR(191) NOT NULL,
    `tipo` ENUM('PUBLICO', 'ADMIN') NOT NULL,
    `dataCriacao` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `esic_mensagens_pedidoId_idx`(`pedidoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `manifestacoes` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `tipo` ENUM('DENUNCIA', 'RECLAMACAO', 'ELOGIO', 'SUGESTAO', 'OUTRO') NOT NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `status` ENUM('ABERTO', 'EM_ANALISE', 'RESPONDIDO', 'ARQUIVADO') NOT NULL,
    `protocolo` VARCHAR(191) NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `prazoResposta` DATETIME(3) NOT NULL,
    `prorrogado` BOOLEAN NOT NULL DEFAULT false,
    `justificativaProrrogacao` VARCHAR(191) NULL,
    `usuarioId` VARCHAR(191) NULL,

    INDEX `manifestacoes_clienteId_status_idx`(`clienteId`, `status`),
    INDEX `manifestacoes_clienteId_criadoEm_idx`(`clienteId`, `criadoEm`),
    UNIQUE INDEX `manifestacoes_clienteId_protocolo_key`(`clienteId`, `protocolo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `respostas_ouvidoria` (
    `id` VARCHAR(191) NOT NULL,
    `manifestacaoId` VARCHAR(191) NOT NULL,
    `texto` VARCHAR(191) NOT NULL,
    `anexoUrl` VARCHAR(191) NULL,
    `enviadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `autorId` VARCHAR(191) NULL,
    `autorPerfil` ENUM('SUPERADMIN', 'ADMIN', 'USUARIO') NULL,
    `autorNome` VARCHAR(191) NULL,

    INDEX `respostas_ouvidoria_manifestacaoId_idx`(`manifestacaoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `processos` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `numeroProcesso` VARCHAR(191) NOT NULL,
    `objeto` VARCHAR(191) NOT NULL,
    `modalidade` ENUM('CONCORRENCIA', 'PREGAO', 'LEILAO', 'CONCURSO', 'DIALOGO_COMPETITIVO') NOT NULL,
    `criterio` ENUM('MENOR_PRECO', 'MAIOR_DESCONTO', 'TECNICA_E_PRECO', 'MAIOR_LANCE_OFERTA') NOT NULL,
    `dataAbertura` DATETIME(3) NOT NULL,
    `situacao` ENUM('RASCUNHO', 'EDITAL', 'PUBLICADO', 'JULGAMENTO', 'HABILITACAO', 'HOMOLOGADO', 'FRACASSADO', 'REVOGADO', 'ANULADO') NOT NULL DEFAULT 'RASCUNHO',
    `unidadeGestora` VARCHAR(191) NOT NULL,
    `isSRP` BOOLEAN NOT NULL DEFAULT false,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `processos_clienteId_situacao_idx`(`clienteId`, `situacao`),
    UNIQUE INDEX `processos_clienteId_numeroProcesso_key`(`clienteId`, `numeroProcesso`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fases` (
    `id` VARCHAR(191) NOT NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `tipo` ENUM('EDITAL', 'JULGAMENTO', 'HABILITACAO', 'HOMOLOGACAO') NOT NULL,
    `status` ENUM('ABERTA', 'ENCERRADA') NOT NULL DEFAULT 'ABERTA',
    `inicio` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `fim` DATETIME(3) NULL,
    `resumo` VARCHAR(191) NULL,

    INDEX `fases_processoId_tipo_idx`(`processoId`, `tipo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `lotes` (
    `id` VARCHAR(191) NOT NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `numero` INTEGER NOT NULL,
    `descricao` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `lotes_processoId_numero_key`(`processoId`, `numero`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `itens` (
    `id` VARCHAR(191) NOT NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `loteId` VARCHAR(191) NULL,
    `codigo` VARCHAR(191) NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `unidade` VARCHAR(191) NOT NULL,
    `quantidade` DECIMAL(65, 30) NOT NULL,
    `valorEstimado` DECIMAL(65, 30) NULL,
    `valorHomologado` DECIMAL(65, 30) NULL,

    INDEX `itens_processoId_idx`(`processoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `participantes` (
    `id` VARCHAR(191) NOT NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `cnpjCpf` VARCHAR(191) NOT NULL,
    `razaoNome` VARCHAR(191) NOT NULL,
    `habilitado` BOOLEAN NULL,

    INDEX `participantes_processoId_cnpjCpf_idx`(`processoId`, `cnpjCpf`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `propostas` (
    `id` VARCHAR(191) NOT NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `participanteId` VARCHAR(191) NOT NULL,
    `itemId` VARCHAR(191) NULL,
    `loteId` VARCHAR(191) NULL,
    `valor` DECIMAL(65, 30) NOT NULL,
    `vencedora` BOOLEAN NULL DEFAULT false,

    INDEX `propostas_processoId_idx`(`processoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `documentos` (
    `id` VARCHAR(191) NOT NULL,
    `processoId` VARCHAR(191) NULL,
    `contratoId` VARCHAR(191) NULL,
    `aditivoId` VARCHAR(191) NULL,
    `titulo` VARCHAR(191) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `url` VARCHAR(191) NOT NULL,

    INDEX `documentos_processoId_tipo_idx`(`processoId`, `tipo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `atas` (
    `id` VARCHAR(191) NOT NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `numero` VARCHAR(191) NOT NULL,
    `vigenciaInicio` DATETIME(3) NOT NULL,
    `vigenciaFim` DATETIME(3) NOT NULL,

    UNIQUE INDEX `atas_processoId_key`(`processoId`),
    INDEX `atas_numero_idx`(`numero`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ata_itens` (
    `id` VARCHAR(191) NOT NULL,
    `ataId` VARCHAR(191) NOT NULL,
    `itemId` VARCHAR(191) NULL,
    `fornecedor` VARCHAR(191) NOT NULL,
    `cnpjCpf` VARCHAR(191) NOT NULL,
    `valor` DECIMAL(65, 30) NOT NULL,
    `saldo` DECIMAL(65, 30) NULL,

    INDEX `ata_itens_ataId_idx`(`ataId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `contratos` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `processoId` VARCHAR(191) NULL,
    `numero` VARCHAR(191) NOT NULL,
    `fornecedor` VARCHAR(191) NOT NULL,
    `cnpjCpf` VARCHAR(191) NOT NULL,
    `objeto` VARCHAR(191) NOT NULL,
    `valorInicial` DECIMAL(65, 30) NOT NULL,
    `vigenciaInicio` DATETIME(3) NOT NULL,
    `vigenciaFim` DATETIME(3) NOT NULL,
    `status` ENUM('VIGENTE', 'ENCERRADO', 'RESCINDIDO', 'SUSPENSO') NOT NULL DEFAULT 'VIGENTE',
    `publicadoEm` DATETIME(3) NULL,

    INDEX `contratos_clienteId_status_idx`(`clienteId`, `status`),
    UNIQUE INDEX `contratos_clienteId_numero_key`(`clienteId`, `numero`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `aditivos` (
    `id` VARCHAR(191) NOT NULL,
    `contratoId` VARCHAR(191) NOT NULL,
    `tipo` ENUM('REAJUSTE', 'ACRESCIMO', 'SUPRESSAO', 'PRORROGACAO', 'OUTROS') NOT NULL,
    `valor` DECIMAL(65, 30) NULL,
    `percentual` DECIMAL(65, 30) NULL,
    `dataAssinatura` DATETIME(3) NOT NULL,
    `novaVigenciaFim` DATETIME(3) NULL,
    `justificativa` VARCHAR(191) NULL,

    INDEX `aditivos_contratoId_tipo_idx`(`contratoId`, `tipo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `faqs` (
    `id` VARCHAR(191) NOT NULL,
    `pergunta` VARCHAR(191) NOT NULL,
    `resposta` VARCHAR(191) NOT NULL,
    `ativa` BOOLEAN NOT NULL DEFAULT true,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `fale_conosco_config` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `horarioAtendimento` VARCHAR(191) NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `excluidoEm` DATETIME(3) NULL,
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `fale_conosco_config_clienteId_key`(`clienteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `telefones_fc` (
    `id` VARCHAR(191) NOT NULL,
    `numero` VARCHAR(191) NOT NULL,
    `tipo` ENUM('CELULAR', 'FIXO') NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `faleConoscoConfigId` VARCHAR(191) NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `despesas_empenho` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `numero` VARCHAR(191) NOT NULL,
    `ano` INTEGER NOT NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `valorEmpenhado` DECIMAL(65, 30) NOT NULL,
    `dataEmpenho` DATETIME(3) NOT NULL,
    `numero_empenho` VARCHAR(191) NOT NULL,
    `credorId` VARCHAR(191) NOT NULL,
    `tipoEmpenho` VARCHAR(191) NOT NULL,
    `saldoEmpenho` DECIMAL(65, 30) NOT NULL,
    `fonteRecurso` VARCHAR(191) NULL,
    `unidadeGestora` VARCHAR(191) NULL,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `despesas_empenho_clienteId_idx`(`clienteId`),
    INDEX `despesas_empenho_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `despesas_liquidacao` (
    `id` VARCHAR(191) NOT NULL,
    `empenhoId` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `credorId` VARCHAR(191) NOT NULL,
    `dataLiquidacao` DATETIME(3) NOT NULL,
    `valorLiquidado` DECIMAL(65, 30) NOT NULL,
    `descricao` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `despesas_pagamento` (
    `id` VARCHAR(191) NOT NULL,
    `empenhoId` VARCHAR(191) NOT NULL,
    `liquidacaoId` VARCHAR(191) NULL,
    `documentoFiscalId` VARCHAR(191) NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `credorId` VARCHAR(191) NOT NULL,
    `dataPagamento` DATETIME(3) NOT NULL,
    `valorPago` DECIMAL(65, 30) NOT NULL,
    `tipoPagamento` VARCHAR(191) NOT NULL,
    `fonteRecurso` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,

    INDEX `despesas_pagamento_clienteId_idx`(`clienteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `dados_bancarios` (
    `id` VARCHAR(191) NOT NULL,
    `bancoNome` VARCHAR(191) NOT NULL,
    `bancoCodigo` VARCHAR(191) NOT NULL,
    `agencia` VARCHAR(191) NOT NULL,
    `conta` VARCHAR(191) NOT NULL,
    `tipoConta` VARCHAR(191) NOT NULL,
    `titularNome` VARCHAR(191) NOT NULL,
    `chavePix` VARCHAR(191) NULL,
    `titularDocumento` VARCHAR(191) NULL,
    `finalidade` VARCHAR(191) NULL,
    `observacao` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `AtualizadoEm` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,
    `credorId` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `enderecos` (
    `id` VARCHAR(191) NOT NULL,
    `logradouro` VARCHAR(191) NOT NULL,
    `numero` VARCHAR(191) NULL,
    `complemento` VARCHAR(191) NULL,
    `bairro` VARCHAR(191) NOT NULL,
    `cidade` VARCHAR(191) NOT NULL,
    `estado` VARCHAR(191) NOT NULL,
    `cep` VARCHAR(191) NULL,
    `pais` VARCHAR(191) NOT NULL DEFAULT 'Brasil',
    `tipo` ENUM('PRINCIPAL', 'COBRANCA', 'CORRESPONDENCIA', 'COMERCIAL', 'RESIDENCIAL', 'OUTRO') NOT NULL DEFAULT 'PRINCIPAL',
    `entidade_tipo` VARCHAR(191) NOT NULL,
    `entidade_id` VARCHAR(191) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `credorId` VARCHAR(191) NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,

    INDEX `enderecos_entidade_tipo_entidade_id_idx`(`entidade_tipo`, `entidade_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DocumentoFiscal` (
    `id` VARCHAR(191) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `numero` VARCHAR(191) NOT NULL,
    `serie` VARCHAR(191) NULL,
    `chaveAcesso` VARCHAR(191) NULL,
    `dataEmissao` DATETIME(3) NOT NULL,
    `valor` DECIMAL(65, 30) NOT NULL,
    `urlArquivo` VARCHAR(191) NOT NULL,
    `credorId` VARCHAR(191) NOT NULL,
    `empenhoId` VARCHAR(191) NULL,
    `liquidacaoId` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `licitacao_processo` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `pncpId` VARCHAR(191) NULL,
    `sequencialPNCP` INTEGER NULL,
    `publicadoPNCP` BOOLEAN NOT NULL DEFAULT false,
    `tentativasPNCP` INTEGER NOT NULL DEFAULT 0,
    `ultimaTentativaPNCP` DATETIME(3) NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `orgaoCnpj` VARCHAR(191) NOT NULL,
    `orgaoNome` VARCHAR(191) NOT NULL,
    `numeroProcesso` VARCHAR(191) NOT NULL,
    `ano` INTEGER NOT NULL,
    `objeto` VARCHAR(191) NOT NULL,
    `modalidade` ENUM('PREGAO', 'CONCORRENCIA', 'CONCURSO', 'LEILAO', 'DIALOGO_COMPETITIVO', 'DISPENSA', 'INEXIGIBILIDADE') NOT NULL,
    `criterioJulgamento` ENUM('MENOR_PRECO', 'MAIOR_DESCONTO', 'MELHOR_TECNICA', 'TECNICA_E_PRECO', 'MAIOR_LANCE') NOT NULL,
    `valorEstimado` DECIMAL(15, 2) NOT NULL,
    `dataAbertura` DATETIME(3) NOT NULL,
    `dataPublicacaoLocal` DATETIME(3) NULL,
    `dataPublicacaoPNCP` DATETIME(3) NULL,
    `status` ENUM('RASCUNHO', 'PUBLICADO', 'EM_ANDAMENTO', 'HOMOLOGADO', 'REVOGADO', 'ANULADO') NOT NULL DEFAULT 'RASCUNHO',
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `licitacao_processo_pncpId_idx`(`pncpId`),
    INDEX `licitacao_processo_clienteId_idx`(`clienteId`),
    UNIQUE INDEX `licitacao_processo_clienteId_numeroProcesso_ano_key`(`clienteId`, `numeroProcesso`, `ano`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `licitacao_fase` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `tipo` ENUM('EDITAL', 'HABILITACAO', 'JULGAMENTO', 'HOMOLOGACAO') NOT NULL,
    `abertaEm` DATETIME(3) NULL,
    `encerradaEm` DATETIME(3) NULL,
    `ativa` BOOLEAN NOT NULL DEFAULT false,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `licitacao_fase_processoId_tipo_key`(`processoId`, `tipo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `licitacao_lote` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `numero` INTEGER NOT NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `valorEstimado` DECIMAL(15, 2) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `licitacao_lote_processoId_numero_key`(`processoId`, `numero`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `licitacao_item` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `loteId` VARCHAR(191) NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `quantidade` DECIMAL(10, 2) NOT NULL,
    `unidade` VARCHAR(191) NOT NULL,
    `valorEstimado` DECIMAL(15, 2) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `licitacao_participante` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `razaoSocial` VARCHAR(191) NOT NULL,
    `documento` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NULL,
    `telefone` VARCHAR(191) NULL,
    `habilitado` BOOLEAN NULL,
    `motivoInabilitacao` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `licitacao_participante_processoId_documento_key`(`processoId`, `documento`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `licitacao_proposta` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `participanteId` VARCHAR(191) NOT NULL,
    `licitacaoItemId` VARCHAR(191) NULL,
    `licitacaoLoteId` VARCHAR(191) NULL,
    `valor` DECIMAL(15, 2) NOT NULL,
    `situacao` ENUM('PENDENTE', 'CLASSIFICADA', 'DESCLASSIFICADA', 'VENCEDORA') NOT NULL DEFAULT 'PENDENTE',
    `fornecedorId` VARCHAR(191) NULL,
    `criadaEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `licitacao_proposta_processoId_idx`(`processoId`),
    UNIQUE INDEX `licitacao_proposta_processoId_participanteId_licitacaoItemId_key`(`processoId`, `participanteId`, `licitacaoItemId`),
    UNIQUE INDEX `licitacao_proposta_processoId_participanteId_licitacaoLoteId_key`(`processoId`, `participanteId`, `licitacaoLoteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `licitacao_documento` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `tipo` ENUM('EDITAL', 'AVISO', 'RESULTADO', 'ATA', 'CONTRATO', 'ADITIVO') NOT NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `urlPublica` VARCHAR(191) NOT NULL,
    `publicadoPNCP` BOOLEAN NOT NULL DEFAULT false,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `licitacao_ata_srp` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `processoId` VARCHAR(191) NOT NULL,
    `numeroAta` VARCHAR(191) NOT NULL,
    `dataAssinatura` DATETIME(3) NOT NULL,
    `validadeAte` DATETIME(3) NOT NULL,
    `publicadoPNCP` BOOLEAN NOT NULL DEFAULT false,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `licitacao_ata_item` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `ataId` VARCHAR(191) NOT NULL,
    `itemId` VARCHAR(191) NOT NULL,
    `fornecedor` VARCHAR(191) NOT NULL,
    `valor` DECIMAL(15, 2) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `contrato_pncp` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `pncpId` VARCHAR(191) NULL,
    `publicadoPNCP` BOOLEAN NOT NULL DEFAULT false,
    `processoId` VARCHAR(191) NOT NULL,
    `fornecedorId` VARCHAR(191) NULL,
    `numeroContrato` VARCHAR(191) NOT NULL,
    `fornecedorNome` VARCHAR(191) NOT NULL,
    `fornecedorDocumento` VARCHAR(191) NOT NULL,
    `valor` DECIMAL(15, 2) NOT NULL,
    `dataAssinatura` DATETIME(3) NOT NULL,
    `inicioVigencia` DATETIME(3) NOT NULL,
    `fimVigencia` DATETIME(3) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `contrato_pncp_fornecedorId_idx`(`fornecedorId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `contrato_aditivo_pncp` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `contratoId` VARCHAR(191) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `valorAjuste` DECIMAL(15, 2) NULL,
    `novaDataFim` DATETIME(3) NULL,
    `publicadoPNCP` BOOLEAN NOT NULL DEFAULT false,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `servidores` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `nome` VARCHAR(191) NOT NULL,
    `cpf` VARCHAR(191) NULL,
    `matricula` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,

    INDEX `servidores_clienteId_idx`(`clienteId`),
    INDEX `servidores_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `servidor_vinculo` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `servidorId` VARCHAR(191) NOT NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `cargoId` VARCHAR(191) NOT NULL,
    `tipoVinculo` ENUM('EFETIVO', 'COMISSIONADO', 'TEMPORARIO', 'ESTAGIARIO', 'APOSENTADO', 'PENSIONISTA') NOT NULL,
    `cargaHoraria` INTEGER NULL,
    `inicio` DATETIME(3) NOT NULL,
    `fim` DATETIME(3) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,

    INDEX `servidor_vinculo_clienteId_idx`(`clienteId`),
    INDEX `servidor_vinculo_servidorId_idx`(`servidorId`),
    INDEX `servidor_vinculo_orgaoId_idx`(`orgaoId`),
    INDEX `servidor_vinculo_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `servidor_remuneracao` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `vinculoId` VARCHAR(191) NOT NULL,
    `ano` INTEGER NOT NULL,
    `mes` INTEGER NOT NULL,
    `remuneracaoBruta` DECIMAL(65, 30) NOT NULL,
    `descontos` DECIMAL(65, 30) NOT NULL,
    `remuneracaoLiquida` DECIMAL(65, 30) NOT NULL,
    `publicado` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `servidor_remuneracao_clienteId_ano_mes_idx`(`clienteId`, `ano`, `mes`),
    UNIQUE INDEX `servidor_remuneracao_vinculoId_ano_mes_key`(`vinculoId`, `ano`, `mes`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `servidor_remuneracao_item` (
    `id` VARCHAR(191) NOT NULL,
    `remuneracaoId` VARCHAR(191) NOT NULL,
    `tipo` ENUM('VENCIMENTO', 'DESCONTO', 'GRATIFICACAO') NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `valor` DECIMAL(65, 30) NOT NULL,

    INDEX `servidor_remuneracao_item_remuneracaoId_idx`(`remuneracaoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cargos` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `nome` VARCHAR(191) NOT NULL,
    `simbolo` VARCHAR(191) NULL,
    `tipo` ENUM('EFETIVO', 'COMISSIONADO', 'ELETIVO', 'TEMPORARIO') NOT NULL,
    `atribuicoes` VARCHAR(191) NULL,
    `baseLegal` VARCHAR(191) NULL,
    `cargaHoraria` INTEGER NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `cargos_clienteId_idx`(`clienteId`),
    INDEX `cargos_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `organizacional_orgao` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `nome` VARCHAR(191) NOT NULL,
    `sigla` VARCHAR(191) NULL,
    `descricao` VARCHAR(191) NULL,
    `competencias` VARCHAR(191) NULL,
    `baseLegal` VARCHAR(191) NULL,
    `tipo` ENUM('PREFEITURA', 'SECRETARIA', 'CAMARA', 'FUNDO', 'AUTARQUIA', 'DEPARTAMENTO', 'SETOR') NOT NULL,
    `orgaoPaiId` VARCHAR(191) NULL,
    `gestorAtualId` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `organizacional_orgao_gestorAtualId_key`(`gestorAtualId`),
    INDEX `organizacional_orgao_clienteId_idx`(`clienteId`),
    INDEX `organizacional_orgao_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `organizacional_orgao_gestor` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `gestorId` VARCHAR(191) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `organizacional_orgao_gestor_orgaoId_idx`(`orgaoId`),
    INDEX `organizacional_orgao_gestor_gestorId_idx`(`gestorId`),
    INDEX `organizacional_orgao_gestor_clienteId_idx`(`clienteId`),
    UNIQUE INDEX `organizacional_orgao_gestor_orgaoId_gestorId_key`(`orgaoId`, `gestorId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `organizacional_gestor` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `nome` VARCHAR(191) NOT NULL,
    `cargoId` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NULL,
    `telefone` VARCHAR(191) NULL,
    `fotoUrl` VARCHAR(191) NULL,
    `inicioGestao` DATETIME(3) NULL,
    `fimGestao` DATETIME(3) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `organizacional_gestor_clienteId_idx`(`clienteId`),
    INDEX `organizacional_gestor_usuarioId_idx`(`usuarioId`),
    INDEX `organizacional_gestor_cargoId_idx`(`cargoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `organizacional_endereco` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `logradouro` VARCHAR(191) NOT NULL,
    `numero` VARCHAR(191) NULL,
    `complemento` VARCHAR(191) NULL,
    `bairro` VARCHAR(191) NOT NULL,
    `cidade` VARCHAR(191) NOT NULL,
    `estado` VARCHAR(191) NOT NULL,
    `cep` VARCHAR(191) NULL,
    `referencia` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `organizacional_endereco_orgaoId_idx`(`orgaoId`),
    INDEX `organizacional_endereco_clienteId_idx`(`clienteId`),
    INDEX `organizacional_endereco_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `organizacional_telefone` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `telefone` VARCHAR(191) NOT NULL,
    `tipo` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `organizacional_telefone_orgaoId_idx`(`orgaoId`),
    INDEX `organizacional_telefone_clienteId_idx`(`clienteId`),
    INDEX `organizacional_telefone_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `almoxarifado_categoria` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `descricao` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `almoxarifado_categoria_clienteId_idx`(`clienteId`),
    UNIQUE INDEX `almoxarifado_categoria_clienteId_nome_key`(`clienteId`, `nome`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `almoxarifado_item` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `categoriaId` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `descricao` VARCHAR(191) NULL,
    `unidadeMedida` VARCHAR(191) NOT NULL,
    `estoqueMinimo` INTEGER NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `almoxarifado_item_clienteId_idx`(`clienteId`),
    UNIQUE INDEX `almoxarifado_item_clienteId_codigo_key`(`clienteId`, `codigo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `almoxarifado_local` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `descricao` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `almoxarifado_local_clienteId_idx`(`clienteId`),
    UNIQUE INDEX `almoxarifado_local_clienteId_nome_key`(`clienteId`, `nome`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `almoxarifado_estoque` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `itemId` VARCHAR(191) NOT NULL,
    `localId` VARCHAR(191) NOT NULL,
    `quantidade` INTEGER NOT NULL,

    INDEX `almoxarifado_estoque_clienteId_idx`(`clienteId`),
    UNIQUE INDEX `almoxarifado_estoque_itemId_localId_key`(`itemId`, `localId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `almoxarifado_movimento` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `itemId` VARCHAR(191) NOT NULL,
    `localId` VARCHAR(191) NOT NULL,
    `tipo` ENUM('ENTRADA', 'SAIDA', 'AJUSTE', 'DEVOLUCAO') NOT NULL,
    `quantidade` INTEGER NOT NULL,
    `saldoApos` INTEGER NOT NULL,
    `despesaId` VARCHAR(191) NULL,
    `empenhoId` VARCHAR(191) NULL,
    `contratoId` VARCHAR(191) NULL,
    `licitacaoItemId` VARCHAR(191) NULL,
    `fornecedorId` VARCHAR(191) NULL,
    `observacao` VARCHAR(191) NULL,
    `usuarioId` VARCHAR(191) NULL,
    `dataMovimento` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `almoxarifado_movimento_clienteId_idx`(`clienteId`),
    INDEX `almoxarifado_movimento_itemId_idx`(`itemId`),
    INDEX `almoxarifado_movimento_tipo_idx`(`tipo`),
    INDEX `almoxarifado_movimento_despesaId_idx`(`despesaId`),
    INDEX `almoxarifado_movimento_empenhoId_idx`(`empenhoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `almoxarifado_requisicao` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `solicitanteNome` VARCHAR(191) NULL,
    `status` ENUM('PENDENTE', 'APROVADA', 'ATENDIDA', 'CANCELADA') NOT NULL DEFAULT 'PENDENTE',
    `observacao` VARCHAR(191) NULL,
    `motivoCancelamento` VARCHAR(191) NULL,
    `usuarioId` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `almoxarifado_requisicao_clienteId_idx`(`clienteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `almoxarifado_requisicao_item` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `requisicaoId` VARCHAR(191) NOT NULL,
    `itemId` VARCHAR(191) NOT NULL,
    `localId` VARCHAR(191) NOT NULL,
    `quantidade` INTEGER NOT NULL,

    INDEX `almoxarifado_requisicao_item_requisicaoId_idx`(`requisicaoId`),
    INDEX `almoxarifado_requisicao_item_itemId_idx`(`itemId`),
    INDEX `almoxarifado_requisicao_item_localId_idx`(`localId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `usuarios` ADD CONSTRAINT `usuarios_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `enderecos_orgao` ADD CONSTRAINT `enderecos_orgao_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `enderecos_orgao` ADD CONSTRAINT `enderecos_orgao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cliente_modulos` ADD CONSTRAINT `cliente_modulos_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cliente_modulos` ADD CONSTRAINT `cliente_modulos_moduloId_fkey` FOREIGN KEY (`moduloId`) REFERENCES `modulos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `unidade_orcamentaria` ADD CONSTRAINT `unidade_orcamentaria_orgao_id_fkey` FOREIGN KEY (`orgao_id`) REFERENCES `orgao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `credor` ADD CONSTRAINT `credor_pessoaId_fkey` FOREIGN KEY (`pessoaId`) REFERENCES `pessoas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `credor` ADD CONSTRAINT `credor_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `credor` ADD CONSTRAINT `credor_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fornecedor` ADD CONSTRAINT `fornecedor_pessoaId_fkey` FOREIGN KEY (`pessoaId`) REFERENCES `pessoas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_contratoId_fkey` FOREIGN KEY (`contratoId`) REFERENCES `contratos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `processos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_orgao_superior_id_fkey` FOREIGN KEY (`orgao_superior_id`) REFERENCES `orgao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_unidade_orc_id_fkey` FOREIGN KEY (`unidade_orc_id`) REFERENCES `unidade_orcamentaria`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_credor_id_fkey` FOREIGN KEY (`credor_id`) REFERENCES `credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `esic_respostas` ADD CONSTRAINT `esic_respostas_pedidoId_fkey` FOREIGN KEY (`pedidoId`) REFERENCES `esic_pedidos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `esic_recursos` ADD CONSTRAINT `esic_recursos_pedidoId_fkey` FOREIGN KEY (`pedidoId`) REFERENCES `esic_pedidos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `esic_mensagens` ADD CONSTRAINT `esic_mensagens_pedidoId_fkey` FOREIGN KEY (`pedidoId`) REFERENCES `esic_pedidos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `respostas_ouvidoria` ADD CONSTRAINT `respostas_ouvidoria_manifestacaoId_fkey` FOREIGN KEY (`manifestacaoId`) REFERENCES `manifestacoes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fases` ADD CONSTRAINT `fases_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `processos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `lotes` ADD CONSTRAINT `lotes_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `processos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `itens` ADD CONSTRAINT `itens_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `processos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `itens` ADD CONSTRAINT `itens_loteId_fkey` FOREIGN KEY (`loteId`) REFERENCES `lotes`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `participantes` ADD CONSTRAINT `participantes_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `processos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `propostas` ADD CONSTRAINT `propostas_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `processos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `propostas` ADD CONSTRAINT `propostas_participanteId_fkey` FOREIGN KEY (`participanteId`) REFERENCES `participantes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `propostas` ADD CONSTRAINT `propostas_itemId_fkey` FOREIGN KEY (`itemId`) REFERENCES `itens`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `propostas` ADD CONSTRAINT `propostas_loteId_fkey` FOREIGN KEY (`loteId`) REFERENCES `lotes`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `documentos` ADD CONSTRAINT `documentos_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `processos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `documentos` ADD CONSTRAINT `documentos_contratoId_fkey` FOREIGN KEY (`contratoId`) REFERENCES `contratos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `documentos` ADD CONSTRAINT `documentos_aditivoId_fkey` FOREIGN KEY (`aditivoId`) REFERENCES `aditivos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `atas` ADD CONSTRAINT `atas_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `processos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ata_itens` ADD CONSTRAINT `ata_itens_ataId_fkey` FOREIGN KEY (`ataId`) REFERENCES `atas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ata_itens` ADD CONSTRAINT `ata_itens_itemId_fkey` FOREIGN KEY (`itemId`) REFERENCES `itens`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `contratos` ADD CONSTRAINT `contratos_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `processos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `aditivos` ADD CONSTRAINT `aditivos_contratoId_fkey` FOREIGN KEY (`contratoId`) REFERENCES `contratos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `faqs` ADD CONSTRAINT `faqs_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `faqs` ADD CONSTRAINT `faqs_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fale_conosco_config` ADD CONSTRAINT `fale_conosco_config_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fale_conosco_config` ADD CONSTRAINT `fale_conosco_config_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `telefones_fc` ADD CONSTRAINT `telefones_fc_faleConoscoConfigId_fkey` FOREIGN KEY (`faleConoscoConfigId`) REFERENCES `fale_conosco_config`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_empenho` ADD CONSTRAINT `despesas_empenho_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_empenho` ADD CONSTRAINT `despesas_empenho_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_empenho` ADD CONSTRAINT `despesas_empenho_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_liquidacao` ADD CONSTRAINT `fk_liquidacao_empenho` FOREIGN KEY (`empenhoId`) REFERENCES `despesas_empenho`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_liquidacao` ADD CONSTRAINT `despesas_liquidacao_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_liquidacao` ADD CONSTRAINT `despesas_liquidacao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_liquidacao` ADD CONSTRAINT `despesas_liquidacao_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `fk_pagamento_empenho` FOREIGN KEY (`empenhoId`) REFERENCES `despesas_empenho`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `fk_pagamento_liquidacao` FOREIGN KEY (`liquidacaoId`) REFERENCES `despesas_liquidacao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `fk_pagamento_documento_fiscal` FOREIGN KEY (`documentoFiscalId`) REFERENCES `DocumentoFiscal`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `despesas_pagamento_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `despesas_pagamento_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `despesas_pagamento_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `dados_bancarios` ADD CONSTRAINT `dados_bancarios_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `dados_bancarios` ADD CONSTRAINT `dados_bancarios_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `dados_bancarios` ADD CONSTRAINT `dados_bancarios_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `credor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `enderecos` ADD CONSTRAINT `enderecos_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `enderecos` ADD CONSTRAINT `enderecos_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `enderecos` ADD CONSTRAINT `enderecos_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DocumentoFiscal` ADD CONSTRAINT `DocumentoFiscal_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DocumentoFiscal` ADD CONSTRAINT `DocumentoFiscal_empenhoId_fkey` FOREIGN KEY (`empenhoId`) REFERENCES `despesas_empenho`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DocumentoFiscal` ADD CONSTRAINT `DocumentoFiscal_liquidacaoId_fkey` FOREIGN KEY (`liquidacaoId`) REFERENCES `despesas_liquidacao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_processo` ADD CONSTRAINT `licitacao_processo_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_processo` ADD CONSTRAINT `licitacao_processo_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_fase` ADD CONSTRAINT `licitacao_fase_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_fase` ADD CONSTRAINT `licitacao_fase_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `licitacao_processo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_lote` ADD CONSTRAINT `licitacao_lote_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_lote` ADD CONSTRAINT `licitacao_lote_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `licitacao_processo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_item` ADD CONSTRAINT `licitacao_item_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_item` ADD CONSTRAINT `licitacao_item_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `licitacao_processo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_item` ADD CONSTRAINT `licitacao_item_loteId_fkey` FOREIGN KEY (`loteId`) REFERENCES `licitacao_lote`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_participante` ADD CONSTRAINT `licitacao_participante_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_participante` ADD CONSTRAINT `licitacao_participante_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `licitacao_processo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `licitacao_processo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_participanteId_fkey` FOREIGN KEY (`participanteId`) REFERENCES `licitacao_participante`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_licitacaoItemId_fkey` FOREIGN KEY (`licitacaoItemId`) REFERENCES `licitacao_item`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_licitacaoLoteId_fkey` FOREIGN KEY (`licitacaoLoteId`) REFERENCES `licitacao_lote`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_fornecedorId_fkey` FOREIGN KEY (`fornecedorId`) REFERENCES `fornecedor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_documento` ADD CONSTRAINT `licitacao_documento_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_documento` ADD CONSTRAINT `licitacao_documento_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `licitacao_processo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_ata_srp` ADD CONSTRAINT `licitacao_ata_srp_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_ata_srp` ADD CONSTRAINT `licitacao_ata_srp_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `licitacao_processo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_ata_item` ADD CONSTRAINT `licitacao_ata_item_ataId_fkey` FOREIGN KEY (`ataId`) REFERENCES `licitacao_ata_srp`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_ata_item` ADD CONSTRAINT `licitacao_ata_item_itemId_fkey` FOREIGN KEY (`itemId`) REFERENCES `licitacao_item`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `contrato_pncp` ADD CONSTRAINT `contrato_pncp_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `contrato_pncp` ADD CONSTRAINT `contrato_pncp_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `licitacao_processo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `contrato_pncp` ADD CONSTRAINT `contrato_pncp_fornecedorId_fkey` FOREIGN KEY (`fornecedorId`) REFERENCES `fornecedor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `contrato_aditivo_pncp` ADD CONSTRAINT `contrato_aditivo_pncp_contratoId_fkey` FOREIGN KEY (`contratoId`) REFERENCES `contrato_pncp`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidores` ADD CONSTRAINT `servidores_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_vinculo` ADD CONSTRAINT `servidor_vinculo_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_vinculo` ADD CONSTRAINT `servidor_vinculo_servidorId_fkey` FOREIGN KEY (`servidorId`) REFERENCES `servidores`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_vinculo` ADD CONSTRAINT `servidor_vinculo_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_vinculo` ADD CONSTRAINT `servidor_vinculo_cargoId_fkey` FOREIGN KEY (`cargoId`) REFERENCES `cargos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_remuneracao` ADD CONSTRAINT `servidor_remuneracao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_remuneracao` ADD CONSTRAINT `servidor_remuneracao_vinculoId_fkey` FOREIGN KEY (`vinculoId`) REFERENCES `servidor_vinculo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_remuneracao_item` ADD CONSTRAINT `servidor_remuneracao_item_remuneracaoId_fkey` FOREIGN KEY (`remuneracaoId`) REFERENCES `servidor_remuneracao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cargos` ADD CONSTRAINT `cargos_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_orgao` ADD CONSTRAINT `organizacional_orgao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_orgao` ADD CONSTRAINT `organizacional_orgao_orgaoPaiId_fkey` FOREIGN KEY (`orgaoPaiId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_orgao` ADD CONSTRAINT `organizacional_orgao_gestorAtualId_fkey` FOREIGN KEY (`gestorAtualId`) REFERENCES `organizacional_gestor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_orgao_gestor` ADD CONSTRAINT `organizacional_orgao_gestor_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_orgao_gestor` ADD CONSTRAINT `organizacional_orgao_gestor_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_orgao_gestor` ADD CONSTRAINT `organizacional_orgao_gestor_gestorId_fkey` FOREIGN KEY (`gestorId`) REFERENCES `organizacional_gestor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_gestor` ADD CONSTRAINT `organizacional_gestor_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_gestor` ADD CONSTRAINT `organizacional_gestor_cargoId_fkey` FOREIGN KEY (`cargoId`) REFERENCES `cargos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_endereco` ADD CONSTRAINT `organizacional_endereco_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_endereco` ADD CONSTRAINT `organizacional_endereco_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_telefone` ADD CONSTRAINT `organizacional_telefone_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_telefone` ADD CONSTRAINT `organizacional_telefone_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_item` ADD CONSTRAINT `almoxarifado_item_categoriaId_fkey` FOREIGN KEY (`categoriaId`) REFERENCES `almoxarifado_categoria`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_estoque` ADD CONSTRAINT `almoxarifado_estoque_itemId_fkey` FOREIGN KEY (`itemId`) REFERENCES `almoxarifado_item`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_estoque` ADD CONSTRAINT `almoxarifado_estoque_localId_fkey` FOREIGN KEY (`localId`) REFERENCES `almoxarifado_local`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_movimento` ADD CONSTRAINT `almoxarifado_movimento_despesaId_fkey` FOREIGN KEY (`despesaId`) REFERENCES `despesas_despesas`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_movimento` ADD CONSTRAINT `almoxarifado_movimento_empenhoId_fkey` FOREIGN KEY (`empenhoId`) REFERENCES `despesas_empenho`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_movimento` ADD CONSTRAINT `almoxarifado_movimento_contratoId_fkey` FOREIGN KEY (`contratoId`) REFERENCES `contrato_pncp`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_movimento` ADD CONSTRAINT `almoxarifado_movimento_licitacaoItemId_fkey` FOREIGN KEY (`licitacaoItemId`) REFERENCES `licitacao_item`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_movimento` ADD CONSTRAINT `almoxarifado_movimento_fornecedorId_fkey` FOREIGN KEY (`fornecedorId`) REFERENCES `fornecedor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_movimento` ADD CONSTRAINT `almoxarifado_movimento_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_movimento` ADD CONSTRAINT `almoxarifado_movimento_itemId_fkey` FOREIGN KEY (`itemId`) REFERENCES `almoxarifado_item`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_movimento` ADD CONSTRAINT `almoxarifado_movimento_localId_fkey` FOREIGN KEY (`localId`) REFERENCES `almoxarifado_local`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_requisicao` ADD CONSTRAINT `almoxarifado_requisicao_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_requisicao` ADD CONSTRAINT `almoxarifado_requisicao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_requisicao_item` ADD CONSTRAINT `almoxarifado_requisicao_item_requisicaoId_fkey` FOREIGN KEY (`requisicaoId`) REFERENCES `almoxarifado_requisicao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_requisicao_item` ADD CONSTRAINT `almoxarifado_requisicao_item_itemId_fkey` FOREIGN KEY (`itemId`) REFERENCES `almoxarifado_item`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_requisicao_item` ADD CONSTRAINT `almoxarifado_requisicao_item_localId_fkey` FOREIGN KEY (`localId`) REFERENCES `almoxarifado_local`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
