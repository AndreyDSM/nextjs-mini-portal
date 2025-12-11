-- AlterTable
ALTER TABLE `organizacional_endereco` ADD COLUMN `ativo` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `excluidoEm` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `organizacional_gestor` ADD COLUMN `ativo` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `excluidoEm` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `organizacional_orgao` ADD COLUMN `ativo` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `excluidoEm` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `organizacional_telefone` ADD COLUMN `ativo` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `excluidoEm` DATETIME(3) NULL;
