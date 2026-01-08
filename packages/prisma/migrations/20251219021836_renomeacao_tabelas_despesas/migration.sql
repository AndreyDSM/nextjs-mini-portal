/*
  Warnings:

  - You are about to drop the `credor` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `despesa` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `empenhos` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `liquidacoes` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `pagamentos` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `credor` DROP FOREIGN KEY `credor_clienteId_fkey`;

-- DropForeignKey
ALTER TABLE `credor` DROP FOREIGN KEY `credor_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `despesa` DROP FOREIGN KEY `despesa_clienteId_fkey`;

-- DropForeignKey
ALTER TABLE `despesa` DROP FOREIGN KEY `despesa_credor_id_fkey`;

-- DropForeignKey
ALTER TABLE `despesa` DROP FOREIGN KEY `despesa_orgao_superior_id_fkey`;

-- DropForeignKey
ALTER TABLE `despesa` DROP FOREIGN KEY `despesa_unidade_orc_id_fkey`;

-- DropForeignKey
ALTER TABLE `despesa` DROP FOREIGN KEY `despesa_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `empenhos` DROP FOREIGN KEY `empenhos_clienteId_fkey`;

-- DropForeignKey
ALTER TABLE `empenhos` DROP FOREIGN KEY `empenhos_credorId_fkey`;

-- DropForeignKey
ALTER TABLE `empenhos` DROP FOREIGN KEY `empenhos_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `liquidacoes` DROP FOREIGN KEY `liquidacoes_clienteId_fkey`;

-- DropForeignKey
ALTER TABLE `liquidacoes` DROP FOREIGN KEY `liquidacoes_empenhoId_fkey`;

-- DropForeignKey
ALTER TABLE `liquidacoes` DROP FOREIGN KEY `liquidacoes_usuarioId_fkey`;

ALTER TABLE `liquidacoes` DROP FOREIGN KEY `liquidacoes_credorId_fkey`;

-- DropForeignKey
ALTER TABLE `pagamentos` DROP FOREIGN KEY `pagamentos_clienteId_fkey`;

-- DropForeignKey
ALTER TABLE `pagamentos` DROP FOREIGN KEY `pagamentos_empenhoId_fkey`;

-- DropForeignKey
ALTER TABLE `pagamentos` DROP FOREIGN KEY `pagamentos_usuarioId_fkey`;

ALTER TABLE `pagamentos` DROP FOREIGN KEY `pagamentos_credorId_fkey`;

-- DropTable
DROP TABLE `credor`;

-- DropTable
DROP TABLE `despesa`;

-- DropTable
DROP TABLE `empenhos`;

-- DropTable
DROP TABLE `liquidacoes`;

-- DropTable
DROP TABLE `pagamentos`;

-- CreateTable
CREATE TABLE `despesas_credor` (
    `id` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `cpf_cnpj` VARCHAR(191) NOT NULL,
    `tipo_pessoa` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,

    UNIQUE INDEX `despesas_credor_cpf_cnpj_key`(`cpf_cnpj`),
    INDEX `despesas_credor_clienteId_idx`(`clienteId`),
    INDEX `despesas_credor_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `despesas_despesas` (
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
    `credor_id` VARCHAR(191) NULL,
    `cpf_cnpj_favorecido` VARCHAR(191) NULL,
    `nome_favorecido` VARCHAR(191) NULL,
    `modalidade_licitacao` VARCHAR(191) NULL,
    `numero_licitacao` VARCHAR(191) NULL,
    `ano_licitacao` INTEGER NULL,
    `criado_em` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizado_em` DATETIME(3) NOT NULL,

    INDEX `despesas_despesas_exercicio_fase_data_registro_idx`(`exercicio`, `fase`, `data_registro`),
    INDEX `despesas_despesas_cpf_cnpj_favorecido_idx`(`cpf_cnpj_favorecido`),
    INDEX `despesas_despesas_orgao_superior_id_idx`(`orgao_superior_id`),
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
    `valorEmpenhado` DOUBLE NOT NULL,
    `dataEmpenho` DATETIME(3) NOT NULL,
    `credorId` VARCHAR(191) NOT NULL,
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
    `dataLiquidacao` DATETIME(3) NOT NULL,
    `valorLiquidado` DOUBLE NOT NULL,
    `descricao` VARCHAR(191) NULL,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `despesas_liquidacao_clienteId_idx`(`clienteId`),
    INDEX `despesas_liquidacao_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `despesas_pagamento` (
    `id` VARCHAR(191) NOT NULL,
    `empenhoId` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `dataPagamento` DATETIME(3) NOT NULL,
    `valorPago` DOUBLE NOT NULL,
    `tipoPagamento` VARCHAR(191) NOT NULL,
    `fonteRecurso` VARCHAR(191) NULL,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `despesas_pagamento_clienteId_idx`(`clienteId`),
    INDEX `despesas_pagamento_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `despesas_credor` ADD CONSTRAINT `despesas_credor_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_credor` ADD CONSTRAINT `despesas_credor_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_orgao_superior_id_fkey` FOREIGN KEY (`orgao_superior_id`) REFERENCES `orgao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_unidade_orc_id_fkey` FOREIGN KEY (`unidade_orc_id`) REFERENCES `unidade_orcamentaria`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_credor_id_fkey` FOREIGN KEY (`credor_id`) REFERENCES `despesas_credor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_empenho` ADD CONSTRAINT `despesas_empenho_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_empenho` ADD CONSTRAINT `despesas_empenho_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_empenho` ADD CONSTRAINT `despesas_empenho_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `despesas_credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_liquidacao` ADD CONSTRAINT `despesas_liquidacao_empenhoId_fkey` FOREIGN KEY (`empenhoId`) REFERENCES `despesas_empenho`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_liquidacao` ADD CONSTRAINT `despesas_liquidacao_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_liquidacao` ADD CONSTRAINT `despesas_liquidacao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `despesas_pagamento_empenhoId_fkey` FOREIGN KEY (`empenhoId`) REFERENCES `despesas_empenho`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `despesas_pagamento_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `despesas_pagamento_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
