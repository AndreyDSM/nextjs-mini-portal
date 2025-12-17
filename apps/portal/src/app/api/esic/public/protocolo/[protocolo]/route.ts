import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ protocolo: string }> }
) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { protocolo } = await context.params;

    const pedido = await prisma.esicPedido.findFirst({
      where: { protocolo, clienteId },
      select: {
        id: true,
        protocolo: true,
        assunto: true,
        descricao: true,
        status: true,
        prazoResposta: true,
        dataResposta: true,
        dataCriacao: true,
        dataEncerramento: true,
        respostas: {
          select: {
            id: true,
            texto: true,
            anexos: true,
            enviadoEm: true,
          },
        },
        recursos: {
          select: {
            id: true,
            nivel: true,
            justificativa: true,
            resposta: true,
            dataCriacao: true,
            dataResposta: true,
            status: true,
          },
        },
      },
    });

    if (!pedido) {
      return NextResponse.json(
        { sucesso: false, erro: "PEDIDO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, pedido });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}
