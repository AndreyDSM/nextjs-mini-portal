/*
  Warnings:

  - You are about to drop the `servidor_remuneracao` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `servidor_remuneracao` DROP FOREIGN KEY `servidor_remuneracao_servidorId_fkey`;

-- DropForeignKey
ALTER TABLE `servidor_remuneracao` DROP FOREIGN KEY `servidor_remuneracao_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `servidor_remuneracao_item` DROP FOREIGN KEY `servidor_remuneracao_item_remuneracaoId_fkey`;

-- DropTable
DROP TABLE `servidor_remuneracao`;

-- CreateTable
CREATE TABLE `ServidorRemuneracao` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `vinculoId` VARCHAR(191) NOT NULL,
    `ano` INTEGER NOT NULL,
    `mes` INTEGER NOT NULL,
    `remuneracaoBruta` DECIMAL(65, 30) NOT NULL,
    `descontos` DECIMAL(65, 30) NOT NULL,
    `remuneracaoLiquida` DECIMAL(65, 30) NOT NULL,
    `publicado` BOOLEAN NOT NULL DEFAULT true,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `ServidorRemuneracao_clienteId_ano_mes_idx`(`clienteId`, `ano`, `mes`),
    UNIQUE INDEX `ServidorRemuneracao_vinculoId_ano_mes_key`(`vinculoId`, `ano`, `mes`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ServidorRemuneracao` ADD CONSTRAINT `ServidorRemuneracao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ServidorRemuneracao` ADD CONSTRAINT `ServidorRemuneracao_vinculoId_fkey` FOREIGN KEY (`vinculoId`) REFERENCES `servidor_vinculo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_remuneracao_item` ADD CONSTRAINT `servidor_remuneracao_item_remuneracaoId_fkey` FOREIGN KEY (`remuneracaoId`) REFERENCES `ServidorRemuneracao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
