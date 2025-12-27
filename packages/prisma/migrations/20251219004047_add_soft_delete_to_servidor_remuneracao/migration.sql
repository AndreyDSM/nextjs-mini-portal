-- AlterTable
ALTER TABLE `servidor_remuneracao` ADD COLUMN `ativo` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `excluidoEm` DATETIME(3) NULL;
