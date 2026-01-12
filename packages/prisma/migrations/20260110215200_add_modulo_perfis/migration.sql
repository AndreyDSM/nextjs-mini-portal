/*
  Warnings:

  - The values [GESTOR,ALMOXARIFE] on the enum `usuarios_perfil` will be removed. If these variants are still used in the database, this will fail.
  - A unique constraint covering the columns `[codigo]` on the table `modulos` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `codigo` to the `modulos` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `modulos_nome_key` ON `modulos`;

-- AlterTable
ALTER TABLE `modulos` ADD COLUMN `codigo` VARCHAR(191) NOT NULL,
    ADD COLUMN `descricao` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `usuarios` MODIFY `perfil` ENUM('SUPERADMIN', 'ADMIN', 'USUARIO') NOT NULL DEFAULT 'USUARIO';

-- CreateTable
CREATE TABLE `modulo_perfil` (
    `id` VARCHAR(191) NOT NULL,
    `moduloId` VARCHAR(191) NOT NULL,
    `codigo` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `descricao` VARCHAR(191) NULL,

    UNIQUE INDEX `modulo_perfil_moduloId_codigo_key`(`moduloId`, `codigo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usuario_modulo_perfil` (
    `id` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `moduloId` VARCHAR(191) NOT NULL,
    `perfilId` VARCHAR(191) NOT NULL,

    INDEX `usuario_modulo_perfil_usuarioId_idx`(`usuarioId`),
    INDEX `usuario_modulo_perfil_moduloId_idx`(`moduloId`),
    UNIQUE INDEX `usuario_modulo_perfil_usuarioId_moduloId_perfilId_key`(`usuarioId`, `moduloId`, `perfilId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `modulos_codigo_key` ON `modulos`(`codigo`);

-- AddForeignKey
ALTER TABLE `modulo_perfil` ADD CONSTRAINT `modulo_perfil_moduloId_fkey` FOREIGN KEY (`moduloId`) REFERENCES `modulos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usuario_modulo_perfil` ADD CONSTRAINT `usuario_modulo_perfil_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usuario_modulo_perfil` ADD CONSTRAINT `usuario_modulo_perfil_moduloId_fkey` FOREIGN KEY (`moduloId`) REFERENCES `modulos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usuario_modulo_perfil` ADD CONSTRAINT `usuario_modulo_perfil_perfilId_fkey` FOREIGN KEY (`perfilId`) REFERENCES `modulo_perfil`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
