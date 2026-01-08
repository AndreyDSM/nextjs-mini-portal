import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";

/**
 * ==========================================
 * GET - ESTOQUE DETALHADO POR ITEM
 * ==========================================
 */
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ itemId: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { itemId } = await context.params;

    const item = await prisma.almoxarifadoItem.findFirst({
      where: {
        id: itemId,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      include: {
        categoria: true,
      },
    });

    if (!item) {
      return NextResponse.json(
        { sucesso: false, erro: "ITEM_NAO_ENCONTRADO" },
        { status: 404 }
      );
    }

    const estoque = await prisma.almoxarifadoEstoque.findMany({
      where: {
        clienteId,
        itemId,
      },
      include: {
        local: true,
      },
      orderBy: {
        local: { nome: "asc" },
      },
    });

    const saldoTotal = estoque.reduce(
      (total, e) => total + e.quantidade,
      0
    );

    return NextResponse.json({
      sucesso: true,
      item,
      saldoTotal,
      locais: estoque,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}
