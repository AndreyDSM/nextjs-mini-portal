import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        { sucesso: false, erro: "ID da proposta não informado." },
        { status: 400 }
      );
    }

    const proposta = await prisma.licitacaoProposta.findFirst({
      where: {
        id: id,
        clienteId,
      },
    });

    if (!proposta) {
      return NextResponse.json(
        { sucesso: false, erro: "Proposta não encontrada." },
        { status: 404 }
      );
    }

    await prisma.licitacaoProposta.updateMany({
      where: {
        processoId: proposta.processoId,
        itemId: proposta.itemId ?? undefined,
        loteId: proposta.loteId ?? undefined,
      },
      data: {
        vencedora: false,
      },
    });

    const vencedora = await prisma.licitacaoProposta.update({
      where: { id: id },
      data: { vencedora: true },
    });

    return NextResponse.json({
      sucesso: true,
      data: vencedora,
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { sucesso: false, erro: "Erro ao definir proposta vencedora." },
      { status: 500 }
    );
  }
}