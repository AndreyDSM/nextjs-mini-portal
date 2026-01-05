-- DropForeignKey
ALTER TABLE `licitacao_proposta` DROP FOREIGN KEY `licitacao_proposta_itemId_fkey`;

-- DropForeignKey
ALTER TABLE `licitacao_proposta` DROP FOREIGN KEY `licitacao_proposta_loteId_fkey`;

-- DropIndex
DROP INDEX `licitacao_proposta_itemId_fkey` ON `licitacao_proposta`;

-- DropIndex
DROP INDEX `licitacao_proposta_loteId_fkey` ON `licitacao_proposta`;

-- AlterTable
ALTER TABLE `licitacao_proposta` ADD COLUMN `licitacaoItemId` VARCHAR(191) NULL,
    ADD COLUMN `licitacaoLoteId` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_licitacaoItemId_fkey` FOREIGN KEY (`licitacaoItemId`) REFERENCES `licitacao_item`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_proposta` ADD CONSTRAINT `licitacao_proposta_licitacaoLoteId_fkey` FOREIGN KEY (`licitacaoLoteId`) REFERENCES `licitacao_lote`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
