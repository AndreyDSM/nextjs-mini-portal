/*
  Warnings:

  - You are about to drop the column `itemId` on the `licitacao_proposta` table. All the data in the column will be lost.
  - You are about to drop the column `loteId` on the `licitacao_proposta` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[processoId,participanteId,licitacaoItemId]` on the table `licitacao_proposta` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[processoId,participanteId,licitacaoLoteId]` on the table `licitacao_proposta` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `licitacao_proposta` DROP COLUMN `itemId`,
    DROP COLUMN `loteId`,
    ADD COLUMN `situacao` ENUM('PENDENTE', 'CLASSIFICADA', 'DESCLASSIFICADA', 'VENCEDORA') NOT NULL DEFAULT 'PENDENTE';

-- CreateIndex
CREATE UNIQUE INDEX `licitacao_proposta_processoId_participanteId_licitacaoItemId_key` ON `licitacao_proposta`(`processoId`, `participanteId`, `licitacaoItemId`);

-- CreateIndex
CREATE UNIQUE INDEX `licitacao_proposta_processoId_participanteId_licitacaoLoteId_key` ON `licitacao_proposta`(`processoId`, `participanteId`, `licitacaoLoteId`);
