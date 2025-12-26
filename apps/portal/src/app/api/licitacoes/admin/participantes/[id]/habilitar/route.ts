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
  
      const participante = await prisma.licitacaoParticipante.update({
        where: { id },
        data: {
          habilitado: true,
          motivoInabilitacao: null,
        },
      });
  
      return NextResponse.json({
        sucesso: true,
        data: participante,
      });
    } catch (err: any) {
      return NextResponse.json(
        { sucesso: false, erro: err.message },
        { status: 500 }
      );
    }
  }
  