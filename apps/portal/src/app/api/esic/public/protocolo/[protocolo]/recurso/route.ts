import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function POST(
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
      include: { recursos: true },
    });

    if (!pedido) {
      return NextResponse.json(
        { sucesso: false, erro: "Protocolo não encontrado." },
        { status: 404 }
      );
    }

    const body = await req.json();

    const justificativa: string = body.justificativa;
    const nome: string | null = body.nome ?? null;
    const email: string | null = body.email ?? null;

    if (!justificativa) {
      return NextResponse.json(
        { sucesso: false, erro: "Justificativa é obrigatória." },
        { status: 400 }
      );
    }

    const nivel = pedido.recursos.length + 1;

    const recurso = await prisma.esicRecurso.create({
      data: {
        pedidoId: pedido.id,
        nivel,
        justificativa,
        solicitanteNome: nome,
        solicitanteEmail: email,
      },
    });

    return NextResponse.json({ sucesso: true, recurso }, { status: 201 });
  } catch (erro: any) {
    return NextResponse.json(
      { sucesso: false, erro: erro.message },
      { status: 500 }
    );
  }
}
