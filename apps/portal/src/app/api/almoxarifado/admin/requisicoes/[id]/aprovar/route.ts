import { NextRequest, NextResponse } from "next/server";
import { prisma, AlmoxarifadoStatusRequisicao } from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId, usuarioId } = tenant;
    const { id } = await context.params;

    const result = await prisma.almoxarifadoRequisicao.updateMany({
      where: {
        id,
        clienteId,
        status: AlmoxarifadoStatusRequisicao.PENDENTE,
      },
      data: {
        status: "APROVADA",
        usuarioId: usuarioId,
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { sucesso: false, erro: "REQUISICAO_INVALIDA" },
        { status: 400 }
      );
    }

    return NextResponse.json({ sucesso: true });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}
