/*
  Warnings:

  - Added the required column `clienteId` to the `almoxarifado_requisicao_item` table without a default value. This is not possible if the table is not empty.
  - Added the required column `localId` to the `almoxarifado_requisicao_item` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `almoxarifado_requisicao_item` ADD COLUMN `clienteId` VARCHAR(191) NOT NULL,
    ADD COLUMN `localId` VARCHAR(191) NOT NULL;

-- CreateIndex
CREATE INDEX `almoxarifado_requisicao_item_localId_idx` ON `almoxarifado_requisicao_item`(`localId`);

-- AddForeignKey
ALTER TABLE `almoxarifado_requisicao_item` ADD CONSTRAINT `almoxarifado_requisicao_item_localId_fkey` FOREIGN KEY (`localId`) REFERENCES `almoxarifado_local`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- RenameIndex
ALTER TABLE `almoxarifado_requisicao_item` RENAME INDEX `almoxarifado_requisicao_item_itemId_fkey` TO `almoxarifado_requisicao_item_itemId_idx`;

-- RenameIndex
ALTER TABLE `almoxarifado_requisicao_item` RENAME INDEX `almoxarifado_requisicao_item_requisicaoId_fkey` TO `almoxarifado_requisicao_item_requisicaoId_idx`;
