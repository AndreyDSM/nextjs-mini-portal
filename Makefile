# ================================
# BRPORTAIS — Makefile oficial
# ================================

# Caminho do prisma
PRISMA_DIR=packages/prisma

# -------------------
# COMANDOS PRINCIPAIS
# -------------------

.PHONY: dev
dev:
	@echo "🚀 Iniciando todas as apps com TurboRepo..."
	pnpm dev

.PHONY: build
build:
	@echo "🏗️ Gerando build para todas as apps..."
	pnpm build

.PHONY: clean
clean:
	@echo "🧹 Limpando node_modules e caches..."
	rm -rf node_modules
	rm -rf apps/**/node_modules
	rm -rf packages/**/node_modules
	rm -rf .turbo
	rm -rf pnpm-lock.yaml

# -------------------------
# PRISMA — banco de dados
# -------------------------

.PHONY: prisma-generate
prisma-generate:
	@echo "🔄 Gerando Prisma Client..."
	cd $(PRISMA_DIR) && pnpm prisma generate

.PHONY: prisma-migrate
prisma-migrate:
	@echo "🗂 Aplicando migrations..."
	cd $(PRISMA_DIR) && pnpm prisma migrate dev

.PHONY: prisma-studio
prisma-studio:
	@echo "📊 Abrindo Prisma Studio..."
	cd $(PRISMA_DIR) && pnpm prisma studio

# -------------------------
# SEED
# -------------------------

.PHONY: seed
seed:
	@echo "🌱 Executando seed (SUPERADMIN)..."
	cd $(PRISMA_DIR) && pnpm ts-node seed.ts

# -------------------------
# FLUXOS COMPLETOS
# -------------------------

.PHONY: setup
setup: prisma-generate prisma-migrate seed
	@echo "✨ Projeto configurado e pronto para uso!"

.PHONY: reset-db
reset-db:
	@echo "❗ Limpando + recriando banco com seed SUPERADMIN..."
	cd $(PRISMA_DIR) && pnpm prisma migrate reset --force
	cd $(PRISMA_DIR) && pnpm ts-node seed.ts
