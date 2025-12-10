import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    // validar tenant
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;

    // 🔥 NOVO — desestruturar params com await
    const { id: pedidoId } = await context.params;

    if (!pedidoId) {
      return NextResponse.json(
        { sucesso: false, erro: "ID do pedido não informado" },
        { status: 400 }
      );
    }

    const body = await req.json();

    if (!body.texto?.trim()) {
      return NextResponse.json(
        { sucesso: false, erro: "TEXTO_OBRIGATORIO" },
        { status: 400 }
      );
    }

    // garantir que o pedido pertence ao tenant
    const pedido = await prisma.esicPedido.findFirst({
      where: { id: pedidoId, clienteId },
    });

    if (!pedido) {
      return NextResponse.json(
        { sucesso: false, erro: "PEDIDO_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    // criar mensagem pública
    await prisma.esicMensagem.create({
      data: {
        pedidoId,
        texto: body.texto,
        tipo: "PUBLICO",
      },
    });

    return NextResponse.json({ sucesso: true });
  } catch (error: any) {
    console.error("ERRO_MENSAGEM_PUBLICA:", error);

    return NextResponse.json(
      { sucesso: false, erro: error.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}
