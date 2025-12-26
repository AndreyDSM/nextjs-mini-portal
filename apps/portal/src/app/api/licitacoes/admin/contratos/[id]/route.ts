// src/app/api/admin/contratos/[id]/route.ts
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

    const { clienteId } = tenant;
    const { id } = await context.params;

    const contrato = await prisma.contratoPNCP.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
      },
      include: {
        processo: true,
        fornecedor: true,
        aditivos: true,
      },
    });

    if (!contrato) {
      return NextResponse.json(
        { sucesso: false, erro: "Contrato não encontrado." },
        { status: 404 }
      );
    }

    return NextResponse.json({ sucesso: true, data: contrato });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}
