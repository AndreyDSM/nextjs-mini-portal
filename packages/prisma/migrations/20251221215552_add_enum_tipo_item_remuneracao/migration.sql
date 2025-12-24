/*
  Warnings:

  - You are about to alter the column `tipo` on the `servidor_remuneracao_item` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(17))`.

*/
-- AlterTable
ALTER TABLE `servidor_remuneracao_item` MODIFY `tipo` ENUM('VENCIMENTO', 'DESCONTO', 'GRATIFICACAO') NOT NULL;
