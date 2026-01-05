// src/app/api/public/licitacoes/[id]/documentos/route.ts
import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolvePublicTenant } from "@/src/core/tenants/resolvePublicTenant";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const tenant = await resolvePublicTenant(req);
    if (tenant instanceof NextResponse) return tenant;

    const { clienteId } = tenant;
    const { id } = await context.params;

    const documentos = await prisma.licitacaoDocumento.findMany({
      where: {
        processoId: id,
        clienteId,
        ativo: true,
        excluidoEm: null,
      },
      select: {
        id: true,
        tipo: true,
        descricao: true,
        urlPublica: true,
        criadoEm: true,
      },
      orderBy: { criadoEm: "asc" },
    });

    return NextResponse.json({
      sucesso: true,
      data: documentos,
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}
