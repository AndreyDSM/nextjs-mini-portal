-- CreateTable
CREATE TABLE `chamados` (
    `id` VARCHAR(191) NOT NULL,
    `clienteId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NOT NULL,
    `responsavelId` VARCHAR(191) NULL,
    `categoriaId` VARCHAR(191) NULL,
    `titulo` VARCHAR(191) NOT NULL,
    `descricao` VARCHAR(191) NOT NULL,
    `status` ENUM('ABERTO', 'EM_ATENDIMENTO', 'AGUARDANDO_CLIENTE', 'RESOLVIDO', 'FECHADO', 'CANCELADO') NOT NULL DEFAULT 'ABERTO',
    `prioridade` ENUM('BAIXA', 'MEDIA', 'ALTA', 'CRITICA') NOT NULL DEFAULT 'MEDIA',
    `tipo` ENUM('SUPORTE', 'BUG', 'MELHORIA', 'FINANCEIRO', 'OUTRO') NOT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `fechadoEm` DATETIME(3) NULL,
    `resolvidoEm` DATETIME(3) NULL,
    `atualizadoEm` DATETIME(3) NOT NULL,
    `excluidoEm` DATETIME(3) NULL,

    INDEX `chamados_clienteId_idx`(`clienteId`),
    INDEX `chamados_status_idx`(`status`),
    INDEX `chamados_prioridade_idx`(`prioridade`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chamado_mensagens` (
    `id` VARCHAR(191) NOT NULL,
    `ticketId` VARCHAR(191) NOT NULL,
    `usuarioId` VARCHAR(191) NULL,
    `mensagem` VARCHAR(191) NOT NULL,
    `interno` BOOLEAN NOT NULL DEFAULT false,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `chamado_mensagens_ticketId_idx`(`ticketId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `chamado_anexos` (
    `id` VARCHAR(191) NOT NULL,
    `ticketId` VARCHAR(191) NOT NULL,
    `mensagemId` VARCHAR(191) NULL,
    `nomeArquivo` VARCHAR(191) NOT NULL,
    `url` VARCHAR(191) NOT NULL,
    `tipoMime` VARCHAR(191) NOT NULL,
    `tamanho` INTEGER NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `atualizadoEm` DATETIME(3) NOT NULL,

    INDEX `chamado_anexos_ticketId_idx`(`ticketId`),
    INDEX `chamado_anexos_mensagemId_idx`(`mensagemId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TicketSLA` (
    `id` VARCHAR(191) NOT NULL,
    `ticketId` VARCHAR(191) NOT NULL,
    `prioridade` ENUM('BAIXA', 'MEDIA', 'ALTA', 'CRITICA') NOT NULL,
    `prazoHoras` INTEGER NOT NULL,
    `iniciadoEm` DATETIME(3) NOT NULL,
    `vencimentoEm` DATETIME(3) NOT NULL,
    `cumprido` BOOLEAN NOT NULL DEFAULT false,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `chamados` ADD CONSTRAINT `chamados_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chamados` ADD CONSTRAINT `chamados_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chamado_mensagens` ADD CONSTRAINT `chamado_mensagens_ticketId_fkey` FOREIGN KEY (`ticketId`) REFERENCES `chamados`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chamado_mensagens` ADD CONSTRAINT `chamado_mensagens_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `usuarios`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chamado_anexos` ADD CONSTRAINT `chamado_anexos_ticketId_fkey` FOREIGN KEY (`ticketId`) REFERENCES `chamados`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chamado_anexos` ADD CONSTRAINT `chamado_anexos_mensagemId_fkey` FOREIGN KEY (`mensagemId`) REFERENCES `chamado_mensagens`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TicketSLA` ADD CONSTRAINT `TicketSLA_ticketId_fkey` FOREIGN KEY (`ticketId`) REFERENCES `chamados`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
