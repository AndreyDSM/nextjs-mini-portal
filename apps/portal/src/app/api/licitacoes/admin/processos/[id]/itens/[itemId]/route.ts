import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

/**
 * PATCH - Atualizar item
 */
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ itemId: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { itemId } = await context.params;
    const body = await req.json();

    const item = await prisma.licitacaoItem.findFirst({
      where: {
        id: itemId,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (!item) {
      return NextResponse.json(
        { sucesso: false, erro: "Item não encontrado." },
        { status: 404 }
      );
    }

    const atualizado = await prisma.licitacaoItem.update({
      where: { id: itemId },
      data: {
        descricao: body.descricao ?? item.descricao,
        quantidade: body.quantidade ?? item.quantidade,
        unidade: body.unidade ?? item.unidade,
        valorEstimado: body.valorEstimado ?? item.valorEstimado,
        loteId: body.loteId ?? item.loteId,
      },
    });

    return NextResponse.json({ sucesso: true, data: atualizado });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

/**
 * DELETE - Soft delete do item
 */
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ itemId: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { itemId } = await context.params;

    const item = await prisma.licitacaoItem.findFirst({
      where: {
        id: itemId,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
    });

    if (!item) {
      return NextResponse.json(
        { sucesso: false, erro: "Item não encontrado." },
        { status: 404 }
      );
    }

    await prisma.licitacaoItem.update({
      where: { id: itemId },
      data: {
        ativo: false,
        excluidoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}
