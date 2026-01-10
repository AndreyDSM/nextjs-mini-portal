/*
  Warnings:

  - You are about to drop the column `numero` on the `despesas_empenho` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `despesas_empenho` DROP COLUMN `numero`;

-- AlterTable
ALTER TABLE `despesas_liquidacao` ADD COLUMN `numeroLiquidacao` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `despesas_pagamento` ADD COLUMN `numeroPagamento` VARCHAR(191) NULL,
    ADD COLUMN `ordemBancaria` VARCHAR(191) NULL;
