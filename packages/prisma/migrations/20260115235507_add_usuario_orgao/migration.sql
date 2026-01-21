-- CreateTable
CREATE TABLE `usuario_orgao` (
    `id` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,

    INDEX `usuario_orgao_clienteId_idx`(`clienteId`),
    UNIQUE INDEX `usuario_orgao_usuarioId_orgaoId_key`(`usuarioId`, `orgaoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `usuario_orgao` ADD CONSTRAINT `usuario_orgao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usuario_orgao` ADD CONSTRAINT `usuario_orgao_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
