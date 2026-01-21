-- DropForeignKey
ALTER TABLE `almoxarifado_requisicao_item` DROP FOREIGN KEY `almoxarifado_requisicao_item_localId_fkey`;

-- AlterTable
ALTER TABLE `almoxarifado_requisicao_item` MODIFY `localId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `almoxarifado_requisicao_item` ADD CONSTRAINT `almoxarifado_requisicao_item_localId_fkey` FOREIGN KEY (`localId`) REFERENCES `almoxarifado_local`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
