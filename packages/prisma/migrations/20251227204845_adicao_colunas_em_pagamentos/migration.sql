-- AlterTable
ALTER TABLE `despesas_pagamento` 
    ADD COLUMN `comprovanteUrl` VARCHAR(191) NULL,
    ADD COLUMN `contaPagamento` VARCHAR(191) NULL,
    ADD COLUMN `ordemBancaria` VARCHAR(191) NULL;
