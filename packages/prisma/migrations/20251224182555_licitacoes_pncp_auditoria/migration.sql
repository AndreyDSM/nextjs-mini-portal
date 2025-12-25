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
    `participanteId` VARCHAR(191) NOT NULL,
    `itemId` VARCHAR(191) NULL,
    `loteId` VARCHAR(191) NULL,
    `valor` DECIMAL(15, 2) NOT NULL,
    `vencedora` BOOLEAN NOT NULL DEFAULT false,
    `criadaEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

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
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_participanteId_fkey` FOREIGN KEY (`participanteId`) REFERENCES `licitacao_participante`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_itemId_fkey` FOREIGN KEY (`itemId`) REFERENCES `licitacao_item`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_loteId_fkey` FOREIGN KEY (`loteId`) REFERENCES `licitacao_lote`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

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
ALTER TABLE `contrato_aditivo_pncp` ADD CONSTRAINT `contrato_aditivo_pncp_contratoId_fkey` FOREIGN KEY (`contratoId`) REFERENCES `contrato_pncp`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
