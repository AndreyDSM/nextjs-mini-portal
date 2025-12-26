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

    const faseAtiva = await prisma.licitacaoFase.findFirst({
      where: {
        processoId,
        clienteId,
        tipo: fase as any,
        ativa: true,
      },
    });

    if (!faseAtiva) {
      return NextResponse.json(
        { sucesso: false, erro: "Fase não encontrada ou já encerrada." },
        { status: 404 }
      );
    }

    const encerrada = await prisma.licitacaoFase.update({
      where: { id: faseAtiva.id },
      data: {
        ativa: false,
        encerradaEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true, data: encerrada });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao encerrar fase." },
      { status: 500 }
    );
  }
}
