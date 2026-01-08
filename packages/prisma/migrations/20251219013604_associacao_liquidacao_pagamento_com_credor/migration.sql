/*
  Warnings:

  - Added the required column `credorId` to the `liquidacoes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `credorId` to the `pagamentos` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `liquidacoes` ADD COLUMN `credorId` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `pagamentos` ADD COLUMN `credorId` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `liquidacoes` ADD CONSTRAINT `liquidacoes_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagamentos` ADD CONSTRAINT `pagamentos_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
