import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string; fase: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id: processoId, fase } = await context.params;

    const faseEncerrada = await prisma.licitacaoFase.findFirst({
      where: {
        processoId,
        clienteId,
        tipo: fase as any,
        ativa: false,
      },
    });

    if (!faseEncerrada) {
      return NextResponse.json(
        { sucesso: false, erro: "Fase não encontrada ou já ativa." },
        { status: 404 }
      );
    }

    const reaberta = await prisma.licitacaoFase.update({
      where: { id: faseEncerrada.id },
      data: {
        ativa: true,
        encerradaEm: null,
      },
    });

    return NextResponse.json({ sucesso: true, data: reaberta });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao reabrir fase." },
      { status: 500 }
    );
  }
}
