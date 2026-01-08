/*
  Warnings:

  - You are about to drop the column `numero_empenho` on the `despesas_despesas` table. All the data in the column will be lost.
  - Made the column `credor_id` on table `despesas_despesas` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `saldoEmpenho` to the `despesas_empenho` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoEmpenho` to the `despesas_empenho` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE `despesas_despesas` DROP FOREIGN KEY `despesas_despesas_credor_id_fkey`;

-- DropIndex
DROP INDEX `despesas_despesas_credor_id_fkey` ON `despesas_despesas`;

-- AlterTable
ALTER TABLE `despesas_despesas` DROP COLUMN `numero_empenho`,
    MODIFY `credor_id` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `despesas_empenho` ADD COLUMN `fonteRecurso` VARCHAR(191) NULL,
    ADD COLUMN `saldoEmpenho` DECIMAL(65, 30) NOT NULL,
    ADD COLUMN `tipoEmpenho` VARCHAR(191) NOT NULL,
    ADD COLUMN `unidadeGestora` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_credor_id_fkey` FOREIGN KEY (`credor_id`) REFERENCES `despesas_credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
