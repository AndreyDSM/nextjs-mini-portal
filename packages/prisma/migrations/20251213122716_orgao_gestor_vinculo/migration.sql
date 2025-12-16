/*
  Warnings:

  - You are about to drop the `_GestoresHistorico` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `_GestoresHistorico` DROP FOREIGN KEY `_GestoresHistorico_A_fkey`;

-- DropForeignKey
ALTER TABLE `_GestoresHistorico` DROP FOREIGN KEY `_GestoresHistorico_B_fkey`;

-- DropTable
DROP TABLE `_GestoresHistorico`;

-- CreateTable
CREATE TABLE `organizacional_orgao_gestor` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `gestorId` VARCHAR(191) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `organizacional_orgao_gestor_orgaoId_idx`(`orgaoId`),
    INDEX `organizacional_orgao_gestor_gestorId_idx`(`gestorId`),
    INDEX `organizacional_orgao_gestor_clienteId_idx`(`clienteId`),
    UNIQUE INDEX `organizacional_orgao_gestor_orgaoId_gestorId_key`(`orgaoId`, `gestorId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `organizacional_orgao_gestor` ADD CONSTRAINT `organizacional_orgao_gestor_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_orgao_gestor` ADD CONSTRAINT `organizacional_orgao_gestor_gestorId_fkey` FOREIGN KEY (`gestorId`) REFERENCES `organizacional_gestor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
