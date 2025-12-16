-- AlterTable
ALTER TABLE `organizacional_orgao_gestor` ADD COLUMN `usuarioId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `organizacional_orgao_gestor` ADD CONSTRAINT `organizacional_orgao_gestor_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
