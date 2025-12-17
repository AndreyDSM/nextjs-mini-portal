import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function DELETE(
  req: NextRequest,
  context: {
    params: Promise<{ orgaoId: string; gestorId: string }>;
  }
) {
  try {
 
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { orgaoId, gestorId } = await context.params;

    await prisma.organizacionalOrgaoGestor.updateMany({
      where: {
        orgaoId,
        gestorId,
        clienteId: tenant.clienteId,
        ativo: true,
      },
      data: {
        ativo: false,
      },
    });

    await prisma.organizacionalOrgao.updateMany({
      where: {
        id: orgaoId,
        gestorAtualId: gestorId,
      },
      data: {
        gestorAtualId: null,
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
