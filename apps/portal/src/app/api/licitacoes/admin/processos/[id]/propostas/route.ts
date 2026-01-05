import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { id } = await context.params;


    const { clienteId } = tenant;
    const processoId = id;

    const propostas = await prisma.licitacaoProposta.findMany({
      where: {
        processoId,
        clienteId,
      },
      include: {
        participante: true,
        item: true,
        lote: true,
      },
      orderBy: { criadaEm: "asc" },
    });

    return NextResponse.json({
      sucesso: true,
      data: propostas,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}
