/*
  Warnings:

  - You are about to drop the `fornecedores` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `processoId` to the `licitacao_proposta` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `contrato_pncp` DROP FOREIGN KEY `contrato_pncp_fornecedorId_fkey`;

-- DropForeignKey
ALTER TABLE `fornecedores` DROP FOREIGN KEY `fornecedores_pessoaId_fkey`;

-- DropForeignKey
ALTER TABLE `licitacao_proposta` DROP FOREIGN KEY `licitacao_proposta_fornecedorId_fkey`;

-- DropIndex
DROP INDEX `licitacao_proposta_fornecedorId_fkey` ON `licitacao_proposta`;

-- AlterTable
ALTER TABLE `licitacao_proposta` ADD COLUMN `processoId` VARCHAR(191) NOT NULL;

-- DropTable
DROP TABLE `fornecedores`;

-- CreateTable
CREATE TABLE `fornecedor` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `pessoaId` VARCHAR(191) NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `fornecedor_clienteId_pessoaId_key`(`clienteId`, `pessoaId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `licitacao_proposta_processoId_idx` ON `licitacao_proposta`(`processoId`);

-- AddForeignKey
ALTER TABLE `fornecedor` ADD CONSTRAINT `fornecedor_pessoaId_fkey` FOREIGN KEY (`pessoaId`) REFERENCES `pessoas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `licitacao_processo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_fornecedorId_fkey` FOREIGN KEY (`fornecedorId`) REFERENCES `fornecedor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `contrato_pncp` ADD CONSTRAINT `contrato_pncp_fornecedorId_fkey` FOREIGN KEY (`fornecedorId`) REFERENCES `fornecedor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
