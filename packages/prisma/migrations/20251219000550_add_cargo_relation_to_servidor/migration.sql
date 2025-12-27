/*
  Warnings:

  - Added the required column `cargoId` to the `servidores` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `servidor_remuneracao` ADD COLUMN `usuarioId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `servidor_vinculo` ADD COLUMN `usuarioId` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `servidores` ADD COLUMN `cargoId` VARCHAR(191) NOT NULL,
    ADD COLUMN `usuarioId` VARCHAR(191) NULL;

-- CreateIndex
CREATE INDEX `servidor_remuneracao_usuarioId_idx` ON `servidor_remuneracao`(`usuarioId`);

-- CreateIndex
CREATE INDEX `servidor_vinculo_usuarioId_idx` ON `servidor_vinculo`(`usuarioId`);

-- CreateIndex
CREATE INDEX `servidores_usuarioId_idx` ON `servidores`(`usuarioId`);

-- AddForeignKey
ALTER TABLE `servidores` ADD CONSTRAINT `servidores_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidores` ADD CONSTRAINT `servidores_cargoId_fkey` FOREIGN KEY (`cargoId`) REFERENCES `organizacional_cargo`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_vinculo` ADD CONSTRAINT `servidor_vinculo_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_remuneracao` ADD CONSTRAINT `servidor_remuneracao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
