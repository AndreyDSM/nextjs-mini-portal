/*
  Warnings:

  - You are about to drop the column `cpf_cnpj_favorecido` on the `despesas_despesas` table. All the data in the column will be lost.
  - You are about to drop the column `nome_favorecido` on the `despesas_despesas` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX `despesas_despesas_cpf_cnpj_favorecido_idx` ON `despesas_despesas`;

-- AlterTable
ALTER TABLE `despesas_despesas` DROP COLUMN `cpf_cnpj_favorecido`,
    DROP COLUMN `nome_favorecido`;
