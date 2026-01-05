/*
  Warnings:

  - Added the required column `atualizadoEm` to the `fornecedor` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `fornecedor` ADD COLUMN `ativo` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `atualizadoEm` DATETIME(3) NOT NULL,
    ADD COLUMN `excluidoEm` DATETIME(3) NULL;

-- CreateIndex
CREATE INDEX `fornecedor_clienteId_idx` ON `fornecedor`(`clienteId`);
