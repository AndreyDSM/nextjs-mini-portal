-- AlterTable
ALTER TABLE `despesas_empenho` MODIFY `valorEmpenhado` DECIMAL(65, 30) NOT NULL;

-- AlterTable
ALTER TABLE `despesas_liquidacao` MODIFY `valorLiquidado` DECIMAL(65, 30) NOT NULL;

-- AlterTable
ALTER TABLE `despesas_pagamento` MODIFY `valorPago` DECIMAL(65, 30) NOT NULL;
