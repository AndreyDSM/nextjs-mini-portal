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
    `nome` VARCHAR(191) NOT NULL,
    `cpf_cnpj` VARCHAR(191) NOT NULL,
    `tipo_pessoa` VARCHAR(191) NOT NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    UNIQUE INDEX `credor_cpf_cnpj_key`(`cpf_cnpj`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `despesa` (
    `id` VARCHAR(191) NOT NULL,
    `exercicio` INTEGER NOT NULL,
    `data_registro` DATETIME(3) NOT NULL,
    `data_empenho` DATETIME(3) NULL,
    `data_liquidacao` DATETIME(3) NULL,
    `data_pagamento` DATETIME(3) NULL,
    `numero_empenho` VARCHAR(191) NULL,
    `numero_liquidacao` VARCHAR(191) NULL,
    `numero_pagamento` VARCHAR(191) NULL,
    `fase` ENUM('EMPENHO', 'LIQUIDACAO', 'PAGAMENTO') NOT NULL,
    `valor_empenhado` DECIMAL(65, 30) NOT NULL DEFAULT 0,
    `valor_liquidado` DECIMAL(65, 30) NOT NULL DEFAULT 0,
    `valor_pago` DECIMAL(65, 30) NOT NULL DEFAULT 0,
    `descricao` VARCHAR(191) NOT NULL,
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
    `credor_id` VARCHAR(191) NULL,
    `cpf_cnpj_favorecido` VARCHAR(191) NULL,
    `nome_favorecido` VARCHAR(191) NULL,
    `modalidade_licitacao` VARCHAR(191) NULL,
    `numero_licitacao` VARCHAR(191) NULL,
    `ano_licitacao` INTEGER NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    INDEX `despesa_exercicio_fase_data_registro_idx`(`exercicio`, `fase`, `data_registro`),
    INDEX `despesa_cpf_cnpj_favorecido_idx`(`cpf_cnpj_favorecido`),
    INDEX `despesa_orgao_superior_id_idx`(`orgao_superior_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `atualizacao_despesas` (
    `id` VARCHAR(191) NOT NULL,
    `data_ultima_carga` DATETIME(3) NOT NULL,
    `origem_sistema` VARCHAR(191) NOT NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pedidos` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `formaResposta` ENUM('EMAIL', 'PORTAL', 'CORREIO', 'PRESENCIAL') NOT NULL,
    `status` ENUM('ABERTO', 'EM_ANALISE', 'RESPONDIDO', 'DEFERIDO', 'INDEFERIDO', 'ARQUIVADO') NOT NULL,
    `protocolo` VARCHAR(191) NOT NULL,
    `prazoFinal` DATETIME(3) NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,

    INDEX `pedidos_clienteId_status_idx`(`clienteId`, `status`),
    INDEX `pedidos_clienteId_criadoEm_idx`(`clienteId`, `criadoEm`),
    UNIQUE INDEX `pedidos_clienteId_protocolo_key`(`clienteId`, `protocolo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `respostas_esic` (
    `id` VARCHAR(191) NOT NULL,
    `pedidoId` VARCHAR(191) NOT NULL,
    `texto` VARCHAR(191) NOT NULL,
    `anexoUrl` VARCHAR(191) NULL,
    `enviadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `autorId` VARCHAR(191) NULL,
    `autorPerfil` ENUM('SUPERADMIN', 'ADMIN', 'USUARIO') NULL,
    `autorNome` VARCHAR(191) NULL,

    INDEX `respostas_esic_pedidoId_idx`(`pedidoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `recursos` (
    `id` VARCHAR(191) NOT NULL,
    `pedidoId` VARCHAR(191) NOT NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `instancia` INTEGER NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `recursos_pedidoId_idx`(`pedidoId`),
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

-- AddForeignKey
ALTER TABLE `usuarios` ADD CONSTRAINT `usuarios_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cliente_modulos` ADD CONSTRAINT `cliente_modulos_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cliente_modulos` ADD CONSTRAINT `cliente_modulos_moduloId_fkey` FOREIGN KEY (`moduloId`) REFERENCES `modulos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `unidade_orcamentaria` ADD CONSTRAINT `unidade_orcamentaria_orgao_id_fkey` FOREIGN KEY (`orgao_id`) REFERENCES `orgao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesa` ADD CONSTRAINT `despesa_orgao_superior_id_fkey` FOREIGN KEY (`orgao_superior_id`) REFERENCES `orgao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesa` ADD CONSTRAINT `despesa_unidade_orc_id_fkey` FOREIGN KEY (`unidade_orc_id`) REFERENCES `unidade_orcamentaria`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesa` ADD CONSTRAINT `despesa_credor_id_fkey` FOREIGN KEY (`credor_id`) REFERENCES `credor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `respostas_esic` ADD CONSTRAINT `respostas_esic_pedidoId_fkey` FOREIGN KEY (`pedidoId`) REFERENCES `pedidos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `recursos` ADD CONSTRAINT `recursos_pedidoId_fkey` FOREIGN KEY (`pedidoId`) REFERENCES `pedidos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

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
