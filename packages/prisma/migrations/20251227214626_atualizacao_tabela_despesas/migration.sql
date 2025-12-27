/*
  Warnings:

  - You are about to drop the column `data_empenho` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `data_liquidacao` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `data_pagamento` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `fase` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `numero_empenho` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `numero_liquidacao` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `numero_pagamento` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `valor_empenhado` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `valor_liquidado` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `valor_pago` on the `despesas_despesas` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX `despesas_despesas_exercicio_fase_data_registro_idx` ON `despesas_despesas`;

-- AlterTable
ALTER TABLE `despesas_despesas` DROP COLUMN `data_empenho`,
    DROP COLUMN `data_liquidacao`,
    DROP COLUMN `data_pagamento`,
    DROP COLUMN `fase`,
    DROP COLUMN `numero_empenho`,
    DROP COLUMN `numero_liquidacao`,
    DROP COLUMN `numero_pagamento`,
    DROP COLUMN `valor_empenhado`,
    DROP COLUMN `valor_liquidado`,
    DROP COLUMN `valor_pago`,
    ADD COLUMN `contratoId` VARCHAR(191) NULL,
    ADD COLUMN `observacoes` VARCHAR(191) NULL,
    ADD COLUMN `processoId` VARCHAR(191) NULL,
    ADD COLUMN `tipoDespesa` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_contratoId_fkey` FOREIGN KEY (`contratoId`) REFERENCES `contratos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_processoId_fkey` FOREIGN KEY (`processoId`) REFERENCES `processos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
