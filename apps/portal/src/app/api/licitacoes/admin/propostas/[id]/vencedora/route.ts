import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        { sucesso: false, erro: "ID da proposta não informado." },
        { status: 400 }
      );
    }

    // 1️⃣ Buscar proposta
    const proposta = await prisma.licitacaoProposta.findFirst({
      where: {
        id,
        clienteId,
      },
    });

    if (!proposta) {
      return NextResponse.json(
        { sucesso: false, erro: "Proposta não encontrada." },
        { status: 404 }
      );
    }

    const { processoId, licitacaoItemId, licitacaoLoteId } = proposta;

    if (!licitacaoItemId && !licitacaoLoteId) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "Proposta não possui item ou lote associado.",
        },
        { status: 400 }
      );
    }

    await prisma.$transaction(async (tx) => {
      await tx.licitacaoProposta.updateMany({
        where: {
          processoId,
          id: { not: id },
          ...(licitacaoItemId
            ? { licitacaoItemId }
            : { licitacaoLoteId }),
        },
        data: {
          situacao: "DESCLASSIFICADA",
        },
      });

      await tx.licitacaoProposta.update({
        where: { id },
        data: {
          situacao: "VENCEDORA",
        },
      });
    });

    return NextResponse.json({ sucesso: true });
  } catch (err) {
    console.error("Erro ao definir proposta vencedora:", err);

    return NextResponse.json(
      {
        sucesso: false,
        erro: "Erro interno ao definir proposta vencedora.",
      },
      { status: 500 }
    );
  }
}
