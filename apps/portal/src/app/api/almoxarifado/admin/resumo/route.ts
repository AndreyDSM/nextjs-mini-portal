import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { guard } from "@/core/auth/guards";
import { GLOBAL_ROLES, MODULE_PERMISSIONS } from "@/core/auth/perfisAcesso";

/**
 * =========================================
 * GET - RESUMO DO ALMOXARIFADO (DASHBOARD)
 * =========================================
 */
export async function GET(req: NextRequest) {
    try {
      const auth = await guard(req, {
        globalRoles: GLOBAL_ROLES.ADMIN_E_USUARIO,
        modulo: "ALMOXARIFADO",
        moduloPerfis: MODULE_PERMISSIONS.ALMOXARIFADO.OPERAR,
      });
  
      if (auth instanceof NextResponse) return auth;
  
      const { clienteId } = auth;
  
      const [
        totalItens,
        totalLocais,
        requisicoesPendentes,
        movimentacoesRecentes,
        estoques,
      ] = await Promise.all([
        prisma.almoxarifadoItem.count({
          where: { clienteId, ativo: true, excluidoEm: null },
        }),
  
        prisma.almoxarifadoLocal.count({
          where: { clienteId, ativo: true, excluidoEm: null },
        }),
  
        prisma.almoxarifadoRequisicao.count({
          where: { clienteId, status: "PENDENTE" },
        }),
  
        prisma.almoxarifadoMovimento.findMany({
          where: { clienteId },
          include: {
            item: { select: { nome: true } },
            local: { select: { nome: true } },
          },
          orderBy: { dataMovimento: "desc" },
          take: 5,
        }),
  
        prisma.almoxarifadoEstoque.findMany({
          where: {
            clienteId,
            item: {
              estoqueMinimo: { not: null },
            },
          },
          include: {
            item: {
              select: { estoqueMinimo: true },
            },
          },
        }),
      ]);
  
      const estoqueCritico = estoques.filter(
        (e) => e.quantidade < (e.item.estoqueMinimo ?? 0)
      ).length;
  
      return NextResponse.json({
        sucesso: true,
        resumo: {
          itens: {
            total: totalItens,
            estoqueCritico,
          },
          locais: {
            total: totalLocais,
          },
          requisicoes: {
            pendentes: requisicoesPendentes,
          },
          movimentacoesRecentes,
        },
      });
    } catch (err) {
      console.error("ERRO_RESUMO_ALMOXARIFADO", err);
      return NextResponse.json(
        { sucesso: false, erro: "ERRO_AO_CARREGAR_RESUMO" },
        { status: 500 }
      );
    }
  }
  