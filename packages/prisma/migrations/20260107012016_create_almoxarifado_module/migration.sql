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
    `usuarioId` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `almoxarifado_requisicao_clienteId_idx`(`clienteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `almoxarifado_requisicao_item` (
    `id` VARCHAR(191) NOT NULL,
    `requisicaoId` VARCHAR(191) NOT NULL,
    `itemId` VARCHAR(191) NOT NULL,
    `quantidade` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `almoxarifado_item` ADD CONSTRAINT `almoxarifado_item_categoriaId_fkey` FOREIGN KEY (`categoriaId`) REFERENCES `almoxarifado_categoria`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_estoque` ADD CONSTRAINT `almoxarifado_estoque_itemId_fkey` FOREIGN KEY (`itemId`) REFERENCES `almoxarifado_item`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_estoque` ADD CONSTRAINT `almoxarifado_estoque_localId_fkey` FOREIGN KEY (`localId`) REFERENCES `almoxarifado_local`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_movimento` ADD CONSTRAINT `almoxarifado_movimento_despesaId_fkey` FOREIGN KEY (`despesaId`) REFERENCES `despesa`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_movimento` ADD CONSTRAINT `almoxarifado_movimento_empenhoId_fkey` FOREIGN KEY (`empenhoId`) REFERENCES `empenhos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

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
