/*
  Warnings:

  - Added the required column `clienteId` to the `despesa` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `credor` ADD COLUMN `excluidoEm` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `despesa` ADD COLUMN `clienteId` VARCHAR(191) NOT NULL,
    ADD COLUMN `usuarioId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `despesa` ADD CONSTRAINT `despesa_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesa` ADD CONSTRAINT `despesa_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
