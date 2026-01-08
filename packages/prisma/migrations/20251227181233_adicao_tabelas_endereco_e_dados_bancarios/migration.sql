/*
  Warnings:

  - Added the required column `credorId` to the `despesas_liquidacao` table without a default value. This is not possible if the table is not empty.
  - Added the required column `credorId` to the `despesas_pagamento` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `despesas_credor` ADD COLUMN `ativo` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `inscricaoEstadual` VARCHAR(191) NULL,
    ADD COLUMN `inscricaoMunicipal` VARCHAR(191) NULL,
    ADD COLUMN `nomeFantasia` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `despesas_liquidacao` ADD COLUMN `credorId` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `despesas_pagamento` ADD COLUMN `credorId` VARCHAR(191) NOT NULL;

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

-- AddForeignKey
ALTER TABLE `despesas_liquidacao` ADD CONSTRAINT `despesas_liquidacao_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `despesas_credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `despesas_pagamento_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `despesas_credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `dados_bancarios` ADD CONSTRAINT `dados_bancarios_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `dados_bancarios` ADD CONSTRAINT `dados_bancarios_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `dados_bancarios` ADD CONSTRAINT `dados_bancarios_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `despesas_credor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `enderecos` ADD CONSTRAINT `enderecos_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `enderecos` ADD CONSTRAINT `enderecos_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `enderecos` ADD CONSTRAINT `enderecos_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `despesas_credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
