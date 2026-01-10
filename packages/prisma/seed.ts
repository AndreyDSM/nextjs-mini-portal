import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🚀 Iniciando seed SUPERADMIN...");

  const clienteRoot = await prisma.cliente.upsert({
    where: { dominio: "admin.localhost:3000" },
    update: {},
    create: {
      nome: "Admin Root",
      cnpj: "00000000000000",
      dominio: "admin.localhost:3000",
      dominioDev: "admin.localhost:3000",
      ativo: true,
    },
  });

  console.log("✔ Cliente Root criado:", clienteRoot.nome);

  // =====================================================
  // 2) Criar SUPERADMIN vinculado ao cliente root
  // =====================================================
  const senhaHash = await bcrypt.hash("admin123", 10);

  const superadmin = await prisma.usuario.upsert({
    where: {
      clienteId_email: {
        clienteId: clienteRoot.id,
        email: "teste@brportais.com",
      },
    },
    update: {},
    create: {
      nome: "Super Admin",
      email: "teste@brportais.com",
      senhaHash,
      perfil: "SUPERADMIN",
      clienteId: clienteRoot.id,
    },
  });

  console.log("✔ SUPERADMIN criado:", superadmin.email);
  console.log("🎉 Seed finalizado com sucesso!");

  const modulos = ["DESPESAS", "LICITACOES", "ESIC", "OUVIDORIA", "PORTAL", "FAQ", "ALMOXARIFADO", "LICITACOES_CONTRATOS", "SERVIDORES_REMUNERACAO"];

  for (const modulo of modulos) {
    await prisma.modulo.upsert({
      where: { nome: modulo },
      update: {},
      create: { nome: modulo },
    });
  }
}

main()
  .catch((e) => {
    console.error("❌ ERRO NO SEED:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
