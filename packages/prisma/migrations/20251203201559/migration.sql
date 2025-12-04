/*
  Warnings:

  - You are about to drop the column `criadoPor` on the `faqs` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `faqs` DROP FOREIGN KEY `faqs_criadoPor_fkey`;

-- DropIndex
DROP INDEX `faqs_criadoPor_fkey` ON `faqs`;

-- AlterTable
ALTER TABLE `faqs` DROP COLUMN `criadoPor`,
    ADD COLUMN `clienteId` VARCHAR(191) NULL,
    ADD COLUMN `usuarioId` VARCHAR(191) NULL;

-- CreateTable
CREATE TABLE `fale_conosco_config` (
    `id` VARCHAR(191) NOT NULL,
    `emailDestino` VARCHAR(191) NOT NULL,
    `endereco` VARCHAR(191) NULL,
    `mensagemAutomatica` VARCHAR(191) NULL,
    `horarioAtendimento` VARCHAR(191) NULL,
    `excluidoEm` DATETIME(3) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `telefones_fc` (
    `id` VARCHAR(191) NOT NULL,
    `numero` VARCHAR(191) NOT NULL,
    `tipo` ENUM('CELULAR', 'FIXO') NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `faleConoscoConfigId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `faqs` ADD CONSTRAINT `faqs_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `faqs` ADD CONSTRAINT `faqs_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `telefones_fc` ADD CONSTRAINT `telefones_fc_faleConoscoConfigId_fkey` FOREIGN KEY (`faleConoscoConfigId`) REFERENCES `fale_conosco_config`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
