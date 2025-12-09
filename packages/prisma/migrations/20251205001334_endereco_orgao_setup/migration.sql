-- AlterTable
ALTER TABLE `enderecos_orgao` ADD COLUMN `usuarioId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `enderecos_orgao` ADD CONSTRAINT `enderecos_orgao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
