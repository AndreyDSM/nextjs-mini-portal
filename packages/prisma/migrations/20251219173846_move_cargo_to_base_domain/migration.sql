/*
  Warnings:

  - You are about to drop the `organizacional_cargo` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `organizacional_gestor` DROP FOREIGN KEY `organizacional_gestor_cargoId_fkey`;

-- DropForeignKey
ALTER TABLE `servidor_vinculo` DROP FOREIGN KEY `servidor_vinculo_cargoId_fkey`;

-- DropIndex
DROP INDEX `servidor_vinculo_cargoId_fkey` ON `servidor_vinculo`;

-- DropTable
DROP TABLE `organizacional_cargo`;

-- CreateTable
CREATE TABLE `cargos` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `nome` VARCHAR(191) NOT NULL,
    `simbolo` VARCHAR(191) NULL,
    `tipo` ENUM('EFETIVO', 'COMISSIONADO', 'ELETIVO', 'TEMPORARIO') NOT NULL,
    `atribuicoes` VARCHAR(191) NULL,
    `baseLegal` VARCHAR(191) NULL,
    `cargaHoraria` INTEGER NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `cargos_clienteId_idx`(`clienteId`),
    INDEX `cargos_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `servidor_vinculo` ADD CONSTRAINT `servidor_vinculo_cargoId_fkey` FOREIGN KEY (`cargoId`) REFERENCES `cargos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cargos` ADD CONSTRAINT `cargos_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_gestor` ADD CONSTRAINT `organizacional_gestor_cargoId_fkey` FOREIGN KEY (`cargoId`) REFERENCES `cargos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
