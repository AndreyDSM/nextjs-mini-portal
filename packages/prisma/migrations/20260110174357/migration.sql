/*
  Migration ajustada manualmente para preservar dados existentes
*/

-- 1️⃣ Normalizar unidadeMedida antes de virar ENUM
UPDATE almoxarifado_item
SET unidadeMedida = 'UN'
WHERE unidadeMedida NOT IN ('UN','KG','L','CX','PCT','M');

-- 2️⃣ Ajustar tabela de itens
ALTER TABLE `almoxarifado_item`
ADD COLUMN `tipoMaterial` ENUM('CONSUMO', 'PERMANENTE') NOT NULL DEFAULT 'CONSUMO',
MODIFY `unidadeMedida` ENUM('UN', 'KG', 'L', 'CX', 'PCT', 'M') NOT NULL;

-- 3️⃣ Ajustar tabela de movimentos
ALTER TABLE `almoxarifado_movimento`
ADD COLUMN `motivo` ENUM(
  'REQUISICAO',
  'AJUSTE',
  'DEVOLUCAO',
  'INVENTARIO',
  'TRANSFERENCIA',
  'OUTRO'
) NULL;

-- 4️⃣ Ajustar tabela de requisições
ALTER TABLE `almoxarifado_requisicao`
ADD COLUMN `aprovadoEm` DATETIME(3) NULL,
ADD COLUMN `aprovadoPorId` VARCHAR(191) NULL,
ADD COLUMN `atendidoEm` DATETIME(3) NULL,
ADD COLUMN `atendidoPorId` VARCHAR(191) NULL,
ADD COLUMN `canceladoEm` DATETIME(3) NULL,
ADD COLUMN `canceladoPorId` VARCHAR(191) NULL;

-- 5️⃣ Ajustar itens da requisição (SEM perder dados)
ALTER TABLE `almoxarifado_requisicao_item`
ADD COLUMN `quantidadeSolicitada` INT NULL,
ADD COLUMN `quantidadeAtendida` INT NOT NULL DEFAULT 0;

UPDATE `almoxarifado_requisicao_item`
SET quantidadeSolicitada = quantidade,
    quantidadeAtendida   = quantidade;

ALTER TABLE `almoxarifado_requisicao_item`
MODIFY `quantidadeSolicitada` INT NOT NULL;

ALTER TABLE `almoxarifado_requisicao_item`
DROP COLUMN `quantidade`;

-- 6️⃣ Chaves estrangeiras de auditoria
ALTER TABLE `almoxarifado_requisicao`
ADD CONSTRAINT `almoxarifado_requisicao_aprovadoPorId_fkey`
FOREIGN KEY (`aprovadoPorId`) REFERENCES `usuarios`(`id`)
ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `almoxarifado_requisicao`
ADD CONSTRAINT `almoxarifado_requisicao_atendidoPorId_fkey`
FOREIGN KEY (`atendidoPorId`) REFERENCES `usuarios`(`id`)
ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `almoxarifado_requisicao`
ADD CONSTRAINT `almoxarifado_requisicao_canceladoPorId_fkey`
FOREIGN KEY (`canceladoPorId`) REFERENCES `usuarios`(`id`)
ON DELETE SET NULL ON UPDATE CASCADE;
