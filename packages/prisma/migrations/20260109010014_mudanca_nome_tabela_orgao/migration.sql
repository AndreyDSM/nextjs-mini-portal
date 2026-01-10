/*
  Warnings:

  - You are about to drop the `organizacional_orgao` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `UnidadeOrcamentaria` DROP FOREIGN KEY `UnidadeOrcamentaria_orgaoId_fkey`;

-- DropForeignKey
ALTER TABLE `almoxarifado_requisicao` DROP FOREIGN KEY `almoxarifado_requisicao_orgaoId_fkey`;

-- DropForeignKey
ALTER TABLE `despesas_despesas` DROP FOREIGN KEY `despesas_despesas_orgaoSuperiorId_fkey`;

-- DropForeignKey
ALTER TABLE `licitacao_processo` DROP FOREIGN KEY `licitacao_processo_orgaoId_fkey`;

-- DropForeignKey
ALTER TABLE `organizacional_orgao` DROP FOREIGN KEY `organizacional_orgao_gestorAtualId_fkey`;

-- DropForeignKey
ALTER TABLE `organizacional_orgao` DROP FOREIGN KEY `organizacional_orgao_orgaoPaiId_fkey`;

-- DropForeignKey
ALTER TABLE `organizacional_orgao` DROP FOREIGN KEY `organizacional_orgao_usuarioId_fkey`;

-- DropForeignKey
ALTER TABLE `organizacional_orgao_gestor` DROP FOREIGN KEY `organizacional_orgao_gestor_orgaoId_fkey`;

-- DropForeignKey
ALTER TABLE `organizacional_telefone` DROP FOREIGN KEY `organizacional_telefone_orgaoId_fkey`;

-- DropForeignKey
ALTER TABLE `servidor_vinculo` DROP FOREIGN KEY `servidor_vinculo_orgaoId_fkey`;

-- DropIndex
DROP INDEX `UnidadeOrcamentaria_orgaoId_fkey` ON `UnidadeOrcamentaria`;

-- DropIndex
DROP INDEX `almoxarifado_requisicao_orgaoId_fkey` ON `almoxarifado_requisicao`;

-- DropIndex
DROP INDEX `licitacao_processo_orgaoId_fkey` ON `licitacao_processo`;

-- DropTable
DROP TABLE `organizacional_orgao`;

-- CreateTable
CREATE TABLE `orgao` (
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
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `excluidoEm` DATETIME(3) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    UNIQUE INDEX `orgao_gestorAtualId_key`(`gestorAtualId`),
    INDEX `orgao_clienteId_idx`(`clienteId`),
    INDEX `orgao_usuarioId_idx`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `UnidadeOrcamentaria` ADD CONSTRAINT `UnidadeOrcamentaria_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `despesas_despesas` ADD CONSTRAINT `despesas_despesas_orgaoSuperiorId_fkey` FOREIGN KEY (`orgaoSuperiorId`) REFERENCES `orgao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `licitacao_processo` ADD CONSTRAINT `licitacao_processo_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `servidor_vinculo` ADD CONSTRAINT `servidor_vinculo_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `orgao` ADD CONSTRAINT `orgao_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `orgao` ADD CONSTRAINT `orgao_orgaoPaiId_fkey` FOREIGN KEY (`orgaoPaiId`) REFERENCES `orgao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `orgao` ADD CONSTRAINT `orgao_gestorAtualId_fkey` FOREIGN KEY (`gestorAtualId`) REFERENCES `organizacional_gestor`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_orgao_gestor` ADD CONSTRAINT `organizacional_orgao_gestor_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `organizacional_telefone` ADD CONSTRAINT `organizacional_telefone_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `almoxarifado_requisicao` ADD CONSTRAINT `almoxarifado_requisicao_orgaoId_fkey` FOREIGN KEY (`orgaoId`) REFERENCES `orgao`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
