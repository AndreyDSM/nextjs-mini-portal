// src/app/api/public/licitacoes/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    const licitacao = await prisma.licitacaoProcesso.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      include: {
        fases: true,
        lotes: {
          include: { itens: true },
        },
        participantes: {
          select: {
            razaoSocial: true,
            documento: true,
            habilitado: true,
          },
        },
      },
    });

    if (!licitacao) {
      return NextResponse.json(
        { sucesso: false, erro: "Licitação não encontrada." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      sucesso: true,
      data: licitacao,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}
