/*
  Warnings:

  - You are about to drop the column `cargo` on the `organizacional_gestor` table. All the data in the column will be lost.
  - Added the required column `cargoId` to the `organizacional_gestor` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `organizacional_gestor` DROP COLUMN `cargo`,
    ADD COLUMN `cargoId` VARCHAR(191) NOT NULL;

-- CreateTable
CREATE TABLE `servidores` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `cpf` VARCHAR(191) NULL,
    `matricula` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,

    INDEX `servidores_clienteId_idx`(`clienteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `servidor_vinculo` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `servidorId` VARCHAR(191) NOT NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `cargoId` VARCHAR(191) NOT NULL,
    `tipoVinculo` ENUM('EFETIVO', 'COMISSIONADO', 'TEMPORARIO', 'ESTAGIARIO', 'APOSENTADO', 'PENSIONISTA') NOT NULL,
    `cargaHoraria` INTEGER NULL,
    `inicio` DATETIME(3) NOT NULL,
    `fim` DATETIME(3) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,

    INDEX `servidor_vinculo_clienteId_idx`(`clienteId`),
    INDEX `servidor_vinculo_servidorId_idx`(`servidorId`),
    INDEX `servidor_vinculo_orgaoId_idx`(`orgaoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `servidor_remuneracao` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `servidorId` VARCHAR(191) NOT NULL,
    `ano` INTEGER NOT NULL,
    `mes` INTEGER NOT NULL,
    `remuneracaoBruta` DECIMAL(65, 30) NOT NULL,
    `descontos` DECIMAL(65, 30) NOT NULL,
    `remuneracaoLiquida` DECIMAL(65, 30) NOT NULL,
    `publicado` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `servidor_remuneracao_clienteId_ano_mes_idx`(`clienteId`, `ano`, `mes`),
    UNIQUE INDEX `servidor_remuneracao_servidorId_ano_mes_key`(`servidorId`, `ano`, `mes`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `servidor_remuneracao_item` (
    `id` VARCHAR(191) NOT NULL,
    `remuneracaoId` VARCHAR(191) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `valor` DECIMAL(65, 30) NOT NULL,

    INDEX `servidor_remuneracao_item_remuneracaoId_idx`(`remuneracaoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `organizacional_cargo` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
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

    INDEX `organizacional_cargo_clienteId_idx`(`clienteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `organizacional_gestor_cargoId_idx` ON `organizacional_gestor`(`cargoId`);

-- AddForeignKey
ALTER TABLE `servidor_vinculo` ADD CONSTRAINT `servidor_vinculo_servidorId_fkey` FOREIGN KEY (`servidorId`) REFERENCES `servidores`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_vinculo` ADD CONSTRAINT `servidor_vinculo_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_vinculo` ADD CONSTRAINT `servidor_vinculo_cargoId_fkey` FOREIGN KEY (`cargoId`) REFERENCES `organizacional_cargo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_remuneracao` ADD CONSTRAINT `servidor_remuneracao_servidorId_fkey` FOREIGN KEY (`servidorId`) REFERENCES `servidores`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_remuneracao_item` ADD CONSTRAINT `servidor_remuneracao_item_remuneracaoId_fkey` FOREIGN KEY (`remuneracaoId`) REFERENCES `servidor_remuneracao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_gestor` ADD CONSTRAINT `organizacional_gestor_cargoId_fkey` FOREIGN KEY (`cargoId`) REFERENCES `organizacional_cargo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
