/*
  Warnings:

  - You are about to drop the column `endereco` on the `fale_conosco_config` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[clienteId]` on the table `fale_conosco_config` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `atualizadoEm` to the `telefones_fc` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `fale_conosco_config` DROP COLUMN `endereco`;

-- AlterTable
ALTER TABLE `telefones_fc` ADD COLUMN `atualizadoEm` DATETIME(3) NOT NULL,
    ADD COLUMN `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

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
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `enderecos_orgao_clienteId_key`(`clienteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `fale_conosco_config_clienteId_key` ON `fale_conosco_config`(`clienteId`);

-- AddForeignKey
ALTER TABLE `enderecos_orgao` ADD CONSTRAINT `enderecos_orgao_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
