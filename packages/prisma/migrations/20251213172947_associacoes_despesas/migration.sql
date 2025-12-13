/*
  Warnings:

  - You are about to drop the column `fonteRecurso` on the `pagamentos` table. All the data in the column will be lost.
  - You are about to drop the column `tipoPagamento` on the `pagamentos` table. All the data in the column will be lost.
  - Added the required column `despesaId` to the `empenhos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `numero_empenho` to the `empenhos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `numero_liquidacao` to the `liquidacoes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `numero_pagamento` to the `pagamentos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipo_pagamento` to the `pagamentos` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `atualizacao_despesas` ADD COLUMN `excluidoEm` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `empenhos` ADD COLUMN `despesaId` VARCHAR(191) NOT NULL,
    ADD COLUMN `numero_empenho` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `liquidacoes` ADD COLUMN `numero_liquidacao` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `pagamentos` DROP COLUMN `fonteRecurso`,
    DROP COLUMN `tipoPagamento`,
    ADD COLUMN `fonte_recurso` VARCHAR(191) NULL,
    ADD COLUMN `liquidacaoId` VARCHAR(191) NULL,
    ADD COLUMN `numero_pagamento` VARCHAR(191) NOT NULL,
    ADD COLUMN `tipo_pagamento` VARCHAR(191) NOT NULL;

-- AddForeignKey
ALTER TABLE `empenhos` ADD CONSTRAINT `empenhos_despesaId_fkey` FOREIGN KEY (`despesaId`) REFERENCES `despesa`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagamentos` ADD CONSTRAINT `pagamentos_liquidacaoId_fkey` FOREIGN KEY (`liquidacaoId`) REFERENCES `liquidacoes`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
