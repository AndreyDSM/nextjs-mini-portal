-- DropForeignKey
ALTER TABLE `usuario_modulo_perfil` DROP FOREIGN KEY `usuario_modulo_perfil_usuarioId_fkey`;

-- AddForeignKey
ALTER TABLE `usuario_modulo_perfil` ADD CONSTRAINT `usuario_modulo_perfil_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
