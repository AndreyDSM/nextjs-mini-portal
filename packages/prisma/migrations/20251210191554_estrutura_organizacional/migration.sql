-- CreateTable
CREATE TABLE `organizacional_orgao` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `nome` VARCHAR(191) NOT NULL,
    `sigla` VARCHAR(191) NULL,
    `descricao` VARCHAR(191) NULL,
    `competencias` VARCHAR(191) NULL,
    `baseLegal` VARCHAR(191) NULL,
    `tipo` ENUM('PREFEITURA', 'SECRETARIA', 'CAMARA', 'FUNDO', 'AUTARQUIA', 'DEPARTAMENTO', 'SETOR') NOT NULL,
    `orgaoPaiId` VARCHAR(191) NULL,
    `gestorAtualId` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `organizacional_orgao_gestorAtualId_key`(`gestorAtualId`),
    INDEX `organizacional_orgao_clienteId_idx`(`clienteId`),
    INDEX `organizacional_orgao_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `organizacional_gestor` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `nome` VARCHAR(191) NOT NULL,
    `cargo` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NULL,
    `telefone` VARCHAR(191) NULL,
    `fotoUrl` VARCHAR(191) NULL,
    `inicioGestao` DATETIME(3) NULL,
    `fimGestao` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `organizacional_gestor_clienteId_idx`(`clienteId`),
    INDEX `organizacional_gestor_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `organizacional_endereco` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `logradouro` VARCHAR(191) NOT NULL,
    `numero` VARCHAR(191) NULL,
    `complemento` VARCHAR(191) NULL,
    `bairro` VARCHAR(191) NOT NULL,
    `cidade` VARCHAR(191) NOT NULL,
    `estado` VARCHAR(191) NOT NULL,
    `cep` VARCHAR(191) NULL,
    `referencia` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `organizacional_endereco_orgaoId_idx`(`orgaoId`),
    INDEX `organizacional_endereco_clienteId_idx`(`clienteId`),
    INDEX `organizacional_endereco_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `organizacional_telefone` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `orgaoId` VARCHAR(191) NOT NULL,
    `telefone` VARCHAR(191) NOT NULL,
    `tipo` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `organizacional_telefone_orgaoId_idx`(`orgaoId`),
    INDEX `organizacional_telefone_clienteId_idx`(`clienteId`),
    INDEX `organizacional_telefone_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_GestoresHistorico` (
    `A` VARCHAR(191) NOT NULL,
    `B` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `_GestoresHistorico_AB_unique`(`A`, `B`),
    INDEX `_GestoresHistorico_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `organizacional_orgao` ADD CONSTRAINT `organizacional_orgao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_orgao` ADD CONSTRAINT `organizacional_orgao_orgaoPaiId_fkey` FOREIGN KEY (`orgaoPaiId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_orgao` ADD CONSTRAINT `organizacional_orgao_gestorAtualId_fkey` FOREIGN KEY (`gestorAtualId`) REFERENCES `organizacional_gestor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_gestor` ADD CONSTRAINT `organizacional_gestor_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_endereco` ADD CONSTRAINT `organizacional_endereco_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_endereco` ADD CONSTRAINT `organizacional_endereco_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_telefone` ADD CONSTRAINT `organizacional_telefone_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_telefone` ADD CONSTRAINT `organizacional_telefone_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `organizacional_orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_GestoresHistorico` ADD CONSTRAINT `_GestoresHistorico_A_fkey` FOREIGN KEY (`A`) REFERENCES `organizacional_gestor`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_GestoresHistorico` ADD CONSTRAINT `_GestoresHistorico_B_fkey` FOREIGN KEY (`B`) REFERENCES `organizacional_orgao`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
