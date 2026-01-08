-- CreateTable
CREATE TABLE `DocumentoFiscal` (
    `id` VARCHAR(191) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL,
    `numero` VARCHAR(191) NOT NULL,
    `serie` VARCHAR(191) NULL,
    `chaveAcesso` VARCHAR(191) NULL,
    `dataEmissao` DATETIME(3) NOT NULL,
    `valor` DECIMAL(65, 30) NOT NULL,
    `urlArquivo` VARCHAR(191) NOT NULL,
    `observacoes` VARCHAR(191) NULL,
    `ativo` BOOLEAN NOT NULL DEFAULT true,
    `credorId` VARCHAR(191) NOT NULL,
    `empenhoId` VARCHAR(191) NULL,
    `liquidacaoId` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `DocumentoFiscal` ADD CONSTRAINT `DocumentoFiscal_credorId_fkey` FOREIGN KEY (`credorId`) REFERENCES `despesas_credor`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DocumentoFiscal` ADD CONSTRAINT `DocumentoFiscal_empenhoId_fkey` FOREIGN KEY (`empenhoId`) REFERENCES `despesas_empenho`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DocumentoFiscal` ADD CONSTRAINT `DocumentoFiscal_liquidacaoId_fkey` FOREIGN KEY (`liquidacaoId`) REFERENCES `despesas_liquidacao`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
