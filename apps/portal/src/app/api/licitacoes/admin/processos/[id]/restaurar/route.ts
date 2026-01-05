import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/src/core/auth/permissions";

export async function PATCH(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) {
    try {
      const tenant = await requireTenantAdmin(req);
      if (tenant instanceof NextResponse) return tenant;
  
      const { clienteId } = tenant;
      const { id } = await context.params;
  
      const processo = await prisma.licitacaoProcesso.findFirst({
        where: {
          id,
          clienteId,
          excluidoEm: { not: null },
        },
      });
  
      if (!processo) {
        return NextResponse.json(
          { sucesso: false, erro: "Processo não encontrado ou já ativo." },
          { status: 404 }
        );
      }
  
      const restaurado = await prisma.licitacaoProcesso.update({
        where: { id },
        data: {
          ativo: true,
          excluidoEm: null,
        },
      });
  
      return NextResponse.json({ sucesso: true, data: restaurado });
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }
  