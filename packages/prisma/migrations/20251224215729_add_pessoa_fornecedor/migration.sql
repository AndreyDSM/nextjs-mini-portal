/*
  Warnings:

  - You are about to drop the column `atualizado_em` on the `credor` table. All the data in the column will be lost.
  - You are about to drop the column `cpf_cnpj` on the `credor` table. All the data in the column will be lost.
  - You are about to drop the column `criado_em` on the `credor` table. All the data in the column will be lost.
  - You are about to drop the column `nome` on the `credor` table. All the data in the column will be lost.
  - You are about to drop the column `tipo_pessoa` on the `credor` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[clienteId,pessoaId]` on the table `credor` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `atualizadoEm` to the `contrato_pncp` table without a default value. This is not possible if the table is not empty.
  - Added the required column `atualizadoEm` to the `credor` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pessoaId` to the `credor` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `credor_cpf_cnpj_key` ON `credor`;

-- AlterTable
ALTER TABLE `contrato_pncp` ADD COLUMN `atualizadoEm` DATETIME(3) NOT NULL,
    ADD COLUMN `fornecedorId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `credor` DROP COLUMN `atualizado_em`,
    DROP COLUMN `cpf_cnpj`,
    DROP COLUMN `criado_em`,
    DROP COLUMN `nome`,
    DROP COLUMN `tipo_pessoa`,
    ADD COLUMN `atualizadoEm` DATETIME(3) NOT NULL,
    ADD COLUMN `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `pessoaId` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `licitacao_proposta` ADD COLUMN `fornecedorId` VARCHAR(191) NULL;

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
CREATE TABLE `fornecedores` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `pessoaId` VARCHAR(191) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `fornecedores_clienteId_pessoaId_key`(`clienteId`, `pessoaId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `contrato_pncp_fornecedorId_idx` ON `contrato_pncp`(`fornecedorId`);

-- CreateIndex
CREATE UNIQUE INDEX `credor_clienteId_pessoaId_key` ON `credor`(`clienteId`, `pessoaId`);

-- AddForeignKey
ALTER TABLE `credor` ADD CONSTRAINT `credor_pessoaId_fkey` FOREIGN KEY (`pessoaId`) REFERENCES `pessoas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `fornecedores` ADD CONSTRAINT `fornecedores_pessoaId_fkey` FOREIGN KEY (`pessoaId`) REFERENCES `pessoas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_fornecedorId_fkey` FOREIGN KEY (`fornecedorId`) REFERENCES `fornecedores`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `contrato_pncp` ADD CONSTRAINT `contrato_pncp_fornecedorId_fkey` FOREIGN KEY (`fornecedorId`) REFERENCES `fornecedores`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
