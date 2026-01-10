/*
  Warnings:

  - You are about to drop the column `orgao_superior_id` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `clienteId` on the `enderecos` table. All the data in the column will be lost.
  - You are about to drop the column `credorId` on the `enderecos` table. All the data in the column will be lost.
  - You are about to drop the column `entidade_id` on the `enderecos` table. All the data in the column will be lost.
  - You are about to drop the column `entidade_tipo` on the `enderecos` table. All the data in the column will be lost.
  - You are about to drop the column `usuarioId` on the `enderecos` table. All the data in the column will be lost.
  - You are about to drop the `enderecos_orgao` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `organizacional_endereco` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `orgao` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `unidade_orcamentaria` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `entidadeId` to the `enderecos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `entidadeTipo` to the `enderecos` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `despesas_despesas` DROP FOREIGN KEY `despesas_despesas_orgao_superior_id_fkey`;

-- DropForeignKey
ALTER TABLE `despesas_despesas` DROP FOREIGN KEY `despesas_despesas_unidade_orc_id_fkey`;

-- DropForeignKey
ALTER TABLE `enderecos` DROP FOREIGN KEY `enderecos_clienteId_fkey`;

-- DropForeignKey
ALTER TABLE `enderecos` DROP FOREIGN KEY `enderecos_credorId_fkey`;

-- DropForeignKey
ALTER TABLE `enderecos` DROP FOREIGN KEY `enderecos_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `enderecos_orgao` DROP FOREIGN KEY `enderecos_orgao_clienteId_fkey`;

-- DropForeignKey
ALTER TABLE `enderecos_orgao` DROP FOREIGN KEY `enderecos_orgao_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `organizacional_endereco` DROP FOREIGN KEY `organizacional_endereco_orgaoId_fkey`;

-- DropForeignKey
ALTER TABLE `organizacional_endereco` DROP FOREIGN KEY `organizacional_endereco_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `unidade_orcamentaria` DROP FOREIGN KEY `unidade_orcamentaria_orgao_id_fkey`;

-- DropIndex
DROP INDEX `despesas_despesas_orgao_superior_id_idx` ON `despesas_despesas`;

-- DropIndex
DROP INDEX `despesas_despesas_unidade_orc_id_fkey` ON `despesas_despesas`;

-- DropIndex
DROP INDEX `enderecos_clienteId_fkey` ON `enderecos`;

-- DropIndex
DROP INDEX `enderecos_credorId_fkey` ON `enderecos`;

-- DropIndex
DROP INDEX `enderecos_entidade_tipo_entidade_id_idx` ON `enderecos`;

-- DropIndex
DROP INDEX `enderecos_usuarioId_fkey` ON `enderecos`;

-- AlterTable
ALTER TABLE `despesas_despesas` DROP COLUMN `orgao_superior_id`,
    ADD COLUMN `orgaoSuperiorId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `enderecos` DROP COLUMN `clienteId`,
    DROP COLUMN `credorId`,
    DROP COLUMN `entidade_id`,
    DROP COLUMN `entidade_tipo`,
    DROP COLUMN `usuarioId`,
    ADD COLUMN `entidadeId` VARCHAR(191) NOT NULL,
    ADD COLUMN `entidadeTipo` ENUM('CLIENTE', 'ORGAO', 'USUARIO', 'CREDOR', 'FORNECEDOR') NOT NULL;

-- DropTable
DROP TABLE `enderecos_orgao`;

-- DropTable
DROP TABLE `organizacional_endereco`;

-- DropTable
DROP TABLE `orgao`;

-- DropTable
DROP TABLE `unidade_orcamentaria`;

-- CreateTable
CREATE TABLE `UnidadeOrcamentaria` (
    `id` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `UnidadeOrcamentaria_codigo_key`(`codigo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `despesas_despesas_orgaoSuperiorId_idx` ON `despesas_despesas`(`orgaoSuperiorId`);

-- CreateIndex
CREATE INDEX `enderecos_entidadeTipo_entidadeId_idx` ON `enderecos`(`entidadeTipo`, `entidadeId`);

-- AddForeignKey
ALTER TABLE `UnidadeOrcamentaria` ADD CONSTRAINT `UnidadeOrcamentaria_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_orgaoSuperiorId_fkey` FOREIGN KEY (`orgaoSuperiorId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_unidade_orc_id_fkey` FOREIGN KEY (`unidade_orc_id`) REFERENCES `UnidadeOrcamentaria`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
