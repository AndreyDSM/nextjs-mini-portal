/*
  Warnings:

  - Added the required column `dataAtesto` to the `despesas_pagamento` table without a default value. This is not possible if the table is not empty.
  - Added the required column `liquidacaoId` to the `despesas_pagamento` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `despesas_pagamento` ADD COLUMN `dataAtesto` DATETIME(3) NOT NULL,
    ADD COLUMN `documentoFiscalId` VARCHAR(191) NULL,
    ADD COLUMN `liquidacaoId` VARCHAR(191) NOT NULL,
    ADD COLUMN `responsavelAtesto` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `despesas_pagamento_liquidacaoId_fkey` FOREIGN KEY (`liquidacaoId`) REFERENCES `despesas_liquidacao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_pagamento` ADD CONSTRAINT `despesas_pagamento_documentoFiscalId_fkey` FOREIGN KEY (`documentoFiscalId`) REFERENCES `DocumentoFiscal`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
