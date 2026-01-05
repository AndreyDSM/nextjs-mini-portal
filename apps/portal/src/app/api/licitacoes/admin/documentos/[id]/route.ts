// DELETE /api/licitacoes/admin/documentos/[id]
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await requireTenantAdmin(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    const documento = await prisma.licitacaoDocumento.findFirst({
      where: {
        id,
        clienteId,
        ativo: true,
      },
    });

    if (!documento) {
      return NextResponse.json(
        { sucesso: false, erro: "Documento não encontrado." },
        { status: 404 }
      );
    }

    await prisma.licitacaoDocumento.update({
      where: { id },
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
