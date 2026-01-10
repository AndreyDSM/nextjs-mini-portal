# ==================================================
# BRPORTAIS — Makefile Oficial
# ==================================================
# Requisitos:
# - Node.js >= 18
# - pnpm
# - Prisma (ESM)
#
# Comandos principais:
#   make dev
#   make build
#   make setup
#   make reset-db
# ==================================================

# --------------------------------------------------
# CONFIGURAÇÕES
# --------------------------------------------------

PRISMA_DIR := packages/prisma

# --------------------------------------------------
# COMANDOS GERAIS DO PROJETO
# --------------------------------------------------

.PHONY: dev
dev:
	@echo "🚀 Iniciando todas as aplicações (TurboRepo)..."
	pnpm dev

.PHONY: build
build:
	@echo "🏗️ Gerando build de todas as aplicações..."
	pnpm build

.PHONY: clean
clean:
	@echo "🧹 Limpando dependências e caches..."
	rm -rf node_modules
	rm -rf apps/**/node_modules
	rm -rf packages/**/node_modules
	rm -rf .turbo
	rm -rf pnpm-lock.yaml
	@echo "✅ Limpeza concluída."

# --------------------------------------------------
# PRISMA — BANCO DE DADOS
# --------------------------------------------------

.PHONY: prisma-generate
prisma-generate:
	@echo "🔄 Gerando Prisma Client..."
	cd $(PRISMA_DIR) && pnpm prisma generate

.PHONY: prisma-migrate
prisma-migrate:
	@echo "🗂️ Aplicando migrations (dev)..."
	cd $(PRISMA_DIR) && pnpm prisma migrate dev

.PHONY: prisma-reset
prisma-reset:
	@echo "⚠️ RESET TOTAL DO BANCO DE DADOS"
	@echo "❗ TODOS OS DADOS SERÃO PERDIDOS"
	cd $(PRISMA_DIR) && pnpm prisma migrate reset --force

.PHONY: prisma-studio
prisma-studio:
	@echo "📊 Abrindo Prisma Studio..."
	cd $(PRISMA_DIR) && pnpm prisma studio

.PHONY: prisma-validate
prisma-validate:
	@echo "🔍 Validando schema Prisma..."
	cd $(PRISMA_DIR) && pnpm prisma validate

.PHONY: prisma-format
prisma-format:
	@echo "🎨 Formatando schema Prisma..."
	cd $(PRISMA_DIR) && pnpm prisma format

# --------------------------------------------------
# SEED — DADOS INICIAIS
# --------------------------------------------------
# Usa ts-node com suporte ESM (Node moderno)

.PHONY: seed
seed:
	@echo "🌱 Executando seed inicial (SUPERADMIN)..."
	cd $(PRISMA_DIR) && pnpm ts-node --esm seed.ts
	@echo "✅ Seed executado com sucesso."

# --------------------------------------------------
# FLUXOS COMPLETOS (ATALHOS)
# --------------------------------------------------

.PHONY: setup
setup:
	@echo "🧱 Setup inicial do projeto"
	$(MAKE) prisma-generate
	$(MAKE) prisma-migrate
	$(MAKE) seed
	@echo "✨ Projeto configurado e pronto para uso!"

.PHONY: reset-db
reset-db:
	@echo "♻️ RESET COMPLETO DO AMBIENTE (DEV)"
	$(MAKE) prisma-reset
	$(MAKE) seed
	@echo "✅ Banco recriado e seed aplicado com sucesso."

# --------------------------------------------------
# UTILIDADES
# --------------------------------------------------

.PHONY: status
status:
	@echo "📌 Status do ambiente:"
	@echo "- Node: $$(node -v)"
	@echo "- pnpm: $$(pnpm -v)"
	@echo "- Prisma:"
	cd $(PRISMA_DIR) && pnpm prisma -v
