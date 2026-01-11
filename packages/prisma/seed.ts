import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🚀 Iniciando seed do sistema...");


  const senhaHash = await bcrypt.hash("admin123", 10);

  // =====================================================
  // SUPERADMIN (GLOBAL, SEM TENANT)
  // =====================================================
  const superadmin = await prisma.usuario.upsert({
    where: {
      email: "teste@brportais.com",
    },
    update: {},
    create: {
      nome: "Super Admin",
      email: "teste@brportais.com",
      senhaHash,
      perfil: "SUPERADMIN",
      clienteId: null, // ✅ CORRETO
    },
  });


  console.log("✔ SUPERADMIN:", superadmin.email);

  // =====================================================
  //  Módulos do sistema
  // =====================================================
  const modulos = [
    { codigo: "DESPESAS", nome: "Despesas" },
    { codigo: "LICITACOES", nome: "Licitações" },
    { codigo: "ESIC", nome: "e-SIC" },
    { codigo: "OUVIDORIA", nome: "Ouvidoria" },
    { codigo: "PORTAL", nome: "Portal Institucional" },
    { codigo: "FAQ", nome: "FAQ" },
    { codigo: "ALMOXARIFADO", nome: "Almoxarifado" },
    { codigo: "LICITACOES_CONTRATOS", nome: "Contratos" },
    { codigo: "SERVIDORES_REMUNERACAO", nome: "Servidores e Remuneração" },
  ];

  for (const m of modulos) {
    await prisma.modulo.upsert({
      where: { codigo: m.codigo },
      update: {},
      create: {
        codigo: m.codigo,
        nome: m.nome,
      },
    });
  }

  console.log("✔ Módulos criados");

  // =====================================================
  // 4️⃣ Perfis do módulo ALMOXARIFADO (exemplo)
  // =====================================================
  const almox = await prisma.modulo.findUnique({
    where: { codigo: "ALMOXARIFADO" },
  });

  if (almox) {
    const perfis = [
      { codigo: "GESTOR", nome: "Gestor do Almoxarifado" },
      { codigo: "ALMOXARIFE", nome: "Almoxarife" },
      { codigo: "SOLICITANTE", nome: "Solicitante" },
    ];

    for (const p of perfis) {
      await prisma.moduloPerfil.upsert({
        where: {
          moduloId_codigo: {
            moduloId: almox.id,
            codigo: p.codigo,
          },
        },
        update: {},
        create: {
          moduloId: almox.id,
          codigo: p.codigo,
          nome: p.nome,
        },
      });
    }
  }

  console.log("✔ Perfis do almoxarifado criados");

  console.log("🎉 Seed finalizado com sucesso");
}

main()
  .catch((e) => {
    console.error("❌ ERRO NO SEED:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
