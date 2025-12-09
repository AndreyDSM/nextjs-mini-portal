/*
  Warnings:

  - You are about to drop the column `emailDestino` on the `fale_conosco_config` table. All the data in the column will be lost.
  - You are about to drop the column `mensagemAutomatica` on the `fale_conosco_config` table. All the data in the column will be lost.
  - You are about to drop the `pedidos` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `recursos` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `respostas_esic` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `clienteId` to the `credor` table without a default value. This is not possible if the table is not empty.
  - Added the required column `usuarioId` to the `credor` table without a default value. This is not possible if the table is not empty.
  - Added the required column `clienteId` to the `despesa` table without a default value. This is not possible if the table is not empty.
  - Added the required column `clienteId` to the `fale_conosco_config` table without a default value. This is not possible if the table is not empty.
  - Added the required column `email` to the `fale_conosco_config` table without a default value. This is not possible if the table is not empty.
  - Made the column `clienteId` on table `faqs` required. This step will fail if there are existing NULL values in that column.
  - Made the column `usuarioId` on table `faqs` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `faqs` DROP FOREIGN KEY `faqs_clienteId_fkey`;

-- DropForeignKey
ALTER TABLE `faqs` DROP FOREIGN KEY `faqs_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `recursos` DROP FOREIGN KEY `recursos_pedidoId_fkey`;

-- DropForeignKey
ALTER TABLE `respostas_esic` DROP FOREIGN KEY `respostas_esic_pedidoId_fkey`;

-- DropIndex
DROP INDEX `faqs_clienteId_fkey` ON `faqs`;

-- DropIndex
DROP INDEX `faqs_usuarioId_fkey` ON `faqs`;

-- AlterTable
ALTER TABLE `credor` ADD COLUMN `clienteId` VARCHAR(191) NOT NULL,
    ADD COLUMN `usuarioId` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `despesa` ADD COLUMN `clienteId` VARCHAR(191) NOT NULL,
    ADD COLUMN `usuarioId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `fale_conosco_config` DROP COLUMN `emailDestino`,
    DROP COLUMN `mensagemAutomatica`,
    ADD COLUMN `clienteId` VARCHAR(191) NOT NULL,
    ADD COLUMN `email` VARCHAR(191) NOT NULL,
    ADD COLUMN `usuarioId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `faqs` MODIFY `clienteId` VARCHAR(191) NOT NULL,
    MODIFY `usuarioId` VARCHAR(191) NOT NULL;

-- DropTable
DROP TABLE `pedidos`;

-- DropTable
DROP TABLE `recursos`;

-- DropTable
DROP TABLE `respostas_esic`;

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
CREATE TABLE `empenhos` (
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

    INDEX `empenhos_clienteId_idx`(`clienteId`),
    INDEX `empenhos_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `liquidacoes` (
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

    INDEX `liquidacoes_clienteId_idx`(`clienteId`),
    INDEX `liquidacoes_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pagamentos` (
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

    INDEX `pagamentos_clienteId_idx`(`clienteId`),
    INDEX `pagamentos_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `credor_clienteId_idx` ON `credor`(`clienteId`);

-- CreateIndex
CREATE INDEX `credor_usuarioId_idx` ON `credor`(`usuarioId`);

-- AddForeignKey
ALTER TABLE `credor` ADD CONSTRAINT `credor_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `credor` ADD CONSTRAINT `credor_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesa` ADD CONSTRAINT `despesa_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesa` ADD CONSTRAINT `despesa_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `esic_respostas` ADD CONSTRAINT `esic_respostas_pedidoId_fkey` FOREIGN KEY (`pedidoId`) REFERENCES `esic_pedidos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `esic_recursos` ADD CONSTRAINT `esic_recursos_pedidoId_fkey` FOREIGN KEY (`pedidoId`) REFERENCES `esic_pedidos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `faqs` ADD CONSTRAINT `faqs_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `faqs` ADD CONSTRAINT `faqs_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fale_conosco_config` ADD CONSTRAINT `fale_conosco_config_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fale_conosco_config` ADD CONSTRAINT `fale_conosco_config_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `empenhos` ADD CONSTRAINT `empenhos_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `empenhos` ADD CONSTRAINT `empenhos_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `empenhos` ADD CONSTRAINT `empenhos_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `liquidacoes` ADD CONSTRAINT `liquidacoes_empenhoId_fkey` FOREIGN KEY (`empenhoId`) REFERENCES `empenhos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `liquidacoes` ADD CONSTRAINT `liquidacoes_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `liquidacoes` ADD CONSTRAINT `liquidacoes_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagamentos` ADD CONSTRAINT `pagamentos_empenhoId_fkey` FOREIGN KEY (`empenhoId`) REFERENCES `empenhos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagamentos` ADD CONSTRAINT `pagamentos_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagamentos` ADD CONSTRAINT `pagamentos_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
