/*
  Warnings:

  - You are about to drop the column `cargoId` on the `servidores` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `servidores` DROP FOREIGN KEY `servidores_cargoId_fkey`;

-- DropIndex
DROP INDEX `servidores_cargoId_fkey` ON `servidores`;

-- AlterTable
ALTER TABLE `servidores` DROP COLUMN `cargoId`;
